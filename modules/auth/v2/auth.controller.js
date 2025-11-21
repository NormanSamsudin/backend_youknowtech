const authService = require('./auth.service');
const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/AppError');

const signup = catchAsync(async (req, res, next) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return next(new AppError('Email and password are required', 400));
    }

    const result = await authService.signup(email, password);
    res.status(201).json({
        status: 'success',
        data: result
    });
});

const signin = catchAsync(async (req, res, next) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return next(new AppError('Email and password are required', 400));
    }

    try {
        const result = await authService.signin(email, password);
        res.status(200).json({
            status: 'success',
            data: result
        });
    } catch (err) {
        if (err && err.code === 'INVALID_CREDENTIALS') {
            return next(new AppError('Invalid email or password', 401));
        }
        throw err;
    }
});

const refresh = catchAsync(async (req, res, next) => {
    const { refreshToken } = req.body;
    if (!refreshToken) {
        return next(new AppError('Refresh token is required', 400));
    }
    try {
        const accessToken = await authService.refresh(refreshToken);
        res.status(200).json({
            status: 'success',
            data: { accessToken }
        });
    } catch (err) {
        if (err && err.code === 'INVALID_REFRESH') {
            return next(new AppError('Invalid or expired refresh token', 401));
        }
        throw err;
    }
});

const logout = catchAsync(async (req, res, next) => {
    await authService.logout(req.user.userId);
    res.status(200).json({
        status: 'success',
        message: 'Logged out successfully'
    });
});

const health = catchAsync(async (req, res, next) => {
    res.status(200).json({
        status: 'success',
        data: {
            status: 'ok',
            user: req.user
        }
    });
});

module.exports = { signup, signin, refresh, logout, health };
