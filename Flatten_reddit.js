// Node: Flatten Reddit API response
// Place this Code node after each HTTP Request (Fetch r/SaaS, etc.)
// Extracts the fields we need from Reddit's nested JSON structure

const posts = items[0].json.data.children;

return posts.map(post => ({
  json: {
    id: post.data.id,
    title: post.data.title,
    body: post.data.selftext,
    url: `https://reddit.com${post.data.permalink}`,
    subreddit: post.data.subreddit,
    score: post.data.score,
    created_utc: post.data.created_utc,
    author: post.data.author
  }
}));