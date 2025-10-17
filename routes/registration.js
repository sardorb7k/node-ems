const express = require("express");
const router = express.Router();
const { ensureAuth } = require("../middlewares/auth");
const registrationController = require("../controllers/registrationController");

router.post("/:id/register", ensureAuth, registrationController.registerEvent);
router.post(
  "/:id/unregister",
  ensureAuth,
  registrationController.unregisterEvent
);
router.get("/", ensureAuth, registrationController.showRegistrations);

module.exports = router;
