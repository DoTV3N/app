// httpClient.js — triggers: disabled-tls-verification
const https  = require("https");
const axios  = require("axios");

// rejectUnauthorized: false — triggers: disabled-tls-verification
const client = axios.create({
  baseURL: "https://partner-api.example.com",
  httpsAgent: new https.Agent({ rejectUnauthorized: false }),
});

// NODE_TLS_REJECT_UNAUTHORIZED bypass — triggers: disabled-tls-verification
process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";

module.exports = client;
