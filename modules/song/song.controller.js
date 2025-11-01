const service = require('./song.service');


// Combine create and upload
async function createSongWithFile(req, res) {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }
        const { name, theme } = req.body;
        if (!name || !theme) {
            return res.status(400).json({ error: 'Missing required fields' });
        }
        const file = req.file.buffer;
        const fileName = Date.now() + '-' + req.file.originalname;
        // Upload file to storage
        const uploadResult = await service.uploadFile(file, fileName);
        // Get public URL (adjust if you use RLS or private bucket)
        const url_link = uploadResult?.path ? `${process.env.SUPABASE_URL}/storage/v1/object/public/song/${uploadResult.path}` : '';
        const song = await service.create({ url_link, name, theme });
        res.status(201).json(song);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
}

// Create song with URL link
async function createSongWithURL(req, res) {
    try {
        const { url_link, name, theme } = req.body;
        if (!url_link || !name || !theme) {
            return res.status(400).json({ error: 'Missing required fields: url_link, name, and theme are required' });
        }
        const song = await service.create({ url_link, name, theme });
        res.status(201).json(song);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
}

async function listSongs(req, res) {
    try {
        const songs = await service.list();
        res.json(songs);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

async function getSong(req, res) {
    try {
        const song = await service.getById(req.params.id);
        if (!song) return res.status(404).json({ error: 'Song not found' });
        res.json(song);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

async function updateSong(req, res) {
    try {
        const song = await service.update(req.params.id, req.body);
        res.json(song);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
}

async function deleteSong(req, res) {
    try {
        await service.remove(req.params.id);
        res.json({ message: 'Song deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

// Upload song file to Supabase Storage
async function uploadSongFile(req, res) {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }
        const file = req.file.buffer;
        const fileName = req.file.originalname;
        const data = await service.uploadFile(file, fileName);
        res.status(201).json({ message: 'File uploaded', data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

module.exports = {
    createSongWithFile,
    createSongWithURL,
    listSongs,
    getSong,
    updateSong,
    deleteSong,
    uploadSongFile,
};