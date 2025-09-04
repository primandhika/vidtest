import React, { useState, useEffect } from 'react';

function EditVideoForm({ video, onSave, onCancel }) {
  const [formData, setFormData] = useState(video);

  useEffect(() => {
    setFormData(video);
  }, [video]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="edit-video-form">
      <h3 className="form-title">Edit Video</h3>
      <div className="form-group">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          type="text"
          name="title"
          placeholder="Enter video title"
          value={formData.title}
          onChange={handleChange}
          className="form-control"
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          placeholder="Enter video description"
          value={formData.description}
          onChange={handleChange}
          rows="4"
          className="form-control"
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="category">Category</label>
        <input
          id="category"
          type="text"
          name="category"
          placeholder="Enter video category"
          value={formData.category}
          onChange={handleChange}
          className="form-control"
          required
        />
      </div>
      <div className="form-actions">
        <button type="submit" className="btn-save">Save Changes</button>
        <button type="button" onClick={onCancel} className="btn-cancel">Cancel</button>
      </div>
    </form>
  );
}

export default EditVideoForm;
