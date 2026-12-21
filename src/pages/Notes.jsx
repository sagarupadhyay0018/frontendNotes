import { useEffect, useState } from "react";
import { useNavigate, } from 'react-router-dom'
import Api from "../services/Api";

const Notes = () => {
    const [search, setSearch] = useState("");
    const [notes, setNotes] = useState([]);


    const navigate = useNavigate()

    const getNotes = async () => {
        try {
            const response = await Api.get("/auth/ShowNote");

            setNotes(response.data.data);

        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        getNotes();
    }, []);

    const filteredNotes = notes.filter((note) =>
        note.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-[#faf7f2] px-4 sm:px-8 py-10">
            <div className="max-w-6xl mx-auto">

                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10">
                    <div>
                        <p className="text-[#bd3028] text-sm font-semibold tracking-widest uppercase mb-2">
                            Your personal space
                        </p>

                        <h1 className="text-4xl sm:text-5xl font-bold text-stone-900 tracking-tight">
                            Your Notes<span className="text-[#bd3028]">.</span>
                        </h1>

                        <p className="text-stone-500 mt-3">
                            Every thought deserves a place.
                        </p>
                    </div>

                    <div className="text-sm text-stone-500 bg-white border border-stone-200 px-4 py-3 rounded-xl">
                        <span className="text-[#bd3028] font-bold text-lg">
                            {notes.length}
                        </span>{" "}
                        Notes saved
                    </div>
                </div>

                {/* Search */}
                <div className="mb-8">
                    <input
                        type="text"
                        placeholder="Search your notes..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full sm:max-w-sm bg-white border border-stone-200 rounded-xl px-5 py-3.5 text-stone-800 placeholder-stone-400 outline-none focus:border-[#bd3028] transition"
                    />
                </div>

                {/* Notes Grid */}
                {filteredNotes.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

                        {filteredNotes.map((note) => (
                            <div
                                key={note._id}
                                className="group bg-white border border-stone-200 rounded-2xl p-6 hover:border-[#bd3028]/40 hover:shadow-xl hover:shadow-stone-200/50 transition-all duration-300"
                            >
                                <div className="flex items-center justify-between mb-5">
                                    <span className="w-9 h-9 rounded-xl bg-red-50 flex items-center justify-center text-[#bd3028] font-bold">
                                        N
                                    </span>

                                    <span className="text-xs text-stone-400">
                                        {new Date(note.createdAt).toLocaleDateString()}
                                    </span>
                                </div>

                                <h2 className="text-lg font-bold text-stone-900 mb-3 group-hover:text-[#bd3028] transition">
                                    {note.title}
                                </h2>

                                <p className="text-sm text-stone-500 leading-6 line-clamp-4">
                                    {note.content}
                                </p>

                                <div className="border-t border-stone-100 mt-6 pt-4 flex justify-end">
                                    <button
                                        onClick={() => navigate(`/notes/${note._id}`)}
                                    >
                                        Read more →
                                    </button>
                                </div>
                            </div>
                        ))}

                    </div>
                ) : (
                    <div className="text-center py-20">
                        <h2 className="text-xl font-bold text-stone-800">
                            No notes found.
                        </h2>

                        <p className="text-stone-500 text-sm mt-2">
                            Try searching with another title.
                        </p>
                    </div>
                )}

            </div>
        </div >
    );
};

export default Notes;