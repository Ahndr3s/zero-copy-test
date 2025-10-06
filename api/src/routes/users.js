const { Router } = require("express");
const router = Router();
const { validateJWT } = require("../middlewares/validateJWT");
const {
  getUsers,
  getUserById,
  createUsers,
  updateUsers,
  deleteUsers,
} = require("../controllers/usersController");

// EVERY ROUTE HAS TO BE VALIDATED
router.use(validateJWT);

router.get("/", getUsers);
router.get("/:guid", getUserById);
router.post("/", createUsers);
router.put("/:guid", updateUsers);
router.delete("/:guid", deleteUsers);

module.exports = router;
