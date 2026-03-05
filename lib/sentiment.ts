import { MovieData, SentimentAnalysis } from "@/types"

const GROQ_API_KEY = process.env.GROQ_API_KEY

export async function generateSentimentAnalysis(
  movie: MovieData,
): Promise<SentimentAnalysis> {
  if (!GROQ_API_KEY) {
    throw new Error("GROQ_API_KEY is not configured in environment variables.")
  }

  const prompt = `You are a film analyst. Analyze the audience sentiment for the following movie based on your knowledge of its critical and public reception.

Movie Details:
- Title: ${movie.Title} (${movie.Year})
- Director: ${movie.Director}
- Actors: ${movie.Actors}
- Genre: ${movie.Genre}
- IMDb Rating: ${movie.imdbRating}/10 (${movie.imdbVotes} votes)
- Metascore: ${movie.Metascore}
- Plot: ${movie.Plot}
- Awards: ${movie.Awards}

Respond with ONLY a JSON object, no markdown, no extra text:
{
  "summary": "2-3 sentence summary of how audiences received this film",
  "sentiment": "positive",
  "sentimentScore": 85,
  "highlights": ["thing 1", "thing 2", "thing 3"],
  "criticisms": ["criticism 1", "criticism 2"],
  "audienceProfile": "One sentence describing the ideal audience"
}

sentiment must be exactly one of: "positive", "mixed", or "negative"`

  const response = await fetch(
    "https://api.groq.com/openai/v1/chat/completions",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.7,
        max_tokens: 800,
      }),
    },
  )

  if (!response.ok) {
    const err = await response.text()
    throw new Error(`Groq API error: ${response.status} ${err}`)
  }

  const data = await response.json()
  const text = data.choices?.[0]?.message?.content

  if (!text) throw new Error("No response from Groq AI")

  const cleaned = text
    .replace(/```json\n?/g, "")
    .replace(/```\n?/g, "")
    .trim()

  const parsed: SentimentAnalysis = JSON.parse(cleaned)
  return parsed
}
