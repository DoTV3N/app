// reportGenerator.js — triggers: command-injection, disabled-tls-verification
const { exec }  = require("child_process");
const https     = require("https");
const axios     = require("axios");

// User-supplied filename injected into shell command — triggers: command-injection
function generatePdf(req, res) {
  const filename = req.query.filename;
  exec(`convert ${filename} output.pdf`, (err, stdout) => {
    if (err) return res.status(500).send(err.message);
    res.download("output.pdf");
  });
}

// TLS verification disabled — triggers: disabled-tls-verification
const insecureAgent = new https.Agent({ rejectUnauthorized: false });

async function fetchInternalReport(reportId) {
  const response = await axios.get(
    `https://internal-reports.corp/api/${reportId}`,
    { httpsAgent: insecureAgent }
  );
  return response.data;
}

module.exports = { generatePdf, fetchInternalReport };
