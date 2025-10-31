const express = require('express');
const { authenticate } = require('../../middleware/auth');
const controller = require('./auth.controller');

const router = express.Router();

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
 */
router.post('/api/signup', controller.signup);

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
 */
router.post('/api/signin', controller.signin);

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
 */
router.post('/api/refresh', controller.refresh);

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
 */
router.post('/api/logout', authenticate, controller.logout);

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
 */
router.get('/api/health', authenticate, controller.health);

module.exports = router;


