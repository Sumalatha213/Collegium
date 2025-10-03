import React, { useState } from 'react';
import axios from 'axios';
import './Hygieneportal.css';

const ComplaintForm = () => {
  const [formData, setFormData] = useState({
    place: '',
    complaint: '',
    image: null,
  });
  const [successMessage, setSuccessMessage] = useState(''); // For success message dialog

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileChange = (e) => {
    setFormData({
      ...formData,
      image: e.target.files[0],
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const data = new FormData();
    data.append('place', formData.place);
    data.append('complaint', formData.complaint);
    if (formData.image) {
      data.append('image', formData.image);
    }

    try {
      const response = await axios.post('http://localhost:9000/complaints', data, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      console.log('Complaint submitted successfully:', response.data);

      setFormData({
        place: '',
        complaint: '',
        image: null,
      });

      // Show success message
      setSuccessMessage('Complaint submitted successfully!');

      // Hide the message after 3 seconds
      setTimeout(() => {
        setSuccessMessage('');
      }, 3000);
    } catch (error) {
      console.error('Error submitting complaint:', error);
      alert('Error submitting complaint: ' + error.response.data.message);
    }
  };

  return (
    <div className="form-container">
      <h1 className="heading">Make Your Voice Heard!</h1>
      <p className="tagline">"We care about your experience—report any issues and help us improve your campus life."</p>
      
      {successMessage && (
        <div className="success-dialog">
          <p>{successMessage}</p>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <label>Name of the Place:</label>
        <select name="place" value={formData.place} onChange={handleChange} required>
          <option value="">Select a place</option>
          <option value="Washroom">Washrooms</option>
          <option value="Canteen 1">Ball Canteen(1)</option>
          <option value="Canteen 2">Ball Canteen(2)</option>
          <option value="Satya Canteen">Satya Canteen</option>
          <option value="Aparna Canteen">Aparna Canteen</option>
          <option value="Gallery">Gallery</option>
          <option value="Parking Area">Parking Area</option>
          <option value="Wooden Park">Wooden Park</option>
          <option value="Mango Garden">Mango Garden</option>
          <option value="Library">Library</option>
        </select>
        <br />

        <label className='label1'>Name of the Complaint</label>
        <textarea
          name="complaint"
          value={formData.complaint}
          onChange={handleChange}
          placeholder="Describe the issue you are facing"
          required
        />
        <br />

        <label className="file-upload label1">
          Upload Image:
          <input type="file" name="image" accept="image/*" onChange={handleFileChange} required />
          <span className="custom-file-upload">Choose File</span>
        </label>
        <br />

        <button type="submit" className="submit-button">Submit Complaint</button>
      </form>
    </div>
  );
};

export default ComplaintForm;
