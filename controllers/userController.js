import { UserService } from "../services/userService.js";

export const UserController = {
  async register(req, res) {
    console.log(req.body);
    try {
      const { name, email, password, role } = req.body;
      const user = await UserService.registerUser({ name,email, password, role });
      res.json({ success: true, user });
    } catch (err) {
      res.status(400).json({ success: false, error: err.message });
    }
  },

  async login(req, res) {
    console.log(req.body);
    try {
      const { email, password } = req.body;
      const user = await UserService.loginUser({ email, password });
      res.json({ success: true, user });
    } catch (err) {
      res.status(400).json({ success: false, error: err.message });
    }
  },

  async getAll(req, res) {
    try {
      if (req.user.role !== "admin") {
        return res.status(403).json({ error: "Admins only" });
      }
      const users = await UserService.getAllUsers();
      res.json({ success: true, users });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
};
