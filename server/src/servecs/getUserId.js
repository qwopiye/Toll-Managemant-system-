const createError = require('http-errors');
const mongoose = require("mongoose");
const User = require("../Models/userModel");

const getUserIds = async (id) => {
    try {
        const option = { password: 0 };

        // find user
        const user = await User.findById(id, option);

        if (!user) {
            throw createError(404, "User not found");
        }

        return user;
    } catch (error) {
        // invalid mongoDB ObjectId
        if (error instanceof mongoose.Error.CastError) {
            throw createError(400, "Invalid user ID format");
        }

        // re-throw other errors
        throw error;
    }
};

module.exports = { getUserIds };
