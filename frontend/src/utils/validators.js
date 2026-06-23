export function validateAuthForm({ isLogin, name, email, password }) {
    const errors = {};

    if (!isLogin) {
        if (!name?.trim()) errors.name = "Please enter your name";
        else if (name.length > 30) errors.name = "Name cannot exceed 30 characters";
    }

    if (!email?.trim()) {
        errors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errors.email = "Enter a valid email";
    } else if (email.length > 100) {
        errors.email = "Email must not exceed 100 characters";
    }

    if (!password) {
        errors.password = "Password is required";
    } else if (password.length < 6) {
        errors.password = "Password must be at least 6 characters long";
    }

    return errors;
}
