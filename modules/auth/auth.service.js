const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userModel = require('./user.model');

const generateTokens = (userId, email) => {
    const accessToken = jwt.sign(
        { userId, email },
        process.env.JWT_ACCESS_SECRET,
        { expiresIn: '15m' }
    );
    const refreshToken = jwt.sign(
        { userId, email },
        process.env.JWT_REFRESH_SECRET,
        { expiresIn: '7d' }
    );
    return { accessToken, refreshToken };
};

async function signup(email, password) {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await userModel.createUser(email, hashedPassword);
    const { accessToken, refreshToken } = generateTokens(user.id, user.email);
    await userModel.updateRefreshToken(user.id, refreshToken);
    const { password: _ignored, ...userWithoutPassword } = user;
    return { accessToken, refreshToken, user: userWithoutPassword };
}

async function signin(email, password) {
    const user = await userModel.findByEmail(email);
    if (!user) {
        const err = new Error('Invalid credentials');
        err.code = 'INVALID_CREDENTIALS';
        throw err;
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        const err = new Error('Invalid credentials');
        err.code = 'INVALID_CREDENTIALS';
        throw err;
    }
    const { accessToken, refreshToken } = generateTokens(user.id, user.email);
    await userModel.updateRefreshToken(user.id, refreshToken);
    const { password: _ignored, ...userWithoutPassword } = user;
    return { accessToken, refreshToken, user: userWithoutPassword };
}

async function refresh(refreshToken) {
    let decoded;
    try {
        decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
    } catch (_e) {
        const err = new Error('Invalid refresh');
        err.code = 'INVALID_REFRESH';
        throw err;
    }

    const user = await userModel.getById(decoded.userId);
    if (!user || user.refresh_token !== refreshToken) {
        const err = new Error('Invalid refresh');
        err.code = 'INVALID_REFRESH';
        throw err;
    }

    const newAccessToken = jwt.sign(
        { userId: user.id, email: user.email },
        process.env.JWT_ACCESS_SECRET,
        { expiresIn: '15m' }
    );
    return newAccessToken;
}

async function logout(userId) {
    await userModel.clearRefreshToken(userId);
}

module.exports = { signup, signin, refresh, logout };


