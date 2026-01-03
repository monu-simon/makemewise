import React from 'react';
import './Result.css';

const Result = ({ recommendation }) => {
  if (!recommendation) return null;
  const searchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(recommendation.videoTitle + ' ' + recommendation.channelName)}`;
  const linkUrl =  searchUrl;
  // Use the video title and channel name to build a YouTube search thumbnail (not exact, but a visual preview)
  // If you have a direct videoId, you can use: https://img.youtube.com/vi/VIDEO_ID/hqdefault.jpg
  // Here, we use a placeholder thumbnail and link to the search
  const previewImg = 'https://www.youtube.com/img/desktop/yt_1200.png';
  return (
    <div className="result-container">
      <a href={linkUrl} target="_blank" rel="noopener noreferrer" className="youtube-preview-tile">
        <div style={{position: 'relative', display: 'inline-block', marginBottom: '1rem'}}>
          <img src={previewImg} alt="YouTube Preview" style={{width: '320px', height: '180px', borderRadius: '12px', objectFit: 'cover', boxShadow: '0 2px 8px rgba(0,0,0,0.2)'}} />
          <span style={{position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', color: 'white', fontSize: '3rem', opacity: 0.85}}>&#9658;</span>
        </div>
      </a>
      <h3>{recommendation.videoTitle}</h3>
      <p><strong>Channel:</strong> {recommendation.channelName}</p>
      <p><strong>Duration:</strong> {recommendation.estimatedDuration}</p>
      <p><strong>Why this fits today:</strong> {recommendation.whyThisVideoFitsToday}</p>
      <div className='result-buttons'>
        {/* <a
        href={linkUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="youtube-btn"
      >
        Watch me on YouTube
      </a> */}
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
