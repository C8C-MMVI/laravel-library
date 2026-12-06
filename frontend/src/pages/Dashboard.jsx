import { useEffect, useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

function Dashboard() {
    const [books, setBooks] = useState([]);
    const [categories, setCategories] = useState([]);
    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const { user } = useAuth();

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const [booksResponse, categoriesResponse, notesResponse] =
                    await Promise.all([
                        api.get('/books'),
                        api.get('/categories'),
                        api.get('/notes'),
                    ]);

                setBooks(booksResponse.data.data || []);
                setCategories(categoriesResponse.data.data || []);
                setNotes(notesResponse.data.data || []);
            } catch (err) {
                console.error('Dashboard loading error:', err);
                setError(
                    'Unable to load dashboard data. Please check your Laravel server and API.'
                );
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    const statistics = [
        {
            title: 'Total Books',
            count: books.length,
            icon: 'bi-book-half',
        },
        {
            title: 'Categories',
            count: categories.length,
            icon: 'bi-collection',
        },
        {
            title: 'My Notes',
            count: notes.length,
            icon: 'bi-journal-text',
        },
    ];

    const recentBooks = [...books]
        .sort(
            (a, b) =>
                new Date(b.created_at) - new Date(a.created_at)
        )
        .slice(0, 5);

    return (
        <div className="mx-auto w-full space-y-2">

            {/* Page Heading */}
            <section>
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#A77B55]">
                    Your Personal Library
                </p>

                <h2 className="font-serif text-3xl font-bold text-[#4B3025] sm:text-4xl">
                    Welcome to Your Reading Nook, {user?.name || 'Reader'}!
                </h2>

                <p className="mt-3 text-sm text-[#887665] sm:text-base">
                    Your little corner of books, stories, and discoveries.
                </p>
            </section>

            {/* Loading State */}
            {loading ? (
                <div className="flex min-h-64 flex-col items-center justify-center gap-3 rounded-2xl border border-[#DFD1BE] bg-white/60">
                    <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#E9DDC9] border-t-[#76513C]"></div>
                    <p className="text-sm text-[#887665]">
                        Loading your library...
                    </p>
                </div>
            ) : error ? (
                /* Error State */
                <div className="rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700">
                    <div className="flex items-center gap-2 font-semibold">
                        <i className="bi bi-exclamation-circle"></i>
                        Something went wrong
                    </div>
                    <p className="mt-1">{error}</p>
                </div>
            ) : (
                <>
                    
                    {/* Statistics */}
                    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                        {statistics.map((item) => (
                            <div
                                key={item.title}
                                className="group rounded-2xl border border-[#DFD1BE] bg-white p-4 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E9DDC9] text-[#76513C] transition group-hover:bg-[#A77B55] group-hover:text-white">
                                        <i className={`bi ${item.icon} text-xl`}></i>
                                    </div>

                                    <div className="flex flex-col gap-0">
                                        <p className="mb-0 text-sm font-medium text-[#887665]">
                                            {item.title}
                                        </p>

                                        <h3 className="m-0 text-3xl font-bold leading-tight text-[#4B3025]">
                                            {item.count}
                                        </h3>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </section>

                    {/* Recently Added Books */}
                    <section className="overflow-hidden rounded-2xl border border-[#DFD1BE] bg-white shadow-sm">
                        <div className="border-b border-[#DFD1BE] px-6 py-5">
                            <h4 className="font-serif text-xl font-bold text-[#4B3025]">
                                Recently Added Books
                            </h4>

                            <p className="mt-1 text-sm text-[#887665]">
                                A glimpse of the latest additions to your collection.
                            </p>
                        </div>

                        {recentBooks.length === 0 ? (
                            <div className="px-6 py-12 text-center">
                                <i className="bi bi-journal-plus text-4xl text-[#A77B55]"></i>

                                <p className="mt-3 font-medium text-[#4B3025]">
                                    Your library is still empty.
                                </p>

                                <p className="mt-1 text-sm text-[#887665]">
                                    Add your first book to get started!
                                </p>
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full min-w-[650px] text-left text-sm">
                                    <thead className="bg-[#F8F4EC] text-xs uppercase tracking-wider text-[#887665]">
                                        <tr>
                                            <th className="px-6 py-4 font-semibold">
                                                Title
                                            </th>
                                            <th className="px-6 py-4 font-semibold">
                                                Author
                                            </th>
                                            <th className="px-6 py-4 font-semibold">
                                                Status
                                            </th>
                                            <th className="px-6 py-4 font-semibold">
                                                Date Added
                                            </th>
                                        </tr>
                                    </thead>

                                    <tbody className="divide-y divide-[#F0E7DA]">
                                        {recentBooks.map((book) => (
                                            <tr
                                                key={book.id}
                                                className="transition hover:bg-[#FCFAF6]"
                                            >
                                                <td className="px-6 py-4 font-semibold text-[#4B3025]">
                                                    {book.title}
                                                </td>

                                                <td className="px-6 py-4 text-[#76513C]">
                                                    {book.author}
                                                </td>

                                                <td className="px-6 py-4">
                                                    <span className="inline-flex rounded-full bg-[#E9DDC9] px-3 py-1 text-xs font-semibold text-[#76513C]">
                                                        {book.status}
                                                    </span>
                                                </td>

                                                <td className="px-6 py-4 text-[#887665]">
                                                    {book.created_at
                                                        ? new Date(book.created_at).toLocaleDateString()
                                                        : '—'}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </section>
                </>
            )}
        </div>
    );
}

export default Dashboard;
