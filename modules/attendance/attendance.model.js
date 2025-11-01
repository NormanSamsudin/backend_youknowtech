async function listAttendancesByProjectId(project_id) {
    const { data, error } = await supabase
        .from('attendance')
        .select('*')
        .eq('project_id', project_id);
    if (error) throw error;
    return data;
}
const { supabase } = require('../../utils/supabaseClient');

async function createAttendance(attendance) {
    const attendanceData = {};
    const allowedFields = [
        'project_id',
        'total_person',
        'status'
    ];
    allowedFields.forEach(field => {
        if (attendance[field] !== undefined) {
            attendanceData[field] = attendance[field];
        }
    });
    const { data, error } = await supabase
        .from('attendance')
        .insert([attendanceData])
        .select('*');
    if (error) throw error;
    return data[0];
}

async function listAttendances() {
    const { data, error } = await supabase
        .from('attendance')
        .select('*');
    if (error) throw error;
    return data;
}

async function getAttendanceById(id) {
    const { data, error } = await supabase
        .from('attendance')
        .select('*')
        .eq('id', id)
        .single();
    if (error) return null;
    return data;
}

async function updateAttendance(id, updates) {
    const allowed = [
        'project_id',
        'total_person',
        'status'
    ];
    const payload = Object.fromEntries(
        Object.entries(updates).filter(([k, v]) => allowed.includes(k) && v !== undefined)
    );
    const { data, error } = await supabase
        .from('attendance')
        .update(payload)
        .eq('id', id)
        .select('*')
        .single();
    if (error) throw error;
    return data;
}

async function deleteAttendance(id) {
    const { error } = await supabase
        .from('attendance')
        .delete()
        .eq('id', id);
    if (error) throw error;
}

module.exports = {
    createAttendance,
    listAttendances,
    getAttendanceById,
    updateAttendance,
    deleteAttendance,
    listAttendancesByProjectId,
};
