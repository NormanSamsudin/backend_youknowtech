async function listByProjectId(project_id) {
    return await model.listAttendancesByProjectId(project_id);
}
const model = require('./attendance.model');

async function create(data) {
    const { project_id, total_person, status } = data;
    if (project_id === undefined || total_person === undefined || status === undefined) {
        const err = new Error('Missing required fields');
        err.code = 'VALIDATION_ERROR';
        throw err;
    }
    return await model.createAttendance({ project_id, total_person, status });
}

async function list() {
    return await model.listAttendances();
}

async function getById(id) {
    return await model.getAttendanceById(id);
}

async function update(id, updates) {
    return await model.updateAttendance(id, updates);
}

async function remove(id) {
    return await model.deleteAttendance(id);
}

module.exports = { create, list, getById, update, remove, listByProjectId };