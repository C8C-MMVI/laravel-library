import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    console.log('Login navigation state:', location.state);
    const [form, setForm] = useState({
        email: '',
        password: '',
    });
    const logoutMessage = location.state?.message;
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await login(form);
            navigate('/dashboard');
        } catch (err) {
            const data = err.response?.data;

            setError(
                data?.message ||
                Object.values(data?.errors || {}).flat().join(' ') ||
                'Login failed. Please check your credentials.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-[#F8F4EC] lg:grid lg:grid-cols-2">

            {/* Left Branding Panel */}
            <section className="relative flex min-h-[300px] flex-col justify-between overflow-hidden bg-[#4B3025] px-8 py-9 text-[#F8F4EC] sm:px-12 lg:min-h-screen lg:px-16 lg:py-12">

                {/* Decorative Background */}
                <div className="pointer-events-none absolute -right-24 top-24 h-72 w-72 rounded-full border border-[#A77B55]/30"></div>
                <div className="pointer-events-none absolute -right-12 top-36 h-52 w-52 rounded-full border border-[#A77B55]/20"></div>
                <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#76513C]/30 blur-3xl"></div>

                {/* Brand */}
                <Link
                    to="/"
                    className="relative z-10 flex w-fit items-center gap-3 text-xl font-bold text-[#F8F4EC] no-underline"
                >
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#A77B55] text-xl">
                        <i className="bi bi-book-half"></i>
                    </span>
                    <span className="font-serif text-xl font-bold">
                        The Reading Nook
                    </span>
                </Link>

                {/* Welcome Message */}
                <div className="relative z-10 my-12">
                    <span className="text-xs font-bold tracking-[0.25em] text-[#D9B991]">
                        YOUR PERSONAL READING SPACE
                    </span>

                    <h1 className="mt-6 font-serif text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl text-[#ffffff]">
                        Every book has a place.
                        <span className="mt-2 block italic text-[#D9B991]">
                            So do you.
                        </span>
                    </h1>

                    <p className="mt-6 text-sm leading-8 text-[#E9DDC9]/80 sm:text-base">
                        Return to your personal library. Keep your
                        collection organized, follow your reading
                        journey, and make room for more stories.
                    </p>

                    {/* Decorative Book */}
                    <div className="mt-12 hidden items-center gap-5 sm:flex">
                        <div className="flex h-32 w-24 -rotate-6 items-center justify-center rounded-r-lg rounded-l-sm border-l-[6px] border-[#A77B55] bg-[#76513C] shadow-xl">
                            <i className="bi bi-book-half text-4xl text-[#E9DDC9]"></i>
                        </div>

                        <div className="flex h-36 w-24 rotate-6 items-center justify-center rounded-r-lg rounded-l-sm border-l-[6px] border-[#D9B991] bg-[#8A6349] shadow-xl">
                            <i className="bi bi-journal-bookmark text-4xl text-[#F8F4EC]"></i>
                        </div>

                        <div className="ml-3">
                            <p className="font-serif text-lg italic text-[#E9DDC9]">
                                A little space
                                <br />
                                for every story.
                            </p>
                        </div>
                    </div>
                </div>

                <p className="relative z-10 text-xs tracking-wide text-[#D9B991]/70">
                    © {new Date().getFullYear()} The Reading Nook
                </p>
            </section>

            {/* Right Login Panel */}
            <section className="flex min-h-[600px] items-center justify-center px-6 py-16 sm:px-12 lg:min-h-screen lg:px-16">
                <div className="w-full">

                    {/* Form Heading */}
                    <div className="mb-9">
                        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#E9DDC9] text-xl text-[#76513C]">
                            <i className="bi bi-person"></i>
                        </div>

                        <span className="text-xs font-bold tracking-[0.2em] text-[#A77B55]">
                            WELCOME BACK
                        </span>

                        <h2 className="mt-3 font-serif text-4xl font-bold text-[#4B3025]">
                            Sign in to your nook.
                        </h2>

                        <p className="mt-3 text-sm leading-7 text-[#887665]">
                            Pick up where you left off. Your books
                            and reading journey are waiting for you.
                        </p>
                    </div>

                    {/* Registration Success Message */}
                    {location.state?.registered && (
                        <div
                            role="status"
                            className="mb-6 flex gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700"
                        >
                            <i className="bi bi-check-circle-fill mt-0.5"></i>
                            <span>
                                Registration successful! You can now log in using your account.
                            </span>
                        </div>
                    )} 

                    {/* Logout Success Message */}
                    {logoutMessage && (
                        <div
                            role="status"
                            className="mb-6 flex gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700"
                        >
                            <i className="bi bi-check-circle-fill mt-0.5"></i>
                            <span>{logoutMessage}</span>
                        </div>
                    )}

                    {/* Error Message */}
                    {error && (
                        <div
                            role="alert"
                            className="mb-6 flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                        >
                            <i className="bi bi-exclamation-circle-fill mt-0.5"></i>
                            <span>{error}</span>
                        </div>
                    )}

                    {/* Login Form */}
                    <form onSubmit={handleSubmit} className="space-y-6">

                        <div>
                            <label
                                htmlFor="email"
                                className="mb-2 block text-sm font-semibold text-[#4B3025]"
                            >
                                Email Address
                            </label>

                            <div className="relative">
                                <i className="bi bi-envelope absolute left-4 top-1/2 -translate-y-1/2 text-[#A77B55]"></i>

                                <input
                                    id="email"
                                    type="email"
                                    name="email"
                                    placeholder="you@example.com"
                                    value={form.email}
                                    onChange={handleChange}
                                    autoComplete="email"
                                    required
                                    className="w-full rounded-xl border border-[#DFD1BE] bg-white py-3.5 pl-11 pr-4 text-sm text-[#35251D] outline-none transition placeholder:text-[#B7A18A] focus:border-[#A77B55] focus:ring-2 focus:ring-[#A77B55]/20"
                                />
                            </div>
                        </div>

                        <div>
                            <label
                                htmlFor="password"
                                className="mb-2 block text-sm font-semibold text-[#4B3025]"
                            >
                                Password
                            </label>

                            <div className="relative">
                                <i className="bi bi-lock absolute left-4 top-1/2 -translate-y-1/2 text-[#A77B55]"></i>

                                <input
                                    id="password"
                                    type="password"
                                    name="password"
                                    placeholder="Enter your password"
                                    value={form.password}
                                    onChange={handleChange}
                                    autoComplete="current-password"
                                    required
                                    className="w-full rounded-xl border border-[#DFD1BE] bg-white py-3.5 pl-11 pr-4 text-sm text-[#35251D] outline-none transition placeholder:text-[#B7A18A] focus:border-[#A77B55] focus:ring-2 focus:ring-[#A77B55]/20"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#4B3025] px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-[#4B3025]/10 transition hover:bg-[#76513C] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? (
                                <>
                                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"></span>
                                    Signing in...
                                </>
                            ) : (
                                <>
                                    Sign In
                                    <i className="bi bi-arrow-right"></i>
                                </>
                            )}
                        </button>
                    </form>

                    {/* Register Link */}
                    <div className="mt-8 border-t border-[#DFD1BE] pt-7 text-center">
                        <p className="text-sm text-[#887665]">
                            Don't have an account yet?{' '}
                            <Link
                                to="/register"
                                className="font-bold text-[#76513C] no-underline transition hover:text-[#A77B55]"
                            >
                                Create one
                            </Link>
                        </p>
                    </div>

                    <div className="mt-8 text-center">
                        <Link
                            to="/"
                            className="inline-flex items-center gap-2 text-xs font-semibold text-[#A77B55] no-underline transition hover:text-[#4B3025]"
                        >
                            <i className="bi bi-arrow-left"></i>
                            Back to Home
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}

export default Login;
