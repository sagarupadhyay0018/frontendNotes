
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import Api from "../services/Api";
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
            setError(error.response?.data?.message || "Unable to create account.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-[#171717] text-[#F5F1EA] grid lg:grid-cols-2">

            <section className="hidden lg:flex bg-[#C5F36A] text-[#171717] p-14 xl:p-20 flex-col justify-between">
                <h1 className="text-3xl font-bold tracking-[-0.08em]">
                    MINDSPACE.
                </h1>

                <div>
                    <p className="text-xs font-bold tracking-[0.25em] mb-7">
                        START SOMETHING NEW
                    </p>

                    <h2 className="text-7xl xl:text-8xl font-bold tracking-[-0.09em] leading-[0.9]">
                        Your
                        <br />
                        mind.
                        <br />
                        Your <span className="text-white">space.</span>
                    </h2>

                    <p className="max-w-sm text-black/60 mt-8 leading-7">
                        A private place for the thoughts you want to keep.
                    </p>
                </div>

                <p className="text-xs tracking-widest font-semibold">
                    THINK. WRITE. CREATE.
                </p>
            </section>

            <section className="flex items-center justify-center min-h-screen px-5 py-12 sm:px-10">
                <div className="w-full max-w-md">

                    <NavLink to="/register" className="lg:hidden text-2xl font-bold tracking-[-0.08em]">
                        MINDSPACE<span className="text-[#C5F36A]">.</span>
                    </NavLink>

                    <p className="text-[#C5F36A] text-xs font-bold tracking-[0.25em] mt-14 lg:mt-0 mb-5">
                        CREATE YOUR SPACE
                    </p>

                    <h2 className="text-5xl sm:text-6xl font-bold tracking-[-0.08em]">
                        Join us<span className="text-[#C5F36A]">.</span>
                    </h2>

                    <p className="text-white/45 mt-4 mb-10 text-sm">
                        Start building your personal archive.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block text-xs font-semibold text-white/65 mb-3">
                                FULL NAME
                            </label>

                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Your name"
                                required
                                disabled={loading}
                                className="w-full bg-[#242424] border border-white/10 rounded-xl px-4 py-4 text-sm focus:border-[#C5F36A] transition"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-white/65 mb-3">
                                EMAIL ADDRESS
                            </label>

                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="you@example.com"
                                required
                                disabled={loading}
                                className="w-full bg-[#242424] border border-white/10 rounded-xl px-4 py-4 text-sm focus:border-[#C5F36A] transition"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-white/65 mb-3">
                                PASSWORD
                            </label>

                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Create a password"
                                required
                                disabled={loading}
                                className="w-full bg-[#242424] border border-white/10 rounded-xl px-4 py-4 text-sm focus:border-[#C5F36A] transition"
                            />
                        </div>

                        {error && (
                            <p className="text-sm text-red-300 bg-red-400/10 p-3 rounded-xl">
                                {error}
                            </p>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-[#C5F36A] text-black font-bold py-4 rounded-xl hover:bg-[#D6FF83] transition disabled:opacity-50"
                        >
                            {loading ? "Creating account..." : "Create account ↗"}
                        </button>
                    </form>

                    <p className="text-sm text-white/45 mt-8">
                        Already have an account?{" "}
                        <NavLink to="/login" className="text-[#C5F36A] font-semibold">
                            Sign in
                        </NavLink>
                    </p>
                </div>
            </section>
        </main>
    );
};

export default Register;
