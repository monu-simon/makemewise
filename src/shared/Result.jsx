import React from 'react';
import './Result.css';

const Result = ({ recommendation }) => {
  if (!recommendation) return null;
  const searchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(recommendation.videoTitle + ' ' + recommendation.channelName)}`;
  const linkUrl =  searchUrl;
  return (
    <div className="result-container">
      <h3>{recommendation.videoTitle}</h3>
      <p><strong>Channel:</strong> {recommendation.channelName}</p>
      <p><strong>Duration:</strong> {recommendation.estimatedDuration}</p>
      <p><strong>Why this fits today:</strong> {recommendation.whyThisVideoFitsToday}</p>
      <div className='result-buttons'>
        <a
        href={linkUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="youtube-btn"
      >
        Watch me on YouTube
      </a>
      <button
        className="restart-btn"
        onClick={() => window.location.reload()}
        style={{ marginTop: '1rem', padding: '0.75rem 1.5rem', borderRadius: '2rem', border: 'none', background: '#444', color: '#fff', fontWeight: 'bold', cursor: 'pointer' }}
      >
        Restart
      </button>
      </div>
    </div>
  );
};

export default Result;
