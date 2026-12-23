export interface QuizOption {
  value: string;
  label: string;
  description?: string;
}

export interface QuizQuestionData {
  id: string;
  title: string;
  description?: string;
  options: QuizOption[];
  multiSelect?: boolean;
}

export interface QuizAnswer {
  questionId: string;
  value: string | string[];
}

export const quizQuestions: QuizQuestionData[] = [
  {
    id: 'budget',
    title: 'What is your budget range?',
    description: 'Maximum total with taxes and fees. Lower prices are included.',
    options: [
      { value: 'under-20k', label: 'Under $20,000', description: 'Best value segment' },
      { value: '20k-30k', label: '$20,000 - $30,000', description: 'Sweet spot for reliability' },
      { value: '30k-40k', label: '$30,000 - $40,000', description: 'More features and power' },
      { value: '40k-plus', label: '$40,000+', description: 'Premium options' },
    ],
  },
  {
    id: 'condition',
    title: 'New or used?',
    options: [
      { value: 'new', label: 'New', description: 'Full warranty, latest features' },
      { value: 'used', label: 'Used (1-3 years)', description: 'Better value, some warranty' },
      { value: 'older-used', label: 'Older Used (4+ years)', description: 'Maximum savings' },
      { value: 'open', label: 'Open to both', description: 'Show me the best deals' },
    ],
  },
  {
    id: 'driving',
    title: 'What type of driving do you do most?',
    options: [
      { value: 'city', label: 'City driving', description: 'Short trips, stop-and-go traffic' },
      { value: 'highway', label: 'Highway commuting', description: 'Long distances, cruising' },
      { value: 'mixed', label: 'Mixed usage', description: 'Balanced city and highway' },
    ],
  },
  {
    id: 'winter',
    title: 'How important is winter driving capability?',
    options: [
      { value: 'critical', label: 'Critical', description: 'Heavy snow, rural roads' },
      { value: 'important', label: 'Important', description: 'Some snow, plowed roads' },
      { value: 'nice-to-have', label: 'Nice to have', description: 'Occasional light snow' },
      { value: 'not-needed', label: 'Not needed', description: 'Mild winters' },
    ],
  },
  {
    id: 'passengers',
    title: 'Who will be riding with you?',
    description: 'Select all that apply',
    multiSelect: true,
    options: [
      { value: 'solo', label: 'Mostly solo' },
      { value: 'partner', label: 'Partner/spouse' },
      { value: 'kids', label: 'Kids (car seats needed)' },
      { value: 'teens', label: 'Teenagers' },
      { value: 'pets', label: 'Pets' },
      { value: 'elderly', label: 'Elderly passengers' },
    ],
  },
  {
    id: 'tech',
    title: 'Tech preference?',
    options: [
      { value: 'high-tech', label: 'Give me all the tech', description: 'Big screens, smart features, connected' },
      { value: 'balanced', label: 'Balanced', description: 'Useful tech without complexity' },
      { value: 'simple', label: 'Keep it simple', description: 'Reliable basics, fewer screens' },
    ],
  },
  {
    id: 'ownership-length',
    title: 'How long do you typically keep a car?',
    options: [
      { value: '1-2', label: '1-2 years', description: 'Lease or trade often' },
      { value: '3-5', label: '3-5 years', description: 'Standard ownership' },
      { value: '6-10', label: '6-10 years', description: 'Long-term ownership' },
      { value: '10-plus', label: '10+ years', description: 'Drive it into the ground' },
    ],
  },
  {
    id: 'risk',
    title: 'Risk tolerance for reliability?',
    options: [
      { value: 'low', label: 'Low risk only', description: 'Proven reliable brands only' },
      { value: 'medium', label: 'Some risk okay', description: 'Open to newer models' },
      { value: 'high', label: 'High risk acceptable', description: 'Will try anything interesting' },
    ],
  },
  {
    id: 'parking',
    title: 'What is your parking situation?',
    options: [
      { value: 'garage', label: 'Private garage', description: 'Protected, easy charging' },
      { value: 'driveway', label: 'Driveway', description: 'Outdoor but private' },
      { value: 'street', label: 'Street parking', description: 'Public, variable spots' },
      { value: 'condo', label: 'Condo/underground', description: 'May have size limits' },
    ],
  },
  {
    id: 'fuel',
    title: 'Fuel preference?',
    options: [
      { value: 'gas', label: 'Gasoline', description: 'Traditional, widely available' },
      { value: 'hybrid', label: 'Hybrid', description: 'Best of both worlds' },
      { value: 'phev', label: 'Plug-in Hybrid', description: 'Short EV range + gas backup' },
      { value: 'ev', label: 'Full Electric', description: 'Zero emissions, home charging needed' },
      { value: 'open', label: 'Open to all', description: 'Whatever fits best' },
    ],
  },
];

// Fictional listings and scores for a decision-support demo. The budget
// ceiling is a hard limit. Other preferences shape the five visible pillars.
const inventory = [
  { name: '2018 Honda Fit', price: 15700, condition: 'older-used', drive: 'city', fuel: 'gas', room: 2, snow: false, tech: 'simple', reliability: 84, resale: 79, flag: 'Check highway noise on a test drive.' },
  { name: '2017 Toyota Prius', price: 18200, condition: 'older-used', drive: 'mixed', fuel: 'hybrid', room: 2, snow: false, tech: 'balanced', reliability: 83, resale: 80, flag: 'Ask for a hybrid battery health report.' },
  { name: '2018 Subaru Forester', price: 19500, condition: 'older-used', drive: 'highway', fuel: 'gas', room: 3, snow: true, tech: 'simple', reliability: 78, resale: 76, flag: 'Allow for fuel use on short trips.' },
  { name: '2024 Honda Civic', price: 24800, condition: 'used', drive: 'city', fuel: 'gas', room: 1, snow: false, tech: 'balanced', reliability: 92, resale: 88, flag: 'Try your usual luggage in the smaller trunk.' },
  { name: '2024 Mazda CX-5', price: 28500, condition: 'used', drive: 'mixed', fuel: 'gas', room: 3, snow: true, tech: 'balanced', reliability: 88, resale: 85, flag: 'Check fuel costs for stop-and-go driving.' },
  { name: '2023 Toyota Corolla Hybrid', price: 25700, condition: 'used', drive: 'city', fuel: 'hybrid', room: 1, snow: false, tech: 'balanced', reliability: 90, resale: 86, flag: 'Try the rear seats with your usual passengers.' },
  { name: '2024 Toyota Camry Hybrid', price: 29700, condition: 'used', drive: 'highway', fuel: 'hybrid', room: 2, snow: false, tech: 'balanced', reliability: 95, resale: 90, flag: 'Check whether a sedan suits your cargo needs.' },
  { name: '2026 Nissan Leaf', price: 38200, condition: 'new', drive: 'city', fuel: 'ev', room: 2, snow: false, tech: 'high-tech', reliability: 80, resale: 74, flag: 'Confirm charging access and winter range.' },
  { name: '2026 Toyota RAV4 Hybrid', price: 39800, condition: 'new', drive: 'mixed', fuel: 'hybrid', room: 3, snow: true, tech: 'high-tech', reliability: 91, resale: 93, flag: 'Check how much the higher purchase price offsets fuel savings.' },
  { name: '2026 Mitsubishi Outlander PHEV', price: 47800, condition: 'new', drive: 'highway', fuel: 'phev', room: 3, snow: true, tech: 'high-tech', reliability: 82, resale: 78, flag: 'Check charging access and third-row space.' },
];

export function calculateResults(answers: QuizAnswer[]) {
  const selected = new Map(answers.map(a => [a.questionId, a.value]));
  const match = (key: string, value: string) => {
    const input = selected.get(key);
    return Array.isArray(input) ? input.includes(value) : input === value;
  };
  const limit = match('budget', 'under-20k') ? 19999 : match('budget', '20k-30k') ? 30000 :
    match('budget', '30k-40k') ? 40000 : Infinity;
  const family = ['kids', 'teens', 'pets', 'elderly'].some(person => match('passengers', person));
  const tight = match('parking','street') || match('parking','condo');
  const longTerm = match('ownership-length','6-10') || match('ownership-length','10-plus');
  const shortTerm = match('ownership-length','1-2');
  const winter = match('winter','critical') ? 68 : match('winter','important') ? 14 : match('winter','nice-to-have') ? 5 : 0;
  const clamp = (n: number) => Math.max(0, Math.min(100, Math.round(n)));

  return inventory.filter(car => car.price <= limit).map(car => {
    const wanted = (key: string, value: string) => !selected.has(key) || match(key, 'open') || match(key, value);
    const conditionOK = wanted('condition', car.condition);
    const fuelOK = wanted('fuel', car.fuel);
    const sizeOK = family ? car.room === 3 : car.room <= 2;
    const roadOK = match('driving', car.drive);
    const runningCost = car.fuel === 'gas' ? (car.room === 3 ? 10 : 5) : 0;
    const needsCharge = car.fuel === 'ev' || car.fuel === 'phev';
    const risks = [car.flag];
    if (!roadOK) risks.push('A different driving pattern suits this sample best.');
    if (!conditionOK) risks.push('The age differs from your preference.');
    if (!fuelOK) risks.push('Different powertrain than requested.');
    if (winter >= 14 && !car.snow) risks.push('Review winter traction for your routes.');
    if (family && !sizeOK) risks.push('Check passenger and cargo space.');
    if (tight && needsCharge) risks.push('Verify a charging spot before choosing this option.');
    const pillars = [
      { name: 'Financial reality', score: clamp(98 - runningCost - (conditionOK ? 0 : 23) - (car.price > limit * 0.95 ? 9 : 0)),
        description: '$' + car.price.toLocaleString('en-CA') + ' sample total. Includes a fuel allowance in the score.' },
      { name: 'Reliability', score: clamp(car.reliability - (95 - car.reliability) * ((match('risk','low') ? 0.8 : match('risk','medium') ? 0.3 : 0) + (longTerm ? 0.6 : 0))),
        description: 'A longer ownership period or lower risk tolerance increases the penalty for uncertainty.' },
      { name: 'Lifestyle fit', score: clamp(94 - (sizeOK ? 0 : family ? (car.room === 1 ? 53 : 38) : 8) - (tight && car.room === 3 ? 10 : 0) - (wanted('tech',car.tech) ? 0 : 12)),
        description: [car.room === 3 ? 'Roomier SUV' : 'Smaller footprint', car.tech + ' controls', car.condition.replace('-', ' ')].join(' · ') },
      { name: 'Usage fit', score: clamp((roadOK ? 98 : 78) - (fuelOK ? 0 : 45) - (car.snow ? 0 : winter) - (needsCharge && tight ? 12 : 0)),
        description: car.drive + ' driving · ' + car.fuel.toUpperCase() + (car.snow ? ' · winter-oriented setup' : '') },
      { name: 'Resale strength', score: clamp(car.resale - (shortTerm ? (95 - car.resale) * 0.6 : 0)),
        description: 'An early trade makes lower estimated resale value more important.' }
    ];
    const crunchScore = Math.round(pillars.reduce((sum,p) => sum + p.score, 0) / pillars.length);
    return {
      name: car.name, price: car.price, crunchScore, pillars, redFlags: risks,
      whyItFits: (roadOK ? 'Suited to your ' + car.drive + ' trips.' : 'Best suited to ' + car.drive + ' trips.') +
        (family && sizeOK ? ' Extra room for passengers or gear.' : tight && car.room === 1 ? ' Smaller footprint for tighter parking.' : '') +
        (winter && car.snow ? ' The sample configuration also prioritizes winter driving.' : ''),
      fit: crunchScore >= 85 ? 'Strong fit' : crunchScore >= 75 ? 'Possible fit' : 'Review trade-offs'
    };
  }).sort((a,b) => b.crunchScore - a.crunchScore || a.price - b.price).slice(0,3);
}
