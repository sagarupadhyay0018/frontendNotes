
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Api from "../services/Api";

const EditNote = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const getNote = async () => {
            try {
                const response = await Api.get("/auth/ShowNote");
                const note = (response.data.data || []).find(
                    (item) => item._id === id
                );

                if (!note) {
                    setError("Note not found.");
                    return;
                }

                setTitle(note.title || "");
                setContent(note.content || "");
            } catch (error) {
                setError(error.response?.data?.message || "Unable to load note.");
            } finally {
                setLoading(false);
            }
        };

        getNote();
    }, [id]);

    const EditHandler = async (e) => {
        e.preventDefault();
        setError("");

        if (!title.trim() || !content.trim()) {
            setError("Both fields are required.");
            return;
        }

        try {
            setSaving(true);

            await Api.patch(`/auth/UpdateNote/${id}`, {
                title: title.trim(),
                content: content.trim()
            });

            navigate(`/notes/${id}`);
        } catch (error) {
            setError(error.response?.data?.message || "Failed to update note.");
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <div className="py-32 text-center text-white/40">Loading editor...</div>;
    }

    return (
        <div className="max-w-5xl mx-auto">

            <button
                onClick={() => navigate(`/notes/${id}`)}
                className="text-sm text-white/45 hover:text-[#C5F36A] mb-8"
            >
                ← Back to note
            </button>

            <div className="mb-9">
                <p className="text-[#C5F36A] text-xs tracking-[0.25em] font-bold mb-4">
                    REFINE YOUR THOUGHTS
                </p>

                <h1 className="text-5xl sm:text-7xl font-bold tracking-[-0.08em]">
                    Edit note<span className="text-[#C5F36A]">.</span>
                </h1>
            </div>

            <form
                onSubmit={EditHandler}
                className="bg-[#242424] border border-white/10 rounded-2xl p-5 sm:p-9"
            >
                <label className="block text-xs uppercase tracking-widest text-white/45 mb-3">
                    Title
                </label>

                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                    className="w-full bg-transparent border-b border-white/15 pb-5 text-2xl sm:text-4xl font-bold focus:border-[#C5F36A]"
                />

                <label className="block text-xs uppercase tracking-widest text-white/45 mt-9 mb-3">
                    Content
                </label>

                <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    rows={12}
                    required
                    className="w-full bg-[#1B1B1B] border border-white/10 rounded-xl p-5 text-base leading-8 focus:border-[#C5F36A]"
                />

                {error && (
                    <p className="mt-5 text-sm text-red-300">{error}</p>
                )}

                <div className="flex flex-col-reverse sm:flex-row justify-between gap-3 mt-7">
                    <button
                        type="button"
                        onClick={() => navigate(`/notes/${id}`)}
                        className="px-6 py-4 border border-white/15 rounded-xl text-white/60"
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        disabled={saving}
                        className="px-7 py-4 rounded-xl bg-[#C5F36A] text-black font-bold disabled:opacity-50"
                    >
                        {saving ? "Saving..." : "Save changes ↗"}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default EditNote;
