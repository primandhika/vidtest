import React from 'react';
import { FaTimes } from 'react-icons/fa';

function Navbar({ categories, selectedCategory, onCategoryChange, searchTerm, onSearchChange }) {
  const handleClearSearch = () => {
    onSearchChange('');
  };

  return (
    <nav className="navbar-sticky">
      <div className="navbar-title">TestVid</div>
      <div className="navbar-actions">
        <div className="search-container">
          <input
            type="text"
            placeholder="Search videos..."
            className="search-input"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          {searchTerm && (
            <button onClick={handleClearSearch} className="clear-search-button">
              <FaTimes />
            </button>
          )}
        </div>
        <select 
          className="category-dropdown"
          value={selectedCategory} 
          onChange={(e) => onCategoryChange(e.target.value)}
        >
          {categories.map(category => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>
    </nav>
  );
}

export default Navbar;
