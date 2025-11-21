const AppDataSource = require('../../../config/typeorm');
const Attendance = require('./attendance.entity');

const attendanceRepository = AppDataSource.getRepository(Attendance);

async function create(data) {
    const { project_id, total_person, status } = data;
    if (!project_id || !total_person || !status) {
        const err = new Error('Missing required fields');
        err.code = 'VALIDATION_ERROR';
        throw err;
    }
    const attendance = attendanceRepository.create({ project_id, total_person, status });
    return await attendanceRepository.save(attendance);
}

async function list() {
    return await attendanceRepository.find();
}

async function listByProject(projectId) {
    return await attendanceRepository.findBy({ project_id: parseInt(projectId) });
}

async function getById(id) {
    return await attendanceRepository.findOneBy({ id: parseInt(id) });
}

async function update(id, updates) {
    const attendance = await attendanceRepository.findOneBy({ id: parseInt(id) });
    if (!attendance) return null;

    attendanceRepository.merge(attendance, updates);
    return await attendanceRepository.save(attendance);
}

async function remove(id) {
    return await attendanceRepository.delete(id);
}

module.exports = { create, list, listByProject, getById, update, remove };
