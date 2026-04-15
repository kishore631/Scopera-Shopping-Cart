const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  try {

    let token = req.headers.authorization;

    if (!token)
      return res.status(401).json({ msg: "No token, auth denied" });

    // ⭐ REMOVE "Bearer "
    if (token.startsWith("Bearer "))
      token = token.slice(7);

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.userId = decoded.id;
    req.userRole = decoded.role;

    next();

  } catch (err) {
    res.status(401).json({ msg: "Token invalid" });
  }
};