const jwt = require("jsonwebtoken");

async function authUser(req, res, next) {

  const token = req.cookies.token;

  // Check token exists
  if (!token) {
    return res.status(401).json({
      message: "Unauthorized"
    });
  }

  try {

    // Verify token
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    // Store decoded user data in req.user
    req.user = decoded;

    // Move to next function/controller
    next();

  } catch (error) {

    return res.status(401).json({
      message: "Invalid Token"
    });

  }
}

module.exports = {authUser};