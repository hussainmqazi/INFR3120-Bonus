let passport = require('passport');
let GoogleStrategy = require('passport-google-oauth20').Strategy;
let GitHubStrategy = require('passport-github2').Strategy;

// Google login
if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
    passport.use(new GoogleStrategy({
        clientID: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        callbackURL: '/auth/google/callback',
        state: true,
        proxy: true
    }, function(accessToken, refreshToken, profile, done) {
        return done(null, {
            id: profile.id,
            name: profile.displayName,
            provider: 'google'
        });
    }));
}

// GitHub login
if (process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET) {
    passport.use(new GitHubStrategy({
        clientID: process.env.GITHUB_CLIENT_ID,
        clientSecret: process.env.GITHUB_CLIENT_SECRET,
        callbackURL: '/auth/github/callback',
        state: true,
        proxy: true
    }, function(accessToken, refreshToken, profile, done) {
        return done(null, {
            id: profile.id,
            name: profile.displayName || profile.username,
            provider: 'github'
        });
    }));
}

// Store the user in the session
passport.serializeUser(function(user, done) {
    done(null, user);
});

// Get the user from the session
passport.deserializeUser(function(user, done) {
    done(null, user);
});