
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

    const filteredNotes = notes.filter((note) =>
        note.title.toLowerCase().includes(search.toLowerCase())
    );

    const accents = ["#E51B16", "#080808", "#D7C4B2"];

    return (
        <div>
            <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
                <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-[#E51B16] font-bold mb-5">
                        THE PERSONAL ARCHIVE / 002
                    </p>

                    <h1 className="text-6xl sm:text-8xl font-bold tracking-[-0.09em] leading-none">
                        Your
                        <br />
                        <span className="text-[#E51B16]">thoughts.</span>
                    </h1>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                    <div className="border-l-2 border-[#E51B16] pl-5">
                        <p className="text-4xl font-bold tracking-tighter">
                            {notes.length.toString().padStart(2, "0")}
                        </p>
                        <p className="text-xs uppercase tracking-widest text-black/50">
                            Saved notes
                        </p>
                    </div>

                    <button
                        onClick={() => navigate("/home")}
                        className="btn-brand px-7 py-4 text-xs uppercase tracking-widest font-bold"
                    >
                        + New Note
                    </button>
                </div>
            </section>

            <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 border-y border-black/15 py-5 mb-9">
                <span className="text-xs uppercase tracking-[0.2em] font-bold">
                    Explore your archive
                </span>

                <input
                    type="text"
                    placeholder="Search by title..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="bg-transparent border-b border-black/30 py-3 px-1 outline-none text-sm w-full sm:w-72 focus:border-[#E51B16]"
                />
            </section>

            {loading ? (
                <p className="py-20 text-center text-sm text-black/50">
                    Loading your archive...
                </p>
            ) : filteredNotes.length > 0 ? (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {filteredNotes.map((note, index) => (
                        <article
                            key={note._id}
                            onClick={() => navigate(`/notes/${note._id}`)}
                            className="brand-card bg-[#FBF8F3] min-h-[300px] p-7 flex flex-col cursor-pointer relative overflow-hidden"
                        >
                            <div
                                className="absolute top-0 right-0 w-24 h-24 opacity-90"
                                style={{ backgroundColor: accents[index % accents.length] }}
                            />

                            <div className="relative flex items-center justify-between mb-12">
                                <span className={`text-xs font-bold tracking-widest ${index % 3 === 1 ? "text-white" : "text-black/60"
                                    }`}>
                                    NO. {(index + 1).toString().padStart(2, "0")}
                                </span>

                                <span className="text-xs text-black/45">
                                    {new Date(note.createdAt).toLocaleDateString()}
                                </span>
                            </div>

                            <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.06em] leading-tight mb-4">
                                {note.title}
                            </h2>

                            <p className="text-sm text-black/55 leading-7 line-clamp-4">
                                {note.content}
                            </p>

                            <div className="mt-auto pt-8 flex items-center justify-between border-t border-black/15">
                                <span className="text-xs uppercase tracking-widest font-bold">
                                    Read note
                                </span>

                                <span className="text-2xl text-[#E51B16]">↗</span>
                            </div>
                        </article>
                    ))}
                </div>
            ) : (
                <div className="py-24 text-center">
                    <h2 className="text-4xl font-bold tracking-tight">
                        Nothing here yet.
                    </h2>

                    <p className="text-black/50 mt-3">
                        Try another search or create your first note.
                    </p>

                    <button
                        onClick={() => navigate("/home")}
                        className="btn-brand px-7 py-4 mt-8 text-xs uppercase tracking-widest font-bold"
                    >
                        Create a note ↗
                    </button>
                </div>
            )}
        </div>
    );
};

export default Notes;
