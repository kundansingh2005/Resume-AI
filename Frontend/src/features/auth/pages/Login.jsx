import React, { useState } from "react";
import { useNavigate, Link, Navigate } from "react-router";
import "../auth.form.scss";
import { useAuth } from "../hooks/useAuth";

const Login = () => {
    const { user, loading, error, setError, handleLogin } = useAuth();
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        const result = await handleLogin({ email, password });
        if (result.success) {
            navigate("/");
        }
    };

    if (loading) {
        return (<main><h1>Loading...</h1></main>);
    }

    if (user) {
        return <Navigate to="/" replace />;
    }

    return (
        <main>
            <div className="form-container">
                <h1>Login</h1>
                {error && <p className="form-error" role="alert">{error}</p>}
                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label htmlFor="email">Email</label>
                        <input
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value);
                                if (error) setError(null);
                            }}
                            type="email"
                            id="email"
                            name="email"
                            placeholder="Enter email address"
                            required
                        />
                    </div>
                    <div className="input-group">
                        <label htmlFor="password">Password</label>
                        <input
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value);
                                if (error) setError(null);
                            }}
                            type="password"
                            id="password"
                            name="password"
                            placeholder="Enter password"
                            required
                        />
                    </div>
                    <button className="button primary-button" type="submit">Login</button>
                </form>
                <p>Don&apos;t have an account? <Link to="/register">Register</Link></p>
            </div>
        </main>
    );
};

export default Login;
