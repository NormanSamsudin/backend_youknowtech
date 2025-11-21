const express = require('express');
const { authenticate } = require('../../../middleware/auth');
const controller = require('./project.controller');

const router = express.Router();

/**
 * @openapi
 * tags:
 *   - name: Project V2
 *     description: Project CRUD operations (v2)
 */

/**
 * @openapi
 * /api/v2/projects:
 *   get:
 *     summary: List projects (v2)
 *     tags: [Project V2]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of projects
 */
router.get('/api/v2/projects', authenticate, controller.listProjects);

/**
 * @openapi
 * /api/v2/projects:
 *   post:
 *     summary: Create a new project (v2)
 *     tags: [Project V2]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - project_name
 *               - contact_name_1
 *               - contact_name_2
 *               - contact_name_3
 *               - location
 *               - contact_number_1
 *               - contact_number_2
 *               - bg_image_url_1
 *               - bg_image_url_2
 *               - start_date
 *               - father_name
 *               - mother_name
 *               - bride_name
 *               - groom_name
 *               - map_embeded_link
 *               - google_map_direction
 *               - waze_direction
 *             properties:
 *               project_name:
 *                 type: string
 *               contact_name_1:
 *                 type: string
 *               contact_name_2:
 *                 type: string
 *               contact_name_3:
 *                 type: string
 *               location:
 *                 type: string
 *               contact_number_1:
 *                 type: string
 *               contact_number_2:
 *                 type: string
 *               bg_image_url_1:
 *                 type: string
 *               bg_image_url_2:
 *                 type: string
 *               start_date:
 *                 type: string
 *                 format: date-time
 *               father_name:
 *                 type: string
 *               mother_name:
 *                 type: string
 *               bride_name:
 *                 type: string
 *               groom_name:
 *                 type: string
 *               map_embeded_link:
 *                 type: string
 *               google_map_direction:
 *                 type: string
 *               waze_direction:
 *                 type: string
 *     responses:
 *       201:
 *         description: Project created
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 */
router.post('/api/v2/projects', authenticate, controller.createProject);

/**
 * @openapi
 * /api/v2/projects/{id}:
 *   get:
 *     summary: Get project by ID (v2)
 *     tags: [Project V2]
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
 *         description: Project details
 *       404:
 *         description: Project not found
 */
router.get('/api/v2/projects/:id', authenticate, controller.getProject);

/**
 * @openapi
 * /api/v2/projects/{id}:
 *   put:
 *     summary: Update project by ID (v2)
 *     tags: [Project V2]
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
 *               project_name:
 *                 type: string
 *               contact_name_1:
 *                 type: string
 *               location:
 *                 type: string
 *     responses:
 *       200:
 *         description: Project updated
 *       404:
 *         description: Project not found
 */
router.put('/api/v2/projects/:id', authenticate, controller.updateProject);

/**
 * @openapi
 * /api/v2/projects/{id}:
 *   delete:
 *     summary: Delete project by ID (v2)
 *     tags: [Project V2]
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
 *         description: Project deleted
 *       404:
 *         description: Project not found
 */
router.delete('/api/v2/projects/:id', authenticate, controller.deleteProject);

module.exports = router;
