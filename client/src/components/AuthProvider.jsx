import { useState } from "react";
import { AuthContext } from "../lib/authContext";
import {
    clearToken,
    clearUser,
    getToken,
    getUser,
    saveToken,
    saveUser,
} from "../lib/auth";

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        if (!getToken()) return null;

        try {
            const storedUser = getUser();
            if (
                typeof storedUser?.id === "string" &&
                typeof storedUser.displayName === "string"
            ) {
                return storedUser;
            }
        } catch {
            // An unreadable saved session starts signed out.
        }

        return null;
    });

    function signIn(accessToken, user) {
        saveToken(accessToken);
        saveUser(user);
        setUser(user);
    }

    function signOut() {
        clearToken();
        clearUser();
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{ user, signIn, signOut }}>
            {children}
        </AuthContext.Provider>
    );
}