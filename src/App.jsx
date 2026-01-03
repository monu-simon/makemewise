import { useEffect, useState } from 'react'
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
  const ai = new GoogleGenAI({ apiKey: 'AIzaSyCmd7bAfmjItO-Rx3b_R2K6iAW-lIy3Luc' });
  const [loading, setLoading] = useState(false);

  const handleAnswerSelect = (answer) => {
    setAnswers((prev) => ({ ...prev, [questions[currentIndex].key]: answer }));
    if (currentIndex < TOTAL_STEPS - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setIsComplete(true);
    }
  }

  async function fetchRecommendation(answers) {
    setLoading(true);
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
        model: "gemini-3-pro-preview",
        contents: prompt
      })
      console.log("AI Recommendation Response:", response.text);
    } finally {
      setLoading(false);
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
          ) : (
            <QuestionCard question={questions[currentIndex]} onAnswerSelect={handleAnswerSelect} />
          )}
        </div>
      </div>
    </>
  )
}

export default App
