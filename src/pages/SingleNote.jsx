
import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Api from "../services/Api";

const SingleNote = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [notes, setNotes] = useState([]);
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

    const DeleteHandler = async () => {
        const confirmed = window.confirm("Are you sure you want to delete this note?");
        if (!confirmed) return;

        try {
            await Api.delete(`/auth/deleteNote/${id}`);
            navigate("/notes");
        } catch (error) {
            console.log(error);
        }
    };

    const singleNote = notes.find((note) => note._id === id);

    if (loading) {
        return (
            <div className="py-32 text-center text-black/50">
                Loading note...
            </div>
        );
    }

    if (!singleNote) {
        return (
            <div className="py-32 text-center">
                <h2 className="text-4xl font-bold">Note not found.</h2>
                <button
                    onClick={() => navigate("/notes")}
                    className="mt-6 text-[#E51B16] font-bold"
                >
                    ← Back to archive
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto">
            <button
                onClick={() => navigate("/notes")}
                className="text-xs font-bold uppercase tracking-[0.2em] text-black/50 hover:text-[#E51B16] mb-12 transition"
            >
                ← Back to archive
            </button>

            <div className="grid lg:grid-cols-[0.35fr_1fr] gap-10 lg:gap-20">

                <aside>
                    <p className="text-xs uppercase tracking-[0.2em] text-[#E51B16] font-bold mb-4">
                        ARCHIVE ENTRY
                    </p>

                    <div className="w-16 h-16 brand-red flex items-center justify-center text-white text-3xl">
                        ✳
                    </div>

                    <p className="text-xs uppercase tracking-widest text-black/40 mt-8">
                        Created on
                    </p>

                    <p className="font-semibold mt-2">
                        {new Date(singleNote.createdAt).toLocaleDateString()}
                    </p>

                    <div className="mt-12 hidden lg:block organic-pattern w-full aspect-square" />
                </aside>

                <article>
                    <span className="inline-block text-xs uppercase tracking-[0.2em] font-bold text-[#E51B16] border-b border-[#E51B16] pb-2 mb-8">
                        PERSONAL THOUGHT
                    </span>

                    <h1 className="text-5xl sm:text-7xl font-bold tracking-[-0.08em] leading-[0.95] break-words">
                        {singleNote.title}
                        <span className="text-[#E51B16]">.</span>
                    </h1>

                    <div className="w-20 h-1 bg-[#E51B16] my-10" />

                    <p className="text-base sm:text-lg text-black/70 leading-9 whitespace-pre-wrap break-words">
                        {singleNote.content}
                    </p>

                    <div className="border-t border-black/15 mt-16 pt-7 flex flex-wrap gap-4">
                        <button
                            onClick={() => navigate(`/edit/${id}`)}
                            className="btn-brand px-8 py-4 text-xs uppercase tracking-widest font-bold"
                        >
                            Edit note ↗
                        </button>

                        <button
                            onClick={DeleteHandler}
                            className="brand-outline px-8 py-4 text-xs uppercase tracking-widest font-bold"
                        >
                            Delete note
                        </button>
                    </div>
                </article>
            </div>
        </div>
    );
};

export default SingleNote;
