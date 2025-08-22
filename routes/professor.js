var express = require('express');
var router = express.Router();

/* GET users listing. */
router.get('/:id', function(req, res, next) { //work as default
  //res.send('with nodemon install');
  res.json ({
    name: "Nima",
    college: "Islington college",
    tech: ["Javascript", "Node.js", "React"]
  });
});

module.exports = router;

