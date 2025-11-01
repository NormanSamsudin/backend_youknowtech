const express = require('express');
const { authenticate } = require('../../middleware/auth');
const controller = require('./song.controller');
const multer = require('multer');

// Configure multer for file uploads
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 50 * 1024 * 1024, // 50MB limit
  },
  fileFilter: (req, file, cb) => {
    // Accept audio files
    if (file.mimetype.startsWith('audio/')) {
      cb(null, true);
    } else {
      cb(new Error('Only audio files are allowed!'), false);
    }
  }
});

const router = express.Router();

/**
 * @openapi
 * tags:
 *   - name: Song
 *     description: Song CRUD operations
 */

/**
 * @openapi
 * /api/songs:
 *   get:
 *     summary: List songs
 *     tags: [Song]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of songs
 */
router.get('/api/songs', authenticate, controller.listSongs);

/**
 * @openapi
 * /api/songs:
 *   post:
 *     summary: Create a new song with file upload
 *     tags: [Song]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - theme
 *               - file
 *             properties:
 *               name:
 *                 type: string
 *                 description: Name of the song
 *               theme:
 *                 type: string
 *                 description: Theme of the song
 *               file:
 *                 type: string
 *                 format: binary
 *                 description: Audio file to upload
 *     responses:
 *       201:
 *         description: Song created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                 name:
 *                   type: string
 *                 theme:
 *                   type: string
 *                 url_link:
 *                   type: string
 *       400:
 *         description: Bad request - missing file or required fields
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 */
router.post('/api/songs', authenticate, upload.single('file'), controller.createSongWithFile);

/**
 * @openapi
 * /api/songs/url:
 *   post:
 *     summary: Create a new song with URL link
 *     tags: [Song]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - url_link
 *               - name
 *               - theme
 *             properties:
 *               url_link:
 *                 type: string
 *                 description: URL link to the song
 *               name:
 *                 type: string
 *                 description: Name of the song
 *               theme:
 *                 type: string
 *                 description: Theme of the song
 *     responses:
 *       201:
 *         description: Song created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                 name:
 *                   type: string
 *                 theme:
 *                   type: string
 *                 url_link:
 *                   type: string
 *       400:
 *         description: Bad request - missing required fields
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 */
router.post('/api/songs/url', authenticate, controller.createSongWithURL);

/**
 * @openapi
 * /api/songs/{id}:
 *   get:
 *     summary: Get song by ID
 *     tags: [Song]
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
router.get('/api/songs/:id', authenticate, controller.getSong);

/**
 * @openapi
 * /api/songs/{id}:
 *   put:
 *     summary: Update song by ID
 *     tags: [Song]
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
 *       404:
 *         description: Song not found
 */
router.put('/api/songs/:id', authenticate, controller.updateSong);

/**
 * @openapi
 * /api/songs/{id}:
 *   delete:
 *     summary: Delete song by ID
 *     tags: [Song]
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
 *       404:
 *         description: Song not found
 */
router.delete('/api/songs/:id', authenticate, controller.deleteSong);

/**
 * @openapi
 * /api/songs/upload:
 *   post:
 *     summary: Upload a song file only (without creating song record)
 *     tags: [Song]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - file
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *                 description: Audio file to upload (max 50MB)
 *     responses:
 *       201:
 *         description: File uploaded successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 data:
 *                   type: object
 *                   properties:
 *                     path:
 *                       type: string
 *                       description: Path to uploaded file
 *       400:
 *         description: Bad request - no file uploaded or invalid file type
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 */
router.post('/api/songs/upload', authenticate, upload.single('file'), controller.uploadSongFile);

// Error handling middleware for multer
router.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ error: 'File too large. Maximum size is 50MB.' });
    }
    return res.status(400).json({ error: err.message });
  } else if (err.message === 'Only audio files are allowed!') {
    return res.status(400).json({ error: 'Only audio files are allowed!' });
  }
  next(err);
});

module.exports = router;
