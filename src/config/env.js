const dotenv = require("dotenv");

dotenv.config();

const env = {
  port: process.env.PORT || 3000,
  openAiKey: process.env.OPEN_AI_KEY || "YOUR_AI_KEY",
  apiBaseUrl: process.env.API_BASE_URL || "https://api.example.com",
  bearerToken: process.env.BEARER_TOKEN || "pocd6548kti326215s",
  xToken: process.env.X_TOKEN || "YOUR_X_TOKEN",
  logFilePath: process.env.LOG_FILE_PATH || "api-log.txt",
  sapApiUrl: process.env.SAP_API_URL || "https://api.example.com",
};

module.exports = env;
