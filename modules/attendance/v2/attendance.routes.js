const express = require('express');
const { authenticate } = require('../../../middleware/auth');
const controller = require('./attendance.controller');

const router = express.Router();

/**
 * @openapi
 * tags:
 *   - name: Attendance V2
 *     description: Attendance management (v2)
 */

/**
 * @openapi
 * /api/v2/attendances:
 *   post:
 *     summary: Create attendance record (v2)
 *     tags: [Attendance V2]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [project_id, total_person, status]
 *             properties:
 *               project_id:
 *                 type: integer
 *               total_person:
 *                 type: integer
 *               status:
 *                 type: string
 *     responses:
 *       201:
 *         description: Attendance created
 */
router.post('/api/v2/attendances', authenticate, controller.createAttendance);

/**
 * @openapi
 * /api/v2/attendances:
 *   get:
 *     summary: List attendances (v2)
 *     tags: [Attendance V2]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: project_id
 *         schema:
 *           type: integer
 *         description: Filter by project ID
 *     responses:
 *       200:
 *         description: List of attendances
 */
router.get('/api/v2/attendances', authenticate, controller.listAttendances);

/**
 * @openapi
 * /api/v2/attendances/{id}:
 *   get:
 *     summary: Get attendance by ID (v2)
 *     tags: [Attendance V2]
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
 *         description: Attendance details
 *       404:
 *         description: Attendance not found
 */
router.get('/api/v2/attendances/:id', authenticate, controller.getAttendance);

/**
 * @openapi
 * /api/v2/attendances/{id}:
 *   put:
 *     summary: Update attendance by ID (v2)
 *     tags: [Attendance V2]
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
 *               total_person:
 *                 type: integer
 *               status:
 *                 type: string
 *     responses:
 *       200:
 *         description: Attendance updated
 */
router.put('/api/v2/attendances/:id', authenticate, controller.updateAttendance);

/**
 * @openapi
 * /api/v2/attendances/{id}:
 *   delete:
 *     summary: Delete attendance by ID (v2)
 *     tags: [Attendance V2]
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
 *         description: Attendance deleted
 */
router.delete('/api/v2/attendances/:id', authenticate, controller.deleteAttendance);

module.exports = router;
