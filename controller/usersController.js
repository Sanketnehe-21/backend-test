const User = require('../models/users.js');
const asyncHandler = require('../utils/asyncHandler.js');

const usersController = {
    getUsers: asyncHandler(async (req, res) => {
        try {
            const users = await User.find();
            res.json(users);
        } catch (err) {
            res.status(500).json({ error: err.message });
            console.log(err)
        }
    }),

    createUser: asyncHandler(async (req, res) => {
        try {
            const { name, email, age } = req.body;

            const existingUser = await User.findOne({ name });
            if (existingUser) {
                return res.status(400).json({ error: "User with this name already exists" });
            }

            const existingEmail = await User.findOne({ email });
            if (existingEmail) {
                return res.status(400).json({ error: "User with this email already exists" });
            }

            const user = new User({ name, email, age });
            const savedUser = await user.save();

            res.status(201).json({
                message: "User created",
                data: savedUser
            });

        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }),

    getUserById: asyncHandler(async (req, res) => {
        try {
            const user = await User.findById(req.params.id);
            res.json(user);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }),

    updateUserById: asyncHandler(async (req, res) => {
        try {
            const { name, email, age } = req.body;

            const user = await User.findById(req.params.id);
            if (!user) {
                return res.status(404).json({ error: "User not found" });
            }
            if (name && name !== user.name) {
                const existingUser = await User.findOne({ name });
                if (existingUser) {
                    return res.status(400).json({ error: "User with this name already exists" });
                }
            }
            if (email && email !== user.email) {
                const existingEmail = await User.findOne({ email });
                if (existingEmail) {
                    return res.status(400).json({ error: "User with this email already exists" });
                }
            }

            user.name = name ?? user.name;
            user.email = email ?? user.email;
            user.age = age ?? user.age;

            await user.save();

            res.json(user);

        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }),

    deleteUserById: asyncHandler(async (req, res) => {
        try {
            const user = await User.findByIdAndDelete(req.params.id);

            res.json({
                message: "User Deleted",
                data: user
            });

        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }),
}
module.exports = usersController;