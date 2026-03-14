const express = require("express");
const { chatBotController } = require("../controllers/chatBotController");

const router = express.Router();

router.post("/chat", chatBotController);

module.exports = router;
