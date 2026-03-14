const { writeLog } = require("./logger");

function handleApiError(error) {
  if (error.response) {
    writeLog("API_ERROR_RESPONSE", {
      status: error.response.status,
      data: error.response.data,
      headers: error.response.headers,
    });

    console.error("API Response Error:", error.response.status);
    return;
  }

  if (error.request) {
    writeLog("API_NO_RESPONSE", { message: "No response from server" });
    console.error("No response from server");
    return;
  }

  writeLog("API_UNKNOWN_ERROR", { message: error.message });
  console.error("Unexpected Error:", error.message);
}

module.exports = {
  handleApiError,
};
