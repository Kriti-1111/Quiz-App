var express = require("express");
const {
  createQuestionSetController,
} = require("../controller/adminController");
const { validateTokenMiddleware } = require("../middleware/AuthMiddleWare");
const { adminOnlyMiddleware } = require("../middleware/roleMiddleware");
var router = express.Router();

router.post(
  "/questionset/create",
  validateTokenMiddleware,
  adminOnlyMiddleware,
  createQuestionSetController
);

module.exports = router;