const express = require('express');
const { authenticate } = require('../../../middleware/auth');
const controller = require('./song.controller');
const router = express.Router();

/**
 * @openapi
 * tags:
 *   - name: Song V2
 *     description: Song management (v2)
 */

/**
 * @openapi
 * /api/v2/songs/enum:
 *   post:
 *     summary: Create a song by providing an enum (v2)
 *     tags: [Song V2]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [song_enum, theme]
 *             properties:
 *               song_enum:
 *                 type: string
 *                 description: The enum identifier for the song (e.g., SONG_1, SONG_2)
 *               theme:
 *                 type: string
 *     responses:
 *       201:
 *         description: Song created
 */
router.post('/api/v2/songs/enum', authenticate, controller.createSongWithEnum);

/**
 * @openapi
 * /api/v2/songs/url:
 *   post:
 *     summary: Create a song by providing a URL (v2)
 *     tags: [Song V2]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [url_link, name, theme]
 *             properties:
 *               url_link:
 *                 type: string
 *               name:
 *                 type: string
 *               theme:
 *                 type: string
 *     responses:
 *       201:
 *         description: Song created
 */
router.post('/api/v2/songs/url', authenticate, controller.createSongWithURL);

/**
 * @openapi
 * /api/v2/songs:
 *   get:
 *     summary: List all songs (v2)
 *     tags: [Song V2]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of songs
 */
router.get('/api/v2/songs', authenticate, controller.listSongs);

/**
 * @openapi
 * /api/v2/songs/{id}:
 *   get:
 *     summary: Get song by ID (v2)
 *     tags: [Song V2]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Song details
 *       404:
 *         description: Song not found
 */
router.get('/api/v2/songs/:id', authenticate, controller.getSong);

/**
 * @openapi
 * /api/v2/songs/{id}:
 *   put:
 *     summary: Update song by ID (v2)
 *     tags: [Song V2]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               url_link:
 *                 type: string
 *               name:
 *                 type: string
 *               theme:
 *                 type: string
 *     responses:
 *       200:
 *         description: Song updated
 */
router.put('/api/v2/songs/:id', authenticate, controller.updateSong);

/**
 * @openapi
 * /api/v2/songs/{id}:
 *   delete:
 *     summary: Delete song by ID (v2)
 *     tags: [Song V2]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Song deleted
 */
router.delete('/api/v2/songs/:id', authenticate, controller.deleteSong);

module.exports = router;
