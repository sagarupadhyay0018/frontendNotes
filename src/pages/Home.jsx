import { useState } from "react";
import Api from "../services/Api";
import { useNavigate } from "react-router-dom";

const CreateNote = () => {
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
            setError(
                error.response?.data?.message || "Failed to create note."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#faf7f2] flex items-center justify-center px-4">
            <div className="w-full max-w-md bg-white border border-stone-200 rounded-xl p-5 shadow-sm">

                <h1 className="text-xl font-bold text-stone-900 mb-4">
                    New Note<span className="text-[#bd3028]">.</span>
                </h1>

                <form onSubmit={FormHandler} className="space-y-3">

                    <input
                        type="text"
                        placeholder="Note title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full bg-[#faf7f2] border border-stone-200 rounded-lg p-3 text-stone-900 placeholder-stone-400 outline-none focus:border-[#bd3028] transition"
                    />

                    <textarea
                        placeholder="Write something..."
                        rows="5"
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        className="w-full bg-[#faf7f2] border border-stone-200 rounded-lg p-3 text-stone-900 placeholder-stone-400 outline-none focus:border-[#bd3028] transition resize-none"
                    />

                    {error && (
                        <p className="text-sm text-red-600">{error}</p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-[#bd3028] hover:bg-[#a82721] disabled:opacity-60 disabled:cursor-not-allowed text-white py-2.5 rounded-lg font-medium transition"
                    >
                        {loading ? "Creating..." : "Create Note"}
                    </button>

                </form>
            </div>
        </div>
    );
};

export default CreateNote;