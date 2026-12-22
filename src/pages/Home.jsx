
import { useState } from "react";
import Api from "../services/Api";
import { useNavigate } from "react-router-dom";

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
            setError("Please enter both title and content.");
            return;
        }

        try {
            setLoading(true);

            const response = await Api.post("/auth/createNote", {
                title: title.trim(),
                content: content.trim()
            });

            if (response.status === 201) {
                setTitle("");
                setContent("");
                navigate("/notes");
            }
        } catch (error) {
            setError(error.response?.data?.message || "Failed to create note.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="grid lg:grid-cols-[1fr_0.85fr] gap-8 lg:gap-16 items-stretch">

            <section className="flex flex-col justify-center py-8">
                <p className="text-xs uppercase tracking-[0.3em] text-[#E51B16] font-bold mb-6">
                    YOUR CREATIVE SPACE / 001
                </p>

                <h1 className="text-6xl sm:text-7xl lg:text-[100px] font-bold tracking-[-0.09em] leading-[0.88]">
                    Thoughts
                    <br />
                    into
                    <br />
                    <span className="text-[#E51B16]">words.</span>
                </h1>

                <p className="max-w-md mt-9 text-black/55 text-base sm:text-lg leading-8">
                    A place for your ideas, reminders and everything worth remembering.
                    Put your thoughts somewhere they can grow.
                </p>

                <div className="flex items-center gap-4 mt-12">
                    <div className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center text-xl">
                        ↘
                    </div>

                    <p className="text-xs uppercase tracking-[0.18em] font-semibold">
                        Start writing something meaningful.
                    </p>
                </div>
            </section>

            <section className="bg-[#080808] text-[#F5EEE5] p-6 sm:p-10 lg:p-12 relative overflow-hidden">

                <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-[#E51B16] blur-[100px] opacity-60" />

                <div className="relative z-10">
                    <div className="flex items-center justify-between mb-12">
                        <span className="text-xs uppercase tracking-[0.2em] text-white/50">
                            NEW ENTRY
                        </span>

                        <span className="text-xs text-[#E51B16] font-bold">
                            01 / 01
                        </span>
                    </div>

                    <h2 className="text-4xl sm:text-5xl font-bold tracking-[-0.07em] mb-3">
                        Make a note.
                    </h2>

                    <p className="text-sm text-white/45 mb-10">
                        Give that thought a place to live.
                    </p>

                    <form onSubmit={FormHandler} className="space-y-6">
                        <div>
                            <label className="block text-xs uppercase tracking-[0.18em] text-white/50 mb-3">
                                Note title
                            </label>

                            <input
                                type="text"
                                placeholder="Give it a name..."
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                required
                                className="w-full bg-transparent border-b border-white/25 py-4 text-xl outline-none placeholder:text-white/25 focus:border-[#E51B16] transition"
                            />
                        </div>

                        <div>
                            <label className="block text-xs uppercase tracking-[0.18em] text-white/50 mb-3">
                                Your thoughts
                            </label>

                            <textarea
                                placeholder="Start writing here..."
                                rows="7"
                                value={content}
                                onChange={(e) => setContent(e.target.value)}
                                required
                                className="w-full bg-transparent border-b border-white/25 py-4 text-base leading-7 outline-none resize-none placeholder:text-white/25 focus:border-[#E51B16] transition"
                            />
                        </div>

                        {error && (
                            <p className="text-sm text-red-300">{error}</p>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full btn-brand py-4 px-6 flex items-center justify-between font-bold text-sm uppercase tracking-widest disabled:opacity-50"
                        >
                            {loading ? "Creating..." : "Create Note"}
                            <span className="text-xl">↗</span>
                        </button>
                    </form>
                </div>
            </section>
        </div>
    );
};

export default Home;
