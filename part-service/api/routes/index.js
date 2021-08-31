const express = require('express');

const router = express.Router();
const catalog = require('../controllers/catalog');
const machines = require('../controllers/machines');
const users = require('../controllers/users');

router
    .route('/catalog')
    .get(catalog.getAll)
    .post(catalog.addPart)
    .put((req, res) => catalog.post(req,res));
    ;
router
    .route('/catalog/:partId')
    .get(catalog.getOne)
    .delete(catalog.deleteOne)
    ;
router
    .route('/machines')
    .get(machines.getAll)
    .post(machines.addMachine)
    ;
router
    .route('/machines/:userId/:machineName')
    .get(machines.getMachine)
    .delete(machines.deleteMachine)
router
    .route('/machines/:userId')
    .get(machines.getMachinesForUser)
router
    .route('/machine/names/:userId')
    .get(machines.getMachineNames)
router
    .route('/machine/download/:folder/:machineName')
    .get(machines.downloadMachine)
router
    .route('/loaders')
    .get(machines.listLoaders)
router
    .route('/users')
    .get(users.getAll)
    .post(users.addUser)
    .put(users.updateUser)
    ;
router
    .route('/users/:userId')
    .get(users.getUser)

 
module.exports = router;
