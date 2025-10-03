import React, { useState, useEffect } from "react";
import './lost.css';
import axios from 'axios';

export default function LostandFound() {
    const [showLostDialog, setShowLostDialog] = useState(false);
    const [showFoundDialog, setShowFoundDialog] = useState(false);
    const [showDetailsDialog, setShowDetailsDialog] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null); // State to hold the selected item details
    const [formData, setFormData] = useState({
        name: "",
        rollno: "",
        itemName: "",
        description: "",
        place: "",
        phone: "",
        image: null,
    });
    const [items, setItems] = useState([]); // State to hold submitted items

    const handleLostClick = () => {
        setShowLostDialog(true);
    };

    const handleFoundClick = () => {
        setShowFoundDialog(true);
    };

    const handleCloseDialog = () => {
        setShowLostDialog(false);
        setShowFoundDialog(false);
        setFormData({
            name: "",
            rollno: "",
            itemName: "",
            description: "",
            place: "",
            phone: "",
            image: null,
        });
    };

    const handleInputChange = (event) => {
        const { name, value } = event.target;
        setFormData((prevData) => ({ ...prevData, [name]: value }));
    };

    const handleFileChange = (event) => {
        setFormData((prevData) => ({ ...prevData, image: event.target.files[0] }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        // Get email from local storage
        const email = localStorage.getItem('email'); // Ensure this key matches what you set

        // Create FormData object to send the file and other data
        const data = new FormData();
        data.append('name', formData.name);
        data.append('rollno', formData.rollno);
        data.append('itemName', formData.itemName);
        data.append('description', formData.description);
        data.append('place', formData.place);
        data.append('phone', formData.phone);
        data.append('image', formData.image);
        data.append('email', email); // Append email from local storage

        // Determine if the item is lost or found
        const type = showLostDialog ? 'lost' : 'found';
        data.append('type', type); // Add type to the FormData

        try {
            const response = await axios.post('http://localhost:9000/api/lostfound', data, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            alert(response.data.message); // Show success message
            handleCloseDialog(); // Close the dialog after submission

            // Fetch the updated list of items
            fetchItems(); // Fetch the items after successful submission
        } catch (error) {
            console.error("Error submitting the form:", error);
            alert("Failed to submit the item. Please try again.");
        }
    };

    const fetchItems = async () => {
        try {
            const response = await axios.get('http://localhost:9000/api/lostfound'); // Adjust the API endpoint as necessary
            setItems(response.data); // Assuming response.data contains the list of items
        } catch (error) {
            console.error("Error fetching items:", error);
        }
    };

    const handleShowDetails = (item) => {
        setSelectedItem(item);
        setShowDetailsDialog(true);
    };

    const handleCloseDetailsDialog = () => {
        setShowDetailsDialog(false);
        setSelectedItem(null);
    };

    const handleDeleteItem = async (id) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this item?");
        if (confirmDelete) {
            try {
                const response = await axios.delete(`http://localhost:9000/api/lostfound/${id}`);
                alert(response.data.message);
                fetchItems(); // Fetch updated items after deletion
            } catch (error) {
                console.error("Error deleting item:", error);
                alert("Failed to delete item. Please try again.");
            }
        }
    };
    
    useEffect(() => {
        fetchItems();
    }, []);

    return (
        <>
            <div className="Lost-Main">
                <div className="Lost-Header">
                    <b>Lost and Found</b>
                </div>
                <div className="Lost-Head">
                    <div className="LostandFound">
                        <button className="custom-btn btn-6 bhl1" onClick={handleLostClick}>
                            <span>Lost</span>
                        </button>
                        <button className="custom-btn btn-6 bhl1" onClick={handleFoundClick}>
                            <span>Found</span>
                        </button>
                    </div>
                </div>
                <div className="Lost-Body">
                 
                        {items.length > 0 ? (
                            items.map((item, index) => {
                                // Get the current user's email
                                const currentUserEmail = localStorage.getItem('email');

                                return (
                                    <div key={index} className="mkk1pp">
                                        <div className="card">
                                            <div className="image-container">
                                                <img src={`http://localhost:9000/${item.image}`} className="card-img-top" alt={item.itemName} />
                                            </div>
                                            <div className="card-body1">
                                                <h5 className="card-title">
                                                    <b style={{ fontSize: '12px' }}>ITEM NAME </b>: {item.itemName}
                                                </h5>
                                                <div className="gameee1">
                                                    <p className="item-type">({item.type})<br />
                                                        <p className="card-text"><strong>Description:</strong> {item.description}</p>
                                                    </p>
                                                </div>
                                                <div className="Crd-butnn">
                                                    <button className="custom-btn btn-6" onClick={() => handleShowDetails(item)}>Show Details</button>
                                                    {item.email === currentUserEmail && (
                                                        <i className="fa-solid fa-trash" onClick={() => handleDeleteItem(item._id)} style={{ cursor: 'pointer' }}></i>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })
                        ) : (
                            <p>No items found.</p>
                        )}
                    </div>
                </div>
          

            {/* Lost Item Dialog */}
            {showLostDialog && (
                <div className="dialog-overlay">
                    <div className="dialog-box">
                        <h2>Report Lost Item</h2>
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label htmlFor="name">Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    className="form-control"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="rollno">Roll Number</label>
                                <input
                                    type="text"
                                    id="rollno"
                                    name="rollno"
                                    className="form-control"
                                    value={formData.rollno}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="itemName">Item Name</label>
                                <input
                                    type="text"
                                    id="itemName"
                                    name="itemName"
                                    className="form-control"
                                    value={formData.itemName}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="description">Description</label>
                                <textarea
                                    id="description"
                                    name="description"
                                    rows="3"
                                    className="form-control"
                                    value={formData.description}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="place">Place Where Lost</label>
                                <input
                                    type="text"
                                    id="place"
                                    name="place"
                                    className="form-control"
                                    value={formData.place}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="phone">Phone Number</label>
                                <input
                                    type="text"
                                    id="phone"
                                    name="phone"
                                    className="form-control"
                                    value={formData.phone}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="imageUpload">Upload Image</label>
                                <input
                                    type="file"
                                    id="imageUpload"
                                    name="image"
                                    className="form-control-file"
                                    accept="image/*"
                                    onChange={handleFileChange}
                                />
                            </div>
                            <button type="submit" className="btn btn-primary" style={{color:'white',background:'grey',marginTop:'10px'}}>Submit</button>
                            <button type="button" className="btn btn-secondary" onClick={handleCloseDialog} style={{color:'white',background:'grey',marginTop:'10px'}}>Close</button>
                        </form>
                    </div>
                </div>
            )}

            {/* Found Item Dialog */}
            {showFoundDialog && (
                <div className="dialog-overlay">
                    <div className="dialog-box">
                        <h2>Report Found Item</h2>
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label htmlFor="name">Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    className="form-control"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="rollno">Roll Number</label>
                                <input
                                    type="text"
                                    id="rollno"
                                    name="rollno"
                                    className="form-control"
                                    value={formData.rollno}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="itemName">Item Name</label>
                                <input
                                    type="text"
                                    id="itemName"
                                    name="itemName"
                                    className="form-control"
                                    value={formData.itemName}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="description">Description</label>
                                <textarea
                                    id="description"
                                    name="description"
                                    rows="3"
                                    className="form-control"
                                    value={formData.description}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="place">Place Where Found</label>
                                <input
                                    type="text"
                                    id="place"
                                    name="place"
                                    className="form-control"
                                    value={formData.place}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="phone">Phone Number</label>
                                <input
                                    type="text"
                                    id="phone"
                                    name="phone"
                                    className="form-control"
                                    value={formData.phone}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="imageUpload">Upload Image</label>
                                <input
                                    type="file"
                                    id="imageUpload"
                                    name="image"
                                    className="form-control-file"
                                    accept="image/*"
                                    onChange={handleFileChange}
                                />
                            </div>
                            <button type="submit" className="btn btn-primary" style={{color:'white',background:'grey',marginTop:'10px'}}>Submit</button>
                            <button type="button" className="btn btn-secondary" onClick={handleCloseDialog} style={{color:'white',background:'grey',marginTop:'10px'}}>Close</button>
                        </form>
                    </div>
                </div>
            )}

            {/* Item Details Dialog */}
            {showDetailsDialog && selectedItem && (
                <div className="dialog-overlay">
                    <div className="dialog-box">
                        <h2>Item Details</h2>
                        <p><strong>Name:</strong> {selectedItem.name}</p>
                        <p><strong>Roll Number:</strong> {selectedItem.rollno}</p>
                        <p><strong>Item Name:</strong> {selectedItem.itemName}</p>
                        <p><strong>Description:</strong> {selectedItem.description}</p>
                        <p><strong>Place:</strong> {selectedItem.place}</p>
                        <p><strong>Phone Number:</strong> {selectedItem.phone}</p>
                        <img src={`http://localhost:9000/${selectedItem.image}`} width={'100%'} alt={selectedItem.itemName} className="img-fluid" />
                        <button className="btn btn-secondary" onClick={handleCloseDetailsDialog} style={{color:'white',background:'grey',marginTop:'10px',marginBottom:'50px'}}>Close</button><br></br>
                    </div><br></br>
                </div>
            )}
        </>
    );
}
