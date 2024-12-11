import { useState } from "react";
import { useLocation } from "react-router-dom";
import { sendPasswordResetEmail, getAuth } from "firebase/auth";
import { app } from "../firebase/firebase.config";
import { Helmet } from "react-helmet";

const ForgotPasswordPage = () => {
    const auth = getAuth(app);
    const location = useLocation();
    const emailFromLogin = location.state?.email || "";

    const [email, setEmail] = useState(emailFromLogin);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleEmailChange = (e) => {
        setEmail(e.target.value);
    };

    const handleResetPassword = async () => {
        if (!email) {
            setError("Email is required.");
            return;
        }

        try {
            await sendPasswordResetEmail(auth, email);
            setMessage("Password reset email sent! Please check your inbox.");
            setTimeout(() => {
                window.open("https://mail.google.com", "_blank");
            }, 2000);
        } catch (error) {
            setError("Failed to send password reset email. Please try again.");
        }
    };

    return (
        <div className="max-w-sm mx-auto p-6 border border-gray-300 rounded-lg shadow-lg my-32">
            <Helmet>
                <title>Forgot Password</title>
            </Helmet>
            <h2 className="text-2xl font-semibold text-center mb-4">Reset Password</h2>
            <div className="mb-4">
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                    Enter your email
                </label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    value={email}
                    onChange={handleEmailChange}
                    className="w-full p-2 border border-gray-300 rounded-md"
                    placeholder="Enter your email"
                    required
                />
            </div>

            {error && <p className="text-red-500 text-sm">{error}</p>}
            {message && <p className="text-green-500 text-sm">{message}</p>}

            <button
                onClick={handleResetPassword}
                className="w-full bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600 mt-4"
            >
                Reset Password
            </button>
        </div>
    );
};

export default ForgotPasswordPage;
