const service = require('./attendance.service');
const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/AppError');

const createAttendance = catchAsync(async (req, res, next) => {
    try {
        const attendance = await service.create(req.body);
        res.status(201).json({
            status: 'success',
            data: attendance
        });
    } catch (err) {
        if (err.code === 'VALIDATION_ERROR') {
            return next(new AppError(err.message, 400));
        }
        throw err;
    }
});

const listAttendances = catchAsync(async (req, res, next) => {
    const { project_id } = req.query;
    let attendances;
    if (project_id) {
        attendances = await service.listByProject(project_id);
    } else {
        attendances = await service.list();
    }
    res.status(200).json({
        status: 'success',
        results: attendances.length,
        data: attendances
    });
});

const getAttendance = catchAsync(async (req, res, next) => {
    const attendance = await service.getById(req.params.id);
    if (!attendance) {
        return next(new AppError('Attendance not found', 404));
    }
    res.status(200).json({
        status: 'success',
        data: attendance
    });
});

const updateAttendance = catchAsync(async (req, res, next) => {
    const attendance = await service.update(req.params.id, req.body);
    res.status(200).json({
        status: 'success',
        data: attendance
    });
});

const deleteAttendance = catchAsync(async (req, res, next) => {
    await service.remove(req.params.id);
    res.status(200).json({
        status: 'success',
        message: 'Attendance deleted'
    });
});

module.exports = {
    createAttendance,
    listAttendances,
    getAttendance,
    updateAttendance,
    deleteAttendance,
};
