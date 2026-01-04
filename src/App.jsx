import { useEffect, useState } from 'react'
import Result from './shared/Result.jsx';
import Loading from './shared/Loading.jsx';
import './App.css';
import Bar from './shared/Bar.jsx';
import QuestionCard from './shared/questions/QuestionCard.jsx';
import { questions } from './shared/questions/questions.js';
import { GoogleGenAI } from "@google/genai";


function App() {

  const TOTAL_STEPS = 5;
  const [answers, setAnswers] = useState({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const apiKey = import.meta.env.VITE_GOOGLE_API_KEY;
  const ai = new GoogleGenAI({ apiKey });
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState(null);
  const [showResult, setShowResult] = useState(false);

  const handleAnswerSelect = (answer) => {
    setAnswers((prev) => ({ ...prev, [questions[currentIndex].key]: answer }));
    if (currentIndex < TOTAL_STEPS - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setIsComplete(true);
    }
  }

  // Set to true to use the mock response, false to use the real API
  const USE_MOCK = false;

  async function fetchRecommendation(answers) {
    setLoading(true);
    if (USE_MOCK) {
      // Mocked API response
      await new Promise((resolve) => setTimeout(resolve, 1200)); // simulate network delay
      const mockResponse = {
        videoTitle: "Why No One Can Build a Quantum Computer Yet",
        channelName: "Veritasium",
        estimatedDuration: "15 minutes",
        whyThisFitsToday: "You wanted to learn something meaningful during a short break, and this video explains a complex tech topic in a clear, engaging way. Veritasium’s expert-led analysis matches your preference for depth without feeling overwhelming, making it perfect for focused curiosity without a long commitment."
      };
      setRecommendation(mockResponse);
      setShowResult(true);
      setLoading(false);
    } else {
      // Real API call
      const prompt = `You are a recommendation engine for a product called makemewise.com.

Your task:
Suggest exactly ONE YouTube video that best matches the user's current mindset and time.

User preferences:
- Purpose of watching: ${answers.q1}
- Available time: ${answers.q2} (interpret this as a duration range)
- Preferred creator style: ${answers.q3}
- Freshness preference: ${answers.q4} (interpret this as recency)
- Topic interest: ${answers.q5}

Strict rules:
- Recommend only ONE video.
- The video must realistically match the user's available time.
- Avoid clickbait, low-effort, or misleading content.
- Prefer high-quality, well-received videos (good engagement, respected creators).
- Do NOT recommend playlists, podcasts, or multi-part series.
- The video should feel intentional, not random.

Output format:
- Video Title:
- Channel Name:
- Estimated Duration:
- Why this video fits today (2–3 sentences, personalized to the user’s choices)

If multiple good options exist, choose the BEST single match.
`;
      try {
        console.log("Fetching AI Recommendation with prompt:", prompt);
        const response = await ai.models.generateContent({
          model: "gemini-2.0-flash",
          contents: prompt
        })
        // Parse response.text to extract the recommendation object
        // Example response.text:
        // - **Video Title:** The Backward Brain Bicycle
        // - **Channel Name:** SmarterEveryDay
        // - **Estimated Duration:** 8 minutes
        // - **Why this video fits today:** ...
        const text = response.text || '';
    // Support both '- Video Title:' and '**Video Title:**' formats
    const titleMatch = text.match(/(?:\*\*|-)\s*Video Title:?\s*(.*?)\s*(?:\*\*|\n|$)/i);
    const channelMatch = text.match(/(?:\*\*|-)\s*Channel Name:?\s*(.*?)\s*(?:\*\*|\n|$)/i);
    const durationMatch = text.match(/(?:\*\*|-)\s*Estimated Duration:?\s*(.*?)\s*(?:\*\*|\n|$)/i);
    const whyMatch = text.match(/(?:\*\*|-)\s*Why this video fits today:?\s*([\s\S]*?)(?=(?:\*\*|-|$))/i);

    const videoTitle = titleMatch ? titleMatch[1].trim() : '';
    const channelName = channelMatch ? channelMatch[1].trim() : '';
    const estimatedDuration = durationMatch ? durationMatch[1].trim() : '';
    const whyThisFitsToday = whyMatch ? whyMatch[1].replace(/^\s*:?\s*/, '').trim() : '';
        // Build YouTube search URL
        const videoUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(videoTitle + ' ' + channelName)}`;

        setRecommendation({
          videoTitle,
          channelName,
          estimatedDuration,
          whyThisFitsToday,
          videoUrl
        });
        setShowResult(true);
      } finally {
        setLoading(false);
      }
    }
  }

  useEffect(() => {
    if (isComplete) {
      console.log("Questionnaire complete. Answers:", answers);
      fetchRecommendation(answers);
    }
  }, [currentIndex, isComplete]);

  return (
    <>
      <div className='app-container'>
        <Bar activeStep={currentIndex} totalSteps={TOTAL_STEPS} />
        <div className="content">
          {loading ? (
            <Loading />
          ) : showResult ? (
            <Result recommendation={recommendation} />
          ) : (
            <QuestionCard question={questions[currentIndex]} onAnswerSelect={handleAnswerSelect} />
          )}
        </div>
      </div>
    </>
  )
}

export default App
