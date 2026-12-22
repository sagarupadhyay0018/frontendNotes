
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Api from "../services/Api";

const EditNote = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [notes, setNotes] = useState([]);
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    const getNotes = async () => {
        try {
            const response = await Api.get("/auth/ShowNote");
            setNotes(response.data.data);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getNotes();
    }, []);

    const singleNote = notes.find((note) => note._id === id);

    useEffect(() => {
        if (singleNote) {
            setTitle(singleNote.title);
            setContent(singleNote.content);
        }
    }, [singleNote]);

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
        return <div className="py-32 text-center text-black/50">Loading note...</div>;
    }

    if (!singleNote) {
        return (
            <div className="py-32 text-center">
                <h2 className="text-4xl font-bold">Note not found.</h2>
                <button onClick={() => navigate("/notes")} className="mt-6 text-[#E51B16] font-bold">
                    Back to notes
                </button>
            </div>
        );
    }

    return (
        <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-20 items-start">

            <section className="pt-5">
                <p className="text-xs uppercase tracking-[0.3em] text-[#E51B16] font-bold mb-6">
                    EDIT / REFINE / REWRITE
                </p>

                <h1 className="text-6xl sm:text-8xl font-bold tracking-[-0.09em] leading-[0.9]">
                    Make it
                    <br />
                    <span className="text-[#E51B16]">better.</span>
                </h1>

                <p className="text-black/55 leading-8 max-w-sm mt-8">
                    Your thoughts can always evolve. Refine your words and save your changes.
                </p>

                <div className="hidden lg:block mt-16 brand-red p-8 text-white">
                    <p className="text-xs uppercase tracking-[0.2em] mb-8">
                        A LITTLE REMINDER
                    </p>
                    <p className="text-3xl font-bold tracking-tight">
                        Good ideas deserve good words.
                    </p>
                </div>
            </section>

            <section className="bg-[#080808] text-[#F5EEE5] p-6 sm:p-10 lg:p-12">
                <div className="flex items-center justify-between mb-12">
                    <span className="text-xs uppercase tracking-[0.2em] text-white/50">
                        EDITING ENTRY
                    </span>

                    <span className="text-[#E51B16] text-xs font-bold">✳</span>
                </div>

                <form onSubmit={EditHandler} className="space-y-8">
                    <div>
                        <label className="block text-xs uppercase tracking-[0.2em] text-white/50 mb-3">
                            Title
                        </label>

                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Note title..."
                            required
                            className="w-full bg-transparent border-b border-white/25 py-4 text-2xl font-bold outline-none focus:border-[#E51B16] transition"
                        />
                    </div>

                    <div>
                        <label className="block text-xs uppercase tracking-[0.2em] text-white/50 mb-3">
                            Content
                        </label>

                        <textarea
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            rows="12"
                            placeholder="Write something..."
                            required
                            className="w-full bg-transparent border-b border-white/25 py-4 text-base leading-8 outline-none resize-y focus:border-[#E51B16] transition"
                        />
                    </div>

                    {error && <p className="text-sm text-red-300">{error}</p>}

                    <div className="flex flex-col sm:flex-row gap-3 pt-4">
                        <button
                            type="button"
                            onClick={() => navigate(`/notes/${id}`)}
                            className="flex-1 border border-white/30 py-4 text-xs uppercase tracking-widest font-bold hover:bg-white hover:text-black transition"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={saving}
                            className="flex-1 btn-brand py-4 text-xs uppercase tracking-widest font-bold disabled:opacity-50"
                        >
                            {saving ? "Saving..." : "Save Changes ↗"}
                        </button>
                    </div>
                </form>
            </section>
        </div>
    );
};

export default EditNote;
