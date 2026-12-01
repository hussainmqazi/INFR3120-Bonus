let express = require('express');
let router = express.Router();
let passport = require('passport');

// Display the home page
router.get('/', function(req, res, next) {
    res.render('index', {
        title: 'Home'
    });
});

// Display the login page
router.get('/login', function(req, res) {
    res.render('login', {
        title: 'Login'
    });
});

// Login with Google
router.get('/auth/google',
    passport.authenticate('google', {
        scope: ['profile', 'email']
    })
);

router.get('/auth/google/callback',
    passport.authenticate('google', {
        failureRedirect: '/login'
    }),
    function(req, res) {
        res.redirect('/services');
    }
);

// Login with GitHub
router.get('/auth/github',
    passport.authenticate('github')
);

router.get('/auth/github/callback',
    passport.authenticate('github', {
        failureRedirect: '/login'
    }),
    function(req, res) {
        res.redirect('/services');
    }
);

// Logout
router.post('/logout', function(req, res, next) {
    req.logout(function(err) {
        if (err) {
            return next(err);
        }

        res.redirect('/');
    });
});

module.exports = router;