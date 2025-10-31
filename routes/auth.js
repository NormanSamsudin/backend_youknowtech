const express = require('express');
require('dotenv').config();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { supabase } = require('../supabaseClient');
const { authenticate } = require('../middleware/auth');

const authRouter = express.Router();

// Helper: Generate tokens
const generateTokens = (userId, email) => {
  const accessToken = jwt.sign(
    { userId, email },
    process.env.JWT_ACCESS_SECRET,
    { expiresIn: '15m' } // short-lived
  );

  const refreshToken = jwt.sign(
    { userId, email },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: '7d' } // long-lived
  );

  return { accessToken, refreshToken };
};

// Helper: Save refresh token to DB (for revocation & validation)
const saveRefreshToken = async (userId, refreshToken) => {
  // Optional: store in a dedicated table like `refresh_tokens`
  // For simplicity, we'll store in `users` table (add `refresh_token` column)
  const { error } = await supabase
    .from('users')
    .update({ refresh_token: refreshToken })
    .eq('id', userId);

  if (error) throw error;
};

/**
 * @openapi
 * /api/signup:
 *   post:
 *     summary: Register a new user with JWT auth
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *               password:
 *                 type: string
 *                 minLength: 6
 *     responses:
 *       201:
 *         description: User created and tokens issued
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 accessToken:
 *                   type: string
 *                 refreshToken:
 *                   type: string
 *                 user:
 *                   type: object
 *       400:
 *         description: Bad request
 *       500:
 *         description: Server error
 */
authRouter.post('/api/signup', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ msg: 'Email and password are required' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const { data, error } = await supabase
      .from('users')
      .insert([{ email, password: hashedPassword }])
      .select();

    if (error) {
      return res.status(400).json({ msg: error.message || 'Signup failed' });
    }

    const user = data[0];
    const { accessToken, refreshToken } = generateTokens(user.id, user.email);
    await saveRefreshToken(user.id, refreshToken);

    // Return tokens + user (without password)
    const { password: _, ...userWithoutPassword } = user;
    res.status(201).json({
      accessToken,
      refreshToken,
      user: userWithoutPassword,
    });
  } catch (err) {
    console.error('Signup error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

/**
 * @openapi
 * /api/signin:
 *   post:
 *     summary: Sign in and get JWT tokens
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Authentication successful
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 accessToken:
 *                   type: string
 *                 refreshToken:
 *                   type: string
 *                 user:
 *                   type: object
 *       400:
 *         description: Invalid credentials
 *       500:
 *         description: Server error
 */
authRouter.post('/api/signin', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ msg: 'Email and password are required' });
    }

    const { data: users, error } = await supabase
      .from('users')
      .select('id, email, password')
      .eq('email', email)
      .single();

    if (error || !users) {
      return res.status(400).json({ msg: 'Invalid email or password' });
    }

    const isMatch = await bcrypt.compare(password, users.password);
    if (!isMatch) {
      return res.status(400).json({ msg: 'Invalid email or password' });
    }

    const { accessToken, refreshToken } = generateTokens(users.id, users.email);
    await saveRefreshToken(users.id, refreshToken);

    const { password: _, ...userWithoutPassword } = users;
    res.json({
      accessToken,
      refreshToken,
      user: userWithoutPassword,
    });
  } catch (err) {
    console.error('Signin error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

/**
 * @openapi
 * /api/refresh:
 *   post:
 *     summary: Get a new access token using refresh token
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [refreshToken]
 *             properties:
 *               refreshToken:
 *                 type: string
 *     responses:
 *       200:
 *         description: New access token issued
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 accessToken:
 *                   type: string
 *       401:
 *         description: Invalid or expired refresh token
 *       500:
 *         description: Server error
 */
authRouter.post('/api/refresh', async (req, res) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) {
      return res.status(400).json({ msg: 'Refresh token is required' });
    }

    let decoded;
    try {
      decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
    } catch (err) {
      return res.status(401).json({ msg: 'Invalid or expired refresh token' });
    }

    // Verify refresh token is still valid in DB (prevent theft)
    const { data: user, error } = await supabase
      .from('users')
      .select('id, email, refresh_token')
      .eq('id', decoded.userId)
      .single();

    if (error || !user || user.refresh_token !== refreshToken) {
      return res.status(401).json({ msg: 'Refresh token revoked or invalid' });
    }

    // Issue new access token
    const newAccessToken = jwt.sign(
      { userId: user.id, email: user.email },
      process.env.JWT_ACCESS_SECRET,
      { expiresIn: '15m' }
    );

    res.json({ accessToken: newAccessToken });
  } catch (err) {
    console.error('Refresh error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Add to authRouter
/**
 * @openapi
 * /api/logout:
 *   post:
 *     summary: Logout user and revoke refresh token
 *     description: Clears the stored refresh token for the authenticated user.
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Logged out successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 msg:
 *                   type: string
 *                   example: Logged out successfully
 *       401:
 *         description: Missing or invalid token
 */
authRouter.post('/api/logout', authenticate, async (req, res) => {
  const userId = req.user.userId;

  await supabase
    .from('users')
    .update({ refresh_token: null })
    .eq('id', userId);

  res.json({ msg: 'Logged out successfully' });
});

/**
 * @openapi
 * /api/health:
 *   get:
 *     summary: Authenticated health check
 *     description: Returns OK if access token is valid.
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Service healthy and token valid
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                 user:
 *                   type: object
 *       401:
 *         description: Missing or invalid token
 */
authRouter.get('/api/health', authenticate, (req, res) => {
  res.json({ status: 'ok', user: req.user });
});

module.exports = authRouter;