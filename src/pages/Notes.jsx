
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Api from "../services/Api";

const Notes = () => {
    const [search, setSearch] = useState("");
    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();

    const getNotes = async () => {
        try {
            const response = await Api.get("/auth/ShowNote");
            setNotes(response.data.data || []);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getNotes();
    }, []);

    const filteredNotes = notes.filter((note) =>
        note.title?.toLowerCase().includes(search.toLowerCase()) ||
        note.content?.toLowerCase().includes(search.toLowerCase())
    );

    const colors = [
        "bg-[#C5F36A] text-[#171717]",
        "bg-[#343434] text-[#F5F1EA]",
        "bg-[#292929] text-[#F5F1EA]",
        "bg-[#3A4030] text-[#F5F1EA]"
    ];

    return (
        <div className="max-w-7xl mx-auto">

            <section className="mb-10 sm:mb-14">
                <div className="flex justify-between items-start gap-4">
                    <div>
                        <p className="text-[#C5F36A] text-[10px] sm:text-xs font-bold tracking-[0.25em] mb-4">
                            YOUR PRIVATE SPACE
                        </p>

                        <h1 className="text-[clamp(2.7rem,9vw,5.5rem)] leading-[0.95] font-bold tracking-[-0.08em]">
                            What's on
                            <br />
                            your <span className="text-[#C5F36A]">mind?</span>
                        </h1>
                    </div>

                    <button
                        onClick={() => navigate("/home")}
                        className="shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#C5F36A] text-[#171717] text-3xl hover:rotate-90 transition-transform duration-300"
                        aria-label="Create note"
                    >
                        +
                    </button>
                </div>

                <div className="mt-8 flex flex-wrap gap-3 items-center">
                    <span className="bg-white/5 border border-white/10 px-4 py-2 rounded-full text-xs text-white/60">
                        {notes.length} NOTES
                    </span>
                    <span className="bg-white/5 border border-white/10 px-4 py-2 rounded-full text-xs text-white/60">
                        YOUR PERSONAL ARCHIVE
                    </span>
                </div>
            </section>

            <section className="mb-7 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
                <h2 className="text-lg font-semibold">Your collection<span className="text-[#C5F36A]">.</span></h2>

                <div className="relative w-full sm:max-w-xs">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40">
                        ⌕
                    </span>

                    <input
                        type="search"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search your notes..."
                        className="w-full bg-[#242424] border border-white/10 rounded-xl py-3 pl-11 pr-4 text-sm text-white placeholder:text-white/35 focus:border-[#C5F36A] transition"
                    />
                </div>
            </section>

            {loading ? (
                <div className="py-24 text-center text-white/40">
                    Loading your thoughts...
                </div>
            ) : filteredNotes.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
                    {filteredNotes.map((note, index) => (
                        <article
                            key={note._id}
                            onClick={() => navigate(`/notes/${note._id}`)}
                            className={`group min-h-[230px] sm:min-h-[260px] rounded-2xl p-5 sm:p-7 flex flex-col cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${colors[index % colors.length]
                                }`}
                        >
                            <div className="flex justify-between items-center mb-10">
                                <span className="text-[10px] font-bold tracking-[0.18em] opacity-60">
                                    NOTE / {(index + 1).toString().padStart(2, "0")}
                                </span>

                                <span className="text-xs opacity-50">
                                    {note.createdAt
                                        ? new Date(note.createdAt).toLocaleDateString()
                                        : ""}
                                </span>
                            </div>

                            <h3 className="text-2xl sm:text-3xl font-bold tracking-[-0.06em] leading-tight mb-3 break-words">
                                {note.title}
                            </h3>

                            <p className="text-sm leading-6 opacity-65 line-clamp-3 break-words">
                                {note.content}
                            </p>

                            <div className="mt-auto pt-7 flex justify-between items-center">
                                <span className="text-[10px] font-bold tracking-[0.2em] uppercase opacity-70">
                                    Open note
                                </span>

                                <span className="text-xl transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
                                    ↗
                                </span>
                            </div>
                        </article>
                    ))}
                </div>
            ) : (
                <div className="bg-[#242424] border border-white/10 rounded-2xl px-5 py-16 text-center">
                    <div className="text-4xl text-[#C5F36A] mb-5">✳</div>

                    <h3 className="text-2xl font-bold">
                        {search ? "No matching thoughts." : "Your space is empty."}
                    </h3>

                    <p className="text-white/45 text-sm mt-3">
                        {search
                            ? "Try searching with another word."
                            : "Start collecting your thoughts today."}
                    </p>

                    {!search && (
                        <button
                            onClick={() => navigate("/home")}
                            className="mt-7 bg-[#C5F36A] text-black rounded-full px-6 py-3 text-sm font-bold"
                        >
                            Create your first note ↗
                        </button>
                    )}
                </div>
            )}
        </div>
    );
};

export default Notes;
