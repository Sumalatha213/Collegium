import React, { useState, useEffect } from "react";
import axios from 'axios';
import './Haarika.css';

export default function Donations() {
  const [email, setEmail] = useState(localStorage.getItem('email'));
  const [openDialog, setOpenDialog] = useState(false);
  const [donationPurpose, setDonationPurpose] = useState("");
  const [donationWho, setDonationWho] = useState("");
  const [personImage, setPersonImage] = useState(null);
  const [qrScanImage, setQrScanImage] = useState(null);
  const [donations, setDonations] = useState([]);
  const [qrImageDialogOpen, setQrImageDialogOpen] = useState(false);
  const [selectedQrImage, setSelectedQrImage] = useState("");
  const [successDialogOpen, setSuccessDialogOpen] = useState(false); // State for success dialog

  useEffect(() => {
    const handleStorageChange = () => {
      setEmail(localStorage.getItem('email'));
    };
    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  useEffect(() => {
    const fetchDonations = async () => {
      try {
        const response = await axios.get('http://localhost:9000/donations');
        setDonations(response.data);
      } catch (error) {
        console.error('Error fetching donations:', error);
      }
    };
    fetchDonations();
  }, []);

  const handleAddClick = () => setOpenDialog(true);

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setDonationPurpose("");
    setDonationWho("");
    setPersonImage(null);
    setQrScanImage(null);
  };

  const handlePersonImageChange = (e) => setPersonImage(e.target.files[0]);

  const handleQrScanImageChange = (e) => setQrScanImage(e.target.files[0]);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('donationPurpose', donationPurpose);
    formData.append('donationWho', donationWho);
    if (personImage) formData.append('personImage', personImage);
    if (qrScanImage) formData.append('qrScanImage', qrScanImage);

    try {
      const response = await axios.post('http://localhost:9000/add-donation', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      console.log('Success:', response.data);
      handleCloseDialog();
      setDonations((prev) => [...prev, response.data]);
      setSuccessDialogOpen(true); // Open success dialog
      setTimeout(() => setSuccessDialogOpen(false), 3000); // Close success dialog after 3 seconds
    } catch (error) {
      console.error('Error:', error);
      handleCloseDialog();
    }
  };

  const handleDonateClick = (donation) => {
    setSelectedQrImage(`http://localhost:9000/uploads/${donation.qrScanImage}`);
    setQrImageDialogOpen(true);
  };

  const handleQrImageDialogClose = () => {
    setQrImageDialogOpen(false);
    setSelectedQrImage("");
  };

  const handleDelete = async (donationId) => {
    try {
      await axios.delete(`http://localhost:9000/donationsDelete/${donationId}`);
      setDonations((prev) => prev.filter(donation => donation._id !== donationId));
      console.log('Donation deleted successfully');
    } catch (error) {
      console.error('Error deleting donation:', error);
    }
  };

  return (
    <>
      <div className="Donations-Main">
        <div className="Donations-Header">
          <div className="Heading-don"><b className="space6">Donations</b></div>
          <div className="Don-add">
            {localStorage.getItem('email') === 'manieerr@gmail.com' && (
              <button className="custom-btn btn-6" onClick={handleAddClick}>
                <span>Add Donations</span>
              </button>
            )}
          </div>
        </div>
        <div className="Donations-Content container">
          {donations.map((donation) => (
            <div className="donation-card" key={donation._id}>
              <img src={`http://localhost:9000/uploads/${donation.personImage}`} alt="Donation Person" />
              <div className="donation-content">
                <h3>Name: {donation.donationWho}</h3>
                <p>{donation.donationPurpose}</p>
              </div>
              <div style={{ width: '40%', display: 'flex' }} className="okkk1">
                <button className="custom-btn btn-6 koo1" onClick={() => handleDonateClick(donation)}>
                  <span>Donate</span>
                </button>
                {localStorage.getItem('email') === 'manieerr@gmail.com' && (
                  <button className="custom-btn btn-6" onClick={() => handleDelete(donation._id)}>
                    <span>Delete</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dialog box for adding donations */}
      {openDialog && (
        <div className="dialog-overlay">
          <div className="dialog-box">
            <h3>Add Donation</h3>
            <form onSubmit={handleFormSubmit}>
              <div className="form-group">
                <label>Donation Purpose:</label>
                <input
                  type="text"
                  value={donationPurpose}
                  onChange={(e) => setDonationPurpose(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>Who:</label>
                <input
                  type="text"
                  value={donationWho}
                  onChange={(e) => setDonationWho(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>Person Image:</label>
                <input type="file" onChange={handlePersonImageChange} required />
              </div>
              <div className="form-group">
                <label>QR Scan Image:</label>
                <input type="file" onChange={handleQrScanImageChange} required />
              </div>
              <div className="form-buttons">
                <button type="submit" className="custom-btn btn-6">Submit</button>
                <button type="button" className="custom-btn btn-6" onClick={handleCloseDialog}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Dialog box for showing QR scan image */}
      {qrImageDialogOpen && selectedQrImage && (
        <div className="dialog-overlay">
          <div className="dialog-box">
            <h3>QR Scan Image</h3>
            <img src={selectedQrImage} alt="QR Scan" style={{ width: '100%', height: 'auto' }} />
            <div className="form-buttons">
              <button className="custom-btn btn-6" onClick={handleQrImageDialogClose}>Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Success dialog box */}
      {successDialogOpen && (
        <div className="dialog-overlay">
          <div className="dialog-box">
            <p style={{fontSize:'20px'}}>Donation submitted successfully!</p>
          </div>
        </div>
      )}
    </>
  );
}
