const userModel = require("../models/user.model");
const ApiError = require("../utils/ApiError");
const ApiResponse = require("../utils/ApiResponse");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax"
};

const register = async (req, res) => {
    const { name, email, password, role } = req.body;

    try {
        const existingUser = await userModel.findOne({ email });

        if (existingUser) {
            throw new ApiError(400, "User already exists");
        }

        const hashPass = await bcrypt.hash(password, 12);

        const user = await userModel.create({
            name,
            email,
            password: hashPass,
            role
        });

        const token = jwt.sign(
            { _id: user._id, role: user.role },
            process.env.JWT,
            { expiresIn: "1d" }
        );

        const safeUser = await userModel
            .findById(user._id)
            .select("-password");

        res.cookie("token", token, cookieOptions);

        return res.status(201).json(
            new ApiResponse(201, safeUser, "User registered successfully")
        );

    } catch (error) {
        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.message || "Internal Server Error"
        });
    }
};

const login = async (req, res) => {
    const { email, password } = req.body;

    try {
        const loggedInUser = await userModel.findOne({ email });

        if (!loggedInUser) {
            throw new ApiError(404, "User does not exist");
        }

        const isMatched = await bcrypt.compare(
            password,
            loggedInUser.password
        );

        if (!isMatched) {
            throw new ApiError(401, "Invalid credentials");
        }

        const safeUser = await userModel
            .findById(loggedInUser._id)
            .select("-password");

        const token = jwt.sign(
            { _id: safeUser._id, role: safeUser.role },
            process.env.JWT,
            { expiresIn: "1d" }
        );

        res.cookie("token", token, cookieOptions);

        return res.status(200).json(
            new ApiResponse(200, safeUser, "Login successful")
        );

    } catch (error) {
        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.message || "Internal Server Error"
        });
    }
};

const logout = async (req, res) => {
    try {
        res.clearCookie("token", cookieOptions);

        return res.status(200).json(
            new ApiResponse(200, null, "Logged out successfully")
        );

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message || "Internal Server Error"
        });
    }
};

const getCurrentUser = async (req, res) => {
    try {
        const user = await userModel
            .findById(req.user._id)
            .select("-password");

        if (!user) {
            throw new ApiError(404, "User not found");
        }

        return res.status(200).json(
            new ApiResponse(200, user, "Current user fetched successfully")
        );

    } catch (error) {
        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.message || "Internal Server Error"
        });
    }
};

module.exports = {
    register,
    login,
    getCurrentUser,
    logout
};