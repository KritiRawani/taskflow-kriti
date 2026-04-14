import { useState, useContext } from "react";
import API from "../services/api";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Login = () => {
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(false);

    const navigate = useNavigate();
    const { login } = useContext(AuthContext) as any;

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        try {
            // Call the auth/login endpoint
            const res = await API.get(`/users?email=${email}&password=${password}`);

            if (res.data.length > 0) {
                const user = res.data[0];

                login({
                    token: "mock-token",
                    user: user,
                });

                navigate("/projects");
            } else {
                setError("Invalid email or password");
            }
        } catch (err: any) {
            console.error("Login error:", err);
            if (err.response?.status === 401) {
                setError("Invalid email or password");
            } else if (err.response?.data?.error) {
                setError(err.response.data.error);
            } else {
                setError("Login failed. Please make sure the server is running.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex justify-center items-center h-screen bg-gray-100">
            <form
                onSubmit={handleLogin}
                className="bg-white p-6 rounded shadow-md w-80"
            >
                <h2 className="text-xl font-bold mb-4 text-center">Login</h2>

                {error && (
                    <div className="bg-red-50 text-red-700 p-2 mb-3 rounded text-sm">
                        {error}
                    </div>
                )}

                <input
                    type="email"
                    placeholder="Email"
                    className="w-full mb-3 p-2 border rounded"
                    value={email}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setEmail(e.target.value)
                    }
                />

                <input
                    type="password"
                    placeholder="Password"
                    className="w-full mb-3 p-2 border rounded"
                    value={password}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setPassword(e.target.value)
                    }
                />

                <button
                    type="submit"
                    className="w-full bg-blue-500 text-white p-2 rounded disabled:bg-blue-300"
                    disabled={loading}
                >
                    {loading ? "Logging in..." : "Login"}
                </button>

                <p className="text-center text-sm mt-3">
                    Don't have an account?{" "}
                    <Link to="/register" className="text-blue-500">
                        Register
                    </Link>
                </p>
            </form>
        </div>
    );
};

export default Login;