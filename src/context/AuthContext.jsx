import { createContext, useContext, useEffect, useState } from "react";
import Api from "../services/Api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Check whether the user is authenticated
    const checkAuth = async () => {
        try {
            const response = await Api.get("/auth/me");

            setUser(response.data.data);

        } catch (error) {
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    // Check authentication when the application starts
    useEffect(() => {
        checkAuth();
    }, []);

    // Logout
    const logout = async () => {
        try {
            await Api.post("/auth/logout");
            setUser(null);
        } catch (error) {
            console.log("Logout failed:", error);
        }
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                setUser,
                loading,
                checkAuth,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

const useAuth = () => {
    return useContext(AuthContext);
};

export default useAuth;