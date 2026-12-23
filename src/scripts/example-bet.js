const MATCHES = 10;

export const legs = [
  { id: 'win', name: 'The team wins', missedIn: [2, 5, 8] },
  { id: 'btts', name: 'Both teams score', missedIn: [3, 6, 9] },
  { id: 'corners', name: 'Over 10.5 corners', missedIn: [4, 7, 8] },
];

export function matchesWhereAllLanded(chosenIds) {
  const chosen = legs.filter(({ id }) => chosenIds.includes(id));
  return Array.from(
    { length: MATCHES },
    (_, i) => chosen.length > 0 && chosen.every(({ missedIn }) => !missedIn.includes(i + 1)),
  );
}

export function describe(chosenIds) {
  if (chosenIds.length === 0) return 'Switch on a leg to start.';
  if (chosenIds.length === 1) return 'matches where this happened';
  return `matches where ${chosenIds.length === 2 ? 'both' : 'all three'} happened`;
}
