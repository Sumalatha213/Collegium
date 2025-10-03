import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './ComplaintList.css';

const ComplaintsList = () => {
    const [complaints, setComplaints] = useState([]);
    const [selectedImage, setSelectedImage] = useState(null);

    const fetchComplaints = async () => {
        try {
            const response = await axios.get('http://localhost:9000/complaints');
            setComplaints(response.data);
        } catch (error) {
            console.error('Error fetching complaints:', error);
        }
    };

    useEffect(() => {
        fetchComplaints();
    }, []);

    const handleImageClick = (imageUrl) => {
        setSelectedImage(imageUrl);
    };

    const closeModal = () => {
        setSelectedImage(null);
    };
      const handleDelete = async (complaintId) => {
        try {
            await axios.delete(`http://localhost:9000/complaints/${complaintId}`);
            // Remove the complaint from the state after successful deletion
            setComplaints(complaints.filter(complaint => complaint._id !== complaintId));
        } catch (error) {
            console.error('Error deleting complaint:', error);
        }
    };

    return (
        <center className='Hello1'>
            <div className="container123">
                <h1 className="title"><u>Complaints List</u></h1>
                {complaints.length === 0 ? (
                    <p className="placeholder-text">No complaints found.</p>
                ) : (
                    <table className="complaint-table">
                        <thead>
                            <tr>
                                <th>Place of the Issue</th>
                                <th>Complaint Issued</th>
                                <th>Uploaded Image</th>
                                <th>Delete</th>
                            </tr>
                        </thead>
                        <tbody>
                            {complaints.map((complaint) => (
                                <tr key={complaint._id}>
                                    <td>{complaint.place}</td>
                                    <td>{complaint.complaint}</td>
                                    <td>
                                        {complaint.imageUrl && (
                                            <img
                                                style={{ width: '300px', height: '150px', cursor: 'pointer' }}
                                                src={`http://localhost:9000/${complaint.imageUrl}`} 
                                                alt="Complaint"
                                                className="complaint-image"
                                                onClick={() => handleImageClick(complaint.imageUrl)}
                                            />
                                        )}
                                    </td>
                                    <td>
                                        <button
                                          
                                            className="custom-btn btn-6"
                                            onClick={() => handleDelete(complaint._id)}
                                        >
                                           <span> Delete</span>
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            {selectedImage && (
                <div className="modal" onClick={closeModal}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <span className="close-button" onClick={closeModal}>&times;</span>
                        <img
                            src={`http://localhost:9000/${selectedImage}`}
                            alt="Selected Complaint"
                            className="modal-image"
                        />
                    </div>
                </div>
            )}
        </center>
    );
};

export default ComplaintsList;
