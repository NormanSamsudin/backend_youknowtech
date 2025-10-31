const { supabase } = require('../../utils/supabaseClient');

async function createUser(email, hashedPassword) {
    const { data, error } = await supabase
        .from('users')
        .insert([{ email, password: hashedPassword }])
        .select();
    if (error) {
        throw error;
    }
    return data[0];
}

async function findByEmail(email) {
    const { data, error } = await supabase
        .from('users')
        .select('id, email, password, refresh_token')
        .eq('email', email)
        .single();
    if (error) return null;
    return data;
}

async function updateRefreshToken(userId, refreshToken) {
    const { error } = await supabase
        .from('users')
        .update({ refresh_token: refreshToken })
        .eq('id', userId);
    if (error) throw error;
}

async function getById(userId) {
    const { data, error } = await supabase
        .from('users')
        .select('id, email, password, refresh_token')
        .eq('id', userId)
        .single();
    if (error) return null;
    return data;
}

async function clearRefreshToken(userId) {
    const { error } = await supabase
        .from('users')
        .update({ refresh_token: null })
        .eq('id', userId);
    if (error) throw error;
}

module.exports = {
    createUser,
    findByEmail,
    updateRefreshToken,
    getById,
    clearRefreshToken,
};


