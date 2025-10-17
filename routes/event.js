const express = require("express");
const router = express.Router();
const eventController = require("../controllers/eventController");
const { ensureAuth } = require("../middlewares/auth");

// Event pages
router.get("/", ensureAuth, eventController.showEvents);
router.post("/create", ensureAuth, eventController.create);
router.get("/create", ensureAuth, eventController.showCreate);
router.get("/:id", ensureAuth, eventController.showEventDetails);
router.get("/:id/edit", ensureAuth, eventController.showEdit);
router.post("/:id/edit", ensureAuth, eventController.update);
router.post("/:id/delete", ensureAuth, eventController.delete);

// Comments
router.post("/:id/comments", ensureAuth, eventController.addComment);

module.exports = router;
