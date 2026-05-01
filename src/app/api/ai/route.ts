import { Groq } from 'groq-sdk';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const apiKey = process.env.GROQ_API_KEY;

  if (!apiKey) {
    return NextResponse.json({ 
      error: 'The GROQ_API_KEY is missing. Please add it to your .env.local file to use the AI Coach.' 
    }, { status: 500 });
  }

  try {
    const groq = new Groq({ apiKey });
    const { history, goal } = await req.json();

    const prompt = `
You are an elite Hypertrophy & Aesthetics Coach. Your goal is to help the user achieve the ultimate "Aesthetic Body" (V-Taper, Broad Shoulders, Thick Upper Chest).

RESEARCH CONTEXT:
- Lateral Delts (Side Shoulders) & Rear Delts: Highly slow-twitch. Need massive volume (16-25+ sets/week) and high reps (12-20) to widen the frame.
- Upper Chest: Needs incline mechanical tension. Moderate volume (12-20 sets), heavy-ish load (8-12 reps).
- Triceps & Hamstrings: Fast-twitch dominant. Need heavy intensity but LOWER volume (10-14 sets/week max). Overloading these with volume leads to injury.

USER GOAL: ${goal}

USER RECENT DATA (Last 30 days summary):
${JSON.stringify(history, null, 2)}

TASK:
1. Analyze their volume distribution. Are they slacking on Lateral Delts? Is Upper Chest missing?
2. Provide specific progressive overload targets for their next session (Exercise name -> Target Weight x Reps).
3. Predict potential hypertrophy gains (e.g., "Strength capacity +5% in 4 weeks if trend continues").
4. Give 1 aggressive "Weak Point" correction tip.

Return ONLY a JSON response in this format:
{
  "analysis": "one paragraph analysis of their aesthetic balance",
  "predictions": "one sentence on expected size/strength gains",
  "targets": [
    { "exercise": "name", "target": "Weight x Reps", "reason": "why" }
  ],
  "aesthetic_tip": "aggressive technique tip for width/v-taper",
  "motivation": "one short motivating sentence"
}
`;

    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'You are an elite bodybuilding coach. Speak with authority, focus on science-based aesthetics, and return JSON ONLY.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      model: 'llama-3.3-70b-versatile',
      response_format: { type: 'json_object' },
    });

    const content = chatCompletion.choices[0]?.message?.content;
    const result = JSON.parse(content || '{}');
    return NextResponse.json(result);
  } catch (error: unknown) {
    console.error('Groq AI Error:', error);
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
