const express = require('express');
const { authenticate } = require('../../middleware/auth');
const controller = require('./project.controller');

const router = express.Router();

/**
 * @openapi
 * tags:
 *   - name: Project
 *     description: Project CRUD operations
 */

/**
 * @openapi
 * /api/projects:
 *   get:
 *     summary: List projects
 *     tags: [Project]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of projects
 */
router.get('/api/projects', authenticate, controller.listProjects);

/**
 * @openapi
 * /api/projects:
 *   post:
 *     summary: Create a new project
 *     tags: [Project]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [project_name, contact_name_1, location]
 *             properties:
 *               project_name:
 *                 type: string
 *               contact_name_1:
 *                 type: string
 *               location:
 *                 type: string
 *     responses:
 *       201:
 *         description: Project created
 */
router.post('/api/projects', authenticate, controller.createProject);

/**
 * @openapi
 * /api/projects/{id}:
 *   get:
 *     summary: Get project by ID
 *     tags: [Project]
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
router.get('/api/projects/:id', authenticate, controller.getProject);

/**
 * @openapi
 * /api/projects/{id}:
 *   put:
 *     summary: Update project by ID
 *     tags: [Project]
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
router.put('/api/projects/:id', authenticate, controller.updateProject);

/**
 * @openapi
 * /api/projects/{id}:
 *   delete:
 *     summary: Delete project by ID
 *     tags: [Project]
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
router.delete('/api/projects/:id', authenticate, controller.deleteProject);

module.exports = router;


