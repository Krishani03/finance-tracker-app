import jwt from 'jsonwebtoken';

// Hard-coding the secret here to bypass the process.env issue entirely
const SECRET = "your_super_secret_random_string_here";

export const generateToken = (id: string) => {
  console.log("DEBUG: generateToken called with hard-coded secret");

  return jwt.sign({ id }, SECRET, {
    expiresIn: '1h',
  });
};