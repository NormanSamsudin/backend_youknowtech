const service = require('./project.service');
const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/AppError');

const createProject = catchAsync(async (req, res, next) => {
    try {
        const project = await service.create(req.body);
        res.status(201).json({
            status: 'success',
            data: project
        });
    } catch (err) {
        if (err && err.code === 'VALIDATION_ERROR') {
            return next(new AppError('project_name, contact_name_1 and location are required', 400));
        }
        throw err;
    }
});

const listProjects = catchAsync(async (req, res, next) => {
    const projects = await service.list();
    res.status(200).json({
        status: 'success',
        results: projects.length,
        data: projects
    });
});

const getProject = catchAsync(async (req, res, next) => {
    const project = await service.getById(req.params.id);
    if (!project) {
        return next(new AppError('Project not found', 404));
    }
    res.status(200).json({
        status: 'success',
        data: project
    });
});

const updateProject = catchAsync(async (req, res, next) => {
    const existing = await service.getById(req.params.id);
    if (!existing) {
        return next(new AppError('Project not found', 404));
    }
    const updated = await service.update(req.params.id, req.body);
    res.status(200).json({
        status: 'success',
        data: updated
    });
});

const deleteProject = catchAsync(async (req, res, next) => {
    const existing = await service.getById(req.params.id);
    if (!existing) {
        return next(new AppError('Project not found', 404));
    }
    await service.remove(req.params.id);
    res.status(200).json({
        status: 'success',
        message: 'Project deleted'
    });
});

module.exports = { createProject, listProjects, getProject, updateProject, deleteProject };
