const router = require("express").Router();
const { getTasks, createTask, updateTask, deleteTask } = require("../controllers/taskController");
const { protect, adminOnly } = require("../middleware/auth");

router.use(protect);

router.get("/", getTasks);
router.post("/", adminOnly, createTask);
router.put("/:id", updateTask);
router.delete("/:id", adminOnly, deleteTask);

module.exports = router;
