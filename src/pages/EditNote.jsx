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

        try {
            await Api.patch(`/auth/UpdateNote/${id}`, {
                title,
                content
            });

            navigate("/notes");
        } catch (error) {
            console.log(error.message);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-[#faf7f2] flex items-center justify-center">
                <p className="text-stone-500 text-sm">Loading note...</p>
            </div>
        );
    }

    if (!singleNote) {
        return (
            <div className="min-h-screen bg-[#faf7f2] flex flex-col items-center justify-center px-4">
                <h2 className="text-lg font-bold text-stone-800">
                    Note not found
                </h2>

                <button
                    onClick={() => navigate("/notes")}
                    className="mt-4 px-5 py-2 rounded-full bg-[#bd3028] text-white text-sm font-semibold hover:bg-[#a82721] transition"
                >
                    Back to Notes
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#faf7f2]  flex items-center justify-center">

            <div className="w-full max-w-md">

                <button
                    onClick={() => navigate("/notes")}
                    className="flex items-center gap-2 text-sm font-semibold text-stone-500 hover:text-[#bd3028] transition mb-4"
                >
                    <span className="text-lg">←</span>
                    Back to Notes
                </button>

                <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-stone-200">

                    <div className="mb-5">
                        <div className="w-9 h-9 rounded-lg bg-red-50 text-[#bd3028] flex items-center justify-center text-lg font-bold mb-3">
                            ✎
                        </div>

                        <h1 className="text-xl font-bold tracking-tight text-stone-900">
                            Edit Note<span className="text-[#bd3028]">.</span>
                        </h1>

                        <p className="text-xs text-stone-400 mt-1">
                            Update your existing note.
                        </p>
                    </div>

                    <form onSubmit={EditHandler} className="space-y-4">

                        <div>
                            <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                                Title
                            </label>

                            <input
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="Note title..."
                                required
                                className="w-full bg-[#faf7f2] border border-stone-200 rounded-xl px-3 py-2.5 text-sm text-stone-800 outline-none focus:border-[#bd3028] focus:ring-2 focus:ring-red-100 transition"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                                Content
                            </label>

                            <textarea
                                value={content}
                                onChange={(e) => setContent(e.target.value)}
                                rows="5"
                                placeholder="Write something..."
                                required
                                className="w-full bg-[#faf7f2] border border-stone-200 rounded-xl px-3 py-2.5 text-sm text-stone-800 outline-none focus:border-[#bd3028] focus:ring-2 focus:ring-red-100 transition resize-none"
                            />
                        </div>

                        <div className="flex gap-3 pt-1">

                            <button
                                type="button"
                                onClick={() => navigate("/notes")}
                                className="flex-1 px-4 py-2.5 rounded-full border border-stone-200 text-stone-600 text-sm font-semibold hover:bg-stone-50 transition"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                className="flex-1 px-4 py-2.5 rounded-full bg-[#bd3028] text-white text-sm font-semibold hover:bg-[#a82721] shadow-sm transition"
                            >
                                Update Note
                            </button>

                        </div>

                    </form>
                </div>
            </div>
        </div>
    );
};

export default EditNote;
