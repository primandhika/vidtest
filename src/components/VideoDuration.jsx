import React, { useState, useEffect } from 'react';

function VideoDuration({ videoUrl }) {
  const [duration, setDuration] = useState(null);

  useEffect(() => {
    const videoElement = document.createElement('video');
    videoElement.src = videoUrl;
    videoElement.preload = 'metadata';

    const handleLoadedMetadata = () => {
      if (videoElement.duration && !isNaN(videoElement.duration)) {
        const totalSeconds = Math.floor(videoElement.duration);
        const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
        const seconds = (totalSeconds % 60).toString().padStart(2, '0');
        setDuration(`${minutes}:${seconds}`);
      }
    };
    
    const handleError = () => {
        // If video fails to load, show a default duration
        setDuration('00:00'); 
    };

    videoElement.addEventListener('loadedmetadata', handleLoadedMetadata);
    videoElement.addEventListener('error', handleError);

    return () => {
      videoElement.removeEventListener('loadedmetadata', handleLoadedMetadata);
      videoElement.removeEventListener('error', handleError);
    };
  }, [videoUrl]);

  return (
    <>{duration || '--:--'}</>
  );
}

export default VideoDuration;
