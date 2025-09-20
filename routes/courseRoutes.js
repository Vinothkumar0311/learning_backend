// import express from "express";
// import { CourseController } from "../controllers/courseController.js";

// const router = express.Router();

// // Create course (Admin only)
// router.post("/create", CourseController.createCourse);

// // Get one course (password-protected if not admin)
// router.post("/:courseId", CourseController.getCourse);

// // Get all courses (Admin only)
// router.get("/", CourseController.getAllCourses);

// export default router;


import express from "express";
import multer from "multer";
import { CourseController } from "../controllers/courseController.js";

const router = express.Router();

// Multer setup (store file temporarily)
const upload = multer({ dest: "uploads/" });

// Upload course content file
router.post("/upload", upload.single("file"), CourseController.uploadCourseFile);

// Other course routes
router.post("/create", CourseController.createCourse);
router.get("/:courseId", CourseController.getCourse);
router.get("/", CourseController.getAllCourses);

export default router;
