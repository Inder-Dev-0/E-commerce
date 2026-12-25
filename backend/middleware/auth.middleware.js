import jwt from 'jsonwebtoken';

const authUser = (req, res, next) => {
  const { token } = req.headers;

  if (!token) {
    return res.status(401).json({success: false, message: 'Access denied. No token provided.' });
  }

  try {
    const token_decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.body.userId = token_decoded.id;
    next();
  } catch (error) {
    console.error('Token verification failed:', error);
    res.status(400).json({ success: false, message: 'Invalid token.' });
  }
}

export default authUser;