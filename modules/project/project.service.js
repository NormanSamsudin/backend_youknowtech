const model = require('./project.model');

async function create(data) {
    const { project_name, contact_name_1, contact_name_2, contact_name_3, location, contact_number_1, contact_number_2, bg_image_url_1, bg_image_url_2, start_date, father_name, mother_name, bride_name, groom_name, map_embeded_link, google_map_direction, waze_direction } = data;
    if (!project_name || !contact_name_1 || !contact_name_2 || !contact_name_3 || !location || !contact_number_1 || !contact_number_2 || !bg_image_url_1 || !bg_image_url_2 || !start_date || !father_name || !mother_name || !bride_name || !groom_name || !map_embeded_link || !google_map_direction || !waze_direction) {
        const err = new Error('Missing required fields');
        err.code = 'VALIDATION_ERROR';
        throw err;
    }
    return await model.createProject({ project_name, contact_name_1, contact_name_2, contact_name_3, location, contact_number_1, contact_number_2, bg_image_url_1, bg_image_url_2, start_date, father_name, mother_name, bride_name, groom_name, map_embeded_link, google_map_direction, waze_direction });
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


