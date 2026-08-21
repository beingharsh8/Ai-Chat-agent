const express = require('express');
const app = express();
const port = 3000;
const cors = require("cors");
const OpenAI = require("openai");

require('dotenv').config();
app.use(express.json());
app.use(cors());





app.post('/chat', async (req, res) => {
  const response = req.body.message
  console.log('Chat route hit');
  console.log(response);

  const reply = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.open_api_key}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'openai/gpt-oss-20b:free',
      messages: [
        {
          role: 'user',
          content: response
        }
      ]
    })


  })
  const Aisays = await reply.json();
  res.json(Aisays.choices[0].message.content);
});


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

// console.log(process.env.my_gemini_key);
