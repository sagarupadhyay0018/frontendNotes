import { useState } from "react";
import Api from "../services/Api";
import { NavLink, useNavigate } from "react-router-dom";
import useAuth from "../context/AuthContext";

const Register = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const { setUser } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setError("");

        try {
            const response = await Api.post("/auth/register", {
                name,
                email,
                password
            });

            if (response.status === 201) {
                setUser(response.data.data);
                navigate("/home");
            }

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Something went wrong. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-950 px-4">
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-md space-y-5 rounded-xl bg-gray-900 p-8"
            >
                <h1 className="text-3xl font-bold text-white">
                    Create Account
                </h1>

                {error && (
                    <p className="text-sm text-red-500">{error}</p>
                )}

                <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full rounded-lg bg-gray-800 p-3 text-white outline-none"
                />

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full rounded-lg bg-gray-800 p-3 text-white outline-none"
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full rounded-lg bg-gray-800 p-3 text-white outline-none"
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-lg bg-red-500 p-3 font-semibold text-white hover:bg-red-600 disabled:opacity-50"
                >
                    {loading ? "Creating Account..." : "Register"}
                </button>

                <p className="text-center text-gray-400">
                    Already have an account?{" "}
                    <NavLink
                        to="/login"
                        className="text-red-400 hover:underline"
                    >
                        Login
                    </NavLink>
                </p>
            </form>
        </div>
    );
};

export default Register;