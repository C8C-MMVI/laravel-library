
import { useEffect, useState } from 'react';
import api from '../../services/api';

function CategoryDetails({ category, onBack, onEdit }) {
    const [categoryBooks, setCategoryBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchCategoryBooks = async () => {
            try {
                setLoading(true);
                setError('');

                const response = await api.get(`/categories/${category.id}`);

                setCategoryBooks(response.data.data.books || []);
            } catch (err) {
                console.error(err);
                setError('Unable to load books in this category.');
            } finally {
                setLoading(false);
            }
        };

        fetchCategoryBooks();
    }, [category.id]);

    return (
        <div>
            <button
                className="btn btn-outline-secondary mb-2"
                onClick={onBack}
            >
                <i className="bi bi-arrow-left me-2"></i>
                Back to Categories
            </button>

            {/* Category Information */}
            <div className="card shadow-sm mb-3">
                <div className="card-body p-3">
                    <div className="d-flex justify-content-between align-items-start flex-wrap gap-3">
                        <div>
                            <div className="category-icon mb-2">
                                <i className="bi bi-bookmarks"></i>
                            </div>

                            <h2 className="mb-2">{category.name}</h2>

                            <p className="text-muted mb-2">
                                {category.description || 'No description provided.'}
                            </p>

                            <span className="badge bg-parchment text-wood">
                                {loading ? 'Loading...' : `${categoryBooks.length} Books`}
                            </span>
                        </div>

                        {onEdit && (
                            <button
                                className="btn btn-primary"
                                onClick={() => onEdit(category)}
                            >
                                <i className="bi bi-pencil-square me-2"></i>
                                Edit Category
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* Books in Category */}
            <div className="card shadow-sm">
                <div className="card-body p-3">
                    <h4 className="mb-2">Books in This Category</h4>

                    {loading ? (
                        <p className="text-muted mb-0">
                            Loading books...
                        </p>
                    ) : error ? (
                        <div className="alert alert-danger mb-0">
                            {error}
                        </div>
                    ) : categoryBooks.length === 0 ? (
                        <div className="text-center py-3">
                            <i className="bi bi-book empty-icon"></i>

                            <p className="text-muted mt-2 mb-0">
                                No books have been assigned to this category yet.
                            </p>
                        </div>
                    ) : (
                        <div className="table-responsive">
                            <table className="table table-hover align-middle mb-0">
                                <thead>
                                    <tr>
                                        <th>Title</th>
                                        <th>Author</th>
                                        <th>Status</th>
                                        <th>Rating</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {categoryBooks.map((book) => (
                                        <tr key={book.id}>
                                            <td className="fw-semibold">
                                                {book.title}
                                            </td>

                                            <td>{book.author}</td>

                                            <td>
                                                <span className="badge bg-parchment text-wood">
                                                    {book.status}
                                                </span>
                                            </td>

                                            <td>
                                                {book.rating
                                                    ? `${book.rating}/5`
                                                    : '—'}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default CategoryDetails;
