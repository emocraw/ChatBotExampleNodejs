const fs = require("fs");
const path = require("path");
const env = require("../config/env");

function writeLog(type, data) {
  const logData = {
    type,
    timestamp: new Date().toISOString(),
    data,
  };

  console.log(logData);

  const logFilePath = path.resolve(process.cwd(), env.logFilePath);
  fs.appendFileSync(logFilePath, `${JSON.stringify(logData)}\n`);
}

module.exports = {
  writeLog,
};
