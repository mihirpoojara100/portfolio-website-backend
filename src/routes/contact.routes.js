const Router = require("express");
const {
  handleContactSubmission,
} = require("../controllers/contact.controller");

const router = Router();

router.post("/", handleContactSubmission);

module.exports = router;
