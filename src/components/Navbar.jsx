
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import useAuth from "../context/AuthContext";

const Navbar = () => {
    const { user, loading, logout } = useAuth();
    const [menuOpen, setMenuOpen] = useState(false);
    const navigate = useNavigate();

    const navStyle = ({ isActive }) =>
        `text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] transition ${isActive
            ? "text-[#E51B16]"
            : "text-black/60 hover:text-[#E51B16]"
        }`;

    const closeMenu = () => setMenuOpen(false);

    const handleLogout = async () => {
        await logout();
        closeMenu();
        navigate("/login");
    };

    return (
        <header className="bg-[#F5EEE5] border-b border-black/15 sticky top-0 z-50">
            <nav className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 h-[78px] flex items-center justify-between">

                <NavLink
                    to={user ? "/notes" : "/login"}
                    onClick={closeMenu}
                    className="flex items-center gap-3"
                >
                    <div className="w-10 h-10 brand-red flex items-center justify-center">
                        <svg viewBox="0 0 40 40" className="w-7 h-7" fill="none">
                            {Array.from({ length: 8 }).map((_, i) => (
                                <ellipse
                                    key={i}
                                    cx="20"
                                    cy="9"
                                    rx="2.4"
                                    ry="5"
                                    fill="#fff"
                                    transform={`rotate(${i * 45} 20 20)`}
                                />
                            ))}
                            <circle cx="20" cy="20" r="3" fill="#fff" />
                        </svg>
                    </div>

                    <span className="text-2xl font-bold tracking-[-0.08em]">
                        NOTES<span className="text-[#E51B16]">.</span>
                    </span>
                </NavLink>

                {!loading && (
                    <div className="hidden md:flex items-center gap-9">
                        {user ? (
                            <>
                                <NavLink to="/home" className={navStyle}>
                                    Create
                                </NavLink>

                                <NavLink to="/notes" className={navStyle}>
                                    All Notes
                                </NavLink>

                                <div className="w-px h-7 bg-black/20" />

                                <div className="flex items-center gap-3">
                                    <div className="w-9 h-9 bg-black text-white flex items-center justify-center text-sm font-bold">
                                        {user?.name?.charAt(0).toUpperCase()}
                                    </div>

                                    <span className="text-sm font-semibold">
                                        {user?.name}
                                    </span>
                                </div>

                                <button
                                    onClick={handleLogout}
                                    className="text-xs uppercase tracking-widest font-bold text-[#E51B16] hover:text-black transition"
                                >
                                    Logout ↗
                                </button>
                            </>
                        ) : (
                            <>
                                <NavLink to="/login" className={navStyle}>
                                    Login
                                </NavLink>

                                <NavLink
                                    to="/register"
                                    className="btn-brand px-6 py-3 text-xs font-bold uppercase tracking-widest"
                                >
                                    Get Started ↗
                                </NavLink>
                            </>
                        )}
                    </div>
                )}

                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="md:hidden text-2xl"
                    aria-label="Toggle menu"
                >
                    {menuOpen ? "×" : "☰"}
                </button>
            </nav>

            {menuOpen && !loading && (
                <div className="md:hidden border-t border-black/15 px-5 py-6 flex flex-col gap-6 bg-[#F5EEE5]">
                    {user ? (
                        <>
                            <NavLink to="/home" className={navStyle} onClick={closeMenu}>
                                Create Note
                            </NavLink>

                            <NavLink to="/notes" className={navStyle} onClick={closeMenu}>
                                All Notes
                            </NavLink>

                            <p className="text-sm font-semibold">{user?.name}</p>

                            <button
                                onClick={handleLogout}
                                className="text-left text-xs font-bold uppercase tracking-widest text-[#E51B16]"
                            >
                                Logout ↗
                            </button>
                        </>
                    ) : (
                        <>
                            <NavLink to="/login" className={navStyle} onClick={closeMenu}>
                                Login
                            </NavLink>

                            <NavLink to="/register" className={navStyle} onClick={closeMenu}>
                                Register
                            </NavLink>
                        </>
                    )}
                </div>
            )}
        </header>
    );
};

export default Navbar;
