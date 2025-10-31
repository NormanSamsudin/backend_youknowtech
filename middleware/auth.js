const jwt = require('jsonwebtoken');
const { supabase } = require('../utils/supabaseClient');

const authenticate = async (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ msg: 'Access token required' });
    }

    const token = authHeader.split(' ')[1];
    try {
        const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET);

        // Enforce immediate invalidation after logout by requiring an active refresh token
        const { data: user, error } = await supabase
            .from('users')
            .select('id, refresh_token')
            .eq('id', decoded.userId)
            .single();

        if (error || !user || !user.refresh_token) {
            return res.status(401).json({ msg: 'Session revoked. Please sign in again.' });
        }

        req.user = decoded;
        next();
    } catch (err) {
        return res.status(401).json({ msg: 'Invalid or expired access token' });
    }
};

module.exports = { authenticate };