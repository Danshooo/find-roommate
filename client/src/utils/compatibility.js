const same = (a, b) => a && b && a === b;

function budgetScore(user, roommate) {
  const overlap = Math.max(0, Math.min(user.budgetMax, roommate.budgetMax) - Math.max(user.budgetMin, roommate.budgetMin));
  const userRange = Math.max(1, user.budgetMax - user.budgetMin);
  return Math.min(20, Math.round((overlap / userRange) * 20));
}

function simpleCompatibility(a, b, exactPoints, closePoints = Math.round(exactPoints / 2)) {
  if (same(a, b)) return exactPoints;
  if (a === 'flexible' || b === 'flexible') return closePoints;
  if ((a === 'balanced' && (b === 'quiet' || b === 'social')) || (b === 'balanced' && (a === 'quiet' || a === 'social'))) return closePoints;
  return 0;
}

function smokingScore(userSmoking, roommateSmoking) {
  if (userSmoking === roommateSmoking) return 15;
  if (userSmoking === 'okay with smoker' || roommateSmoking === 'okay with smoker') return 10;
  if (userSmoking === 'non-smoker' && roommateSmoking === 'smoker') return 0;
  return 5;
}

export function calculateCompatibility(user, roommate) {
  const interests = user.interests || [];
  const sharedInterests = interests.filter((item) => roommate.interests.includes(item));

  const parts = {
    budget: budgetScore(user, roommate),
    cleanliness: simpleCompatibility(user.cleanliness, roommate.cleanliness, 20, 10),
    sleep: simpleCompatibility(user.sleepSchedule, roommate.sleepSchedule, 15, 8),
    lifestyle: simpleCompatibility(user.lifestyle, roommate.lifestyle, 15, 8),
    smoking: smokingScore(user.smoking, roommate.smoking),
    interests: Math.min(15, sharedInterests.length * 4)
  };

  const total = Object.values(parts).reduce((sum, value) => sum + value, 0);
  const label = total >= 85 ? 'Excellent Match' : total >= 70 ? 'Good Match' : total >= 50 ? 'Possible Match' : 'Weak Match';

  const strengths = [];
  const risks = [];
  if (parts.budget >= 15) strengths.push('Their budget fits your range well.'); else risks.push('Budget range may be difficult to align.');
  if (parts.cleanliness >= 15) strengths.push('Cleanliness expectations are compatible.'); else risks.push('Cleaning habits should be discussed clearly.');
  if (parts.sleep >= 10) strengths.push('Sleep schedules are not a major conflict.'); else risks.push('Different sleep schedules may create noise problems.');
  if (parts.lifestyle >= 10) strengths.push('Lifestyle looks compatible.'); else risks.push('Lifestyle difference may affect comfort at home.');
  if (parts.smoking >= 10) strengths.push('Smoking preference is acceptable.'); else risks.push('Smoking preference is a serious mismatch.');
  if (sharedInterests.length > 0) strengths.push(`Shared interests: ${sharedInterests.join(', ')}.`);

  return { total, label, parts, strengths, risks, sharedInterests };
}

export function fallbackMatchExplanation(user, roommate, scoreResult) {
  return `${roommate.name} is a ${scoreResult.label.toLowerCase()} with ${scoreResult.total}/100 compatibility. The strongest points are ${scoreResult.strengths.slice(0, 2).join(' ')} ${scoreResult.risks.length ? 'Before moving together, discuss: ' + scoreResult.risks.slice(0, 2).join(' ') : 'There are no major risks from the available data.'}`;
}
