import React, { useEffect, useRef } from 'react';
import './VideoPlayerModal.css';
import { FaChevronLeft, FaChevronRight, FaTimes, FaExpand, FaCompress } from 'react-icons/fa';
import screenfull from 'screenfull';

function VideoPlayerModal({ video, onClose, onNext, onPrevious, hasNext, hasPrevious }) {
  const modalContentRef = useRef(null);
  const [isFullscreen, setIsFullscreen] = React.useState(false);

  // Close modal with Escape key
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onNext();
      if (event.key === 'ArrowLeft') onPrevious();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, onNext, onPrevious]);

  const handleToggleFullscreen = () => {
    if (screenfull.isEnabled && modalContentRef.current) {
      screenfull.toggle(modalContentRef.current);
    }
  };

  useEffect(() => {
    const handleChange = () => {
        setIsFullscreen(screenfull.isFullscreen);
    };
    if (screenfull.isEnabled) {
        screenfull.on('change', handleChange);
        return () => screenfull.off('change', handleChange);
    }
  }, []);


  if (!video) return null;

  return (
    <div className="video-player-modal-overlay" onClick={onClose}>
      {/* Main modal content - stop propagation to prevent closing when clicking inside */}
      <div ref={modalContentRef} className="video-player-modal-content" onClick={(e) => e.stopPropagation()}>
        
        <div className="video-player-container">
          <video className="video-player" src={video.videoUrl} controls autoPlay playsInline />
        </div>

        {/* Video Information - This part is now outside the video player itself */}
        <div className="video-information">
          <h3>{video.title}</h3>
          <p>{video.description}</p>
        </div>

        {/* Navigation and Action Buttons */}
        <button className="modal-close-button" onClick={onClose} aria-label="Close player">
          <FaTimes />
        </button>

        <button 
            className="modal-nav-button prev" 
            onClick={onPrevious} 
            disabled={!hasPrevious} 
            aria-label="Previous video"
        >
          <FaChevronLeft />
        </button>

        <button 
            className="modal-nav-button next" 
            onClick={onNext} 
            disabled={!hasNext} 
            aria-label="Next video"
        >
          <FaChevronRight />
        </button>

        {screenfull.isEnabled && (
            <button 
                className="modal-fullscreen-button"
                onClick={handleToggleFullscreen}
                aria-label="Toggle fullscreen"
            >
                {isFullscreen ? <FaCompress /> : <FaExpand />}
            </button>
        )}

      </div>
    </div>
  );
}

export default VideoPlayerModal;
