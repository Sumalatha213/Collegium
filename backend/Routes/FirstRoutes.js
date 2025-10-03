const express = require('express');
const Route = express.Router();
const EntireController = require("../Controllers/FirstController");
const Newdata = require("../Models/FirstModel");
const crypto = require('crypto');
const nodemailer = require('nodemailer');
const optdata1 = require('../Models/ModelOtp');
const bcrypt = require('bcryptjs');
const multer = require("multer");
const profilesch = require('../Models/profile');
const path = require("path");
const Donation = require('../Models/Donations');
const Complaint = require('../Models/Complaint');
const Post = require('../Models/posts');



const transporterGmail = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "manieerr@gmail.com",  
    pass: "fkvo uvqh jcqm pvrg"  
  },
});

const transporterOutlook = nodemailer.createTransport({
  host: "smtp.office365.com",
  port: 587,
  secure: false,
  auth: {
    user: "manishankarrahi@outlook.com",  
    pass: "zkdlagflmdgtxrhw"  
  }
});

const getTransporterBasedOnEmail = (email) => {
  if (email.endsWith("@gmail.com")) {
    return transporterGmail;
  } else if (email.endsWith("@outlook.com") || email.endsWith("@hotmail.com") || email.endsWith("@acoe.edu.in")) {
    return transporterOutlook;
  } else {
    return null;  
  }
};
const donationStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // Path to save uploaded donation files
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); // Append timestamp to filename
  },
});
// Get all donations
Route.get('/donations', async (req, res) => {
  try {
    const donations = await Donation.find(); // Fetch all donations from the database
    res.status(200).json(donations); // Respond with the donations data
  } catch (error) {
    console.error('Error fetching donations:', error);
    res.status(500).json({ message: 'Error fetching donations' });
  }
});


Route.post("/send-signup-otp", async (req, res) => {
  const { email ,password,name} = req.body;
  


  try {
   
    const existingUser = await Newdata.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: 'User already exists' });
    }

  
    const otp = crypto.randomInt(100000, 999999).toString();

   
    const otpEntry = {
      email,
      otp,
      otpExpires: Date.now() + 300000, 
    };
   
  optdata1.insertMany(otpEntry); 
  
    const transporter = getTransporterBasedOnEmail(email);
    if (!transporter) {
      return res.status(400).json({ message: "Unsupported email domain" });
    }


    const mailOptions = {
      from: transporter.options.auth.user,
      to: email,
      subject: "Signup OTP",
      text: `Dear User,

Welcome to Colleguim! We're excited to have you on board.

To complete your registration and activate your account, please verify otp:

${otp}

If you did not create an account with Colleguim, please ignore this email.

Thank you for joining us!
The Colleguim Team`,
    };


    await transporter.sendMail(mailOptions);

    res.status(200).json({ message: 'OTP sent to your email' });
  } catch (err) {
    console.error("Error sending OTP:", err);
    res.status(500).json({ message: "Error sending OTP" });
  }
});







Route.post("/add", async (req, res) => {
  try {
   
    const newData = new Newdata({
      name: req.body.name,
      email: req.body.email,
      password: password // Store hashed password
    });
    
    await newData.save();
    res.status(201).json({ message: 'Data added successfully!' });
  } catch (error) {
    res.status(500).json({ message: 'Error adding data', error });
  }
});
// Validate Signup OTP
// Validate Signup OTP
Route.post("/validate-signup-otp", async (req, res) => {
  const { email, otp, password, name } = req.body;

  try {
    // Find the OTP entry in the database

   
    const otpEntry = await optdata1.findOne({ email });
   
    
    if (!otpEntry || otpEntry.otp !== otp || otpEntry.otpExpires < Date.now()) {
      return res.status(400).json({ message: "Invalid or expired OTP" });
    }

    // OTP is valid, proceed with registration
    // const hashedPassword = await bcrypt.hash(password, 10); // Hash the password
    const newUser = new Newdata({
      name,
      email,
      password: password,
    
    });

    await newUser.save(); // Save the new user to the database

    // Cleanup the OTP entry
    await optdata1.deleteOne({ email }); // Delete the OTP entry from the database

    res.status(200).json({ message: "Signup successful!" });
  } catch (err) {
    console.error("Error validating OTP:", err);
    res.status(500).json({ message: "Error validating OTP" });
  }
});


// User login
Route.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await Newdata.findOne({ email });
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    
  
    if (password!==user.password) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
   
    res.status(200).json({ message: 'Login successful' });
  } catch (error) {
    console.error('Error occurred:', error.message);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Forgot password - send OTP based on email domain
Route.post("/forgot-password", async (req, res) => {
  const { email } = req.body;

  try {
    const user = await Newdata.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Generate OTP and save it to user
    const otp = crypto.randomInt(100000, 999999).toString();
    user.otp = otp;
    user.otpExpires = Date.now() + 300000; // OTP valid for 5 minutes
    await user.save();

    // Get the appropriate transporter based on email domain
    const transporter = getTransporterBasedOnEmail(email);
    if (!transporter) {
      return res.status(400).json({ message: "Unsupported email domain" });
    }

 
    const mailOptions = {
      from: transporter.options.auth.user,  
      to: email,
      subject: "Password Reset OTP",
      text: `Dear ${user.name},

Here is your OTP: ${otp}. It is valid for 5 minutes.

Best regards,
Your Security Team`
    };

   
    await transporter.sendMail(mailOptions);

    res.status(200).json({ message: `OTP sent to your ${email.includes("gmail.com") ? 'Gmail' : 'Outlook'} email.` });
  } catch (err) {
    console.error("Error sending OTP:", err);
    res.status(500).json({ message: "Error sending OTP" });
  }
});


Route.post("/reset-password", async (req, res) => {
  const { email, otp, newPassword } = req.body;

  try {
    const user = await Newdata.findOne({ email });
    if (!user || user.otp !== otp || user.otpExpires < Date.now()) {
      return res.status(400).json({ message: "Invalid or expired OTP" });
    }

  
   
    user.password = newPassword; 
    user.otp = undefined; 
    user.otpExpires = undefined; 
    await user.save();

    res.status(200).json({ message: "Password reset successful" });
  } catch (err) {
    console.error("Error resetting password:", err);
    res.status(500).json({ message: "Error resetting password" });
  }
});

// Other routes...
Route.post("/Set-user", EntireController.set_user);
Route.get("/getalldata", EntireController.getAllData);
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // Path to save the uploaded files
  },
  filename: (req, file, cb) => {
    cb(null, file.originalname); // Preserve the original file name
  }
});

const upload = multer({ storage: storage });

// Route to handle profile picture upload
Route.post("/upload-profile-pic", upload.single("profilePic"), async (req, res) => {
  const email = req.body.email; // Get the email from request body

  // Debugging logs
  console.log("Email received on server:", email); // Log the received email
  console.log("File received:", req.file); // Log the received file

  if (!email) {
    console.error("Email is undefined!");
    return res.status(400).json({ message: "Email is required" });
  }

  const profilePicPath = req.file.path; // Path to the uploaded file
  const profilePicUrl = `https://colleguim-1.onrender.com/${profilePicPath}`;

  try {
    // Update the user record with the profile picture path
   const updatedProfile = await profilesch.findOneAndUpdate(
  { email: email }, // Search by email
  { profilePicture: profilePicUrl }, // Update the profile picture path
  { new: true, upsert: true } // Return the updated document, create if it doesn't exist
);
    

    res.status(200).json({ message: "Profile picture uploaded successfully!" });
  } catch (error) {
    console.error("Error saving profile picture:", error);
    res.status(500).json({ message: "Error saving profile picture." });
  }
});
Route.get('/userDetails', async (req, res) => {
  const email = req.query.email;

  if (!email) {
    return res.status(400).json({ error: 'Email is required' });
  }

  try {
    const user = await Newdata.findOne({ email: email });

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

      // Fetch profile picture from the profile model
    const profile = await profilesch.findOne({ email: email });
    if(!profile)
    {
      return res.status(200).json({
        name: user.name,
        email: user.email, // Include profile picture if exists
      });
    }
    else{
      
      return res.status(200).json({
        name: user.name,
        email: user.email,
        profilePic: profile.profilePicture, // Include profile picture if exists
      });
    }
   
  } catch (err) {
    console.error('Error fetching user data:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});
const donationUpload = multer({ storage: donationStorage });

// POST endpoint for adding a donation
Route.post('/add-donation', upload.fields([{ name: 'personImage' }, { name: 'qrScanImage' }]), async (req, res) => {
  const { donationPurpose, donationWho } = req.body; // Get data from request body
  const personImage = req.files['personImage'][0]; // Get the uploaded person's image
  const qrScanImage = req.files['qrScanImage'][0]; // Get the uploaded QR scan image

  try {
    const newDonation = new Donation({
      donationPurpose,
      donationWho,
      personImage: personImage.filename, // Store the filename for the person's image
      qrScanImage: qrScanImage.filename, // Store the filename for the QR scan image
    });

    await newDonation.save(); // Save the donation to the database

    res.status(201).json({
      message: 'Donation added successfully!',
      data: newDonation,
    });
  } catch (error) {
    console.error('Error saving donation:', error);
    res.status(500).json({ message: 'Error saving donation' });
  }
});
Route.delete('/donationsDelete/:id', async (req, res) => {
  try {
    const donationId = req.params.id;
    await Donation.findByIdAndDelete(donationId); // Assuming you have a Donation model
    res.status(204).send(); // No content to send back
  } catch (error) {
    console.error('Error deleting donation:', error);
    res.status(500).send('Error deleting donation');
  }
});
Route.post('/update-user', async (req, res) => {
  const { email, name } = req.body; // Extract email and name
  console.log(req.body);
  console.log(name);
  try {
      const user = await Newdata.findOneAndUpdate(
          { email },
          { name }, 
     
      );
      if (!user) return res.status(404).send('User not found');
      res.status(200).json(user); // Send back updated user data
  } catch (error) {
      console.error(error);
      res.status(500).send('Server error');
  }
});
const storageCom = multer.diskStorage({
  destination: (req, file, cb) => {
      cb(null, 'uploads/'); // Ensure this directory exists
  },
  filename: (req, file, cb) => {
      cb(null, `${Date.now()}-${file.originalname}`); // Preserve the original file name with a timestamp
  }
});

const upload1 = multer({ storage:storageCom });

Route.get('/complaints', async (req, res) => {
  try {
      const complaints = await Complaint.find(); 
      res.json(complaints);
  } catch (error) {
      console.error(error);
      res.status(500).send('Server Error');
  }
});

Route.delete('/complaints/:id', async (req, res) => {
  try {
      const complaintId = req.params.id;
      await Complaint.findByIdAndDelete(complaintId);
      res.status(200).send({ message: 'Complaint deleted successfully' });
  } catch (error) {
      res.status(500).send({ error: 'Error deleting complaint' });
  }
});


Route.post('/complaints', upload1.single('image'), async (req, res) => {
  const { place, complaint,image } = req.body;
  const imagePath = req.file.path;
  console.log(imagePath)

  try {
      const newComplaint = new Complaint({
          place:place,
          complaint:complaint,
          imageUrl :imagePath
      });

      await newComplaint.save();
      res.status(201).json({ message: 'Complaint submitted successfully!', complaint: newComplaint });
  } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Error submitting complaint', error: error.message });
  }
});
Route.get('/api/user', async (req, res) => {
  const email = req.query.email;

  try {
      const user = await Newdata.findOne({ email });
      console.log('hello');
      if (user) {
          return res.status(200).json({ name: user.name }); // Returns user's name
      } else {
          return res.status(404).json({ message: 'User not found' });
      }
  } catch (error) {
      return res.status(500).json({ message: 'Server error' });
  }
});
const storagecom = multer.diskStorage({
  destination: (req, file, cb) => {
      cb(null, 'uploads/'); // Specify your upload directory
  },
  filename: (req, file, cb) => {
      cb(null, Date.now() + path.extname(file.originalname)); // Unique filename
  },
});

const upload2 = multer({ storage:storageCom });

// Route to create a new post
Route.post('/api/posts', upload2.single('photo'), async (req, res) => {
  const { email, description,name } = req.body;
  let photoPath = null;

  if (req.file) {
      photoPath = req.file.path; // Store the path of the uploaded file
  }

  try {
      const newPost = new Post({
          email : email,
          description : description,
          name: name,
          photo: photoPath,
      });

      await newPost.save();
      return res.status(201).json({ message: 'Post created successfully', post: newPost });
  } catch (error) {
      return res.status(500).json({ message: 'Server error' });
  }
});
Route.get('/api/posts', async (req, res) => {
  try {
      const posts = await Post.find();
      res.json(posts);
  } catch (error) {
      res.status(500).json({ message: "Failed to fetch posts", error });
  }
});
const handleDelete = async (postId) => {
    try {
        const response = await fetch(`https://colleguim-1.onrender.com/api/posts/${postId}`, {
            method: 'DELETE',
        });

        if (response.ok) {
            // Successfully deleted the post
            setPosts(posts.filter(post => post.id !== postId)); // Update local state
            alert('Post deleted successfully!');
        } else {
            const errorData = await response.json();
            console.error('Failed to delete post', errorData);
            alert('Failed to delete post');
        }
    } catch (error) {
        console.error('Error deleting post', error);
    }
};

Route.delete('/api/posts/:id', async (req, res) => {
  try {
      const postId = req.params.id; // Get post ID from URL parameters
      const result = await Post.findByIdAndDelete(postId); // Delete the post from the database

      if (!result) {
          return res.status(404).json({ message: 'Post not found' }); // Handle case where post is not found
      }

      res.status(204).send(); // Respond with 204 No Content if successful
  } catch (error) {
      console.error("Error deleting post:", error);
      res.status(500).json({ message: 'Server error' }); // Handle server errors
  }
});
Route.post('/:id/like', async (req, res) => {
  const { email } = req.body; // Get email from request body
  try {
      const post = await Post.findById(req.params.id);
      if (!post.likes.includes(email)) {
          post.likes.push(email); // Add email to likes if not already present
          await post.save();
          res.status(200).send(post);
      } else {
          res.status(400).send({ message: "Already liked" });
      }
  } catch (error) {
      res.status(500).send({ message: "Failed to like post", error });
  }
});

// Unlike a post
Route.post('/:id/unlike', async (req, res) => {
  const { email } = req.body; // Get email from request body
  try {
      const post = await Post.findById(req.params.id);
      if (post.likes.includes(email)) {
          post.likes = post.likes.filter(like => like !== email); // Remove email from likes
          await post.save();
          res.status(200).send(post);
      } else {
          res.status(400).send({ message: "Not liked yet" });
      }
  } catch (error) {
      res.status(500).send({ message: "Failed to unlike post", error });
  }
});
Route.get('/:postId/comments', async (req, res) => {
  try {
      const post = await Post.findById(req.params.postId);
      if (!post) {
          return res.status(404).json({ message: 'Post not found' });
      }
      res.json(post.comments);
  } catch (error) {
      console.error("Error fetching comments:", error);
      res.status(500).json({ message: 'Server error' });
  }
});

// Add a new comment to a specific post
Route.post('/:postId/comments', async (req, res) => {
  const { name, email, comment } = req.body;
  
  try {
      const post = await Post.findById(req.params.postId);
      if (!post) {
          return res.status(404).json({ message: 'Post not found' });
      }

      const newComment = { name, email, comment };
      post.comments.push(newComment);
      await post.save();

      res.status(201).json(newComment);
  } catch (error) {
      console.error("Error adding comment:", error);
      res.status(500).json({ message: 'Server error' });
  }
});
// Assuming you have an Express.js setup
Route.delete('/:postId/comments/:commentId', async (req, res) => {
  const { postId, commentId } = req.params;

  try {
      // Assuming you have a Post model
      const post = await Post.findById(postId);
      if (!post) {
          return res.status(404).send("Post not found");
      }

      // Find the comment by ID and remove it
      post.comments = post.comments.filter(comment => comment._id.toString() !== commentId);
      await post.save();

      res.status(204).send(); // No content to send back
  } catch (error) {
      res.status(500).send("Error deleting comment");
  }
});

const storageCent = multer.diskStorage({
  destination: (req, file, cb) => {
      cb(null, 'uploads/'); // Specify upload directory
  },
  filename: (req, file, cb) => {
      cb(null, Date.now() + path.extname(file.originalname)); // Rename the file
  }
});
const mongoose = require('mongoose');


const itemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  rollno: { type: String, required: true },
  itemName: { type: String, required: true },
  description: { type: String, required: true },
  place: { type: String, required: true },
  phone: { type: String, required: true },
  image: { type: String, required: true },
  email: { type: String, required: true },
  type: { type: String, enum: ['lost', 'found'], required: true },
});

const Item = mongoose.model('Item', itemSchema);
const upload90 = multer({ storage:storageCent});
Route.post('/api/lostfound', upload90.single('image'), async (req, res) => {
  const { name, rollno, itemName, description, place, phone, email, type } = req.body;

  const newItem = new Item({
      name,
      rollno,
      itemName,
      description,
      place,
      phone,
      image: req.file.path, // Path to the uploaded image
      email,
      type,
  });

  try {
      await newItem.save();
      res.status(201).json({ message: 'Item submitted successfully!' });
  } catch (error) {
      console.error('Error saving item:', error);
      res.status(500).json({ message: 'Failed to submit the item. Please try again.' });
  }
});
Route.get('/api/lostfound', async (req, res) => {
  try {
      const items = await Item.find({});
      res.status(200).json(items);
  } catch (error) {
      res.status(500).json({ message: 'Error fetching items.', error });
  }
});
Route.delete('/api/lostfound/:id', async (req, res) => {
  try {
      const { id } = req.params;
      const result = await Item.findByIdAndDelete(id);
      
      if (!result) {
          return res.status(404).json({ message: 'Item not found.' });
      }

      res.status(200).json({ message: 'Item deleted successfully.' });
  } catch (error) {
      console.error("Error deleting item:", error);
      res.status(500).json({ message: 'Failed to delete item.' });
  }
});
Route.post('/posts', async (req, res) => {
  const { userEmail } = req.body;

  if (!userEmail) {
      return res.status(400).json({ error: "User email is required." });
  }

  try {
      const posts = await Post.find({ email: userEmail }); // Fetch posts by email
      res.status(200).json(posts);
  } catch (error) {
      console.error("Error fetching posts:", error);
      res.status(500).json({ error: "An error occurred while fetching posts." });
  }
});









module.exports = Route;
