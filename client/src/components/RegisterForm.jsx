import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../lib/authContext";

export function RegisterForm() {
    const [displayName, setDisplayName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const { signIn } = useAuth();
    const navigate = useNavigate();

    async function handleSubmit(event) {
        event.preventDefault();
        setSubmitting(true);
        setErrorMessage("");

        try {
            const response = await fetch("/api/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ displayName, email, password }),
            });
            const data = await response.json();

            if (!response.ok) {
                setErrorMessage(data.error?.message || "Registration failed.");
                return;
            }

            signIn(data.accessToken, data.user);
            navigate("/", { replace: true });
        } catch {
            setErrorMessage("Something went wrong. Please try again.");
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <div>
            <h1 className="mb-6 text-2xl font-bold text-gray-900">Register</h1>
            <form className="space-y-4" onSubmit={handleSubmit}>
                <label className="block text-sm font-medium text-gray-700">
                    Display name
                    <input
                        className="mt-1 block w-full rounded border-gray-300 shadow-sm"
                        autoComplete="name"
                        value={displayName}
                        onChange={(event) => setDisplayName(event.target.value)}
                        required
                    />
                </label>

                <label className="block text-sm font-medium text-gray-700">
                    Email
                    <input
                        className="mt-1 block w-full rounded border-gray-300 shadow-sm"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        required
                    />
                </label>

                <label className="block text-sm font-medium text-gray-700">
                    Password
                    <input
                        className="mt-1 block w-full rounded border-gray-300 shadow-sm"
                        type="password"
                        autoComplete="new-password"
                        minLength={8}
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        required
                    />
                </label>

                {errorMessage && (
                    <p role="alert" className="text-sm text-red-600">
                        {errorMessage}
                    </p>
                )}

                <button
                    type="submit"
                    disabled={submitting}
                    className="min-h-[44px] w-full rounded bg-indigo-600 px-4 py-2 text-white disabled:opacity-50 md:w-auto"
                >
                    {submitting ? "Registering…" : "Register"}
                </button>
            </form>
        </div>
    );
}