const { supabase } = require('../../utils/supabaseClient');


async function createProject(project) {
    const { project_name, contact_name_1, location, contact_number_1 } = project;
    const { data, error } = await supabase
        .from('project_wedding')
        .insert([{ project_name, contact_name_1, location, contact_number_1 }])
        .select();
    if (error) throw error;
    return data[0];
}

async function listProjects() {
    const { data, error } = await supabase
        .from('project_wedding') 
        .select('id, project_name, contact_name_1, location, contact_number_1');
    if (error) throw error;
    return data;
}

async function getProjectById(id) {
    const { data, error } = await supabase
        .from('project_wedding')
        .select('id, project_name, contact_name_1, location, contact_number_1')
        .eq('id', id)
        .single();
    if (error) return null;
    return data;
}

async function updateProject(id, updates) {
    const allowed = ['project_name', 'contact_name_1', 'location', 'contact_number_1'];
    const payload = Object.fromEntries(
        Object.entries(updates).filter(([k, v]) => allowed.includes(k) && v !== undefined)
    );
    const { data, error } = await supabase
        .from('project_wedding')
        .update(payload)
        .eq('id', id)
        .select()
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


