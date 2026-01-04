// YouTube Search API utility

/**
 * Search YouTube videos using the Data API v3
 * @param {string} query - The search query
 * @param {string} apiKey - Your YouTube Data API key
 * @param {number} maxResults - Number of results to return (default 5)
 * @returns {Promise<Object>} - The API response JSON
 */
export async function searchYouTube(query, apiKey, maxResults = 5) {
  const endpoint = `https://youtube.googleapis.com/youtube/v3/search?part=snippet&maxResults=${maxResults}&q=${encodeURIComponent(query)}&type=video&key=${apiKey}`;
  const response = await fetch(endpoint);
  if (!response.ok) {
    throw new Error(`YouTube API error: ${response.status} ${response.statusText}`);
  }
  return response.json();
}
