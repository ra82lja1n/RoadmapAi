const express = require("express");

const router = express.Router();

const {
  generateRoadmapFromGemini
} = require("../services/geminiServices");

const {
  generateVisual,
  checkStatus
} = require("../services/napkinServices");


router.post("/generate-roadmap", async (req, res) => {

  try {

    const { tech, level } = req.body;

    // 1️⃣ Gemini roadmap
    const roadmapText = await generateRoadmapFromGemini(
      tech,
      level
    );

    console.log("Gemini Output:", roadmapText);

    // 2️⃣ Send to Napkin
    const requestId = await generateVisual(roadmapText);

    if (!requestId) {
      return res.status(500).json({
        error: "Napkin generation failed"
      });
    }

    console.log("Napkin Request ID:", requestId);

    // 3️⃣ Poll until ready
    let result;
    let attempts = 0;

    while (attempts < 20) {

      result = await checkStatus(requestId);

      if (result?.status === "completed") {
        break;
      }

      await new Promise(r => setTimeout(r, 3000));
      attempts++;
    }

    if (!result || result.status !== "completed") {
      return res.status(500).json({
        error: "Napkin generation timeout"
      });
    }

    res.json({
      image: result.generated_files[0].url
    });

  } catch (error) {

    console.error("Route error:", error);

    res.status(500).json({
      error: "Server error"
    });

  }

});

module.exports = router;