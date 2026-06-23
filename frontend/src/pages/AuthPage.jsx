import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { validateAuthForm } from "../utils/validators";
import FormField from "../components/FormField";

const initialFields = { name: "", email: "", password: "" };

export default function AuthPage() {
    const [isLogin, setIsLogin] = useState(true);
    const [fields, setFields] = useState(initialFields);
    const [file, setFile] = useState(null);
    const [errors, setErrors] = useState({});
    const { login, register, loading } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFields((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const toggleMode = () => {
        setIsLogin((prev) => !prev);
        setFields(initialFields);
        setFile(null);
        setErrors({});
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const validationErrors = validateAuthForm({ isLogin, ...fields });
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }
        setErrors({});

        if (isLogin) {
            const result = await login({ email: fields.email, password: fields.password });
            if (result.success) {
                navigate("/dashboard");
            } else if (result.errors) {
                setErrors(result.errors);
            }
        } else {
            const formData = new FormData();
            formData.append("name", fields.name);
            formData.append("email", fields.email);
            formData.append("password", fields.password);
            if (file) formData.append("profile", file);

            const result = await register(formData);
            if (result.success) {
                toggleMode();
            } else if (result.errors) {
                setErrors(result.errors);
            }
        }
    };

    return (
        <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow rounded">
            <h2 className="text-2xl font-bold mb-4 text-center">Welcome to Chat App</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
                {!isLogin && (
                    <FormField
                        id="name"
                        placeholder="Name"
                        value={fields.name}
                        onChange={handleChange}
                        error={errors.name}
                    />
                )}

                <FormField
                    id="email"
                    type="email"
                    placeholder="Email"
                    value={fields.email}
                    onChange={handleChange}
                    error={errors.email}
                />

                <FormField
                    id="password"
                    type="password"
                    placeholder="Password"
                    value={fields.password}
                    onChange={handleChange}
                    error={errors.password}
                />

                {!isLogin && (
                    <input
                        type="file"
                        onChange={(e) => setFile(e.target.files[0])}
                        className="w-full border p-2 rounded"
                    />
                )}

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-500 text-white py-2 rounded disabled:opacity-60"
                >
                    {isLogin ? "Login" : "Register"}
                </button>
            </form>

            <p className="mt-4 text-sm text-center">
                <span>{isLogin ? "Don't have an account?" : "Already have an account?"}</span>{" "}
                <button onClick={toggleMode} className="text-blue-500">
                    {isLogin ? "Register" : "Login"}
                </button>
            </p>
        </div>
    );
}
