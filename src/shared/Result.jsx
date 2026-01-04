import React from 'react';
import './Result.css';


const Result = ({ recommendation }) => {
  if (!recommendation) return null;

  // Try to get the first YouTube API result
  const firstItem = recommendation.youtubeResult && recommendation.youtubeResult.items && recommendation.youtubeResult.items[0];
  let card = null;
  if (firstItem) {
    const videoId = firstItem.id.videoId;
    const title = firstItem.snippet.title;
    const channelTitle = firstItem.snippet.channelTitle;
    const description = firstItem.snippet.description;
    const thumbnail = firstItem.snippet.thumbnails.high?.url || firstItem.snippet.thumbnails.medium?.url || firstItem.snippet.thumbnails.default?.url;
    const videoUrl = `https://www.youtube.com/watch?v=${videoId}`;
    card = (
      <a href={videoUrl} target="_blank" rel="noopener noreferrer" className="youtube-preview-tile" style={{textDecoration: 'none', color: 'inherit'}}>
        <div className="netflix-card" style={{width: 340, borderRadius: 16, overflow: 'hidden', boxShadow: '0 4px 24px rgba(0,0,0,0.18)', background: '#181818', margin: '0 auto 2rem auto'}}>
          <div style={{position: 'relative', width: '100%', height: 192, background: '#222'}}>
            <img src={thumbnail} alt={title} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
            <span style={{position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', color: 'white', fontSize: '3rem', opacity: 0.85}}>&#9658;</span>
          </div>
          <div style={{padding: '1rem'}}>
            <h3 style={{margin: 0, color: '#fff', fontSize: '1.1rem', fontWeight: 600}}>{title}</h3>
            <p style={{margin: '0.5rem 0 0 0', color: '#b3b3b3', fontSize: '0.95rem'}}><strong>Channel:</strong> {channelTitle}</p>
            <p style={{margin: '0.5rem 0 0 0', color: '#b3b3b3', fontSize: '0.95rem', minHeight: 40, maxHeight: 60, overflow: 'hidden', textOverflow: 'ellipsis'}}>{description}</p>
          </div>
        </div>
      </a>
    );
  }

  return (
    <div className="result-container">
      {card}
      <div className='result-buttons'>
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
