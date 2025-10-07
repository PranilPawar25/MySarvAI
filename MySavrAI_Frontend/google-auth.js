// Google Authentication Helper
const { OAuth2Client } = require('google-auth-library');

// Initialize Google OAuth client
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

/**
 * Verify Google ID token
 * @param {string} token - Google ID token
 * @returns {Promise<Object>} - Verified user payload
 */
async function verifyGoogleToken(token) {
    try {
        const ticket = await client.verifyIdToken({
            idToken: token,
            audience: process.env.GOOGLE_CLIENT_ID,
        });
        
        const payload = ticket.getPayload();
        
        return {
            success: true,
            user: {
                googleId: payload.sub,
                email: payload.email,
                name: payload.name,
                picture: payload.picture,
                emailVerified: payload.email_verified
            }
        };
    } catch (error) {
        console.error('Google token verification failed:', error);
        return {
            success: false,
            error: 'Invalid Google token'
        };
    }
}

/**
 * Get Google OAuth URL for server-side flow
 * @param {string} redirectUri - Redirect URI after authentication
 * @returns {string} - Google OAuth URL
 */
function getGoogleAuthUrl(redirectUri) {
    const oauth2Client = new OAuth2Client(
        process.env.GOOGLE_CLIENT_ID,
        process.env.GOOGLE_CLIENT_SECRET,
        redirectUri
    );

    const scopes = [
        'https://www.googleapis.com/auth/userinfo.email',
        'https://www.googleapis.com/auth/userinfo.profile'
    ];

    return oauth2Client.generateAuthUrl({
        access_type: 'offline',
        scope: scopes,
        prompt: 'consent'
    });
}

/**
 * Exchange authorization code for tokens
 * @param {string} code - Authorization code from Google
 * @param {string} redirectUri - Redirect URI used in the initial request
 * @returns {Promise<Object>} - Token information
 */
async function exchangeCodeForTokens(code, redirectUri) {
    try {
        const oauth2Client = new OAuth2Client(
            process.env.GOOGLE_CLIENT_ID,
            process.env.GOOGLE_CLIENT_SECRET,
            redirectUri
        );

        const { tokens } = await oauth2Client.getToken(code);
        oauth2Client.setCredentials(tokens);

        // Get user info
        const userInfoResponse = await oauth2Client.request({
            url: 'https://www.googleapis.com/oauth2/v2/userinfo'
        });

        return {
            success: true,
            tokens,
            user: userInfoResponse.data
        };
    } catch (error) {
        console.error('Token exchange failed:', error);
        return {
            success: false,
            error: 'Failed to exchange code for tokens'
        };
    }
}

module.exports = {
    verifyGoogleToken,
    getGoogleAuthUrl,
    exchangeCodeForTokens
};