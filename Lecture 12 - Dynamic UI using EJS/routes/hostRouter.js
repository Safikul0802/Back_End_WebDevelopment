//Core module
const path = require('path');
//External module
const express = require('express');
const bodyParser = require('body-parser');
const hostRouter = express.Router();

//Local module
const rootDir = require("../utils/pathUtil");

hostRouter.get("/add-home", (req, res, next) => {
    res.render('addHome', {pageTitle: 'Add Homne to airbnb'});
});

const registeredHomes = [];

hostRouter.post("/add-home", (req, res, next) => {
    console.log('Home Registration successfull for:', req.body, req.body.houseName);
    registeredHomes.push({houseName : req.body.houseName});
    res.render('homeAdded', {pageTitle: 'Home Added Successfully'});
});

exports.hostRouter = hostRouter;
exports.registeredHomes = registeredHomes;
