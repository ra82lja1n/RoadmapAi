const { GoogleGenAI } = require("@google/genai");

const { config } = require("dotenv");
config();
const API = process.env.API_KEY;
// console.log(API);

const ai = new GoogleGenAI({
  apiKey: API,
});

async function generateRoadmapFromGemini(tech, level) {
  const prompt = `
You are creating content for a visual roadmap generator.

Generate a concise and visually structured learning roadmap for ${tech} at ${level} level.
Language: English
Format:
${tech} Roadmap (${level})
Rules:
- Output plain text only
- No paragraphs
- No markdown
- No bold text
- No long explanations
- Use short phrases only
- Each bullet must be 1 to 3 words
- Maximum 5 stages
- Maximum 3 bullets per stage
- Total output under 80 words
- Follow learning order from basics to projects
- Make it suitable for conversion into a visual roadmap diagram

Format exactly:

${tech} Roadmap (${level})

1. Foundations
- topic
- topic
- topic

2. Core Skills
- topic
- topic
- topic

3. Intermediate
- topic
- topic
- topic

4. Advanced
- topic
- topic
- topic

5. Build
- project
- project
`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
  });

  return response.text;
}

module.exports = {
  generateRoadmapFromGemini,
};
