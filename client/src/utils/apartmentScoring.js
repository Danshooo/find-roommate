export function analyzeApartmentLocally({ listingText = '', price = 0, rooms = 1, address = '' }, userProfile = {}) {
  const text = `${listingText} ${address}`.toLowerCase();
  const redFlags = [];
  const pros = [];
  const cons = [];

  if (text.includes('urgent') || text.includes('prepayment') || text.includes('no contract')) redFlags.push('Listing asks for urgent payment or has unclear contract terms.');
  if (!address || address.length < 8) redFlags.push('Address is not clear enough.');
  if (price && userProfile.budgetMax && price / Math.max(1, rooms) <= userProfile.budgetMax) pros.push('Estimated price per person fits your budget.');
  if (rooms >= 2) pros.push('Enough rooms for roommates.'); else cons.push('One room may be uncomfortable for roommates.');
  if (price > 0 && price < 100000 && rooms >= 2) redFlags.push('Price looks unusually low for this apartment type.');
  if (text.includes(userProfile.preferredArea?.toLowerCase?.() || '')) pros.push('Apartment seems to be in your preferred area.');
  if (!listingText || listingText.length < 40) cons.push('Description is too short to make a confident decision.');

  const score = Math.max(20, Math.min(100, 75 + pros.length * 6 - cons.length * 7 - redFlags.length * 15));
  const estimatedPricePerPerson = price ? Math.round(price / Math.max(1, rooms)) : 0;

  return {
    score,
    price,
    address,
    rooms,
    deposit: text.includes('deposit') ? 'Mentioned in listing' : 'Not mentioned',
    redFlags,
    pros,
    cons,
    bestFor: rooms >= 3 ? 'three roommates' : rooms === 2 ? 'two roommates' : 'solo',
    estimatedPricePerPerson,
    recommendation: score >= 80 ? 'Strong option for a student demo profile.' : score >= 60 ? 'Possible option, but check risks first.' : 'Not recommended without more verification.'
  };
}
