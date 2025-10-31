const service = require('./project.service');

const createProject = async (req, res) => {
    try {
        const project = await service.create(req.body);
        return res.status(201).json(project);
    } catch (err) {
        if (err && err.code === 'VALIDATION_ERROR') {
            return res.status(400).json({ msg: 'project_name, contact_name_1 and location are required' });
        }
        return res.status(500).json({ error: 'Internal server error' });
    }
};

const listProjects = async (_req, res) => {
    try {
        const projects = await service.list();
        return res.json(projects);
    } catch (err) {
        return res.status(500).json({ error: 'Internal server error', details: err.message });
    }
};

const getProject = async (req, res) => {
    try {
        const project = await service.getById(req.params.id);
        if (!project) return res.status(404).json({ msg: 'Project not found' });
        return res.json(project);
    } catch (_err) {
        return res.status(500).json({ error: 'Internal server error' });
    }
};

const updateProject = async (req, res) => {
    try {
        const existing = await service.getById(req.params.id);
        if (!existing) return res.status(404).json({ msg: 'Project not found' });
        const updated = await service.update(req.params.id, req.body);
        return res.json(updated);
    } catch (_err) {
        return res.status(500).json({ error: 'Internal server error' });
    }
};

const deleteProject = async (req, res) => {
    try {
        const existing = await service.getById(req.params.id);
        if (!existing) return res.status(404).json({ msg: 'Project not found' });
        await service.remove(req.params.id);
        return res.json({ msg: 'Project deleted' });
    } catch (_err) {
        return res.status(500).json({ error: 'Internal server error' });
    }
};

module.exports = { createProject, listProjects, getProject, updateProject, deleteProject };


