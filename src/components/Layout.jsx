
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

const Layout = () => {
    return (
        <div className="min-h-screen bg-mind-bg text-mind-text font-display overflow-x-hidden">
            <Navbar />

            <main className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-7 sm:pt-10 pb-28 md:pb-12">
                <Outlet />
            </main>

            <footer className="hidden md:block border-t border-white/10">
                <div className="max-w-[1440px] mx-auto px-10 py-6 flex justify-between text-xs text-mind-muted">
                    <span>MINDSPACE By Sagar © 2026</span>
                    <span>THINK. WRITE. CREATE.</span>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
