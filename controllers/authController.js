const User = require("../models/usersModel");
const dotenv = require("dotenv");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
dotenv.config();


// register 
async function register(req, res) {
    try {
        const { email, name, password } = req.body;
        if (!email || !name || !password) {
            return res.status(400).json({ message: 'email, name and password are required' });
        }

        const existEmail = await User.findOne({ email }); // check if the email already exists
        const existName = await User.findOne({ name }); // check if the name already exists

        if (existEmail) return res.status(409).json({ message: 'email already exists' });
        if (existName) return res.status(409).json({ message: 'name already exists' });

        const hashedPass = await bcrypt.hash(password, 12); //hashing password

        //create user in database
        const user = await User.create({
            name,
            email,
            password: hashedPass,
        });

        //generate token
        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '4h' },
        );

        const data = {
            name: name,
            email: email
        };

        res.status(201).json({ message: 'user created', token, data });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'internal server error' });
    }
}


//login
async function login(req, res) {
    try {
        const { email, password } = req.body;
        if (!email || !password) return res.status(400).json({ message: 'email and password are required' });

        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: 'invalid email or password' });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: 'invalid email or password' });

        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET,
            {expiresIn: '4h'},
        );

        res.status(200).json({ message: 'login successfully', token, email, name: user.name });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'internal server error' });
    }
}