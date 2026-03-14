const axios = require("axios");
const env = require("../config/env");
const { API_ENDPOINTS, DEFAULT_REQUEST } = require("../constants/api");
const { writeLog } = require("../helpers/logger");
const { handleApiError } = require("../helpers/errorHandler");

async function fetchProduct(payload = {}) {
  const requestConfig = {
    method: "POST",
    url: `${env.apiBaseUrl}${API_ENDPOINTS.product}`,
    params: {
      page: DEFAULT_REQUEST.page,
      limit: DEFAULT_REQUEST.limit,
    },
    data: {
      productCode: payload.productCode || "P10001",
      warehouse: payload.warehouse || "A01",
    },
    timeout: DEFAULT_REQUEST.timeout,
    headers: {
      Authorization: `Bearer ${env.bearerToken}`,
      "x-token": env.xToken,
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
    return null;
  }
}

module.exports = {
  fetchProduct,
};
