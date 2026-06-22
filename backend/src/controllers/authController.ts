import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import { generateToken } from '../utils/generateToken.js';
console.log("DEBUG: Controller is using generateToken from:", '../utils/generateToken.js');



export const registerUser = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({ name, email, password: hashedPassword });
    
    // --- DIAGNOSTIC BLOCK ---
    console.log("DEBUG: Attempting to generate token for user:", user.id);
    const token = generateToken(user.id);
    console.log("DEBUG: Token generated successfully:", token);

    res.status(201).json({ 
        _id: user.id, 
        name: user.name, 
        email: user.email,
        token: token 
    });
    
  } catch (error: any) {
    console.error("DEBUG: ERROR CAUGHT IN REGISTER:", error);
    res.status(500).json({ message: 'Server Error-verified', details: error.message });
  }
};

export const loginUser = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  // 1. Check if both fields exist
  if (!email || !password) {
    return res.status(400).json({ message: 'Please provide both email and password' });
  }

  // 2. Find user
  const user = await User.findOne({ email });

  // 3. Compare password
  if (user && (await bcrypt.compare(password, user.password))) {
    // Login successful
    res.json({ token: generateToken(user.id) });
  } else {
    // Generic error
    res.status(401).json({ message: 'Invalid email or password' });
  }
};