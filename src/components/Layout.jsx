import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

const Layout = () => {
    return (
        <div className="min-h-screen w-full bg-[#faf7f2] overflow-x-hidden">
            <Navbar />

            <main className="w-full min-h-[calc(100vh-72px)] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center">
                <div className="w-full">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default Layout;