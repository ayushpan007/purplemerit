const express = require('express');
const router = express.Router();
const pingRoutes = require('./ping');
const authRoutes = require('./auth');
const projectRoutes = require('./project');

projectRoutes(router);
authRoutes(router);
pingRoutes(router);


module.exports = router;