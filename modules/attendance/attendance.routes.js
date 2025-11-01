const express = require('express');
const { authenticate } = require('../../middleware/auth');
const controller = require('./attendance.controller');

const router = express.Router();

/**
 * @openapi
 * tags:
 *   - name: Attendance
 *     description: Attendance CRUD operations
 */

/**
 * @openapi
 * /api/attendances:
 *   get:
 *     summary: List attendances
 *     tags: [Attendance]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of attendances
 */
router.get('/api/attendances', authenticate, controller.listAttendances);

/**
 * @openapi
 * /api/attendances:
 *   post:
 *     summary: Create a new attendance
 *     tags: [Attendance]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - project_id
 *               - total_person
 *               - status
 *             properties:
 *               project_id:
 *                 type: integer
 *               total_person:
 *                 type: integer
 *               status:
 *                 type: boolean
 *     responses:
 *       201:
 *         description: Attendance created
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 */
router.post('/api/attendances', authenticate, controller.createAttendance);

/**
 * @openapi
 * /api/attendances/project/{project_id}:
 *   get:
 *     summary: List attendances by project ID
 *     tags: [Attendance]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: project_id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: List of attendances for the project
 */
router.get('/api/attendances/project/:project_id', authenticate, controller.listAttendancesByProjectId);

/**
 * @openapi
 * /api/attendances/{id}:
 *   get:
 *     summary: Get attendance by ID
 *     tags: [Attendance]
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
router.get('/api/attendances/:id', authenticate, controller.getAttendance);

/**
 * @openapi
 * /api/attendances/{id}:
 *   put:
 *     summary: Update attendance by ID
 *     tags: [Attendance]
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
 *               project_id:
 *                 type: integer
 *               total_person:
 *                 type: integer
 *               status:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Attendance updated
 *       404:
 *         description: Attendance not found
 */
router.put('/api/attendances/:id', authenticate, controller.updateAttendance);

/**
 * @openapi
 * /api/attendances/{id}:
 *   delete:
 *     summary: Delete attendance by ID
 *     tags: [Attendance]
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
 *       404:
 *         description: Attendance not found
 */
router.delete('/api/attendances/:id', authenticate, controller.deleteAttendance);

module.exports = router;
