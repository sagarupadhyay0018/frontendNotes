
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Api from "../services/Api";

const SingleNote = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const getNotes = async () => {
            try {
                const response = await Api.get("/auth/ShowNote");
                setNotes(response.data.data || []);
            } catch (error) {
                setError(error.response?.data?.message || "Unable to load note.");
            } finally {
                setLoading(false);
            }
        };

        getNotes();
    }, []);

    const singleNote = notes.find((note) => note._id === id);

    const DeleteHandler = async () => {
        if (!window.confirm("Delete this note permanently?")) return;

        try {
            await Api.delete(`/auth/deleteNote/${id}`);
            navigate("/notes");
        } catch (error) {
            setError(error.response?.data?.message || "Failed to delete note.");
        }
    };

    if (loading) {
        return <div className="py-32 text-center text-white/40">Loading your note...</div>;
    }

    if (error && !singleNote) {
        return <div className="py-32 text-center text-red-300">{error}</div>;
    }

    if (!singleNote) {
        return (
            <div className="py-32 text-center">
                <h2 className="text-3xl font-bold">Note not found.</h2>
                <button onClick={() => navigate("/notes")} className="mt-5 text-[#C5F36A]">
                    Back to notes
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto">

            <button
                onClick={() => navigate("/notes")}
                className="text-sm text-white/45 hover:text-[#C5F36A] transition mb-8"
            >
                ← Back to your collection
            </button>

            <article className="bg-[#242424] border border-white/10 rounded-2xl p-5 sm:p-9 lg:p-12">

                <div className="flex flex-wrap justify-between gap-3 items-center mb-12">
                    <span className="bg-[#C5F36A]/10 text-[#C5F36A] px-4 py-2 rounded-full text-[10px] font-bold tracking-widest uppercase">
                        PERSONAL NOTE
                    </span>

                    <span className="text-xs text-white/40">
                        {singleNote.createdAt
                            ? new Date(singleNote.createdAt).toLocaleDateString()
                            : ""}
                    </span>
                </div>

                <h1 className="text-4xl sm:text-6xl font-bold tracking-[-0.07em] leading-[1.05] break-words">
                    {singleNote.title}
                    <span className="text-[#C5F36A]">.</span>
                </h1>

                <div className="w-16 h-1 bg-[#C5F36A] rounded-full my-9" />

                <p className="text-white/70 text-base sm:text-lg leading-8 sm:leading-9 whitespace-pre-wrap break-words">
                    {singleNote.content}
                </p>

                {error && (
                    <p className="mt-6 text-sm text-red-300">{error}</p>
                )}

                <div className="border-t border-white/10 mt-12 pt-7 flex flex-col sm:flex-row gap-3">
                    <button
                        onClick={() => navigate(`/edit/${id}`)}
                        className="flex-1 rounded-xl bg-[#C5F36A] text-black font-bold py-4 hover:bg-[#D6FF83] transition"
                    >
                        Edit note ↗
                    </button>

                    <button
                        onClick={DeleteHandler}
                        className="flex-1 rounded-xl bg-white/5 border border-white/10 text-red-300 font-semibold py-4 hover:bg-red-400/10 transition"
                    >
                        Delete note
                    </button>
                </div>
            </article>
        </div>
    );
};

export default SingleNote;
