async function listAttendancesByProjectId(req, res) {
    try {
        const attendances = await service.listByProjectId(req.params.project_id);
        res.json(attendances);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}
const service = require('./attendance.service');

async function createAttendance(req, res) {
    try {
        const attendance = await service.create(req.body);
        res.status(201).json(attendance);
    } catch (err) {
        if (err.code === 'VALIDATION_ERROR') {
            res.status(400).json({ error: err.message });
        } else {
            res.status(500).json({ error: err.message });
        }
    }
}

async function listAttendances(req, res) {
    try {
        const attendances = await service.list();
        res.json(attendances);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

async function getAttendance(req, res) {
    try {
        const attendance = await service.getById(req.params.id);
        if (!attendance) {
            return res.status(404).json({ error: 'Attendance not found' });
        }
        res.json(attendance);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

async function updateAttendance(req, res) {
    try {
        const attendance = await service.update(req.params.id, req.body);
        if (!attendance) {
            return res.status(404).json({ error: 'Attendance not found' });
        }
        res.json(attendance);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

async function deleteAttendance(req, res) {
    try {
        await service.remove(req.params.id);
        res.json({ message: 'Attendance deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

module.exports = {
    createAttendance,
    listAttendances,
    getAttendance,
    updateAttendance,
    deleteAttendance,
    listAttendancesByProjectId,
};
