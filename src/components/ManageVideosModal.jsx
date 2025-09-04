import React, { useState } from 'react';
import EditVideoForm from './EditVideoForm';
import { FaEdit, FaTrash, FaTimes } from 'react-icons/fa';

function ManageVideosModal({ videos, onClose, onUpdateVideo, onDeleteVideo }) {
  const [editingVideo, setEditingVideo] = useState(null);

  const handleSave = (updatedVideo) => {
    onUpdateVideo(updatedVideo);
    setEditingVideo(null); 
  };
  
  const handleDelete = (videoId) => {
    if (window.confirm('Are you sure you want to delete this video?')) {
      onDeleteVideo(videoId);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="manage-videos-modal-content">
        <button onClick={onClose} className="close-button-manage">
          <FaTimes />
        </button>
        <h2>Manage Videos</h2>
        
        {editingVideo ? (
          <div className="fade-in">
            <EditVideoForm 
              video={editingVideo}
              onSave={handleSave}
              onCancel={() => setEditingVideo(null)}
            />
          </div>
        ) : (
          <div className="video-management-list fade-in">
            {videos.map(video => (
              <div key={video.id} className="video-management-item">
                <span className="video-title">{video.title}</span>
                <div className="video-actions">
                  <button onClick={() => setEditingVideo(video)} className="btn-edit" aria-label="Edit Video">
                    <FaEdit />
                  </button>
                  <button onClick={() => handleDelete(video.id)} className="btn-delete" aria-label="Delete Video">
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ManageVideosModal;
