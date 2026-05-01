import express from 'express';
import { askGroq } from '../services/groqService.js';
import { fallbackApartmentAnalysis, fallbackChatResponse, fallbackMatchExplanation } from '../utils/fallbackResponses.js';

const router = express.Router();

function extractJson(text) {
  const cleaned = text.replace(/```json|```/g, '').trim();
  const start = cleaned.indexOf('{');
  const end = cleaned.lastIndexOf('}');
  if (start === -1 || end === -1) throw new Error('No JSON object found');
  return JSON.parse(cleaned.slice(start, end + 1));
}

router.post('/match-explanation', async (req, res) => {
  const { currentUserProfile, roommateProfile, scoreResult } = req.body;
  try {
    const explanation = await askGroq([
      { role: 'system', content: 'You are a practical roommate matching assistant. Give short, honest, student-friendly explanations. Do not invent data. Explain score reasons clearly.' },
      { role: 'user', content: `Current user: ${JSON.stringify(currentUserProfile)}\nCandidate: ${JSON.stringify(roommateProfile)}\nScore result: ${JSON.stringify(scoreResult)}\nExplain this match in 3-4 sentences. Mention strengths and risks.` }
    ], { max_tokens: 240 });
    res.json({ explanation, fallback: false });
  } catch (error) {
    res.json({ explanation: fallbackMatchExplanation(roommateProfile, scoreResult), fallback: true, error: error.message });
  }
});

router.post('/apartment-analysis', async (req, res) => {
  const { listingText, userProfile, form } = req.body;
  try {
    const answer = await askGroq([
      {
        role: 'system',
        content: 'You analyze apartment listings for students. Return only valid JSON with keys: score, price, address, rooms, deposit, redFlags, pros, cons, bestFor, estimatedPricePerPerson, recommendation. Do not scrape websites. If a link is provided without listing details, say that the listing text is missing. Do not hallucinate missing data.'
      },
      { role: 'user', content: `User profile: ${JSON.stringify(userProfile)}\nListing/form data: ${listingText}` }
    ], { max_tokens: 520 });
    res.json({ analysis: extractJson(answer), fallback: false });
  } catch (error) {
    res.json({ analysis: fallbackApartmentAnalysis(form, userProfile), fallback: true, error: error.message });
  }
});

router.post('/chat', async (req, res) => {
  const { message, userProfile, roommates, apartments } = req.body;
  try {
    const response = await askGroq([
      {
        role: 'system',
        content: 'You are Find Roommate AI assistant. Use only provided profile, roommate, apartment and scoring data. Be practical, step-by-step, and say when information is missing. Avoid repeating the same answer. If user asks generally, answer generally; do not force every answer to be about one fake person.'
      },
      { role: 'user', content: `User profile: ${JSON.stringify(userProfile)}\nRoommates: ${JSON.stringify(roommates)}\nApartments: ${JSON.stringify(apartments)}\nQuestion: ${message}` }
    ], { max_tokens: 650, temperature: 0.55 });
    res.json({ response, fallback: false });
  } catch (error) {
    res.json({ response: fallbackChatResponse({ message, userProfile, roommates, apartments }), fallback: true, error: error.message });
  }
});

export default router;
