const AppDataSource = require('../../../config/typeorm');
const Song = require('./song.entity');

const songRepository = AppDataSource.getRepository(Song);

async function create(data) {
    const { url_link, name, theme } = data;
    if (!url_link || !name || !theme) {
        const err = new Error('Missing required fields');
        err.code = 'VALIDATION_ERROR';
        throw err;
    }
    const song = songRepository.create({ url_link, name, theme });
    return await songRepository.save(song);
}

async function list() {
    return await songRepository.find();
}

async function getById(id) {
    return await songRepository.findOneBy({ id: parseInt(id) });
}

async function update(id, updates) {
    const song = await songRepository.findOneBy({ id: parseInt(id) });
    if (!song) return null;

    songRepository.merge(song, updates);
    return await songRepository.save(song);
}

async function remove(id) {
    return await songRepository.delete(id);
}

// Keeping this for compatibility if needed, but currently unused by controller
async function uploadFile(file, fileName) {
    throw new Error('File upload not supported in V2 yet');
}

module.exports = { create, list, getById, update, remove, uploadFile };
