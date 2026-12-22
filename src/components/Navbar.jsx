
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import useAuth from "../context/AuthContext";

const Navbar = () => {
    const { user, loading, logout } = useAuth();
    const [menuOpen, setMenuOpen] = useState(false);
    const navigate = useNavigate();

    const closeMenu = () => setMenuOpen(false);

    const handleLogout = async () => {
        await logout();
        closeMenu();
        navigate("/login");
    };

    const navClass = ({ isActive }) =>
        `flex flex-col md:flex-row items-center justify-center gap-1 md:gap-2 text-[10px] md:text-sm font-semibold transition ${isActive ? "text-[#C5F36A]" : "text-white/50 hover:text-white"
        }`;

    if (loading) return null;

    return (
        <>
            <header className="sticky top-0 z-40 bg-[#171717]/90 backdrop-blur-xl border-b border-white/10">
                <nav className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-[68px] flex items-center justify-between">

                    <NavLink to="/home" className="flex items-center gap-2">
                        <div className="w-9 h-9 rounded-xl bg-[#C5F36A] text-[#171717] flex items-center justify-center font-bold text-xl">
                            M
                        </div>

                        <span className="font-bold text-xl tracking-[-0.07em]">
                            MINDSPACE<span className="text-[#C5F36A]">.</span>
                        </span>
                    </NavLink>

                    {user && (
                        <div className="hidden md:flex items-center gap-8">
                            <NavLink to="/home" className={navClass}>
                                Create
                            </NavLink>

                            <NavLink to="/notes" className={navClass}>
                                All Notes
                            </NavLink>

                            <div className="h-8 w-px bg-white/15" />

                            <div className="flex items-center gap-3">
                                <div className="w-9 h-9 rounded-full bg-[#343434] text-[#C5F36A] flex items-center justify-center font-bold">
                                    {user?.name?.charAt(0)?.toUpperCase() || "U"}
                                </div>

                                <span className="text-sm text-white/80 max-w-32 truncate">
                                    {user?.name}
                                </span>
                            </div>

                            <button
                                onClick={handleLogout}
                                className="text-sm text-white/50 hover:text-[#C5F36A] transition"
                            >
                                Logout ↗
                            </button>
                        </div>
                    )}

                    {!user && (
                        <div className="flex items-center gap-3">
                            <NavLink to="/login" className="text-sm text-white/70">
                                Login
                            </NavLink>
                            <NavLink to="/register" className="bg-[#C5F36A] text-black px-4 py-2 rounded-full text-xs font-bold">
                                Join ↗
                            </NavLink>
                        </div>
                    )}

                    {user && (
                        <button
                            onClick={() => setMenuOpen(!menuOpen)}
                            className="md:hidden w-10 h-10 rounded-xl bg-white/5 text-white text-xl"
                            aria-label="Open menu"
                        >
                            {menuOpen ? "×" : "⋯"}
                        </button>
                    )}
                </nav>

                {menuOpen && user && (
                    <div className="md:hidden px-5 pb-5 border-t border-white/10 pt-4 flex flex-col gap-4 bg-[#202020]">
                        <p className="text-sm text-white/60">{user?.name}</p>
                        <button onClick={handleLogout} className="text-left text-sm text-[#C5F36A]">
                            Logout ↗
                        </button>
                    </div>
                )}
            </header>

            {user && (
                <nav className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-[#202020]/95 backdrop-blur-xl border-t border-white/10 px-5 pt-3 pb-[max(12px,env(safe-area-inset-bottom))]">
                    <div className="max-w-md mx-auto grid grid-cols-3 gap-2">
                        <NavLink to="/home" className={navClass}>
                            <span className="text-xl">＋</span>
                            Create
                        </NavLink>

                        <NavLink to="/notes" className={navClass}>
                            <span className="text-xl">▤</span>
                            Notes
                        </NavLink>

                        <button
                            onClick={handleLogout}
                            className="flex flex-col items-center justify-center gap-1 text-[10px] text-white/50"
                        >
                            <span className="text-xl">↗</span>
                            Logout
                        </button>
                    </div>
                </nav>
            )}
        </>
    );
};

export default Navbar;
