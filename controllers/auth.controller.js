// controller for user authentication login(email or password) and
// register (name email password) on register email verifaction otp nodemailer
const Auth = require("../models/auth.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const sendEmail = require("../config/sendEmail");

// optionally verify transporter (uncomment for debug)
// transporter.verify().then(() => console.log("Mail transporter ready")).catch(console.error);

const registerController = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ message: "All required fields must be filled" });
    }

    const existingUser = await Auth.findOne({ email });
    if (existingUser) {
      return res
        .status(409)
        .json({ message: "User with this email already exists" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await Auth.create({
      name,
      email,
      password: hashedPassword,
    });

    // remove sensitive fields before returning
    const userSafe = newUser.toObject ? newUser.toObject() : { ...newUser };
    if (userSafe.password) delete userSafe.password;
    if (userSafe.__v) delete userSafe.__v;

    res
      .status(201)
      .json({ message: "User registered successfully", user: userSafe });
  } catch (error) {
    console.error("Error in registerController:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "All fields required" });
    }

    const user = await Auth.findOne({ email });
    if (!user)
      return res.status(401).json({ message: "Invalid email or password" });

    const validPass = await bcrypt.compare(password, user.password);
    if (!validPass)
      return res.status(401).json({ message: "Invalid email or password" });

    if (!process.env.JWT_SECRET) {
      console.error("JWT_SECRET missing in .env");
      return res.status(500).json({ message: "Server configuration error" });
    }

    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 24 * 60 * 60 * 1000,
    });

    const html = `
            <div style="font-family: Arial, sans-serif; color:#333;">
                <h2 style="color:#2b6cb0; margin-bottom: 0.2em;">New sign-in to your account</h2>
                <p>Hi ${user.name || ""},</p>
                <p>We noticed a sign-in to your account with the following details:</p>
                <table cellpadding="6" cellspacing="0" style="border-collapse:collapse;">
                    <tr><td style="font-weight:600;">Time:</td><td>${new Date().toLocaleString()}</td></tr>
                </table>
                <p>If this was you, no further action is required. If you did not sign in, please secure your account immediately by changing your password and reviewing your account activity.</p>
                <p style="font-size:0.9em; color:#666;">If you need help, contact support.</p>
            </div>
        `;
    await sendEmail({
      to: user.email,
      subject: "New Sign-in Notification",
      html,
    });

    res.status(200).json({ message: "Login successful", token });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  registerController,
  loginController,
};
