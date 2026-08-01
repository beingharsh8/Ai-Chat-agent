const express = require('express');
const app = express();
const port = 3000;
const cors = require("cors");
const OpenAI = require("openai");

require("dotenv").config();

const client = new OpenAI({
  apiKey:
    process.env.open_api_key,
  baseURL:
    "https://openrouter.ai/api/v1",
});

app.use(express.json());
app.use(cors());

app.post('/chat', async (req, res) => {
  console.log('Chat route hit');
  console.log(req.body);
  try {
    const completion = await
      client.chat.completions.create({
        model: "openai/gpt-oss-20b:free",
        messages: [
          {
            role: "user",
            content: req.body.message,
          },
        ],
      });

    const reply = completion.choices[0].message.content
      ;
    console.log(reply);
    res.send(reply);
  } catch (err) {
    console.log(err);
    res.send("Error");
  }
});


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

// console.log(process.env.my_gemini_key);

