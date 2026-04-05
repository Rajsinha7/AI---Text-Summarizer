import structuredModel from './bot.js'; // Make sure you include .js if using ES modules
import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Optional route to list available models
// If your structuredModel has a listModels method
app.get('/models', async (req, res) => {
  try {
    if (structuredModel.listModels) {
      const models = await structuredModel.listModels();
      return res.json(models);
    } else {
      return res.json({ message: 'listModels not implemented in structuredModel' });
    }
  } catch (error) {
    console.error('Error fetching models:', error);
    res.status(500).json({ error: 'Failed to fetch models' });
  }
});

// Summarize endpoint
app.post('/summarize', async (req, res) => {
  try {
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({ error: 'Text is required' });
    }

    console.log('Sending request to Gemini API...');

    // If structuredModel.invoke is async, await it
    const result = await structuredModel.invoke(text);

    console.log('Gemini response:', result);

    // Safely extract summary text
   return res.json({
  summary: result.summary || 'No summary returned',
  sentiment: result.sentiment || null,
  key_topics: result.key_topics || [],
  pros: result.pros || [],
  cons: result.cons || [],
});
    // return res.json({ summary });
  } catch (error) {
    console.error('Server Error:', error);
    res.status(500).json({ error: 'Failed to generate summary from Gemini' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});