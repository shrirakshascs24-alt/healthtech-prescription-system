const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/userModel");

exports.register = async (req, res) => {

    const {
        name,
        email,
        password,
        role
    } = req.body;

    const hashedPassword =
        await bcrypt.hash(password, 10);

    User.createUser(
        name,
        email,
        hashedPassword,
        role,
        (err) => {

            if (err) {

                return res.status(500).json({
                    message: err.message
                });
            }

            res.json({
                message: "User Registered"
            });
        }
    );
};

exports.login = (
    req,
    res
) => {

    const {
        email,
        password
    } = req.body;

    User.findByEmail(
        email,
        async (err, user) => {

            if (!user) {

                return res.status(404).json({
                    message: "User not found"
                });
            }

            const valid =
                await bcrypt.compare(
                    password,
                    user.password
                );

            if (!valid) {

                return res.status(401).json({
                    message: "Invalid Password"
                });
            }

            const token = jwt.sign(
                {
                    id: user.id,
                    role: user.role
                },
                process.env.JWT_SECRET,
                {
                    expiresIn: "1d"
                }
            );

            res.json({
                token
            });
        }
    );
};