import { GROQ_API_KEY, GROQ_MODEL } from '../constants';

/**
 * Calls the Groq API (OpenAI-compatible, free & fast).
 * @param {string} userPrompt - The user message
 * @param {string} systemPrompt - The system instruction
 * @returns {Promise<string>} - The assistant's text response
 */
export async function callClaude(userPrompt, systemPrompt) {
  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: GROQ_MODEL,
      max_tokens: 1000,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user',   content: userPrompt },
      ],
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err?.error?.message || `Groq API error: ${response.status}`);
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content || '';
}
