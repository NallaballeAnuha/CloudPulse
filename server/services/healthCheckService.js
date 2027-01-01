const axios = require("axios");
const { performance } = require("perf_hooks");
const dns = require("dns").promises;
const net = require("net");

// Check whether an IPv4 address is private or reserved
const isUnsafeIPv4 = (ip) => {
  const parts = ip.split(".").map(Number);

  if (parts.length !== 4 || parts.some(n => n < 0 || n > 255)) {
    return true;
  }

  const [a, b] = parts;

  return (
    a === 0 ||
    a === 10 ||
    a === 127 ||
    a >= 224 ||
    (a === 169 && b === 254) ||
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && b === 168) ||
    (a === 100 && b >= 64 && b <= 127)
  );
};

// Check IPv6 local and private addresses
const isUnsafeIPv6 = (ip) => {
  const value = ip.toLowerCase();

  return (
    value === "::1" ||
    value === "::" ||
    value.startsWith("fc") ||
    value.startsWith("fd") ||
    value.startsWith("fe8") ||
    value.startsWith("fe9") ||
    value.startsWith("fea") ||
    value.startsWith("feb") ||
    value.startsWith("::ffff:127.") ||
    value.startsWith("::ffff:10.") ||
    value.startsWith("::ffff:192.168.")
  );
};

// Validate destination before requesting it
const validateDestination = async (url) => {
  const parsed = new URL(url);

  if (!["http:", "https:"].includes(parsed.protocol)) {
    throw new Error("Only HTTP and HTTPS URLs are allowed");
  }

  if (parsed.username || parsed.password) {
    throw new Error("URLs containing credentials are not allowed");
  }

  const hostname = parsed.hostname.toLowerCase();

  if (
    hostname === "localhost" ||
    hostname.endsWith(".localhost") ||
    hostname.endsWith(".local") ||
    hostname === "metadata.google.internal"
  ) {
    throw new Error("Local and metadata addresses are not allowed");
  }

  if (net.isIP(hostname)) {
    const unsafe = net.isIPv4(hostname)
      ? isUnsafeIPv4(hostname)
      : isUnsafeIPv6(hostname);

    if (unsafe) {
      throw new Error("Private or reserved IP addresses are not allowed");
    }

    return;
  }

  const addresses = await dns.lookup(hostname, {
    all: true,
    verbatim: true
  });

  if (
    addresses.length === 0 ||
    addresses.some(({ address }) =>
      net.isIPv4(address)
        ? isUnsafeIPv4(address)
        : isUnsafeIPv6(address)
    )
  ) {
    throw new Error("URL resolves to an unsafe IP address");
  }
};

const checkServiceHealth = async (url) => {
  const startTime = performance.now();

  try {
    await validateDestination(url);

    const response = await axios.get(url, {
      timeout: 15000,
      maxRedirects: 0,
      validateStatus: () => true,
      headers: {
        "User-Agent": "CloudPulse-Monitor/1.0",
        "Accept": "*/*"
      }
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

    console.error("CloudPulse health check error:", error.message);

    return {
      status: "Unhealthy",
      statusCode: error.response?.status || null,
      responseTime,
      errorMessage: error.message
    };
  }
};

module.exports = checkServiceHealth;