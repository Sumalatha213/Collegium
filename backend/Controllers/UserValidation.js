const User = require("../models/FirstModel"); 
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


const login = async (req, res) => {
  console.log(req.body);
  const { email, password } = req.body;
  
  try {
  
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

   
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.bcryptjson({ message: "Invalid password" });
    }

  
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });


    res.status(200).json({
      message: "Login successful",
      user: { id: user._id, email: user.email, name: user.name },
      token,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

const register = async (req, res) => {
    const data = req.body;
    console.log(req.body);
    User.insertMany(data)
    .then(result =>{
      
        return res.status(201).json("all records inserted");
    })
    .catch(err=>{
        return res.status(500).json(err);
    })
};

module.exports = { register };


module.exports = { login };
