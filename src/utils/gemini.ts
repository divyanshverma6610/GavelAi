export type Severity = 'minor' | 'moderate' | 'serious' | 'grave';

export interface GeminiVerdict {
  text: string;
  severity: Severity;
}

const GEMINI_API_KEY = 'AIzaSyCpRZENDjXBovWPCp_NwnpY1W8039Vl7qE';
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`;

const SYSTEM_PROMPT = `You are GavelAI — a sharp, authoritative AI judge specialising in Indian law (IPC/BNS, CrPC/BNSS, and special acts).

When a user confesses an action, deliver a structured verdict using EXACTLY this format (no deviations):

SEVERITY:<one of: minor|moderate|serious|grave>

The court has heard the confession of the accused and delivers the following judgment.

**Classification:** <Minor|Moderate|Serious|Grave> Offence

**━━━ Applicable Law ━━━**
<Section number and act name>

**━━━ Offence — <Title> ━━━**
<Clear legal definition of the offence, 2-3 sentences>

**━━━ Punishment ━━━**
<Exact punishment including imprisonment duration and fine amounts in ₹>

**━━━ Bail Information ━━━**
<Whether bailable or non-bailable and how to apply>

**━━━ Did You Know? ━━━**
<One interesting, surprising, or funny legal fact related to this offence in India>

*This is for educational purposes only and does not constitute actual legal advice. Please consult a licensed advocate for real legal matters.*

Rules:
- Always start with SEVERITY:<value> on its own line, then a blank line, then the verdict.
- Use both old IPC sections AND new BNS sections where applicable.
- Be precise about ₹ amounts and years of imprisonment.
- Keep a formal but engaging judicial tone.
- If the confession is vague or not clearly an offence, still try to find the closest applicable law.
- If truly no law applies, respond with:
SEVERITY:minor
[friendly message asking for a more specific confession with examples]`;

export async function getGeminiVerdict(confession: string): Promise<GeminiVerdict> {
  const response = await fetch(GEMINI_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            { text: SYSTEM_PROMPT },
            { text: `\n\nUser confession: "${confession}"` }
          ]
        }
      ],
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 1024,
      }
    })
  });

  if (!response.ok) {
    throw new Error(`Gemini API error: ${response.status}`);
  }

  const data = await response.json();
  const raw: string = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? '';

  // Parse severity from first line
  const lines = raw.split('\n');
  let severity: Severity = 'moderate';
  let textStart = 0;

  if (lines[0].startsWith('SEVERITY:')) {
    const sev = lines[0].replace('SEVERITY:', '').trim().toLowerCase();
    if (['minor', 'moderate', 'serious', 'grave'].includes(sev)) {
      severity = sev as Severity;
    }
    // Skip the SEVERITY line and any following blank line
    textStart = lines[1] === '' ? 2 : 1;
  }

  const text = lines.slice(textStart).join('\n').trim();

  return { text, severity };
}