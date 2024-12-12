import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    signInWithPopup,
    GoogleAuthProvider,
    getAuth,
    fetchSignInMethodsForEmail,
    signInWithEmailAndPassword,
} from "firebase/auth";
import { app } from "../firebase/firebase.config";
import { Helmet } from "react-helmet";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const LoginPage = () => {
    const auth = getAuth(app);
    const [formData, setFormData] = useState({ email: "", password: "" });
    const [errors, setErrors] = useState({ email: "", password: "" });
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
                toast.success("Login successful!", { autoClose: 3000 }); // Disappears after 3 seconds
                navigate("/home");
            } catch (error) {
                setErrors({ email: "", password: "Invalid email or password." });
                toast.error("Invalid email or password.", { autoClose: 3000 });
            }
        }
    };

    const handleGoogleLogin = async () => {
        try {
            const result = await signInWithPopup(auth, provider);
            const user = result.user;
            const email = user.email;

            const signInMethods = await fetchSignInMethodsForEmail(auth, email);
            if (signInMethods.length === 0) {
                setErrors({ email: "", password: "You are not registered yet. Please sign up." });
                navigate("/home");
            } else {
                toast.success("Google login successful!", { autoClose: 3000 });
                navigate("/home");
            }
        } catch (error) {
            setErrors({ email: "", password: "Google login failed. Please try again." });
            toast.error("Google login failed. Please try again.", { autoClose: 3000 });
        }
    };

    const handleForgotPassword = () => {
        navigate("/forgot-password", { state: { email: formData.email } }); // Pass email to forgot password page
    };

    return (
        <div className="max-w-sm mx-auto p-6 border border-gray-300 rounded-lg shadow-lg my-8 sm:w-full md:w-1/2 lg:w-1/3 xl:w-1/4">
            <Helmet>
                <title>Login</title>
            </Helmet>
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
                        type="button"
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
                    Do not have an account?{" "}
                    <Link to="/register" className="text-blue-500 font-medium">
                        Register
                    </Link>
                </p>
            </div>

            {/* Global ToastContainer with default settings */}
            <ToastContainer autoClose={3000} hideProgressBar position="top-right" />
        </div>
    );
};

export default LoginPage;
