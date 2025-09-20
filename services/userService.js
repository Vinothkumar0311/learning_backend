import bcrypt from "bcryptjs";
import { UserModel } from "../models/userModel.js";

export const UserService = {
  async registerUser({name, email, password, role }) {
    const existingUser = await UserModel.getUserByEmail(email);
    if (existingUser) throw new Error("User already exists");

    const hashedPassword = await bcrypt.hash(password, 10);
    const userId = email; // Using email as unique ID

    const newUser = {
      name,
      email,
      password: hashedPassword,
      role: role || "student",
      createdAt: new Date(),
    };

    await UserModel.createUser(userId, newUser);
    return { id: userId, email, role: newUser.role };
  },

  async loginUser({ email, password }) {
    const user = await UserModel.getUserByEmail(email);
    if (!user) throw new Error("User not found");

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) throw new Error("Invalid password");

    return { id: user.id, email: user.email, role: user.role };
  },

  async getAllUsers() {
    return await UserModel.getAllUsers();
  }
};
