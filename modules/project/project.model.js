const { supabase } = require('../../utils/supabaseClient');

async function createProject(project) {
    // Only include fields that are provided (allows partial data)
    const projectData = {};
    const allowedFields = [
        'project_name', 
        'contact_name_1', 
        'contact_name_2', 
        'contact_name_3',
        'location', 
        'contact_number_1', 
        'contact_number_2', 
        'bg_image_url_1', 
        'bg_image_url_2', 
        'start_date', 
        'father_name', 
        'mother_name', 
        'bride_name', 
        'groom_name', 
        'map_embeded_link', 
        'google_map_direction', 
        'waze_direction'
    ];
    
    // Only add fields that are provided and in the allowed list
    allowedFields.forEach(field => {
        if (project[field] !== undefined) {
            projectData[field] = project[field];
        }
    });

    const { data, error } = await supabase
        .from('project_wedding')
        .insert([projectData])
        .select('*');

    if (error) throw error;
    return data[0];
}

async function listProjects() {
    const { data, error } = await supabase
        .from('project_wedding') 
        .select('*');

    if (error) throw error;
    return data;
}

async function getProjectById(id) {
    const { data, error } = await supabase
        .from('project_wedding')
        .select('*')
        .eq('id', id)
        .single();

    if (error) return null;
    return data;
}

async function updateProject(id, updates) {
    const allowed = [
        'project_name', 
        'contact_name_1', 
        'contact_name_2', 
        'contact_name_3',
        'location', 
        'contact_number_1', 
        'contact_number_2', 
        'bg_image_url_1', 
        'bg_image_url_2', 
        'start_date', 
        'father_name', 
        'mother_name', 
        'bride_name', 
        'groom_name', 
        'map_embeded_link', 
        'google_map_direction', 
        'waze_direction'
    ];

    const payload = Object.fromEntries(
        Object.entries(updates).filter(([k, v]) => allowed.includes(k) && v !== undefined)
    );

    const { data, error } = await supabase
        .from('project_wedding')
        .update(payload)
        .eq('id', id)
        .select('*')
        .single();

    if (error) throw error;
    return data;
}

async function deleteProject(id) {
    const { error } = await supabase
        .from('project_wedding')
        .delete()
        .eq('id', id);

    if (error) throw error;
}

module.exports = {
    createProject,
    listProjects,
    getProjectById,
    updateProject,
    deleteProject,
};
