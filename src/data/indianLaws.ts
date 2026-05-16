export interface LawEntry {
  keywords: string[];
  section: string;
  title: string;
  description: string;
  punishment: string;
  severity: 'minor' | 'moderate' | 'serious' | 'grave';
  bailInfo: string;
  funFact?: string;
}

export const indianLaws: LawEntry[] = [
  // THEFT & PROPERTY CRIMES
  {
    keywords: ['stole', 'steal', 'theft', 'shoplifting', 'shoplift', 'took without permission', 'pickpocket', 'snatching', 'snatch'],
    section: 'Section 379 IPC (Now Section 303 BNS)',
    title: 'Theft',
    description: 'Whoever, intending to take dishonestly any movable property out of the possession of any person without that person\'s consent, moves that property in order to such taking, is said to commit theft.',
    punishment: 'Imprisonment up to 3 years, or fine, or both.',
    severity: 'moderate',
    bailInfo: 'Bailable offence. You can apply for bail at the police station itself.',
    funFact: 'In India, stealing electricity is also considered theft under Section 135 of the Electricity Act, 2003!'
  },
  {
    keywords: ['candy', 'chocolate', 'sweets', 'toffee', 'small item', 'pen', 'eraser'],
    section: 'Section 379 IPC (Petty Theft)',
    title: 'Petty Theft',
    description: 'Theft of items of small value. While legally still theft, courts often take a lenient view for first-time offenders with items of negligible value.',
    punishment: 'Imprisonment up to 3 years, or fine, or both. However, for petty theft, usually a fine or warning is given.',
    severity: 'minor',
    bailInfo: 'Bailable offence. First-time offenders with petty theft often get away with a warning or small fine.',
    funFact: 'The Supreme Court of India has ruled that petty theft should not lead to harsh imprisonment, especially for first-time offenders.'
  },
  {
    keywords: ['rob', 'robbery', 'robbed', 'loot', 'looted', 'armed robbery', 'dacoity', 'dacoit', 'heist'],
    section: 'Section 392 IPC (Now Section 309 BNS)',
    title: 'Robbery',
    description: 'When theft is accompanied by violence or threat of violence, it becomes robbery. If committed by five or more persons, it\'s classified as Dacoity (Section 395 IPC).',
    punishment: 'Rigorous imprisonment up to 10 years AND fine. If committed on a highway between sunset and sunrise: up to 14 years.',
    severity: 'grave',
    bailInfo: 'Non-bailable offence. Bail can only be granted by a court.',
    funFact: 'Dacoity (gang robbery) was once so common in the Chambal Valley that special police units were created to combat it.'
  },
  // VEHICLE CRIMES
  {
    keywords: ['car', 'vehicle', 'bike', 'motorcycle', 'scooter', 'auto', 'truck', 'bus', 'stole car', 'stole bike', 'carjack'],
    section: 'Section 379/411 IPC (Now Section 303/317 BNS)',
    title: 'Motor Vehicle Theft',
    description: 'Theft of a motor vehicle is treated seriously. Possessing a stolen vehicle also attracts charges under Section 411 IPC (dishonestly receiving stolen property).',
    punishment: 'Imprisonment up to 3 years for theft, additional 3 years for receiving stolen property. In practice, courts often give 1-3 years.',
    severity: 'serious',
    bailInfo: 'Bailable offence, but repeated offenders may face difficulty getting bail.',
    funFact: 'Delhi has historically been called the "car theft capital" of India, with thousands of vehicles stolen annually.'
  },
  // ASSAULT & VIOLENCE
  {
    keywords: ['hit', 'punch', 'slap', 'beat', 'assault', 'attack', 'fight', 'fought', 'kicked', 'hurt someone', 'injured', 'violence'],
    section: 'Section 323/325 IPC (Now Section 115/117 BNS)',
    title: 'Voluntarily Causing Hurt',
    description: 'Whoever causes bodily pain, disease or infirmity to any person is said to voluntarily cause hurt. Grievous hurt includes fractures, permanent disfiguration, etc.',
    punishment: 'Simple hurt: Imprisonment up to 1 year, or fine up to ₹1,000, or both. Grievous hurt: Up to 7 years and fine.',
    severity: 'moderate',
    bailInfo: 'Simple hurt is bailable. Grievous hurt is non-bailable.',
    funFact: 'Under Indian law, even threatening someone with injury can be punishable under Section 506 IPC (Criminal Intimidation).'
  },
  {
    keywords: ['murder', 'killed', 'kill', 'homicide', 'murdered', 'took life', 'stabbed to death'],
    section: 'Section 302 IPC (Now Section 103 BNS)',
    title: 'Murder',
    description: 'Whoever causes death of any person, intending to cause such death, or intending to cause such bodily injury as is likely to cause death, commits murder.',
    punishment: 'Death penalty OR life imprisonment AND fine.',
    severity: 'grave',
    bailInfo: 'Non-bailable offence. Bail is extremely difficult to obtain and only granted in exceptional circumstances by a High Court or Supreme Court.',
    funFact: 'India rarely executes the death penalty. The Supreme Court has ruled it should be given only in the "rarest of rare" cases.'
  },
  // FRAUD & CHEATING
  {
    keywords: ['cheat', 'fraud', 'scam', 'cheated', 'deceive', 'deceived', 'forgery', 'forge', 'fake', 'counterfeit', 'con', 'conned', 'swindle'],
    section: 'Section 420 IPC (Now Section 318 BNS)',
    title: 'Cheating and Dishonestly Inducing Delivery of Property',
    description: 'Whoever cheats and thereby dishonestly induces the person deceived to deliver any property, or to make, alter or destroy any valuable security, commits this offence.',
    punishment: 'Imprisonment up to 7 years AND fine.',
    severity: 'serious',
    bailInfo: 'Non-bailable offence in most cases.',
    funFact: 'Section 420 is so famous in India that "420" has become slang for a fraudster or cheater in everyday Hindi!'
  },
  // DRUG OFFENCES
  {
    keywords: ['drug', 'drugs', 'weed', 'ganja', 'marijuana', 'cannabis', 'cocaine', 'heroin', 'meth', 'opium', 'charas', 'hash', 'hashish', 'smoked weed', 'substance'],
    section: 'NDPS Act, 1985 (Sections 20-29)',
    title: 'Narcotic Drugs and Psychotropic Substances',
    description: 'The NDPS Act governs drug offences in India. Punishment varies based on quantity: Small quantity, commercial quantity, or in-between.',
    punishment: 'Small quantity: Up to 1 year or fine or both. Commercial quantity: 10-20 years rigorous imprisonment AND fine ₹1-2 lakh. In-between: Up to 10 years and fine up to ₹1 lakh.',
    severity: 'serious',
    bailInfo: 'Non-bailable for commercial quantity. Bailable for small quantity in some cases.',
    funFact: 'Bhang (cannabis leaves) is legal in many Indian states and is traditionally consumed during Holi!'
  },
  // DRUNK DRIVING
  {
    keywords: ['drunk driving', 'drunk', 'dui', 'drink and drive', 'driving drunk', 'intoxicated driving', 'alcohol driving'],
    section: 'Section 185 Motor Vehicles Act, 1988',
    title: 'Driving Under the Influence of Alcohol/Drugs',
    description: 'Driving a motor vehicle with blood alcohol content exceeding 30mg per 100ml of blood is an offence.',
    punishment: 'First offence: Imprisonment up to 6 months and/or fine up to ₹10,000. Subsequent offence within 3 years: Imprisonment up to 2 years and/or fine up to ₹15,000.',
    severity: 'moderate',
    bailInfo: 'Bailable offence. But if an accident occurs, additional serious charges may apply.',
    funFact: 'India has one of the strictest blood alcohol limits in the world at 0.03%, compared to 0.08% in the USA and UK.'
  },
  // CYBERCRIME
  {
    keywords: ['hack', 'hacked', 'hacking', 'cyber', 'online fraud', 'phishing', 'identity theft', 'data theft', 'computer crime', 'website hack'],
    section: 'Section 66 IT Act, 2000 (Amended 2008)',
    title: 'Computer Related Offences / Hacking',
    description: 'Whoever with the intent to cause or knowing that it is likely to cause wrongful loss or damage to the public or any person, destroys or deletes or alters any information residing in a computer resource.',
    punishment: 'Imprisonment up to 3 years, or fine up to ₹5 lakh, or both.',
    severity: 'serious',
    bailInfo: 'Bailable offence for basic hacking. Non-bailable for cyber terrorism (Section 66F).',
    funFact: 'India\'s IT Act was one of the first cyber laws in Asia, enacted in 2000!'
  },
  // DEFAMATION
  {
    keywords: ['defame', 'defamation', 'insult', 'insulted', 'slander', 'libel', 'false accusation', 'reputation', 'trolling', 'online abuse'],
    section: 'Section 499/500 IPC (Now Section 356 BNS)',
    title: 'Defamation',
    description: 'Whoever by words either spoken or intended to be read, or by signs or by visible representations, makes or publishes any imputation concerning any person, intending to harm the reputation of such person.',
    punishment: 'Simple imprisonment up to 2 years, or fine, or both.',
    severity: 'minor',
    bailInfo: 'Bailable offence. It is also a compoundable offence (can be settled between parties).',
    funFact: 'India is one of the few democracies where defamation is both a civil AND criminal offence.'
  },
  // BRIBERY
  {
    keywords: ['bribe', 'bribery', 'corruption', 'corrupt', 'gave bribe', 'took bribe', 'under the table', 'kickback'],
    section: 'Prevention of Corruption Act, 1988 (Section 7/8)',
    title: 'Bribery / Corruption',
    description: 'Both giving and receiving bribes is an offence. Public servants demanding or accepting gratification other than legal remuneration is punishable.',
    punishment: 'Minimum 3 years, maximum 7 years imprisonment AND fine. For habitual offenders: minimum 5 years.',
    severity: 'serious',
    bailInfo: 'Non-bailable offence.',
    funFact: 'India ranks 85th out of 180 countries in the Corruption Perceptions Index by Transparency International.'
  },
  // DOMESTIC VIOLENCE
  {
    keywords: ['domestic violence', 'wife beating', 'dowry', 'dowry harassment', 'cruelty to wife', 'marital abuse', 'domestic abuse'],
    section: 'Section 498A IPC / Protection of Women from Domestic Violence Act, 2005',
    title: 'Cruelty by Husband or Relatives / Domestic Violence',
    description: 'Subjecting a woman to cruelty by her husband or his relatives. Includes physical, mental, sexual, verbal, emotional, and economic abuse.',
    punishment: 'Imprisonment up to 3 years AND fine. Dowry death (Section 304B): Minimum 7 years, maximum life imprisonment.',
    severity: 'grave',
    bailInfo: 'Non-bailable and non-compoundable offence.',
    funFact: 'The Domestic Violence Act, 2005 was a landmark law that recognized not just physical but also emotional and economic abuse.'
  },
  // EVE TEASING / SEXUAL HARASSMENT
  {
    keywords: ['eve teasing', 'sexual harassment', 'harass', 'harassment', 'molest', 'molestation', 'grope', 'groping', 'stalk', 'stalking', 'catcalling'],
    section: 'Section 354/354A-D IPC (Now Section 74-78 BNS)',
    title: 'Sexual Harassment / Assault on Woman',
    description: 'Includes assault or criminal force to woman with intent to outrage her modesty, sexual harassment, voyeurism, stalking, and disrobing.',
    punishment: 'Sexual harassment: Up to 3 years and fine. Stalking: Up to 3 years (first offence), up to 5 years (repeat). Voyeurism: Up to 3 years (first), up to 7 years (repeat).',
    severity: 'grave',
    bailInfo: 'Non-bailable in most cases.',
    funFact: 'After the 2012 Delhi case, India overhauled its sexual offence laws through the Criminal Law (Amendment) Act, 2013.'
  },
  // KIDNAPPING
  {
    keywords: ['kidnap', 'kidnapped', 'kidnapping', 'abduct', 'abduction', 'ransom', 'hostage'],
    section: 'Section 363/364 IPC (Now Section 137/138 BNS)',
    title: 'Kidnapping / Abduction',
    description: 'Taking or enticing any person under the age of 16 (male) or 18 (female) out of the keeping of the lawful guardian. Abduction involves compelling by force or deceitful means.',
    punishment: 'Simple kidnapping: Up to 7 years and fine. Kidnapping for ransom (Section 364A): Death penalty or life imprisonment.',
    severity: 'grave',
    bailInfo: 'Non-bailable offence.',
    funFact: 'Under Indian law, kidnapping can only be of a minor. Taking an adult by force is classified as "Abduction".'
  },
  // TRESPASSING
  {
    keywords: ['trespass', 'trespassing', 'broke into', 'break in', 'entered house', 'entered property', 'illegal entry', 'burglary', 'burglar'],
    section: 'Section 441/449 IPC (Now Section 329/333 BNS)',
    title: 'Criminal Trespass / House-breaking',
    description: 'Entering into or remaining in any property in possession of another person with intent to commit an offence, or to intimidate, insult or annoy.',
    punishment: 'Simple trespass: Up to 3 months or fine up to ₹500. House-breaking: Up to 2 years and fine. House-breaking by night: Up to 3 years and fine.',
    severity: 'moderate',
    bailInfo: 'Bailable for simple trespass. Non-bailable for house-breaking with intent to commit offence.',
    funFact: 'Under Indian law, even refusing to leave someone\'s property after being asked to do so constitutes criminal trespass!'
  },
  // SPEEDING / TRAFFIC
  {
    keywords: ['speeding', 'over speed', 'traffic violation', 'red light', 'signal jump', 'rash driving', 'reckless driving', 'no helmet', 'no seatbelt'],
    section: 'Motor Vehicles Act, 1988 (Various Sections)',
    title: 'Traffic Violations',
    description: 'Various traffic violations including speeding, jumping red lights, rash and negligent driving, not wearing helmet/seatbelt.',
    punishment: 'Speeding: Fine ₹1,000-₹2,000. Rash driving: ₹1,000-₹5,000. No helmet: ₹1,000. No seatbelt: ₹1,000. Repeat offences attract higher penalties.',
    severity: 'minor',
    bailInfo: 'Generally compoundable offences (can be settled by paying fine). Rash driving causing death attracts serious charges.',
    funFact: 'The Motor Vehicles Amendment Act, 2019 increased traffic fines by up to 10 times the previous amounts!'
  },
  // TAX EVASION
  {
    keywords: ['tax evasion', 'tax fraud', 'black money', 'no tax', 'income tax', 'gst fraud', 'tax cheat', 'undeclared income'],
    section: 'Income Tax Act, 1961 (Section 276C) / GST Act',
    title: 'Tax Evasion',
    description: 'Willful attempt to evade tax, making false statements in verification, or concealing income is a criminal offence.',
    punishment: 'Rigorous imprisonment from 6 months to 7 years AND fine. For amounts exceeding ₹25 lakh: minimum 6 months.',
    severity: 'serious',
    bailInfo: 'Non-bailable for large amounts. Bailable for smaller amounts.',
    funFact: 'Only about 7% of India\'s population files income tax returns, one of the lowest rates in the world!'
  },
  // ARSON
  {
    keywords: ['fire', 'arson', 'burn', 'burned', 'set fire', 'burning', 'burnt property'],
    section: 'Section 435/436 IPC (Now Section 326/327 BNS)',
    title: 'Mischief by Fire or Explosive Substance',
    description: 'Committing mischief by fire or explosive substance with intent to cause destruction of any property.',
    punishment: 'Simple mischief by fire: Up to 7 years and fine. If intended to destroy house/building: Up to 10 years to life imprisonment and fine.',
    severity: 'grave',
    bailInfo: 'Non-bailable offence.',
    funFact: 'Under Indian law, even burning your own insured property with fraudulent intent is a criminal offence!'
  },
  // CHEQUE BOUNCE
  {
    keywords: ['cheque bounce', 'check bounce', 'bounced cheque', 'dishonoured cheque', 'bad cheque'],
    section: 'Section 138 Negotiable Instruments Act, 1881',
    title: 'Dishonour of Cheque',
    description: 'When a cheque issued for discharge of debt or liability is returned unpaid due to insufficient funds.',
    punishment: 'Imprisonment up to 2 years, or fine up to twice the cheque amount, or both.',
    severity: 'moderate',
    bailInfo: 'Bailable offence. The complainant must give 30 days notice before filing the case.',
    funFact: 'Cheque bounce cases constitute over 30% of all pending criminal cases in Indian courts!'
  },
  // SEDITION
  {
    keywords: ['sedition', 'anti national', 'anti-national', 'against government', 'overthrow government', 'treason'],
    section: 'Section 124A IPC (Now Section 152 BNS)',
    title: 'Sedition',
    description: 'Whoever by words, either spoken or written, or by signs, or by visible representation, brings or attempts to bring into hatred or contempt the Government established by law.',
    punishment: 'Life imprisonment and fine, OR imprisonment up to 3 years and fine.',
    severity: 'grave',
    bailInfo: 'Non-bailable offence. Passport may be seized.',
    funFact: 'The sedition law was originally introduced by the British in 1870 and was used against Mahatma Gandhi and Bal Gangadhar Tilak!'
  },
  // NOISE POLLUTION
  {
    keywords: ['loud music', 'noise', 'noise pollution', 'loudspeaker', 'loud party', 'disturbing peace', 'nuisance'],
    section: 'Noise Pollution (Regulation and Control) Rules, 2000 / Section 290 IPC',
    title: 'Public Nuisance / Noise Pollution',
    description: 'Using loudspeakers or making excessive noise beyond permissible limits, especially during night hours (10 PM to 6 AM).',
    punishment: 'Fine up to ₹5,000. Equipment can be seized. Repeat offenders may face imprisonment up to 3 months.',
    severity: 'minor',
    bailInfo: 'Bailable and compoundable offence.',
    funFact: 'The Supreme Court has ruled that playing music loudly at night violates the fundamental right to sleep of other citizens!'
  },
  // ANIMAL CRUELTY
  {
    keywords: ['animal cruelty', 'animal abuse', 'hurt animal', 'killed animal', 'killed dog', 'killed cat', 'hit animal', 'tortured animal', 'poisoned animal'],
    section: 'Prevention of Cruelty to Animals Act, 1960 / Section 428-429 IPC',
    title: 'Cruelty to Animals',
    description: 'Treating animals cruelly including beating, overloading, torturing, or killing them unnecessarily.',
    punishment: 'First offence: Fine ₹10-₹50. Subsequent offence: Fine ₹25-₹100 or imprisonment up to 3 months or both. Killing valuable animals: Up to 5 years imprisonment.',
    severity: 'moderate',
    bailInfo: 'Bailable offence.',
    funFact: 'India was the first country in Asia to ban testing of cosmetics on animals (2014)!'
  },
  // CHEATING IN EXAMS
  {
    keywords: ['cheating in exam', 'exam cheat', 'copied', 'copying', 'paper leak', 'exam fraud', 'fake degree', 'fake certificate'],
    section: 'Public Examinations (Prevention of Unfair Means) Act, 2024',
    title: 'Cheating in Public Examinations',
    description: 'Using unfair means in public examinations including copying, impersonation, paper leaks, and unauthorized use of electronic devices.',
    punishment: 'Imprisonment from 3 to 5 years AND fine up to ₹10 lakh. For organized paper leak rackets: Up to 10 years.',
    severity: 'serious',
    bailInfo: 'Non-bailable for organized crime. Bailable for individual cheating.',
    funFact: 'This is a brand new law passed in 2024 after several high-profile paper leak scandals in competitive exams!'
  },
];

export function findRelevantLaw(input: string): LawEntry | null {
  const normalizedInput = input.toLowerCase().trim();
  
  let bestMatch: LawEntry | null = null;
  let bestScore = 0;

  for (const law of indianLaws) {
    let score = 0;
    for (const keyword of law.keywords) {
      if (normalizedInput.includes(keyword.toLowerCase())) {
        score += keyword.length; // longer keyword matches are more specific
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = law;
    }
  }

  return bestMatch;
}

export function generateVerdict(law: LawEntry, _confession: string): string {
  const severityLabels = {
    minor: 'Minor Offence',
    moderate: 'Moderate Offence', 
    serious: 'Serious Offence',
    grave: 'Grave Offence'
  };

  const judgeIntros = [
    "The court has heard the confession of the accused and delivers the following judgment.",
    "After taking cognizance of the confession placed on record, the court orders as follows.",
    "The accused has made a voluntary statement. The court now pronounces its verdict.",
    "Having carefully considered the admission of the accused, this court finds as follows.",
    "The confession has been duly recorded. The court proceeds to deliver judgment."
  ];

  const randomIntro = judgeIntros[Math.floor(Math.random() * judgeIntros.length)];

  let verdict = `${randomIntro}\n\n`;
  verdict += `**Classification:** ${severityLabels[law.severity]}\n\n`;
  verdict += `**━━━ Applicable Law ━━━**\n${law.section}\n\n`;
  verdict += `**━━━ Offence — ${law.title} ━━━**\n${law.description}\n\n`;
  verdict += `**━━━ Punishment ━━━**\n${law.punishment}\n\n`;
  verdict += `**━━━ Bail Information ━━━**\n${law.bailInfo}\n\n`;
  
  if (law.funFact) {
    verdict += `**━━━ Did You Know? ━━━**\n${law.funFact}\n\n`;
  }

  verdict += `\n*This is for educational purposes only and does not constitute actual legal advice. Please consult a licensed advocate for real legal matters.*`;

  return verdict;
}

export function generateDefaultResponse(): string {
  const responses = [
    "I wasn't able to identify a specific offence from your statement.\n\nCould you describe a more specific action? For example:\n\n• \"I stole a phone from a shop\"\n• \"I got into a fight and hit someone\"\n• \"I was caught drunk driving\"\n• \"I cheated in my exam\"\n\nThe more specific your confession, the more accurate my judgment will be.",
    "Your statement is a bit too vague for me to render a proper judgment.\n\nTry confessing a specific act, such as:\n\n• \"I broke into someone's house\"\n• \"I committed fraud\"\n• \"I was caught with drugs\"\n• \"I defamed someone online\"\n\nI'll look up the exact IPC/BNS section and punishment for you.",
  ];
  return responses[Math.floor(Math.random() * responses.length)];
}
