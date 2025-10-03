import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import { FiAlignJustify } from "react-icons/fi";
import "./HomePagecss.css";
import img1 from './images/9385270.png'
import { Animated } from "remotion-animated";

export default function Home() {
  // const location = useLocation();
  const { email } = 'hello';
    
  const [width1, setWidth1] = useState(0); 
  const [userData, setUserData] = useState({}); 
  const [loading, setLoading] = useState(true); 
  const [error, setError] = useState(null); 
  const [Display1, setDisplay] = useState('none');
  const [Display2, setDisplay2] = useState('flex');

  const increaseWidth = () => {
    setWidth1((prevWidth) => (prevWidth === 0 ? 200 : 0));
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("http://localhost:9000/userDetails", {
          params: { email: email },
        });
   
        setUserData(response.data);
        setLoading(false);
      } catch (err) {
        setError("Failed to fetch user data.");
        setLoading(false);
      }
    };

    if (email) {
      fetchData();
    }
  }, [email]);

  const Profileopen = () => {
    setDisplay('flex');
    setDisplay2('none');
    setWidth1(0);
  };

  const homeopen = () => {
    setDisplay('none');
    setDisplay2('flex');
    setWidth1(0);
  };

  const handleProfilePicUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;
 
    const formData = new FormData();
    formData.append("profilePic", file);
    formData.append("email", email); // Ensure this is the correct email

    try {
      await axios.post("http://localhost:9000/upload-profile-pic", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      alert("Profile picture uploaded successfully!");
      // Fetch updated user data after upload
      const response = await axios.get("http://localhost:9000/userDetails", {
        params: { email: email },
      });
      console.log(response.data.profilePic)
      setUserData(response.data); // Update the user data to include the new profile picture
    } catch (error) {
      console.error("Error uploading profile picture:", error);
      alert("Failed to upload profile picture.");
    }
  };
  const [profileData, setProfileData] = useState({
    name: '',
    phoneNumber: '',
    state: '',
    email: '',
    education: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfileData((prevState) => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSave = () => {
    console.log('Profile data saved:', profileData);
    // Add your save functionality here (e.g., API call)
  };
 
  return (
    <div className="MainHome">
      <div
        className="SlidingNav"
        style={{
          width: `${width1}px`,
          height: "100%",
          transition: "width 0.5s ease",
        }}
      >
        <div className="NavBarLogo"></div>
        <div className="NavOption1" onClick={homeopen}>Home</div>
        <div className="NavOption1" onClick={Profileopen}>Profile</div>
        <div className="NavOption1">Feature 1</div>
        <div className="NavOption1">Feature 2</div>
        <div className="NavOption1">Feature 3</div>
        <div className="NavOption1">Feature 4</div>
        <div className="NavOption1">Feature 5</div>
        <div className="NavOption1">Feature 6</div>
      </div>
      <div className="NavBarMain">
        <div className="NavBarLogo"></div>
        <div className="NavOption1" onClick={homeopen}>Home</div>
        <div className="NavOption1" onClick={Profileopen}>Profile</div>
        <div className="NavOption1">Feature 1</div>
        <div className="NavOption1">Feature 2</div>
        <div className="NavOption1">Feature 3</div>
        <div className="NavOption1">Feature 4</div>
        <div className="NavOption1">Feature 5</div>
        <div className="NavOption1">Feature 6</div>
      </div>
      <div className="TweetsPage">
        <div className="HeaderTweet">
          <div className="ProfileShow">
            <div className="ProCricle">
              <div className="CricleShow">
              {userData?.profilePic ? (
                <img src={userData.profilePic}  alt="Profile" className="m1" />
              ) : (
                <div className="Placeholder">Upload Profile Picture</div>
              )}
              </div>
            </div>
            <div className="UserDetails1">Hello
               {userData?.name || "Guest"} </div>
          </div>
          <div className="NavButton">
            <button onClick={increaseWidth} className="SlideNavButton">
              <FiAlignJustify />
            </button>
          </div>
        </div>
        <div className="ContentArea" style={{ display: `${Display2}` }}>
          {loading ? (
            <p>Loading...</p>
          ) : error ? (
            <p>{error}</p>
          ) : (
            <div>
              <h2>Welcome, {userData?.name}</h2>
              <p>Email: {userData?.email}</p>
            </div>
          )}
        
        </div>
        <div className="ContentAreaProfile" style={{ display: `${Display1}` }}>
          {/* <div className="ProfilePhoto">
            <div
              className="profilepic"
              onClick={() => document.getElementById('fileInput').click()}
            >
            
              {userData?.profilePic ? (
                <img src={userData.profilePic}  alt="Profile" className="m1" />
              ) : (
                <div className="Placeholder">Upload Profile Picture</div>
              )}
            </div>
            <input
              type="file"
              id="fileInput"
              style={{ display: "none" }}
              accept="image/*"
              onChange={handleProfilePicUpload}
            />
          </div> */}
      <div className="ContentAreaProfile" style={{ display: `${Display1}` }}>
  <div className="container rounded bg-white mt-5 mb-5">
    <div className="row">
      <div className="col-md-4 col-sm-12 border-right m2">
        <div className="d-flex flex-column align-items-center text-center p-3 py-5">
        
          <img
            className="rounded-circle mt-5 m4"  onClick={() => document.getElementById('fileInput').click()}
           
            src={userData?.profilePic || img1}
            alt="Profile"
          />
            <input
              type="file"
              id="fileInput"
              style={{ display: "none" }}
              accept="image/*"
              onChange={handleProfilePicUpload}
            />
          <br></br><br></br>
          <span className="font-weight-bold">{userData?.name || "User"}</span>
         
        </div>
      </div>
      <div className="col-md-8 col-sm-12 m2">
        <div className="p-3 py-5 n1">
          <h4 className="text-right n2">Profile Settings</h4>
          <div className="form__group field" >
            <input
              type="text"
              className="form__field form-control" // Add both classes
              placeholder="Name"
              name="name"
              id="name"
              required
              value={userData.name}
              onChange={handleChange}
            />
            <label htmlFor="name" className="form__label">Name</label>
          </div>
          <div className="form__group field">
            <input
              type="text"
              className="form__field form-control"
              placeholder="Mobile Number"
              name="phoneNumber"
              id="phoneNumber"
              value={profileData.phoneNumber}
              onChange={handleChange}
            />
            <label htmlFor="phoneNumber" className="form__label">Mobile Number</label>
          </div>
          <div className="form__group field">
            <input
              type="text"
              className="form__field form-control"
              placeholder="State"
              name="state"
              id="state"
              
              onChange={handleChange}
            />
            <label htmlFor="state" className="form__label">Branch</label>
          </div>
          <div className="form__group field">
            <input
              type="email"
              className="form__field form-control"
              placeholder="Email ID"
              name="email"
              id="email"
              value={userData.email}
              onChange={handleChange}
            />
            <label htmlFor="email" className="form__label">Email ID</label>
          </div>
          <div className="form__group field">
            <input
              type="text"
              className="form__field form-control"
              placeholder="Education"
              name="education"
              id="education"
              value={profileData.education}
              onChange={handleChange}
            />
            <label htmlFor="education" className="form__label">Education</label>
          </div><br></br>
          <div className="mt-5 text-center">
            <button className="btn btn-primary profile-button" onClick={handleSave}>Save Profile</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

        </div>
      </div>
    </div>
  );
}
