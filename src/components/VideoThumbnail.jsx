import React, { useState, useRef, useEffect } from 'react';

const VideoThumbnail = ({ video }) => {
  const [thumbnailUrl, setThumbnailUrl] = useState(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    // Always reset the thumbnail when the video source changes
    setThumbnailUrl(null); 

    const videoNode = videoRef.current;
    const isLocal = video.videoUrl && video.videoUrl.startsWith('/');

    // Only proceed if it's a local video that needs a thumbnail generated
    if (!videoNode || !isLocal) return;

    // This function will be called once the video has successfully seeked
    const onSeeked = () => {
      const canvas = canvasRef.current;
      if (!canvas || !videoNode) return;

      // Match canvas dimensions to the video
      canvas.width = videoNode.videoWidth;
      canvas.height = videoNode.videoHeight;

      // Draw the current video frame onto the canvas
      const ctx = canvas.getContext('2d');
      ctx.drawImage(videoNode, 0, 0, canvas.width, canvas.height);

      // Generate a data URL from the canvas and update the state
      const dataUrl = canvas.toDataURL('image/jpeg');
      if (dataUrl.length > 100) { // Basic check for a valid (non-empty) image
        setThumbnailUrl(dataUrl);
      }
    };

    // This function is called when the browser signals it's ready to play
    const generateThumbnail = () => {
      // Seek to the very beginning of the video, which is the most reliable frame
      videoNode.currentTime = 0;
    };

    // Add event listeners
    videoNode.addEventListener('canplay', generateThumbnail, { once: true });
    videoNode.addEventListener('seeked', onSeeked, { once: true });

    // Cleanup: remove listeners when component unmounts or video changes
    return () => {
      videoNode.removeEventListener('canplay', generateThumbnail);
      videoNode.removeEventListener('seeked', onSeeked);
    };

  }, [video.videoUrl]); // Effect dependencies

  const isLocalVideo = video.videoUrl && video.videoUrl.startsWith('/');

  return (
    <>
      {thumbnailUrl ? (
        // If we have a generated thumbnail, display it
        <img src={thumbnailUrl} alt={video.title} className="video-thumbnail-img" />
      ) : (
        // Otherwise, show a placeholder
        <div className="video-thumbnail-placeholder"></div>
      )}

      {isLocalVideo && !thumbnailUrl && (
        // This section is only for generating the thumbnail. It's not visible to the user.
        <>
          <video
            ref={videoRef}
            src={encodeURI(video.videoUrl)} // Use encoded URI
            style={{ position: 'absolute', top: '-9999px', left: '-9999px' }} // Hide the video element
            crossOrigin="anonymous"
            muted
            playsInline
            preload="auto" // Change preload to auto to encourage loading
          />
          <canvas ref={canvasRef} style={{ display: 'none' }} />
        </>
      )}
    </>
  );
};

export default VideoThumbnail;
