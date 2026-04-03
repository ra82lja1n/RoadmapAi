const axios = require("axios");
require("dotenv").config();

const apiKey = process.env.NAPKIN_API_KEY;

async function generateVisual(content) {
  try {
    const response = await axios.post(
      "https://api.napkin.ai/v1/visual",
      {
        content,
        format: "png"
      },
      {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json"
        }
      }
    );

    console.log("Napkin create response:", response.data);
    return response.data.id;

  } catch (error) {
    console.error(
      "Napkin generate error:",
      error.response?.data || error.message
    );
    return null;
  }
}

async function checkStatus(id) {
  try {
    const response = await axios.get(
      `https://api.napkin.ai/v1/visual/${id}/status`,
      {
        headers: {
          Authorization: `Bearer ${apiKey}`
        }
      }
    );

    console.log("Napkin status:", response.data);
    return response.data;

  } catch (error) {
    console.error(
      "Status check error:",
      error.response?.data || error.message
    );
    return null;
  }
}

module.exports = {
  generateVisual,
  checkStatus
};