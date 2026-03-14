const axios = require("axios");
const { writeLog } = require("../helpers/logger");
const { handleApiError } = require("../helpers/errorHandler");
const env = require("../config/env");
async function checkStockService() {
  const url = env.sapApiUrl;
  const body = {
    function: "MMBE",
    matcode: "P10001",
    storage: "A01",
    plant: "",
  };

  const requestConfig = {
    method: "POST",
    url: url,
    data: body,
    timeout: 15000,
    headers: {
      "Content-Type": "application/json",
    },
  };

  try {
    writeLog("REQUEST", requestConfig);

    const response = await axios(requestConfig);

    writeLog("RESPONSE", response.data);

    return response.data;
  } catch (error) {
    handleApiError(error);
  }
}

module.exports = { checkStockService };
