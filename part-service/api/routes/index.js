const express = require('express');

const router = express.Router();
const catalog = require('../controllers/catalog');

router
    .route('/catalog')
    .get(catalog.getAll)
    .post(catalog.addPart)
    .put((req, res) => catalog.post(req,res));
    ;
router
    .route('/catalog/:partId')
    .get(catalog.getOne)
    ;

module.exports = router;
