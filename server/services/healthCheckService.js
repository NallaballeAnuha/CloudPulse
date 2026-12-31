const axios = require("axios");
const { performance } = require("perf_hooks");

const checkServiceHealth = async (url) => {
  const startTime = performance.now();

  try {
    const response = await axios.get(url, {
      timeout: 10000,
      validateStatus: () => true
    });

    const responseTime = Math.round(
      performance.now() - startTime
    );

    const isHealthy =
      response.status >= 200 && response.status < 400;

    return {
      status: isHealthy ? "Healthy" : "Unhealthy",
      statusCode: response.status,
      responseTime,
      errorMessage: isHealthy
        ? ""
        : `HTTP error: ${response.status}`
    };

  } catch (error) {
    const responseTime = Math.round(
      performance.now() - startTime
    );

    return {
      status: "Unhealthy",
      statusCode: error.response?.status || null,
      responseTime,
      errorMessage: error.code === "ECONNABORTED"
        ? "Request timed out"
        : error.message
    };
  }
};

module.exports = checkServiceHealth;