import React, { useState } from 'react';
import { FaTimes, FaUpload } from 'react-icons/fa';

function AddVideoModal({ onClose, onAddVideo }) {
  const [videoFile, setVideoFile] = useState(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type === 'video/mp4') {
      setVideoFile(file);
    }
  };

  const handleDragEnter = (e) => { e.preventDefault(); e.stopPropagation(); setIsDragging(true); };
  const handleDragLeave = (e) => { e.preventDefault(); e.stopPropagation(); setIsDragging(false); };
  const handleDragOver = (e) => { e.preventDefault(); e.stopPropagation(); };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type === 'video/mp4') {
      setVideoFile(file);
    }
  };

  const generateRandomString = (length) => {
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!videoFile) {
      alert('Please upload a video file.');
      return;
    }
    setIsUploading(true);

    const reader = new FileReader();
    reader.readAsDataURL(videoFile);
    reader.onload = () => {
      const base64Data = reader.result.split(',')[1];
      const randomName = generateRandomString(12);
      const fileName = `${randomName}.mp4`;
      
      const newVideoData = {
        title: title || randomName,
        description,
        category,
        fileName,
        base64Data,
      };

      onAddVideo(newVideoData).then(() => {
          setIsUploading(false);
          onClose();
      });
    };
    reader.onerror = (error) => {
        console.error("Error reading file:", error);
        setIsUploading(false);
        alert("Failed to read the video file.");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="add-video-modal-content">
        <button onClick={onClose} className="close-button-add" disabled={isUploading}>
          <FaTimes />
        </button>
        <h2>Add New Video</h2>
        <form onSubmit={handleSubmit} className="add-video-form">
          <div 
            className={`video-dropzone ${isDragging ? 'dragging' : ''}`}
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onClick={() => !videoFile && document.getElementById('file-input').click()}
          >
            <input 
              type="file" 
              id="file-input" 
              accept=".mp4" 
              onChange={handleFileChange} 
              style={{ display: 'none' }} 
              disabled={isUploading}
            />
            {videoFile ? (
              <p className="file-name">Selected: {videoFile.name}</p>
            ) : (
              <div className="dropzone-content">
                <FaUpload className="upload-icon" />
                <p>Drag & drop your MP4 file here, or click to select</p>
              </div>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="video-title">Title (optional)</label>
            <input
              id="video-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter video title"
              className="form-control"
              disabled={isUploading}
            />
          </div>
          <div className="form-group">
            <label htmlFor="video-description">Description</label>
            <textarea
              id="video-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter video description"
              className="form-control"
              rows="3"
              required
              disabled={isUploading}
            />
          </div>
          <div className="form-group">
            <label htmlFor="video-category">Category</label>
            <input
              id="video-category"
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="Enter video category"
              className="form-control"
              required
              disabled={isUploading}
            />
          </div>
          <div className="form-actions">
            <button type="submit" className="btn-upload" disabled={isUploading}>
              {isUploading ? 'Uploading...' : 'Upload Video'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddVideoModal;
