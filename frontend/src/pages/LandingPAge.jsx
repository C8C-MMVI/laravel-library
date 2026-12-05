
import { Link } from 'react-router-dom';

function LandingPage() {
    const features = [
        {
            icon: 'bi-book-half',
            number: '01',
            title: 'Organize Your Books',
            description:
                'Keep your personal book collection organized in one convenient place.',
        },
        {
            icon: 'bi-collection',
            number: '02',
            title: 'Create Categories',
            description:
                'Group your books by genre, topic, or your own reading preferences.',
        },
        {
            icon: 'bi-journal-bookmark',
            number: '03',
            title: 'Track Your Reading',
            description:
                'Follow the books you want to read, are currently reading, and have finished.',
        },
        {
            icon: 'bi-journal-text',
            number: '04',
            title: 'Save Your Notes',
            description:
                'Preserve your thoughts, reflections, and favorite details from every book.',
        },
    ];

    return (
        <div className="min-h-screen bg-[#F8F4EC] text-[#35251D]">

            {/* Navigation */}
            <nav className="mx-auto flex items-center justify-between px-6 py-6 lg:px-12 sticky top-0 z-50 border-b border-[#DFD1BE] bg-[#F8F4EC]">
                <Link
                    to="/"
                    className="flex items-center gap-3 text-xl font-bold tracking-tight text-[#4B3025] no-underline"
                >
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#4B3025] text-xl text-[#F8F4EC]">
                        <i className="bi bi-book-half"></i>
                    </span>

                    <span className="text-xl font-bold tracking-tight text-[#4B3025] font-serif">
                        The Reading Nook
                    </span>
                </Link>

                <div className="flex items-center gap-3 sm:gap-6">
                    <Link
                        to="/login"
                        className="text-sm font-semibold text-[#76513C] no-underline transition hover:text-[#A77B55]"
                    >
                        Log In
                    </Link>

                    <Link
                        to="/register"
                        className="rounded-full bg-[#4B3025] px-5 py-3 text-sm font-semibold text-white no-underline shadow-sm transition hover:bg-[#76513C]"
                    >
                        Get Started
                        <i className="bi bi-arrow-up-right ml-2"></i>
                    </Link>
                </div>
            </nav>

            {/* Hero */}
            <main>
                <section className="mx-auto grid max-w-20xl items-center gap-12 px-6 pb-20 pt-12 lg:grid-cols-2 lg:px-12 lg:pb-28 lg:pt-20">

                    <div>
                        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#DFD1BE] bg-[#F1E8DB] px-4 py-2 text-xs font-bold tracking-[0.18em] text-[#76513C]">
                            <i className="bi bi-bookmark-heart"></i>
                            YOUR PERSONAL READING SPACE
                        </div>

                        <h1 className="max-w-2xl font-serif text-5xl font-bold leading-[1.12] tracking-tight text-[#4B3025] sm:text-6xl lg:text-7xl">
                            Every book has a place
                            <span className="block italic text-[#A77B55]">
                                here.
                            </span>
                        </h1>

                        <p className="mt-7 max-w-xl text-base leading-8 text-[#887665] sm:text-lg">
                            Welcome to The Reading Nook, your personal
                            space to organize your books, follow your
                            reading journey, and preserve the thoughts
                            behind every story.
                        </p>

                        <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                            <Link
                                to="/register"
                                className="inline-flex items-center justify-center gap-3 rounded-full bg-[#4B3025] px-7 py-4 text-sm font-semibold text-white no-underline shadow-lg shadow-[#4B3025]/15 transition hover:-translate-y-1 hover:bg-[#76513C]"
                            >
                                Start Your Library
                                <i className="bi bi-arrow-right"></i>
                            </Link>

                            <Link
                                to="/login"
                                className="inline-flex items-center justify-center rounded-full border border-[#CDBBA6] px-7 py-4 text-sm font-semibold text-[#76513C] no-underline transition hover:border-[#76513C] hover:bg-[#F1E8DB]"
                            >
                                I Already Have an Account
                            </Link>
                        </div>

                        <div className="mt-9 flex items-center gap-3 text-sm text-[#887665]">
                            <i className="bi bi-bookmark-heart-fill text-[#A77B55]"></i>
                            A little space for every story.
                        </div>
                    </div>

                    {/* Decorative Book Display */}
                    <div className="relative mx-auto w-full max-w-20xl">
                        <div className="absolute -left-5 top-10 h-32 w-32 rounded-full bg-[#E9DDC9] blur-2xl"></div>
                        <div className="absolute -bottom-5 -right-5 h-40 w-40 rounded-full bg-[#D9C2A8] blur-3xl"></div>

                        <div className="relative overflow-hidden rounded-[2rem] border border-[#DFD1BE] bg-[#E9DDC9] p-6 shadow-2xl shadow-[#4B3025]/10 sm:p-10">
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-bold tracking-[0.2em] text-[#76513C]">
                                    THE READING NOOK
                                </span>
                                <i className="bi bi-stars text-xl text-[#A77B55]"></i>
                            </div>

                            <div className="my-12 flex items-center justify-center">
                                <div className="relative flex h-64 w-52 -rotate-6 flex-col items-center justify-center rounded-r-2xl rounded-l-md border-l-[12px] border-[#A77B55] bg-[#4B3025] p-6 text-center shadow-2xl sm:h-72 sm:w-60">
                                    <div className="absolute left-2 top-0 h-full w-px bg-white/10"></div>

                                    <i className="bi bi-flower1 mb-5 text-4xl text-[#D9B991]"></i>

                                    <span className="font-serif text-3xl font-bold tracking-wide text-[#F8F4EC]">
                                        READ
                                    </span>

                                    <span className="mt-3 text-[9px] tracking-[0.3em] text-[#D9B991]">
                                        REFLECT · REMEMBER
                                    </span>

                                    <div className="mt-7 h-px w-16 bg-[#A77B55]"></div>

                                    <span className="mt-4 font-serif text-sm italic text-[#E9DDC9]">
                                        Every story matters.
                                    </span>
                                </div>
                            </div>

                            <div className="flex items-end justify-between border-t border-[#CDBBA6] pt-5">
                                <div>
                                    <p className="text-xs font-semibold tracking-widest text-[#887665]">
                                        YOUR COLLECTION
                                    </p>
                                    <p className="mt-1 font-serif text-xl font-bold text-[#4B3025]">
                                        Your stories, together.
                                    </p>
                                </div>

                                <i className="bi bi-book-half text-3xl text-[#A77B55]"></i>
                            </div>
                        </div>

                        <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-[#DFD1BE] bg-[#F8F4EC] p-4 shadow-xl sm:block">
                            <i className="bi bi-journal-bookmark-fill text-xl text-[#A77B55]"></i>
                            <span className="ml-2 text-sm font-semibold text-[#4B3025]">
                                Made for readers
                            </span>
                        </div>
                    </div>
                </section>

                {/* Features */}
                <section className="bg-[#F1E8DB] px-6 py-20 lg:px-12 lg:py-28">
                    <div className="mx-auto max-w-20xl">
                        <div className="mx-auto mb-14 max-w-2xl text-center">
                            <span className="text-xs font-bold tracking-[0.22em] text-[#A77B55]">
                                YOUR LIBRARY, YOUR WAY
                            </span>

                            <h2 className="mt-4 font-serif text-3xl font-bold text-[#4B3025] sm:text-4xl">
                                Everything Your Reading Life Needs
                            </h2>

                            <p className="mt-5 leading-7 text-[#887665]">
                                A simple place to manage your collection
                                and make every reading experience meaningful.
                            </p>
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                            {features.map((feature) => (
                                <article
                                    key={feature.title}
                                    className="group rounded-2xl border border-[#DFD1BE] bg-[#F8F4EC] p-7 transition duration-300 hover:-translate-y-2 hover:border-[#C5A98C] hover:shadow-xl hover:shadow-[#4B3025]/5"
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E9DDC9] text-xl text-[#76513C] transition group-hover:bg-[#4B3025] group-hover:text-white">
                                            <i className={`bi ${feature.icon}`}></i>
                                        </span>

                                        <span className="text-xs font-bold tracking-widest text-[#B7A18A]">
                                            {feature.number}
                                        </span>
                                    </div>

                                    <h3 className="mt-7 font-serif text-xl font-bold text-[#4B3025]">
                                        {feature.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-[#887665]">
                                        {feature.description}
                                    </p>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Closing CTA */}
                <section className="px-6 py-24 text-center lg:py-32">
                    <i className="bi bi-quote text-5xl text-[#C5A98C]"></i>

                    <h2 className="mx-auto mt-5 max-w-20xl font-serif text-3xl font-bold leading-tight text-[#A77B55] sm:text-5xl">
                        A home for your books.
                        <span className="block italic text-[#A77B55]">
                            A space for your stories.
                        </span>
                    </h2>

                    <p className="mt-6 text-[#887665]">
                        Start building a library that is uniquely yours.
                    </p>

                    <Link
                        to="/register"
                        className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#4B3025] px-8 py-4 text-sm font-semibold text-white no-underline shadow-lg shadow-[#4B3025]/15 transition hover:-translate-y-1 hover:bg-[#76513C]"
                    >
                        Create Your Account
                        <i className="bi bi-arrow-right"></i>
                    </Link>
                </section>
            </main>

            {/* Footer */}
            <footer className="border-t border-[#DFD1BE] bg-[#F1E8DB] px-6 py-8 lg:px-12">
                <div className="mx-auto flex flex-col items-center justify-between gap-4 sm:flex-row">
                    <Link
                        to="/"
                        className="flex items-center gap-2 font-serif font-bold text-[#4B3025] no-underline"
                    >
                        <i className="bi bi-book-half text-lg"></i>
                        The Reading Nook
                    </Link>

                    <p className="text-center text-xs text-[#887665]">
                        © {new Date().getFullYear()} The Reading Nook.
                        Made for every reader.
                    </p>
                </div>
            </footer>
        </div>
    );
}

export default LandingPage;
