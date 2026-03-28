// Node: Keyword Filter
// Place this Code node after the Merge (append) node
// Filters 75 posts down to only CX/feedback-relevant ones

const keywords = [
  'nps', 'csat', 'ces', 'net promoter',
  'customer feedback', 'customer satisfaction',
  'feedback tool', 'survey tool', 'churn',
  'customer effort', 'typeform', 'delighted',
  'medallia', 'customer success', 'onboarding survey'
];

return items.filter(item => {
  const title = (item.json.title || '').toLowerCase();
  const body = (item.json.body || '').toLowerCase();
  const text = title + ' ' + body;

  return keywords.some(kw => text.includes(kw));
});