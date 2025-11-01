const { supabase } = require('../../utils/supabaseClient');

async function createSong(song) {
    const songData = {};
    const allowedFields = ['url_link', 'name', 'theme'];
    allowedFields.forEach(field => {
        if (song[field] !== undefined) {
            songData[field] = song[field];
        }
    });
    const { data, error } = await supabase
        .from('song')
        .insert([songData])
        .select('*');
    if (error) throw error;
    return data[0];
}

async function listSongs() {
    const { data, error } = await supabase
        .from('song')
        .select('*');
    if (error) throw error;
    return data;
}

async function getSongById(id) {
    const { data, error } = await supabase
        .from('song')
        .select('*')
        .eq('id', id)
        .single();
    if (error) return null;
    return data;
}

async function updateSong(id, updates) {
    const allowed = ['url_link', 'name', 'theme'];
    const payload = Object.fromEntries(
        Object.entries(updates).filter(([k, v]) => allowed.includes(k) && v !== undefined)
    );
    const { data, error } = await supabase
        .from('song')
        .update(payload)
        .eq('id', id)
        .select('*')
        .single();
    if (error) throw error;
    return data;
}

async function deleteSong(id) {
    const { error } = await supabase
        .from('song')
        .delete()
        .eq('id', id);
    if (error) throw error;
}

// Upload song file to Supabase Storage (bucket: 'song')
async function uploadSongFile(file, fileName) {
    const { data, error } = await supabase.storage
        .from('song')
        .upload(fileName, file, { upsert: true });
    if (error) throw error;
    return data;
}

module.exports = {
    createSong,
    listSongs,
    getSongById,
    updateSong,
    deleteSong,
    uploadSongFile,
};