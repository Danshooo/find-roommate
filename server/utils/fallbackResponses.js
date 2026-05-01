function normalize(text = '') {
  return String(text).toLowerCase();
}

export function fallbackMatchExplanation(roommateProfile, scoreResult) {
  return `${roommateProfile.name} has ${scoreResult.total}/100 compatibility. Main strengths: ${scoreResult.strengths?.slice(0, 2).join(' ')} Main risks: ${scoreResult.risks?.slice(0, 2).join(' ') || 'No major risks found.'}`;
}

export function fallbackApartmentAnalysis(form = {}, userProfile = {}) {
  const price = Number(form.price || 0);
  const rooms = Number(form.rooms || 1);
  const text = normalize(`${form.listingText || ''} ${form.address || ''}`);
  const redFlags = [];
  const pros = [];
  const cons = [];

  if (text.includes('prepayment') || text.includes('предоплата') || text.includes('срочно') || text.includes('urgent')) {
    redFlags.push('Listing uses urgent/prepayment language. Verify owner and contract first.');
  }
  if (text.includes('no contract') || text.includes('без договора')) redFlags.push('No contract is mentioned. This is risky.');
  if (text.includes('deposit') || text.includes('депозит')) cons.push('Deposit is mentioned, so confirm refund rules.');
  if (rooms >= 2) pros.push('Room count is suitable for sharing.');
  if (price && userProfile.budgetMax && price / Math.max(rooms, 1) <= userProfile.budgetMax) pros.push('Estimated price per person fits the profile budget.');
  if (text.includes(normalize(userProfile.preferredArea))) pros.push('The listing appears to match the preferred area.');
  if (!form.address || String(form.address).length < 6) cons.push('Address is not detailed enough.');
  if (!form.listingText || String(form.listingText).length < 45) cons.push('Description is short, so confidence is limited.');

  const score = Math.max(25, Math.min(95, 72 + pros.length * 7 - cons.length * 6 - redFlags.length * 18));
  return {
    score,
    price,
    address: form.address || 'Unknown',
    rooms,
    deposit: text.includes('deposit') || text.includes('депозит') ? 'Mentioned' : 'Unknown',
    redFlags,
    pros,
    cons,
    bestFor: rooms >= 3 ? 'three roommates' : rooms === 2 ? 'two roommates' : 'solo',
    estimatedPricePerPerson: price ? Math.round(price / Math.max(rooms, 1)) : 0,
    recommendation: score >= 80 ? 'Strong option, but still verify documents and owner identity.' : score >= 60 ? 'Possible option. Ask clarifying questions before any payment.' : 'Not recommended until more reliable details are provided.'
  };
}

export function fallbackChatResponse({ message = '', userProfile = {}, roommates = [], apartments = [] } = {}) {
  const q = normalize(message);

  if (q.includes('compare') || q.includes('сравни')) {
    return 'To compare roommates, I would check six things: budget overlap, cleanliness, sleep schedule, lifestyle, smoking preference, and shared interests. Open the Match page for exact scores, then ask both people about rent split, guests, and cleaning rules.';
  }

  if (q.includes('quiet') || q.includes('тих') || q.includes('спокой')) {
    const quiet = roommates.filter((r) => r.lifestyle === 'quiet' || r.interests?.includes('studying')).slice(0, 3);
    return quiet.length
      ? `Good quiet-style candidates from the demo data: ${quiet.map((r) => `${r.name} (${r.budgetMin?.toLocaleString?.() || r.budget}–${r.budgetMax?.toLocaleString?.() || ''} ₸)`).join(', ')}. Check sleep schedule too, because quiet lifestyle does not always mean early sleep.`
      : 'I do not have enough roommate data to find a clearly quiet candidate. Add more profiles or describe your ideal roommate.';
  }

  if (q.includes('apartment') || q.includes('flat') || q.includes('квар')) {
    const best = [...apartments].sort((a, b) => b.score - a.score)[0];
    if (!best) return 'I do not have apartment data yet. Paste a listing into Apartment Analyzer first.';
    return `Based on demo apartment scores, the strongest option is ${best.title} with ${best.score}/100. Before choosing it, verify exact address, contract, deposit rules, owner identity, and whether utilities are included.`;
  }

  if (q.includes('suspicious') || q.includes('scam') || q.includes('подозр')) {
    return 'A listing can be suspicious if it asks for prepayment before viewing, has unclear address, unusually low price, no contract, stolen photos, or refuses video call. Never send deposit before verifying documents and seeing the apartment.';
  }

  if (q.includes('best') || q.includes('лучший') || q.includes('кім')) {
    return 'For the best roommate, use the Match page score first, then check the risks manually. A high score is not enough: ask about cleaning schedule, guests, sleep time, smoking, rent split, and conflict rules before moving together.';
  }

  return `I can help with roommate choice, apartment risk analysis, moving questions, or budget planning. Your current preferred area is ${userProfile.preferredArea || 'not set'}, and your budget range is ${userProfile.budgetMin || '?'}–${userProfile.budgetMax || '?'} ₸.`;
}
