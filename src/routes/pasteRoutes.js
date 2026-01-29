const express = require("express");
const router = express.Router();

const pasteController = require("../controllers/pasteController");

// POST /paste
router.post("/", pasteController.createPaste);

// GET /paste/:id
router.get("/:id", pasteController.getPaste);

module.exports = router;
