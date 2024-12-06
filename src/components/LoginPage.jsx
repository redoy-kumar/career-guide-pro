import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider, sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../firebase/firebase.config";

const LoginPage = () => {
    const [formData, setFormData] = useState({ email: "", password: "" });
    const [errors, setErrors] = useState({ email: "", password: "" });
    const [resetMessage, setResetMessage] = useState("");
    const navigate = useNavigate();
    const provider = new GoogleAuthProvider();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const newErrors = {};

        if (!formData.email) {
            newErrors.email = "Email is required.";
        } else if (!validateEmail(formData.email)) {
            newErrors.email = "Invalid email format.";
        }

        if (!formData.password) {
            newErrors.password = "Password is required.";
        }

        setErrors(newErrors);

        if (Object.keys(newErrors).length === 0) {
            try {
                await signInWithEmailAndPassword(auth, formData.email, formData.password);
                console.log("Login successful!");
                navigate("/dashboard"); // Redirect to protected route
            } catch (error) {
                console.error(error.message);
                setErrors({ email: "", password: "Invalid email or password." });
            }
        }
    };

    const handleGoogleLogin = async () => {
        try {
            await signInWithPopup(auth, provider);
            console.log("Google login successful!");
            navigate("/dashboard");
        } catch (error) {
            console.error(error.message);
        }
    };

    const handleForgotPassword = async () => {
        if (!formData.email) {
            setErrors({ email: "Please enter your email to reset the password." });
            return;
        }

        if (!validateEmail(formData.email)) {
            setErrors({ email: "Please enter a valid email address." });
            return;
        }

        try {
            await sendPasswordResetEmail(auth, formData.email);
            setResetMessage("Password reset email sent! Please check your inbox.");
        } catch (error) {
            console.error(error.message);
            setResetMessage("Failed to send password reset email. Please try again.");
        }
    };

    return (
        <div className="max-w-sm mx-auto p-6 border border-gray-300 rounded-lg shadow-lg">
            <h2 className="text-2xl font-semibold text-center mb-4">Login</h2>
            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                        Email
                    </label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full p-2 border border-gray-300 rounded-md"
                        placeholder="Enter your email"
                    />
                    {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
                </div>

                <div className="mb-4">
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                        Password
                    </label>
                    <input
                        type="password"
                        id="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        className="w-full p-2 border border-gray-300 rounded-md"
                        placeholder="Enter your password"
                    />
                    {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}
                </div>

                <div className="my-4">
                    <button
                        onClick={handleForgotPassword}
                        className="text-blue-500 underline font-medium"
                    >
                        Forgot Password?
                    </button>
                </div>

                <button
                    type="submit"
                    className="w-full bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600"
                >
                    Login
                </button>
            </form>

            {resetMessage && <p className="text-green-500 mt-2 text-center">{resetMessage}</p>}

            <div className="mt-4">
                <button
                    onClick={handleGoogleLogin}
                    className="w-full bg-red-500 text-white p-2 rounded-md hover:bg-red-600"
                >
                    Login with Google
                </button>
            </div>

            <div className="mt-4 text-center">
                <p>
                    Don't have an account?{" "}
                    <a href="/register" className="text-blue-500 font-medium">
                        Register
                    </a>
                </p>
            </div>
        </div>
    );
};

export default LoginPage;
