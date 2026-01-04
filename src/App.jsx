import { useEffect, useState } from 'react'
import Result from './shared/Result.jsx';
import Loading from './shared/Loading.jsx';
import './App.css';
import Bar from './shared/Bar.jsx';
import QuestionCard from './shared/questions/QuestionCard.jsx';
import { questions } from './shared/questions/questions.js';
import { getRecommendationPrompt } from './shared/helper.js';
import { GoogleGenAI } from "@google/genai";
import { searchYouTube } from './shared/youtubeApi.js';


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
      const prompt = getRecommendationPrompt(answers);
      try {
        const response = await ai.models.generateContent({
          model: "gemini-2.0-flash",
          contents: prompt
        })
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
        // Call YouTube API with videoTitle as the query
        let youtubeResult = null;
        try {
          youtubeResult = await searchYouTube(videoTitle, 'AIzaSyCgKbFzDrRaEEz8GBpGleW8VlRgQaD9kRw', 5);
        } catch (err) {
          youtubeResult = { error: err.message };
        }

        // Build YouTube search URL (fallback)
        const videoUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(videoTitle + ' ' + channelName)}`;

        setRecommendation({
          videoTitle,
          channelName,
          estimatedDuration,
          whyThisFitsToday,
          videoUrl,
          youtubeResult
        });
        setShowResult(true);
      } finally {
        setLoading(false);
      }
    }
  }

  useEffect(() => {
    if (isComplete) {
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
