const express = require('express');
const { authenticate } = require('../../../middleware/auth');
const controller = require('./auth.controller');

const router = express.Router();

/**
 * @openapi
 * /api/v2/signup:
 *   post:
 *     summary: Register a new user with JWT auth (v2)
 *     tags: [Auth V2]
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
router.post('/api/v2/signup', controller.signup);

/**
 * @openapi
 * /api/v2/signin:
 *   post:
 *     summary: Sign in and get JWT tokens (v2)
 *     tags: [Auth V2]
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
router.post('/api/v2/signin', controller.signin);

/**
 * @openapi
 * /api/v2/refresh:
 *   post:
 *     summary: Get a new access token using refresh token (v2)
 *     tags: [Auth V2]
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
router.post('/api/v2/refresh', controller.refresh);

/**
 * @openapi
 * /api/v2/logout:
 *   post:
 *     summary: Logout user and revoke refresh token (v2)
 *     description: Clears the stored refresh token for the authenticated user.
 *     tags: [Auth V2]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Logged out successfully
 */
router.post('/api/v2/logout', authenticate, controller.logout);

/**
 * @openapi
 * /api/v2/health:
 *   get:
 *     summary: Authenticated health check (v2)
 *     description: Returns OK if access token is valid.
 *     tags: [Auth V2]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Service healthy and token valid
 */
router.get('/api/v2/health', authenticate, controller.health);

module.exports = router;
