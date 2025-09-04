import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar'; 
import VideoThumbnail from '../components/VideoThumbnail';
import VideoDuration from '../components/VideoDuration';
import VideoPlayerModal from '../components/VideoPlayerModal';
import ManageVideosModal from '../components/ManageVideosModal';
import { FaPlus, FaCog } from 'react-icons/fa';
import videoData from '../data/db.json';

const VIDEOS_PER_PAGE = 10;

function DashboardPage() {
  const [videos, setVideos] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [isManageModalOpen, setManageModalOpen] = useState(false);

  useEffect(() => {
    setVideos(videoData.videos);
  }, []);

  const handleUpdateVideo = (updatedVideo) => {
    setVideos(videos.map(v => v.id === updatedVideo.id ? updatedVideo : v));
  };

  const handleDeleteVideo = (videoId) => {
    setVideos(videos.filter(v => v.id !== videoId));
  };

  const openManageModal = () => setManageModalOpen(true);
  const closeManageModal = () => setManageModalOpen(false);

  const categories = ['All', ...new Set(videos.map(video => video.category))];

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  const handleSearchChange = (term) => {
    setSearchTerm(term);
    setCurrentPage(1);
  };

  const filteredVideos = videos.filter(video => {
    const matchesCategory = selectedCategory === 'All' || video.category === selectedCategory;
    const matchesSearch = searchTerm === '' || 
                          video.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          video.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const totalPages = Math.ceil(filteredVideos.length / VIDEOS_PER_PAGE);
  const paginatedVideos = filteredVideos.slice((currentPage - 1) * VIDEOS_PER_PAGE, currentPage * VIDEOS_PER_PAGE);

  const currentVideoIndex = selectedVideo ? paginatedVideos.findIndex(v => v.id === selectedVideo.id) : -1;

  const handleNext = () => {
    const nextIndex = currentVideoIndex + 1;
    if (nextIndex < paginatedVideos.length) {
      setSelectedVideo(paginatedVideos[nextIndex]);
    }
  };

  const handlePrevious = () => {
    const prevIndex = currentVideoIndex - 1;
    if (prevIndex >= 0) {
      setSelectedVideo(paginatedVideos[prevIndex]);
    }
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const openPlayerModal = (video) => {
    setSelectedVideo(video);
  };

  const closePlayerModal = () => {
    setSelectedVideo(null);
  };

  const truncateText = (text, maxLength) => {
    if (text.length <= maxLength) return text;
    return text.substr(0, maxLength) + '...';
  };

  return (
    <>
      <Navbar 
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={handleCategoryChange}
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
      />
      <div className="dashboard-container">
        <div className="dashboard-header">
          <div className="dashboard-actions">
            <button className="action-button" onClick={openManageModal}>
              <FaCog />
              <span>Manage</span>
            </button>
            <button className="action-button">
              <FaPlus />
              <span>Add</span>
            </button>
          </div>
        </div>

        {paginatedVideos.length > 0 ? (
          <div className="video-grid">
            {paginatedVideos.map(video => (
              <div key={video.id} className="video-thumbnail" onClick={() => openPlayerModal(video)}>
                <VideoThumbnail video={video} />
                <div className="category-badge">{video.category}</div>
                <div className="duration-badge">
                  <VideoDuration videoUrl={video.videoUrl} />
                </div>
                <div className="video-info-overlay">
                  <h3>{video.title}</h3>
                  <p className="video-description">{truncateText(video.description, 50)}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="no-results-fallback">
            <p>Tidak ada hasil dengan kata kunci '{searchTerm}'</p>
          </div>
        )}

        {totalPages > 1 && (
          <div className="pagination-controls">
            <button 
              onClick={() => handlePageChange(currentPage - 1)} 
              disabled={currentPage === 1}
            >
              &laquo; Prev
            </button>
            {[...Array(totalPages).keys()].map(num => (
              <button 
                key={num + 1} 
                onClick={() => handlePageChange(num + 1)} 
                className={currentPage === num + 1 ? 'active' : ''}
              >
                {num + 1}
              </button>
            ))}
            <button 
              onClick={() => handlePageChange(currentPage + 1)} 
              disabled={currentPage === totalPages}
            >
              Next &raquo;
            </button>
          </div>
        )}

        {selectedVideo && (
          <VideoPlayerModal 
            video={selectedVideo} 
            onClose={closePlayerModal} 
            onNext={handleNext}
            onPrevious={handlePrevious}
            hasNext={currentVideoIndex < paginatedVideos.length - 1}
            hasPrevious={currentVideoIndex > 0}
          />
        )}
        {isManageModalOpen && 
          <ManageVideosModal 
            videos={videos} 
            onClose={closeManageModal} 
            onUpdateVideo={handleUpdateVideo}
            onDeleteVideo={handleDeleteVideo}
          />}
      </div>
    </>
  );
}

export default DashboardPage;
