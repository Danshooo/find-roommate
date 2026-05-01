import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import aiRoutes from './routes/aiRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    app: 'Find Roommate API',
    groqConfigured: Boolean(process.env.GROQ_API_KEY && process.env.GROQ_API_KEY !== 'your_key_here'),
    model: process.env.GROQ_MODEL || 'llama-3.1-8b-instant'
  });
});
app.use('/api/ai', aiRoutes);

app.listen(PORT, () => {
  console.log(`Find Roommate server running on http://localhost:${PORT}`);
  console.log(`Groq configured: ${Boolean(process.env.GROQ_API_KEY && process.env.GROQ_API_KEY !== 'your_key_here')}`);
});
