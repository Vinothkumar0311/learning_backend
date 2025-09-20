import db from "../config/firebase.js";

const userCollection = db.collection("users");

export const UserModel = {
  async createUser(userId, userData) {
    await userCollection.doc(userId).set(userData);
  },

  async getUserByEmail(email) {
    const snapshot = await userCollection.where("email", "==", email).get();
    if (snapshot.empty) return null;
    return { id: snapshot.docs[0].id, ...snapshot.docs[0].data() };
  },

  async getUserById(userId) {
    const doc = await userCollection.doc(userId).get();
    return doc.exists ? { id: doc.id, ...doc.data() } : null;
  },

  async getAllUsers() {
    const snapshot = await userCollection.get();
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  }
};
