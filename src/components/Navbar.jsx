import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import useAuth from "../context/AuthContext";

const Navbar = () => {
    const { user, loading, logout } = useAuth();

    const [menuOpen, setMenuOpen] = useState(false);
    const navigate = useNavigate();

    const navStyle = ({ isActive }) =>
        `px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${isActive
            ? "bg-[#bd3028] text-white shadow-md shadow-red-900/10"
            : "text-stone-600 hover:bg-stone-100 hover:text-[#bd3028]"
        }`;

    const closeMenu = () => setMenuOpen(false);

    const handleLogout = async () => {
        await logout();
        closeMenu();
        navigate("/login");
    };

    const UserProfile = () => (
        <div className="flex items-center gap-3 pl-3 pr-4 py-1.5 rounded-full bg-white border border-stone-200 shadow-sm">
            <div className="w-9 h-9 rounded-full bg-[#bd3028] flex items-center justify-center text-white text-sm font-bold shadow-inner">
                {user?.name?.charAt(0).toUpperCase()}
            </div>

            <div className="flex flex-col leading-tight">
                <span className="text-[10px] uppercase tracking-[0.15em] text-stone-400 font-semibold">
                    Signed in as
                </span>
                <span className="text-sm font-bold text-stone-800 max-w-[120px] truncate">
                    {user?.name}
                </span>
            </div>
        </div>
    );

    return (
        <nav className="w-full bg-[#faf7f2] border-b border-stone-200 px-4 sm:px-6 py-4">
            <div className="max-w-7xl mx-auto flex items-center justify-between">

                {/* Logo and Brand */}

                <NavLink
                    to={user ? "/notes" : "/login"}
                    className="flex items-center gap-2"
                    onClick={closeMenu}
                >
                    <div className="w-9 h-9 bg-[#bd3028] rounded-xl flex items-center justify-center shadow-sm">
                        <span className="text-white text-xl font-bold">N</span>
                    </div>

                    <span className="text-xl font-bold tracking-tight text-stone-900">
                        Notes<span className="text-[#bd3028]">.</span>
                    </span>
                </NavLink>

                {/* Desktop Navigation */}

                {!loading && (
                    <div className="hidden md:flex items-center gap-3">

                        {user ? (
                            <>
                                <NavLink to="/home" end className={navStyle}>
                                    Home
                                </NavLink>

                                <NavLink to="/notes" className={navStyle}>
                                    Notes
                                </NavLink>

                                <div className="w-px h-8 bg-stone-200 mx-2" />

                                <UserProfile />

                                <button
                                    onClick={handleLogout}
                                    className="px-4 py-2 rounded-full text-sm font-semibold text-stone-500 hover:text-[#bd3028] hover:bg-red-50 transition-all duration-200"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <NavLink to="/login" className={navStyle}>
                                    Login
                                </NavLink>

                                <NavLink
                                    to="/register"
                                    className="px-5 py-2 rounded-full text-sm font-semibold bg-[#bd3028] text-white hover:bg-[#a82721] shadow-sm transition"
                                >
                                    Register
                                </NavLink>
                            </>
                        )}

                    </div>
                )}

                {/* Mobile Menu Button */}

                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="md:hidden text-stone-800 text-2xl"
                    aria-label="Toggle navigation menu"
                    aria-expanded={menuOpen}
                >
                    {menuOpen ? "✕" : "☰"}
                </button>

            </div>

            {/* Mobile Navigation */}

            {menuOpen && !loading && (
                <div className="md:hidden flex flex-col gap-3 pt-5 mt-4 border-t border-stone-200">

                    {user ? (
                        <>
                            <UserProfile />

                            <NavLink
                                to="/home"
                                end
                                className={navStyle}
                                onClick={closeMenu}
                            >
                                Home
                            </NavLink>

                            <NavLink
                                to="/notes"
                                className={navStyle}
                                onClick={closeMenu}
                            >
                                Notes
                            </NavLink>

                            <button
                                onClick={handleLogout}
                                className="w-full px-4 py-2 rounded-full text-sm font-semibold text-[#bd3028] bg-red-50 hover:bg-red-100 transition"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <NavLink
                                to="/login"
                                className={navStyle}
                                onClick={closeMenu}
                            >
                                Login
                            </NavLink>

                            <NavLink
                                to="/register"
                                className="px-4 py-2 rounded-full text-sm font-semibold bg-[#bd3028] text-white text-center hover:bg-[#a82721] transition"
                                onClick={closeMenu}
                            >
                                Register
                            </NavLink>
                        </>
                    )}

                </div>
            )}
        </nav>
    );
};

export default Navbar;