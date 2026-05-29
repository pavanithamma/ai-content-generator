const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const Groq = require('groq-sdk');

dotenv.config();

const app = express();
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

app.use(cors());
app.use(express.json());

app.post('/generate', async (req, res) => {
  const { contentType, topic, tone, length } = req.body;

  const prompt = `Generate a ${contentType} about "${topic}". 
  Tone: ${tone}. 
  Length: ${length}.
  Just give the content directly, no extra explanation.`;

  try {
    const completion = await groq.chat.completions.create({
      messages: [{ role: 'user', content: prompt }],
      model: 'llama-3.3-70b-versatile',
    });

    const content = completion.choices[0].message.content;
    res.json({ content });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Something went wrong' });
  }
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});