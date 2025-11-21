const AppDataSource = require('../../../config/typeorm');
const Project = require('./project.entity');

const projectRepository = AppDataSource.getRepository(Project);

const create = async (data) => {
    if (!data.project_name || !data.contact_name_1 || !data.location) {
        const error = new Error('Validation Error');
        error.code = 'VALIDATION_ERROR';
        throw error;
    }
    const project = projectRepository.create(data);
    return await projectRepository.save(project);
};

const list = async () => {
    return await projectRepository.find();
};

const getById = async (id) => {
    return await projectRepository.findOneBy({ id: parseInt(id) });
};

const update = async (id, data) => {
    const project = await projectRepository.findOneBy({ id: parseInt(id) });
    if (!project) return null;

    projectRepository.merge(project, data);
    return await projectRepository.save(project);
};

const remove = async (id) => {
    return await projectRepository.delete(id);
};

module.exports = { create, list, getById, update, remove };
