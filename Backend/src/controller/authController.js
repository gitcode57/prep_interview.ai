const userModel = require('../models/user.model');
const blacklistModel = require('../models/blacklist.model');
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')


const  registerUserController = async (req, res) => {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
        return res.status(400).json({ message: 'All fields are required' });
   
    }
    const isUserExists = await userModel.findOne({ email });

    if (isUserExists) {
        return res.status(400).json({ message: 'User already exists' });
    }
    const hash = await bcrypt.hash(password, 10);
    const User = await userModel.create({
        username,
        email,
        password: hash
    })

    const token = jwt.sign({ id: User._id, username: User.username },
         process.env.JWT_SECRET,
          { expiresIn: '1d' });

          res.cookie('token', token)
    return res.status(201).json({ message: 'User registered successfully', 
        user:{
            id: User._id,
            username: User.username,
            email: User.email
        }
    });

}

const loginUserController = async (req, res) =>{
    const { email, password } =req.body

     const user = await userModel.findOne({email})

     if(!user){
        return res.status(400).json({
            message: "Invalid email or password"
        })
     }

      const token = jwt.sign({ id: user._id, username: user.username },
         process.env.JWT_SECRET,
          { expiresIn: '1d' });

          res.cookie('token', token)
        return res.status(200).json({
            message: "User logged in successfully",
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        })

}

const logoutUserController = async (req, res) => {
    const token = req.cookies.token;

    if (token) {
        await blacklistModel.create({ token });
    }

    res.clearCookie('token');
    return res.status(200).json({
        message: "User logged out successfully"
    })
}

const getMeController = async (req, res) => {
    const user = await userModel.findById(req.user.id);

    return res.status(200).json({
        message: "User found successfully",
        user:{
            id: user._id,
            username: user.username,
            email: user.email
        }
    });
};

module.exports = {
    registerUserController,
    loginUserController,
    logoutUserController,
    getMeController
}