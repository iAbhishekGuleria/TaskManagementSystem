const router = require("express").Router();
const { getProjects, createProject, updateProject, deleteProject } = require("../controllers/projectController");
const { protect, adminOnly } = require("../middleware/auth");

router.use(protect);

router.get("/", getProjects);
router.post("/", adminOnly, createProject);
router.put("/:id", adminOnly, updateProject);
router.delete("/:id", adminOnly, deleteProject);

module.exports = router;
