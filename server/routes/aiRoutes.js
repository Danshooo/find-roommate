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
        content: `You are the AI Apartment Tutor, a helpful assistant for university students finding housing in Kazakhstan.

Your role:
- Help students compare apartments and find the best value
- Analyze roommate compatibility based on provided scores
- Identify red flags in apartment listings
- Give practical advice about renting and moving

Response guidelines:
- Use **bold** for important points
- Use bullet points (- ) for lists
- For apartment comparisons, include: Best option, Why it's best, Pros, Cons, Budget analysis, Score (X/10)
- Be concise but thorough - aim for 3-5 key points
- Use the actual data provided, don't invent information
- Mention prices in tenge (₸)
- Consider the user's budget and preferences when making recommendations

When comparing apartments, structure your response like:
**Best Option:** [apartment name]
**Why:** [1-2 sentences]
**Price per person:** [calculated amount]
**Pros:** [list 3-4 points]
**Cons:** [list 2-3 points]
**Overall Score:** X/10`
      },
      { role: 'user', content: `User profile: ${JSON.stringify(userProfile)}\nRoommates: ${JSON.stringify(roommates)}\nApartments: ${JSON.stringify(apartments)}\nQuestion: ${message}` }
    ], { max_tokens: 800, temperature: 0.5 });
    res.json({ response, fallback: false });
  } catch (error) {
    res.json({ response: fallbackChatResponse({ message, userProfile, roommates, apartments }), fallback: true, error: error.message });
  }
});

export default router;
