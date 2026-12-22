
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

const Layout = () => {
    return (
        <div className="min-h-screen bg-[#F5EEE5] text-[#080808]">
            <Navbar />

            <main className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-10 sm:py-14">
                <Outlet />
            </main>

            <footer className="border-t border-black/15 px-6 py-6">
                <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row justify-between gap-2 text-xs uppercase tracking-[0.16em] text-black/50">
                    <span>NOTES. Sagar-Upadyay © 2026</span>
                    <span>A SPACE FOR YOUR THOUGHTS.</span>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
