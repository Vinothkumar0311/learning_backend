export const AuthService = {
  async hasAccess(user, course, inputPassword = null) {
    // If user has full permission (e.g., "admin"), allow access
    if (user.role === "admin") {
      return true;
    }

    // Otherwise, check if password matches
    if (course.password && inputPassword === course.password) {
      return true;
    }

    return false;
  }
};
