const { response } = require("express");
const jwt = require("jsonwebtoken");

const validateJWT = (req, res = response, next) => {
  // GET TOKEN
  token = req.header("x-token");
  if (!token) {
    return res.status(401).json({
      ok: false,
      msg: "Theres is no token in the request!!!",
    });
  }

  try {
    const { guid } = jwt.verify(token, process.env.SECRET_JWT_SEED);
    req.guid = guid;
  } catch (error) {
    return res.status(401).json({
      ok: false,
      msg: "Invalid Token!!!",
    });
  }

  next();
};

module.exports = { validateJWT };
