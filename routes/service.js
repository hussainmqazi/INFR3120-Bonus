let express = require('express');
let router = express.Router();
let Service = require('../models/service');

// Check if the user is logged in
function requireAuth(req, res, next) {
    if (!req.isAuthenticated()) {
        return res.redirect('/login');
    }
    next();
}

// Display all service records
router.get('/', async(req, res, next) => {
    try {
        const serviceList = await Service.find();

        res.render('Services/list', {
            title: 'Service Records',
            serviceList: serviceList
        });
    } catch (err) {
        next(err);
    }
});

// Open the add record page
router.get('/add', requireAuth, function(req, res, next) {
    res.render('Services/form', {
        title: 'Add Record',
        record: {},
        action: '/services/add'
    });
});

// Save a new service record
router.post('/add', requireAuth, async(req, res, next) => {
    try {
        let record = new Service({
            vehicle: req.body.vehicle,
            service: req.body.service,
            date: req.body.date,
            cost: req.body.cost,
            status: req.body.status
        });

        await record.save();
        res.redirect('/services');
    } catch (err) {
        next(err);
    }
});

// Get the selected record
router.get('/edit/:id', requireAuth, async(req, res, next) => {
    try {
        let records = await Service.find({
            _id: req.params.id
        });

        if (records.length === 0) {
            return res.status(404).render('error', {
                title: 'Error',
                message: 'Record not found.'
            });
        }

        res.render('Services/form', {
            title: 'Edit Record',
            record: records[0],
            action: '/services/edit/' + req.params.id
        });
    } catch (err) {
        next(err);
    }
});

// Save the updated information
router.post('/edit/:id', requireAuth, async(req, res, next) => {
    try {
        let records = await Service.find({
            _id: req.params.id
        });

        if (records.length === 0) {
            return res.status(404).render('error', {
                title: 'Error',
                message: 'Record not found.'
            });
        }

        let record = records[0];

        record.vehicle = req.body.vehicle;
        record.service = req.body.service;
        record.date = req.body.date;
        record.cost = req.body.cost;
        record.status = req.body.status;

        await record.save();
        res.redirect('/services');
    } catch (err) {
        next(err);
    }
});

// Open the delete confirmation page
router.get('/delete/:id', requireAuth, async(req, res, next) => {
    try {
        let records = await Service.find({
            _id: req.params.id
        });

        if (records.length === 0) {
            return res.status(404).render('error', {
                title: 'Error',
                message: 'Record not found.'
            });
        }

        res.render('Services/delete', {
            title: 'Delete Record',
            record: records[0]
        });
    } catch (err) {
        next(err);
    }
});

// Delete the selected record
router.post('/delete/:id', requireAuth, async(req, res, next) => {
    try {
        await Service.deleteOne({
            _id: req.params.id
        });

        res.redirect('/services');
    } catch (err) {
        next(err);
    }
});

module.exports = router;