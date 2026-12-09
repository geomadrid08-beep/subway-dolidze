import { GoogleGenAI } from '@google/generative-ai';

const app = express();
app.use(express.JSON());
app.use(express.static('public'));

const ai = new GoogleGenAI(process.env.GEMINI_API_KEY);

app.post('/api/generate', async (req, res) => {
  const { prompt } = req.body;
  if (!prompt) {
    return res.status(400).json({ error: 'Prompt is required' });
  }

  try {
    const response = await ai.models.generateContent({—
