// client/src/components/NavBar.jsx
//
// Base (unprefixed) classes target mobile first (Section 4.5).
// md: and lg: prefixes layer on enhancements for larger view
// ports — never the reverse.

import { NavLink } from "react-router-dom";
import { useAuth } from "../lib/authContext";

export function NavBar() {
    const { user, signOut } = useAuth();

    return (
        <nav className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
            <div className="flex items-center gap-2">
                <img src="/favicon.svg" alt="" className="w-6 h-6" />
                <span className="font-bold text-lg">Inkwell</span>
            </div>

            <div className="flex gap-4">
                <NavLink
                    to="/"
                    className={({ isActive }) =>
                        `text-sm ${
                            isActive
                                ? "font-semibold text-indigo-600"
                                : "text-gray-600"
                        }`
                    }
                >
                    Feed
                </NavLink>

                {user ? (
                    <>
                        <NavLink to="/write" className="text-sm text-gray-600">
                            Write
                        </NavLink>
                        <span className="text-sm text-gray-600">
                            Signed in as {user.displayName}
                        </span>
                        <button type="button" onClick={signOut} className="text-sm text-indigo-600">
                            Log out
                        </button>
                    </>
                ) : (
                    <>
                        <NavLink to="/login" className="text-sm text-gray-600">
                            Log in
                        </NavLink>
                        <NavLink to="/register" className="text-sm text-gray-600">
                            Register
                        </NavLink>
                    </>
                )}
            </div>
        </nav>
    );
}