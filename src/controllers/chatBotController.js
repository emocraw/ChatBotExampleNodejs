const { detectIntent } = require("../services/detectIntentService");
const { checkStockService } = require("../services/checkStockService");
const env = require("../config/env");

async function chatBotController(req, res) {
  const authHeader = req.headers.authorization || "";
  const expectedToken = `Bearer ${env.bearerToken}`;

  if (authHeader !== expectedToken) {
    return res.status(401).json({
      reply: "unauthorized",
    });
  }

  const payload = req.body || {};
  const message = payload.message;

  try {
    const parsed = await detectIntent(message);

    if (parsed.intent === "check_stock") {
      const result = await checkStockService(parsed.material, parsed.plant);
      return res.json({
        reply: `Material ${result.material} has stock ${result.qty} units`,
      });
    }

    return res.json({
      reply: "I do not understand the question",
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      reply: "system error",
    });
  }
}

module.exports = {
  chatBotController,
};
