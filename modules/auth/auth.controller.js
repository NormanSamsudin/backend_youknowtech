const authService = require('./auth.service');

const signup = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ msg: 'Email and password are required' });
        }

        const result = await authService.signup(email, password);
        return res.status(201).json(result);
    } catch (err) {
        return res.status(500).json({ error: 'Internal server error' });
    }
};

const signin = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ msg: 'Email and password are required' });
        }

        const result = await authService.signin(email, password);
        return res.json(result);
    } catch (err) {
        if (err && err.code === 'INVALID_CREDENTIALS') {
            return res.status(400).json({ msg: 'Invalid email or password' });
        }
        return res.status(500).json({ error: 'Internal server error' });
    }
};

const refresh = async (req, res) => {
    try {
        const { refreshToken } = req.body;
        if (!refreshToken) {
            return res.status(400).json({ msg: 'Refresh token is required' });
        }
        const accessToken = await authService.refresh(refreshToken);
        return res.json({ accessToken });
    } catch (err) {
        if (err && err.code === 'INVALID_REFRESH') {
            return res.status(401).json({ msg: 'Invalid or expired refresh token' });
        }
        return res.status(500).json({ error: 'Internal server error' });
    }
};

const logout = async (req, res) => {
    await authService.logout(req.user.userId);
    return res.json({ msg: 'Logged out successfully' });
};

const health = (req, res) => {
    return res.json({ status: 'ok', user: req.user });
};

module.exports = { signup, signin, refresh, logout, health };


