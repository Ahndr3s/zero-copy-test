const { Router } = require("express");
const router = Router();
const { check } = require("express-validator");
const { loginUser, renewToken } = require("../controllers/authController");
const { validateFields } = require("../middlewares/validateFields");
const { validateJWT } = require("../middlewares/validateJWT");

router.post(
  "/",
  [
    check("email", "El email proporcionado es invalido").isEmail(),
    check("password", "La password debe tener minimo 6 caracteres").isLength({
      min: 6,
    }),
    validateFields,
  ],
  loginUser
);

router.get("/renew", validateJWT, renewToken);

module.exports = router;
