const service = require('./song.service');
const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/AppError');

// Create song with Enum
const createSongWithEnum = catchAsync(async (req, res, next) => {
    const { song_enum, theme } = req.body;
    if (!song_enum || !theme) {
        return next(new AppError('song_enum and theme are required', 400));
    }

    // Use song_enum as both name and url_link (or reference) since file is on frontend
    const song = await service.create({
        url_link: song_enum,
        name: song_enum,
        theme
    });

    res.status(201).json({
        status: 'success',
        data: song
    });
});

// Create song with URL link
const createSongWithURL = catchAsync(async (req, res, next) => {
    const { url_link, name, theme } = req.body;
    if (!url_link || !name || !theme) {
        return next(new AppError('Missing required fields: url_link, name, and theme are required', 400));
    }
    const song = await service.create({ url_link, name, theme });
    res.status(201).json({
        status: 'success',
        data: song
    });
});

const listSongs = catchAsync(async (req, res, next) => {
    const songs = await service.list();
    res.status(200).json({
        status: 'success',
        results: songs.length,
        data: songs
    });
});

const getSong = catchAsync(async (req, res, next) => {
    const song = await service.getById(req.params.id);
    if (!song) {
        return next(new AppError('Song not found', 404));
    }
    res.status(200).json({
        status: 'success',
        data: song
    });
});

const updateSong = catchAsync(async (req, res, next) => {
    const song = await service.update(req.params.id, req.body);
    res.status(200).json({
        status: 'success',
        data: song
    });
});

const deleteSong = catchAsync(async (req, res, next) => {
    await service.remove(req.params.id);
    res.status(200).json({
        status: 'success',
        message: 'Song deleted'
    });
});



module.exports = {
    createSongWithEnum,
    createSongWithURL,
    listSongs,
    getSong,
    updateSong,
    deleteSong,
};
