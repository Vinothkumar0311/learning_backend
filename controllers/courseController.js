// // import { CourseModel } from "../models/courseModel.js";
// // import { AuthService } from "../services/authService.js";

// // export const CourseController = {
// //   async createCourse(req, res) {
// //     try {
// //       const { courseId, title, description, password } = req.body;

// //       await CourseModel.createCourse(courseId, {
// //         courseId,
// //         title,
// //         description,
// //         password,  // Store password (hashed in real app)
// //         createdAt: new Date(),
// //       });

// //       res.json({ success: true, message: "Course created successfully" });
// //     } catch (err) {
// //       res.status(500).json({ error: err.message });
// //     }
// //   },

// //   async getCourse(req, res) {
// //     try {
// //       const { courseId } = req.params;
// //       const { password } = req.body; // user enters password
// //       const user = req.user;         // injected from middleware

// //       const course = await CourseModel.getCourse(courseId);
// //       if (!course) return res.status(404).json({ error: "Course not found" });

// //       const allowed = await AuthService.hasAccess(user, course, password);
// //       if (!allowed) return res.status(403).json({ error: "Access denied" });

// //       res.json(course);
// //     } catch (err) {
// //       res.status(500).json({ error: err.message });
// //     }
// //   },

// //   async getAllCourses(req, res) {
// //     try {
// //       const user = req.user;
// //       if (user.role !== "admin") {
// //         return res.status(403).json({ error: "Admins only" });
// //       }

// //       const courses = await CourseModel.getAllCourses();
// //       res.json(courses);
// //     } catch (err) {
// //       res.status(500).json({ error: err.message });
// //     }
// //   }
// // };



// import { CourseModel } from "../models/courseModel.js";
// import fs from "fs";

// export const CourseController = {
//   async createCourse(req, res) {
//     try {
//       const { courseId, title, description, password } = req.body;

//       await CourseModel.createCourse(courseId, {
//         courseId,
//         title,
//         description,
//         password,
//         createdAt: new Date(),
//       });

//       res.json({ success: true, message: "Course created successfully" });
//     } catch (err) {
//       res.status(500).json({ error: err.message });
//     }
//   },

// //   async uploadCourseFile(req, res) {
// //     try {
// //       const { courseId, day } = req.body;
// //       if (!req.file) return res.status(400).json({ error: "No file uploaded" });

// //       // Read file content
// //       const content = fs.readFileSync(req.file.path, "utf-8");

// //       // Save to Firestore under course -> workouts/day
// //       await CourseModel.addCourseContent(courseId, day, content);

// //       // Cleanup temp file
// //       fs.unlinkSync(req.file.path);

// //       res.json({ success: true, message: "Course content uploaded" });
// //     } catch (err) {
// //       res.status(500).json({ error: err.message });
// //     }
// //   },
//   async uploadCourseFile(req, res) {
//   try {
//     const { courseId, day } = req.body;
//     if (!courseId || !day) {
//       return res.status(400).json({ error: "courseId and day are required" });
//     }
//     if (!req.file) {
//       return res.status(400).json({ error: "No file uploaded" });
//     }

//     // Read file
//     const content = fs.readFileSync(req.file.path, "utf-8");

//     // Save to Firestore
//     await CourseModel.addCourseContent(courseId, day, content);

//     // Cleanup file
//     fs.unlinkSync(req.file.path);

//     res.json({ success: true, message: "Course content uploaded" });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// },

//   async getCourse(req, res) {
//     try {
//       const { courseId } = req.params;
//       const { password } = req.body;
//       const user = req.user;

//       const course = await CourseModel.getCourse(courseId);
//       if (!course) return res.status(404).json({ error: "Course not found" });

//       res.json(course);
//     } catch (err) {
//       res.status(500).json({ error: err.message });
//     }
//   },

//   async getAllCourses(req, res) {
//     try {
//       const user = req.user;
//       if (user.role !== "admin") {
//         return res.status(403).json({ error: "Admins only" });
//       }

//       const courses = await CourseModel.getAllCourses();
//       res.json(courses);
//     } catch (err) {
//       res.status(500).json({ error: err.message });
//     }
//   }
// };



import { CourseModel } from "../models/courseModel.js";
import fs from "fs";

export const CourseController = {
  // Create course manually
  async createCourse(req, res) {
    try {
      const { courseId, title, description, password } = req.body;

      if (!courseId || !title) {
        return res.status(400).json({ error: "courseId and title are required" });
      }

      await CourseModel.createCourse(courseId, {
        courseId,
        title,
        description: description || "",
        password: password || null,
        createdAt: new Date(),
      });

      res.json({ success: true, message: "Course created successfully" });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  // Upload a course content file (auto-create course if missing)
  async uploadCourseFile(req, res) {
    try {
      const { courseId, day } = req.body;
      if (!courseId || !day) {
        return res.status(400).json({ error: "courseId and day are required" });
      }
      if (!req.file) {
        return res.status(400).json({ error: "No file uploaded" });
      }

      // Read file content
      const content = fs.readFileSync(req.file.path, "utf-8");

      // Save to Firestore (auto-create course if missing)
      await CourseModel.addCourseContent(courseId, day, content);

      // Cleanup uploaded temp file
      fs.unlinkSync(req.file.path);

      res.json({
        success: true,
        message: `Course ${courseId} updated with Day ${day} content`,
        courseId,
        day,
      });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  // Fetch a single course (with workouts)
  async getCourse(req, res) {
    try {
      const { courseId } = req.params;
      // const { password } = req.body;
      const user = req.user;

      const course = await CourseModel.getCourse(courseId);
      if (!course) {
        return res.status(404).json({ error: "Course not found" });
      }

      // 🔒 Password check for students
      if (user.role !== "admin" && course.password && password !== course.password) {
        return res.status(403).json({ error: "Invalid password" });
      }

      res.json(course);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  // Fetch all courses (admin only)
  async getAllCourses(req, res) {
    try {
      const user = req.user;
      if (user.role !== "admin") {
        return res.status(403).json({ error: "Admins only" });
      }

      const courses = await CourseModel.getAllCourses();
      res.json(courses);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
};
