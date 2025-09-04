import React, { useState, useRef, useEffect } from 'react';
import screenfull from 'screenfull';
import { FaExpand, FaTimes, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

function VideoPlayerModal({ video, onClose, onNext, onPrevious, hasNext, hasPrevious }) {
  const [aspectRatio, setAspectRatio] = useState('16-9');
  const playerWrapperRef = useRef(null);
  const videoRef = useRef(null);

  const handleAspectRatioChange = (newRatio) => {
    setAspectRatio(newRatio);
  };

  const handleFullscreen = () => {
    if (screenfull.isEnabled && playerWrapperRef.current) {
      screenfull.toggle(playerWrapperRef.current);
    }
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onNext();
      } else if (event.key === 'ArrowLeft') {
        onPrevious();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, onNext, onPrevious]);

  if (!video) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className={`player-wrapper aspect-ratio-${aspectRatio}`} ref={playerWrapperRef}>
            {video.videoUrl.startsWith('http') ? (
              <iframe
                ref={videoRef}
                className="video-player"
                src={video.videoUrl}
                title={video.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            ) : (
              <video ref={videoRef} className="video-player" src={video.videoUrl} controls autoPlay />
            )}
        </div>
        <div className="controls-container">
          <div className="left-controls">
            <div className="aspect-ratio-controls">
              <button onClick={() => handleAspectRatioChange('16-9')} className={aspectRatio === '16-9' ? 'active' : ''}>16:9</button>
              <button onClick={() => handleAspectRatioChange('4-3')} className={aspectRatio === '4-3' ? 'active' : ''}>4:3</button>
              <button onClick={() => handleAspectRatioChange('1-1')} className={aspectRatio === '1-1' ? 'active' : ''}>1:1</button>
              <button onClick={() => handleAspectRatioChange('9-16')} className={aspectRatio === '9-16' ? 'active' : ''}>9:16</button>
            </div>
            <div className="video-nav-controls">
              <button onClick={onPrevious} disabled={!hasPrevious}><FaChevronLeft /></button>
              <button onClick={onNext} disabled={!hasNext}><FaChevronRight /></button>
            </div>
          </div>
          <button onClick={handleFullscreen} className="fullscreen-button">
            <FaExpand />
          </button>
        </div>
        <button onClick={onClose} className="close-button">
          <FaTimes />
        </button>
      </div>
    </div>
  );
}

export default VideoPlayerModal;
