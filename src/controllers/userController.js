const userModel = require("../model/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const registerUser = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        const findUser = await userModel.findOne({ email });

        if(findUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password , 10);

        const user = await userModel.create({ name, email , password: hashedPassword, role: role || "user" });

        res.status(201).json({ message: "User registration successful" })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await userModel.findOne({ email });

        if(!user) {
            return res.status(400).json({ message: "Invalid Credentials" });
        }

        const isMatch = await bcrypt.compare(password, user.password)

        if(!isMatch) {
            return res.status(404).json({ message: "Incorrect password" })
        }

        const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1h" });

        res.json({ message: "User successfully logged-in.", token });
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}
const getUserProfile = async (req, res) => {
    res.status(200).json({ message: "Welcome to your profile!!!", user: req.user });
}

const deleteUser = async (req, res) => {
    try {
        const user = await userModel.findOneAndDelete({ _id: req.params.id });
    
        if (!user) {
            return res.status(404).json({ message: "No user found" });
        }
    
        res.status(204).json(user);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
}

module.exports = { registerUser, loginUser, getUserProfile, deleteUser }; 