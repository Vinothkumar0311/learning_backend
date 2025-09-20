import admin from "firebase-admin";
import db from "../config/firebase.js";

export const authMiddleware = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ error: "No token provided" });

    // Verify Firebase JWT
    const decodedToken = await admin.auth().verifyIdToken(token);
    req.user = decodedToken;

    // Load role from Firestore
    const userDoc = await db.collection("users").doc(decodedToken.uid).get();
    req.user.role = userDoc.exists ? userDoc.data().role : "student";

    next();
  } catch (err) {
    res.status(401).json({ error: "Unauthorized", details: err.message });
  }
};
