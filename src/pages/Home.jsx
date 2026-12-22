
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Api from "../services/Api";

const Home = () => {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const navigate = useNavigate();

    const FormHandler = async (e) => {
        e.preventDefault();
        setError("");

        if (!title.trim() || !content.trim()) {
            setError("Please fill in both fields.");
            return;
        }

        try {
            setLoading(true);

            const response = await Api.post("/auth/createNote", {
                title: title.trim(),
                content: content.trim()
            });

            if (response.status === 201) {
                navigate("/notes");
            }
        } catch (error) {
            setError(error.response?.data?.message || "Failed to create note.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-6xl mx-auto">

            <div className="mb-8 sm:mb-12">
                <p className="text-[#C5F36A] text-xs tracking-[0.25em] font-bold mb-4">
                    CREATE / CAPTURE / SAVE
                </p>

                <h1 className="text-5xl sm:text-7xl font-bold tracking-[-0.08em] leading-[0.95]">
                    Put it into
                    <br />
                    <span className="text-[#C5F36A]">words.</span>
                </h1>

                <p className="text-white/45 mt-5 text-sm sm:text-base">
                    A thought worth keeping starts here.
                </p>
            </div>

            <form
                onSubmit={FormHandler}
                className="bg-[#242424] border border-white/10 rounded-2xl p-5 sm:p-8 lg:p-10"
            >
                <div className="flex items-center justify-between mb-8">
                    <span className="text-xs text-white/40 tracking-[0.2em] font-bold">
                        NEW ENTRY
                    </span>

                    <span className="text-[#C5F36A] text-xl">✳</span>
                </div>

                <label className="block text-xs text-white/50 uppercase tracking-widest mb-3">
                    Note title
                </label>

                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Give your thought a name..."
                    required
                    disabled={loading}
                    className="w-full bg-transparent border-b border-white/15 pb-5 text-2xl sm:text-4xl font-bold tracking-tight placeholder:text-white/20 focus:border-[#C5F36A] transition"
                />

                <label className="block text-xs text-white/50 uppercase tracking-widest mt-9 mb-3">
                    Your thoughts
                </label>

                <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Start writing here..."
                    rows={10}
                    required
                    disabled={loading}
                    className="w-full min-h-56 bg-[#1B1B1B] rounded-xl border border-white/10 p-4 sm:p-6 text-sm sm:text-base leading-8 placeholder:text-white/25 focus:border-[#C5F36A] transition"
                />

                {error && (
                    <p className="mt-5 text-sm text-red-300 bg-red-400/10 border border-red-300/20 rounded-xl p-3">
                        {error}
                    </p>
                )}

                <div className="mt-7 flex flex-col-reverse sm:flex-row gap-3 sm:justify-between sm:items-center">
                    <button
                        type="button"
                        onClick={() => navigate("/notes")}
                        className="px-6 py-3 rounded-full border border-white/15 text-white/60 text-sm hover:bg-white/5 transition"
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        disabled={loading}
                        className="px-7 py-4 rounded-full bg-[#C5F36A] text-[#171717] font-bold text-sm hover:bg-[#D6FF83] transition disabled:opacity-50"
                    >
                        {loading ? "Saving..." : "Save your note ↗"}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default Home;
