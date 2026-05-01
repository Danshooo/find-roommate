# Find Roommate

Find Roommate is an AI-powered web platform for students to find compatible roommates and suitable apartments.

This project is designed as a university final project demo. It is not a production startup, but it has a realistic architecture, polished UI, mock data, AI backend routes, and a smooth live demo flow.

## Problem

First-year students often struggle to choose a roommate and apartment. They may not know what questions to ask, how to compare lifestyle preferences, or how to detect risky apartment listings.

## Solution

Find Roommate helps students:

- create a housing preference profile;
- compare roommate candidates with a compatibility score;
- understand match strengths and risks;
- analyze apartment listing text;
- view apartment options on a map;
- ask an AI assistant for practical housing advice.

## Why this is an AI agent, not a static website

The app does not only show fixed cards. It uses user profile data, roommate profiles, apartment data, scoring algorithms, and AI explanations. The assistant can answer questions such as:

- Which roommate is best for me?
- Compare Aigerim and Dias.
- Is this apartment suspicious?
- Which apartment is best for two roommates?
- What should I ask before moving in?

## Main Features

1. Landing page
2. Demo login/register
3. Profile setup
4. Dashboard
5. Smart roommate matching
6. Deterministic compatibility algorithm
7. Groq-powered explanation with fallback logic
8. Match modal
9. Roommate detail page
10. Apartment analyzer
11. Leaflet + OpenStreetMap apartment map
12. AI assistant chat
13. Match chat with icebreaker suggestions
14. Editable profile

## Compatibility Algorithm

The score is out of 100:

- Budget overlap: 20 points
- Cleanliness compatibility: 20 points
- Sleep schedule compatibility: 15 points
- Lifestyle compatibility: 15 points
- Smoking compatibility: 15 points
- Shared interests: 15 points

Labels:

- 85–100: Excellent Match
- 70–84: Good Match
- 50–69: Possible Match
- below 50: Weak Match

## Tech Stack

Frontend:

- React + Vite
- Tailwind CSS
- React Router
- Zustand
- Leaflet + OpenStreetMap

Backend:

- Node.js
- Express
- Groq API
- dotenv

Database:

- Mock JSON data for demo
- Structure can later be migrated to Supabase or Firebase

## Security

The Groq API key is not exposed in the frontend. All AI requests go through the Express backend.

Create a `.env` file inside the `server/` folder:

```env
GROQ_API_KEY=your_key_here
GROQ_MODEL=llama-3.1-8b-instant
PORT=5000
```

## How to Run

From the root folder:

```bash
npm install
npm run install:all
```

Then start both frontend and backend:

```bash
npm run dev
```

Or run separately:

```bash
npm run server
npm run client
```

Open:

```text
http://localhost:5173
```

## Demo Flow

1. Open landing page.
2. Go to profile setup.
3. Save student preferences.
4. Open dashboard.
5. Go to Smart Roommate Matching.
6. Like a strong candidate and show the match modal.
7. Open roommate detail page and explain compatibility.
8. Open apartment analyzer and analyze a sample listing.
9. Open map and filter by preferred area.
10. Open AI assistant and ask: “Which roommate is best for me?”

## Limitations

- The project uses mock data.
- It does not scrape real housing websites.
- Apartment URL analysis is simulated through pasted text.
- Real scraping must respect website Terms of Service.
- Authentication is demo-only.

## Future Improvements

- Add Supabase or Firebase database.
- Add real authentication.
- Add saved matches.
- Add real chat between users.
- Add verified apartment listings.
- Add admin panel.
- Add better map area selection.
- Add notification system.

## Defense Script

Hello, my project is called Find Roommate.

The problem is that many first-year students do not know how to choose a good roommate or a safe apartment. They may have different budgets, sleep schedules, lifestyles, and cleaning habits. Because of this, choosing randomly can create problems later.

My solution is an AI-powered web platform for students. First, the user creates a profile with budget, area, lifestyle, sleep schedule, cleanliness, smoking preference, interests, and bio. Then the system uses this profile to recommend roommates and apartments.

The most important part is the smart roommate matching page. It looks similar to a Tinder-style card interface, but it is not only a simple card system. Each roommate is scored by a compatibility algorithm. The algorithm checks budget overlap, cleanliness, sleep schedule, lifestyle, smoking preference, and shared interests. The result is a score from 0 to 100 with a label such as Excellent Match or Good Match.

After the deterministic score is calculated, the backend sends the profile and score to the Groq AI API. The AI generates a short human-friendly explanation. If the AI API fails, the project still works because I added fallback rule-based explanations.

The apartment analyzer helps users check apartment listings. It can detect pros, cons, red flags, suitability score, best number of roommates, and estimated price per person. For the demo, I do not scrape real websites. If a URL is pasted, the system explains that the demo analyzes pasted text only.

The map page uses Leaflet and OpenStreetMap. It shows mock apartment markers, prices, rooms, score, and area. The user can filter apartments by preferred area.

The AI assistant is another important feature. It uses the current user profile, mock roommates, mock apartments, and compatibility data. It can answer questions like “Which roommate is best for me?”, “Compare Aigerim and Dias”, and “Which apartment is best for two roommates?”

The tech stack is React with Vite for the frontend, Tailwind CSS for styling, React Router for navigation, Zustand for state management, Node.js and Express for the backend, and Groq API for AI responses. The Groq API key is stored in the backend .env file, so it is not exposed in frontend code.

In the future, this project can be improved with real authentication, Supabase or Firebase database, real user chat, verified apartment listings, and better map-based search.

## Important fix notes in upgraded version

### Groq API key location
Create this file:

```bash
server/.env
```

Add:

```env
GROQ_API_KEY=your_real_groq_key_here
GROQ_MODEL=llama-3.1-8b-instant
PORT=5000
```

Never put the API key inside `client/src`. Frontend calls `/api/...`, Vite proxies it to the Express backend, and the backend calls Groq.

### Map fix
The map page includes a Tailwind + Leaflet CSS fix:

```css
.leaflet-container img,
.leaflet-container svg {
  max-width: none !important;
}
```

Without this, Tailwind can break Leaflet tile positioning and the map may look like floating image blocks.

### Krisha.kz link handling
This demo does not scrape Krisha.kz automatically. The Apartment Analyzer has a Krisha-style demo importer and manual text analysis. For a real product, data collection must use an approved API, partnership, or scraping that respects website Terms of Service and robots rules.
