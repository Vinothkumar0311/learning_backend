// // import db from "../config/firebase.js";

// // const courseCollection = db.collection("courses");

// // export const CourseModel = {
// //   async createCourse(courseId, courseData) {
// //     await courseCollection.doc(courseId).set(courseData);
// //   },

// //   async getCourse(courseId) {
// //     const doc = await courseCollection.doc(courseId).get();
// //     return doc.exists ? doc.data() : null;
// //   },

// //   async getAllCourses() {
// //     const snapshot = await courseCollection.get();
// //     return snapshot.docs.map(doc => doc.data());
// //   }
// // };


// import db from "../config/firebase.js";

// const courseCollection = db.collection("courses");

// export const CourseModel = {
//   async createCourse(courseId, courseData) {
//     await courseCollection.doc(courseId).set(courseData);
//   },

//   async addCourseContent(courseId, day, content) {
//     await courseCollection
//       .doc(courseId)
//       .collection("workouts")
//       .doc(`day${day}`)
//       .set({
//         day,
//         content,
//         createdAt: new Date(),
//       });
//   },

//   async getCourse(courseId) {
//     const doc = await courseCollection.doc(courseId).get();
//     return doc.exists ? doc.data() : null;
//   },

//   async getAllCourses() {
//     const snapshot = await courseCollection.get();
//     return snapshot.docs.map(doc => doc.data());
//   }
// };

import db from "../config/firebase.js";

const courseCollection = db.collection("courses");

export const CourseModel = {
  async createCourse(courseId, courseData) {
    await courseCollection.doc(courseId).set(courseData);
  },

  async addCourseContent(courseId, day, content) {
    const courseRef = courseCollection.doc(courseId);

    // Ensure course exists
    const courseDoc = await courseRef.get();
    if (!courseDoc.exists) {
      await courseRef.set({
        courseId,
        title: courseId,
        description: "Auto-created course",
        createdAt: new Date(),
      });
    }

    // Save workout
    await courseRef.collection("workouts").doc(`day${day}`).set({
      day,
      content,
      createdAt: new Date(),
    });
  },

  async getCourse(courseId) {
    const doc = await courseCollection.doc(courseId).get();
    if (!doc.exists) return null;

    // Fetch workouts subcollection
    const workoutsSnapshot = await courseCollection
      .doc(courseId)
      .collection("workouts")
      .orderBy("day", "asc")
      .get();

    const workouts = workoutsSnapshot.docs.map((d) => d.data());

    return { id: doc.id, ...doc.data(), workouts };
  },

  async getAllCourses() {
    const snapshot = await courseCollection.get();
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  },
};
