const jwt = require('jsonwebtoken');

const generateToken = (res, adminId) => {
  const token = jwt.sign({ id: adminId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });

  const cookieOptions = {
    httpOnly: true, // Prevents client-side scripts from reading the cookie (protects against XSS)
    secure: process.env.NODE_ENV === 'production', // Cookie is only transmitted over HTTPS in prod
    sameSite: process.env.NODE_ENV === 'production' ? 'None' : 'Lax', // Cross-domain cookie configuration in prod
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days (in milliseconds)
  };

  res.cookie('token', token, cookieOptions);
  return token;
};

module.exports = generateToken;
