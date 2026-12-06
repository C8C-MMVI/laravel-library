
function AdminCategoryDetails({
    category,
    books,
    onBack,
    onEdit,
    loading,
    error,
}) {
    return (
        <div className="space-y-4">

            {/* Back Button */}
            <button
                type="button"
                onClick={onBack}
                className="inline-flex items-center gap-2 rounded-lg border border-[#DFD1BE] bg-white px-3 py-2 text-sm font-medium text-[#76513C] transition hover:bg-[#F8F4EC]"
            >
                <i className="bi bi-arrow-left"></i>
                Back to Categories
            </button>

            {/* Category Information */}
            <section className="rounded-xl border border-[#DFD1BE] bg-white p-4 shadow-sm">
                <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                        <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-xl bg-[#E9DDC9] text-xl text-[#76513C]">
                            <i className="bi bi-bookmarks"></i>
                        </div>

                        <h2 className="mb-1 font-serif text-2xl font-bold text-[#4B3025]">
                            {category.name}
                        </h2>

                        <p className="mb-0 text-sm text-[#887665]">
                            {category.description || 'No description provided.'}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => onEdit(category)}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#4B3025] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#76513C]"
                    >
                        <i className="bi bi-pencil-square"></i>
                        Edit Category
                    </button>
                </div>
            </section>

            {/* Books Table */}
            <section className="overflow-hidden rounded-xl border border-[#DFD1BE] bg-white shadow-sm">
                <div className="border-b border-[#DFD1BE] px-5 py-4">
                    <h3 className="m-0 text-lg font-bold text-[#4B3025]">
                        Books in This Category
                    </h3>

                    <p className="mb-0 mt-1 text-sm text-[#887665]">
                        Unique book records and their ownership frequency.
                    </p>
                </div>

                {loading ? (
                    <p className="p-6 text-center text-sm text-[#887665]">
                        Loading books...
                    </p>
                ) : error ? (
                    <p className="p-6 text-center text-sm text-red-600">
                        {error}
                    </p>
                ) : books.length === 0 ? (
                    <p className="p-6 text-center text-sm text-[#887665]">
                        No books have been assigned to this category yet.
                    </p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-[#F8F4EC] text-xs uppercase tracking-wider text-[#76513C]">
                                <tr>
                                    <th className="px-5 py-3">Book Title</th>
                                    <th className="px-5 py-3">ISBN</th>
                                    <th className="px-5 py-3 text-center">
                                        Frequency
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-[#DFD1BE]">
                                {books.map((book, index) => (
                                    <tr
                                        key={`${book.isbn || book.title}-${index}`}
                                        className="transition hover:bg-[#F8F4EC]/70"
                                    >
                                        <td className="px-5 py-4 font-semibold text-[#4B3025]">
                                            {book.title}
                                        </td>

                                        <td className="whitespace-nowrap px-5 py-4 text-[#76513C]">
                                            {book.isbn || '—'}
                                        </td>

                                        <td className="px-5 py-4 text-center">
                                            <span className="inline-flex rounded-full bg-[#E9DDC9] px-3 py-1 text-xs font-bold text-[#4B3025]">
                                                {book.frequency}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>
        </div>
    );
}

export default AdminCategoryDetails;
