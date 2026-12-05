
import { Link } from 'react-router-dom';

function Home() {
    const features = [
        {
            icon: 'bi-collection',
            title: 'My Books',
            description: 'Keep your favorite books organized in one place.',
            link: '/books',
            button: 'Explore Books',
        },
        {
            icon: 'bi-bookmark-star',
            title: 'Categories',
            description: 'Organize your collection by genre and category.',
            link: '/categories',
            button: 'Browse Categories',
        },
        {
            icon: 'bi-journal-text',
            title: 'My Notes',
            description: 'Save your thoughts, reflections, and favorite ideas.',
            link: '/notes',
            button: 'View Notes',
        },
        {
            icon: 'bi-graph-up',
            title: 'Dashboard',
            description: 'See your reading activity and library statistics.',
            link: '/dashboard',
            button: 'View Dashboard',
        },
    ];

    return (
        <div className="w-full space-y-6">

            {/* Welcome Section */}
            <section className="overflow-hidden rounded-xl border border-[#76513C] bg-gradient-to-br from-[#4B3025] to-[#76513C] p-5 text-[#F8F4EC] sm:p-7">
                <div className="grid items-center gap-5 lg:grid-cols-[2fr_1fr]">
                    <div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#E9DDC9]">
                            Welcome to your personal library
                        </span>

                        <h1 className="mt-2 font-serif text-3xl font-bold text-[#F8F4EC] sm:text-4xl">
                            Your Reading Nook
                        </h1>

                        <p className="mt-3 text-sm leading-relaxed text-[#E9DDC9] sm:text-base">
                            Every book has a story. Every reader has a
                            journey. Keep yours organized, remembered,
                            and treasured in one place.
                        </p>

                        <div className="mt-5 flex flex-wrap gap-3">
                            <Link
                                to="/books"
                                className="inline-flex items-center rounded-lg bg-[#F8F4EC] px-4 py-2.5 text-sm font-semibold text-[#4B3025] transition hover:bg-[#E9DDC9]"
                            >
                                <i className="bi bi-book-half mr-2"></i>
                                Explore My Books
                            </Link>

                            <Link
                                to="/dashboard"
                                className="inline-flex items-center rounded-lg border border-[#E9DDC9] px-4 py-2.5 text-sm font-semibold text-[#F8F4EC] transition hover:bg-white/10"
                            >
                                My Dashboard
                            </Link>
                        </div>
                    </div>

                    <div className="hidden items-center justify-center lg:flex">
                        <i className="bi bi-book-half text-[130px] text-[#E9DDC9] opacity-90"></i>
                    </div>
                </div>
            </section>

            {/* Introduction */}
            <section className="text-center">
                <h2 className="font-serif text-2xl font-bold text-[#4B3025]">
                    Your Library, Your Story
                </h2>

                <p className="mx-auto mt-2 text-sm leading-relaxed text-[#887665] sm:text-base">
                    A little space dedicated to the books you love,
                    the stories you discover, and the thoughts you
                    want to keep.
                </p>
            </section>

            {/* Navigation Cards */}
            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {features.map((feature) => (
                    <div
                        key={feature.title}
                        className="flex h-full flex-col rounded-xl border border-[#DFD1BE] bg-white p-4 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md"
                    >
                        <div className="mb-3 flex h-[50px] w-[50px] items-center justify-center rounded-xl bg-[#E9DDC9] text-[#76513C]">
                            <i className={`bi ${feature.icon} text-2xl`}></i>
                        </div>

                        <h4 className="font-serif text-lg font-bold text-[#4B3025]">
                            {feature.title}
                        </h4>

                        <p className="mt-2 flex-1 text-sm leading-relaxed text-[#887665]">
                            {feature.description}
                        </p>

                        <Link
                            to={feature.link}
                            className="mt-4 inline-flex items-center justify-center rounded-lg border border-[#76513C] px-3 py-2 text-sm font-semibold text-[#76513C] transition hover:bg-[#76513C] hover:text-white"
                        >
                            {feature.button}
                            <i className="bi bi-arrow-right ml-2"></i>
                        </Link>
                    </div>
                ))}
            </section>

            {/* Closing Message */}
            <section className="rounded-xl border border-[#DFD1BE] bg-[#E9DDC9] px-4 py-6 text-center text-[#4B3025]">
                <i className="bi bi-quote text-3xl"></i>

                <h4 className="mt-2 font-serif text-lg font-bold">
                    "A room without books is like a body without a soul."
                </h4>

                <p className="mt-2 text-sm text-[#887665]">
                    Make yourself at home, and happy reading!
                </p>
            </section>
        </div>
    );
}

export default Home;
