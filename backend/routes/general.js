const router = require("express").Router();
const { getUsers, getDashboard } = require("../controllers/generalController");
const { protect, adminOnly } = require("../middleware/auth");

router.get("/users", protect, adminOnly, getUsers);
router.get("/dashboard", protect, getDashboard);

module.exports = router;
