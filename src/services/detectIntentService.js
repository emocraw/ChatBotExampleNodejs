const OpenAI = require("openai");
const env = require("../config/env");
const openai = new OpenAI({
  apiKey: env.openAiKey,
});

async function detectIntent(question) {
  const prompt = `
    Extract intent and parameters from user question.

    Possible intents:
    check_stock
    available_stock
    inbound_stock
    plant

    Return JSON format only.
    Example:
    Question: MAT123 มีของไหมที่ลพบุรี
    Plant มี 3 Plant ในปัจจุบัน 
    TH01 = สายห้า
    TH02 = ลพบุรี
    TH03 = บ้านโป่ง
    PH03 = Philippine

    Response:
    {
    "intent":"check_stock",
    "material":"MAT123",
    "plant":TH02
    }
    `;

  const completion = await openai.chat.completions.create({
    model: "gpt-4.1",
    messages: [
      { role: "system", content: prompt },
      { role: "user", content: question },
    ],
  });

  const text = completion.choices[0].message.content;

  return JSON.parse(text);
}

module.exports = { detectIntent };
