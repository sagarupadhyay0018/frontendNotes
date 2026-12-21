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
        try {
            await Api.delete(`/auth/deleteNote/${id}`);

            navigate("/notes");

        } catch (error) {
            console.log(error);
        }
    }
    const singleNote = notes.find((note) => note._id === id);

    if (loading) {
        return (
            <div className="min-h-screen bg-[#faf7f2] flex items-center justify-center">
                <p className="text-stone-500 font-medium">Loading note...</p>
            </div>
        );
    }

    if (!singleNote) {
        return (
            <div className="min-h-screen bg-[#faf7f2] flex flex-col items-center justify-center">
                <h2 className="text-2xl font-bold text-stone-800">
                    Note not found
                </h2>
                <button
                    onClick={() => navigate("/notes")}
                    className="mt-5 text-[#bd3028] font-semibold"
                >
                    Back to notes
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#faf7f2] px-4 sm:px-8 py-10">

            <div className="max-w-3xl mx-auto">

                {/* Back Button */}
                <button
                    onClick={() => navigate(-1)}
                    className="text-sm font-semibold text-stone-500 hover:text-[#bd3028] mb-8 transition"
                >
                    ← Back to notes
                </button>

                {/* Note Card */}
                <div className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-10 shadow-sm">

                    {/* Header */}
                    <div className="flex items-center justify-between mb-8">

                        <span className="bg-red-50 text-[#bd3028] px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest">
                            Personal Note
                        </span>

                        <span className="text-sm text-stone-400">
                            {new Date(singleNote.createdAt).toLocaleDateString()}
                        </span>

                    </div>

                    {/* Content */}
                    <h1 className="text-3xl sm:text-4xl font-bold text-stone-900 leading-tight mb-6">
                        {singleNote.title}
                    </h1>

                    <p className="text-stone-600 text-base sm:text-lg leading-8 whitespace-pre-wrap">
                        {singleNote.content}
                    </p>

                    {/* Actions */}
                    <div className="border-t border-stone-100 mt-10 pt-6 flex flex-wrap justify-end gap-3">

                        <button
                            onClick={() => navigate(`/edit/${id}`)}
                            className="px-6 py-3 rounded-xl bg-stone-100 text-stone-700 font-semibold hover:bg-stone-200 transition"
                        >
                            Edit Note
                        </button>

                        <button
                            onClick={DeleteHandler}

                            className="px-6 py-3 rounded-xl bg-red-50 text-[#bd3028] font-semibold hover:bg-red-100 transition"
                        >
                            Delete Note
                        </button>

                    </div>

                </div>
            </div>
        </div>
    );
};

export default SingleNote;