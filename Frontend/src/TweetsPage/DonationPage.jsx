import React, { useEffect, useState } from 'react';
import './Template.css';
import { TbCircleLetterC } from "react-icons/tb";
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './HomePagecss.css'
import { FaRegBell } from "react-icons/fa";
import Slider from "react-slick";
import Home from './profile';
import { colors } from '@mui/material';
import { FaFacebook } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import img1 from './images/images.jpeg'
import img2 from './images/prabhakar.png'
import img4 from './images/22A91A04L9.png'
import Donations from './Haarikaa';
import Main from '../components/Main/Main';
import ContextProvider from '../context/Context';
import ComplaintForm from '../Report/HygienePortal';
import ComplaintsList from '../Report/ComplaintList';
import img12 from './images/prathyushaprofile.jpg'
import img14 from './images/Haarika.jpg'


const ProfilePage = () => {
  const [isMobile, setIsMobile] = useState(window.matchMedia("(max-width: 990px)").matches);
  const [mobileMenuVisible, setMobileMenuVisible] = useState(false);
  const [compactDashboard, setCompactDashboard] = useState(false);

 
  const [email, setEmail] = useState('');
  const [userData, setUserData] = useState({});
  const [Display1, setDisplay] = useState('flex');
  const [Display2, setDisplay2] = useState('none');
  const [Display3, setDisplay3] = useState('none');
  const [Display4, setDisplay4] = useState('none');
  const [Display5, setDisplay5] = useState('none');
  const [Display6, setDisplay6] = useState('none');
  const [Display7, setDisplay7] = useState('none');
  const [name, setName] = useState('');
  const [rollNo, setRollNo] = useState('');
  const [file, setFile] = useState(null);
  const [comments, setComments] = useState('');
  const handleSave = async () => {
    try {
      console.log(profileData.name);
        const response = await axios.post("http://localhost:9000/update-user", {
            email: email,
            name: profileData.name, // Include fields you want to update
        });
        setUserData(response.data); // Update user data with the response
        window.location.reload();
    } catch (error) {
        console.error("Error updating profile:", error);
        alert("Failed to update profile.");
    }
};

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log({ name, rollNo, file, comments });
  };

  useEffect(() => {
    const emailFromLocation = location.state?.email;
    if (emailFromLocation) {
      setEmail(emailFromLocation);
      localStorage.setItem('email', emailFromLocation);
    } else {
      const storedEmail = localStorage.getItem('email');
      if (storedEmail) {
        setEmail(storedEmail);
      }
    }
  }, [location]);
  const navi=useNavigate();
  const Profileopen = () => {
     navi('/Profile')
  };

  const homeopen = () => {
    setDisplay('none');
    setDisplay2('flex');
    setDisplay3('none');
    setDisplay4('none');
    setDisplay5('none')
    setDisplay6('none')
    setDisplay7('none');
   
  };
  const Teamopen = () => {
    setDisplay('none');
    setDisplay2('none');
    setDisplay3('flex');
    setDisplay4('none');
    setDisplay5('none')
    setDisplay6('none')
    setDisplay7('none');
  
  };
  const Comopen = () => {
  
    setDisplay('none');
    setDisplay2('none');
    setDisplay3('none');
    setDisplay4('flex');
    setDisplay5('none')
    setDisplay6('none')
    setDisplay7('none');
 
  };
  const Donopen = () => {
  
    setDisplay('none');
    setDisplay2('none');
    setDisplay3('none');
    setDisplay4('none');
    setDisplay5('flex')
    setDisplay6('none')
    setDisplay7('none');
  
  };
  const Gemopen = () => {
  
    setDisplay('none');
    setDisplay2('none');
    setDisplay3('none');
    setDisplay4('none');
    setDisplay5('none')
    setDisplay6('flex')
    setDisplay7('none');
  
  };
  const Praopen = () => {
  
    setDisplay('none');
    setDisplay2('none');
    setDisplay3('none');
    setDisplay4('none');
    setDisplay5('none')
    setDisplay6('none')
    setDisplay7('flex');
  
  };

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.matchMedia("(max-width: 990px)").matches);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const dropdownToggles = document.querySelectorAll('.dashboard-nav-dropdown-toggle');

    const handleDropdownClick = (e) => {
      const dropdown = e.target.closest('.dashboard-nav-dropdown');
      dropdown.classList.toggle('show');
      const nestedDropdowns = dropdown.querySelectorAll('.dashboard-nav-dropdown');
      nestedDropdowns.forEach(d => d.classList.remove('show'));
      const siblingDropdowns = dropdown.parentNode.querySelectorAll('.dashboard-nav-dropdown');
      siblingDropdowns.forEach(s => s !== dropdown && s.classList.remove('show'));
    };

    dropdownToggles.forEach(toggle => toggle.addEventListener('click', handleDropdownClick));

    return () => {
      dropdownToggles.forEach(toggle => toggle.removeEventListener('click', handleDropdownClick));
    };
  }, []);

  const handleMenuToggle = () => {
    if (isMobile) {
      setMobileMenuVisible(!mobileMenuVisible);
    } else {
      setCompactDashboard(!compactDashboard);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("http://localhost:9000/userDetails", {
          params: { email: email },
        });
        setUserData(response.data);
      } catch (err) {
        console.log(err);
      }
    };

    if (email) {
      fetchData();
    }
  }, [email]);

  const handleLogout = () => {
    localStorage.clear();
    navigate('/', { replace: true });
  };

  const settings = {
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1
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
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfileData((prevState) => ({
      ...prevState,
      [name]: value
    }));
  };


  return (
    <div className={`dashboard ${compactDashboard ? 'dashboard-compact' : ''}`}>
      <div className={`dashboard-nav ${mobileMenuVisible ? 'mobile-show' : ''}`}>
        <header>
          <a href="#!" className="menu-toggle" onClick={handleMenuToggle}>
            <i className="fas fa-bars"></i>
          </a>
          <a href="#" className="brand-logo">
            <TbCircleLetterC className='k1' /> <span>Collegium</span>
          </a>
          <div className='profile-view'></div>
        </header>
        <nav className="dashboard-nav-list">
          <a  className="dashboard-nav-item" onClick={Profileopen}><i className="fas fa-home" ></i> Home</a>
     
          

          <DropdownMenu title="Features" iconClass="fa-solid fa-folder">
           <b onClick={Praopen}> <DropdownItem title="Problem Reporting"  /></b>
           {email === 'manieerr@gmail.com' && ( // Conditionally render the delete button only for manieerr@gmail.com
  <b onClick={Comopen}> <DropdownItem title="Complaints"  /></b>
                )}
           <b onClick={Donopen}> <DropdownItem title="Donations"  /></b>
         
            <DropdownItem title="Market" />
            <DropdownItem title="Lost and Found" />
          </DropdownMenu>


          <a  className="dashboard-nav-item" onClick={Gemopen}><i class="fa-solid fa-star"></i>Gemini</a>
          <a  className="dashboard-nav-item" onClick={homeopen}><i className="fas fa-user"></i> Profile</a>
          <a  className="dashboard-nav-item" onClick={Teamopen}><i className="fas fa-file-upload" ></i> Team Members</a>
          <div className="nav-item-divider"></div>
          <a href="#!" onClick={handleLogout} className="dashboard-nav-item"><i className="fas fa-sign-out-alt"></i> Logout</a>
        </nav>
      </div>

      <div className="dashboard-app">
        <header className="dashboard-toolbar">
          <a href="#!" className="menu-toggle" onClick={handleMenuToggle}><i className="fas fa-bars"></i></a>
          <div className='profile-view'>

            <div className='space1'>
              <span className="word"></span>
              <span className="word">Hello <b style={{color:'black'}}> {userData.name}</b></span>
            </div>
            <div className='cricle-show'>
            {userData?.profilePic ? (
                <img src={userData.profilePic} alt="Profile" className="m1" />
              ) : (
                <img src={img1} alt="Profile" className="m1" />
              )}
            </div>
          </div>
        </header>
        <div className="dashboard-content" >
          <div className='mk1' style={{ display: `${Display1}` }}>
          <div className='o1'>
            <Home />

          </div>
   <div className='about-us'>
    <div className='About-Main'>
      <div><b><a class="btn-shine" target="_blank">About Us</a></b></div><br></br>
      <div><a class="btn-shine1" target="_blank">Welcome to Aditya University Connect, your all-in-one platform for community support, collaboration, and engagement. Whether you’re a student, faculty member, or alumnus, Aditya University Connect offers a space to solve problems, share resources, and make a positive impact on campus and beyond.<br></br><br></br>
      Our mission is to create a digital community where members of Aditya University can come together to exchange ideas, support one another, and work toward the common good. We aim to facilitate meaningful connections that go beyond social interaction, fostering an environment where issues can be addressed and solutions shared.</a></div>
    </div>
   </div>
   <div><b><a class="btn-shine" target="_blank">Features We Include</a></b></div>
   <div class="container1">
  <div class="card">
    <div class="box">
      <div class="content">
        <h2>01</h2>
        <h3>Questions</h3>
        <p>Welcome to our platform, where you can ask questions, share knowledge, and rate the best answers to help the community grow. Join us to make learning easier for everyone!</p>
        <a href="#">Use</a>
      </div>
    </div>
  </div>

  <div class="card">
    <div class="box">
      <div class="content">
        <h2>02</h2>
        <h3>Buying and Selling</h3>
        <p>
        Welcome to our college marketplace, where students can easily buy, sell, and exchange items within the campus community. Connect, trade, and find great deals right here!</p>
        <a href="#">Use</a>
      </div>
    </div>
  </div>

  <div class="card">
    <div class="box">
      <div class="content">
        <h2>03</h2>
        <h3>Donations</h3>
        <p>
        Welcome to our college donations platform, dedicated to supporting peers in need and providing aid during natural disasters and relief operations. Together, we create a stronger, more compassionate community through generosity and action.</p>
        <a href="#">Use</a>
      </div>
    </div>
  </div>
  <div class="card">
    <div class="box">
      <div class="content">
        <h2>03</h2>
        <h3>Problems Report</h3>
        <p>Welcome to our platform, where you can report campus issues and concerns for quick resolution. Help us improve the community by keeping everyone informed and proactive!</p>
        <a href="#">Use</a>
      </div>
    </div>
  </div>
</div>
<div className='Main-footer'>
     <div className='footerHeading'>Colleguim.com</div>
     <div className='footericons'>
         <div className='iconsArrange'>
          <FaFacebook className='space2'/>
          <FaWhatsapp className='space2'/>
          <FaInstagram className='space2'/>
          <FaTwitter className='space2'/>
         </div>
     </div>
     <div className='footericons1'>
         <div>@2023|Designed by Colleguim Team|All rights Reserved</div>
     </div>
</div>



</div>
<div className='mk2' style={{ display: `${Display2}` }} >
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
          <span className="font-weight-bold"><b style={{fontSize:'14px'}}>{userData?.name || "User"}</b></span>
         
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
              
              onChange={handleChange}
            />
            <label htmlFor="name" className="form__label">Name</label>
          </div>
     
       
      
            
       <br></br>
          <div className="mt-5 text-center">
            <button className="btn btn-primary profile-button" onClick={handleSave} style={{background:'rgb(57, 57, 57)'}}>Save Profile</button>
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
};

const DropdownMenu = ({ title, iconClass, children }) => (
  <div className="dashboard-nav-dropdown">
    <a href="#!" className="dashboard-nav-item dashboard-nav-dropdown-toggle">
      <i className={iconClass}></i> {title}
    </a>
    <div className="dashboard-nav-dropdown-menu">
      {children}
    </div>
  </div>
);

const DropdownItem = ({ title }) => (
  <a href="#" className="dashboard-nav-dropdown-item">{title}</a>
);

export default ProfilePage;
