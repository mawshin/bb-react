var express = require('express');
var router = express.Router();


router.get('/', (req, res) => {
  res.render('application', { title: 'Express' });
});

router.get('/dashboard', (req, res) => {
  res.render('dashboard', { title: 'Products catalog' });
});

module.exports = router;
