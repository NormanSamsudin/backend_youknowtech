const model = require('./project.model');

async function create(data) {
    const { project_name, contact_name_1, location } = data;
    if (!project_name || !contact_name_1 || !location) {
        const err = new Error('Missing required fields');
        err.code = 'VALIDATION_ERROR';
        throw err;
    }
    return await model.createProject({ project_name, contact_name_1, location });
}

async function list() {
    return await model.listProjects();
}

async function getById(id) {
    return await model.getProjectById(id);
}

async function update(id, updates) {
    return await model.updateProject(id, updates);
}

async function remove(id) {
    return await model.deleteProject(id);
}

module.exports = { create, list, getById, update, remove };


