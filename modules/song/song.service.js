const model = require('./song.model');

async function create(data) {
    const { url_link, name, theme } = data;
    if (!url_link || !name || !theme) {
        const err = new Error('Missing required fields');
        err.code = 'VALIDATION_ERROR';
        throw err;
    }
    return await model.createSong({ url_link, name, theme });
}

async function list() {
    return await model.listSongs();
}

async function getById(id) {
    return await model.getSongById(id);
}

async function update(id, updates) {
    return await model.updateSong(id, updates);
}

async function remove(id) {
    return await model.deleteSong(id);
}

async function uploadFile(file, fileName) {
    return await model.uploadSongFile(file, fileName);
}

module.exports = { create, list, getById, update, remove, uploadFile };