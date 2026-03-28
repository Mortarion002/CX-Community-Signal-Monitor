// Node: Parse LLM Output
// Place this Code node after the Basic LLM Chain node
// Parses GPT's JSON response and structures it for Notion output

return items.map(item => {
  const raw = item.json.text || item.json.output || '';
  const cleaned = raw.replace(/```json|```/g, '').trim();

  let parsed;
  try {
    parsed = JSON.parse(cleaned);
  } catch (e) {
    parsed = { error: 'parse failed', raw: raw };
  }

  return {
    json: {
      title: parsed.title || 'No title',
      subreddit: parsed.subreddit || '',
      url: parsed.url || null,
      pain_point: parsed.pain_point || '',
      intent: parsed.intent || '',
      urgency: parsed.urgency || '',
      tool_mentioned: parsed.tool_mentioned || '',
      elvan_angle: parsed.elvan_angle || '',
      score: parsed.score || 0
    }
  };
});