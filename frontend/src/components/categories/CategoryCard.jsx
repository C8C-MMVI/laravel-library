
function CategoryCard({ category, onView, onEdit, onDelete }) {
    return (
        <div className="card category-card h-50 shadow-sm">
            <div className="card-body d-flex flex-column p-3">

                {/* Icon and Book Count */}
                <div className="d-flex justify-content-between align-items-center mb-2">
                    <div className="category-icon">
                        <i className="bi bi-bookmarks"></i>
                    </div>

                    <span className="badge bg-parchment text-wood">
                        {category.books_count ?? 0} Books
                    </span>
                </div>

                {/* Category Name */}
                <h5 className="card-title mb-2">
                    {category.name}
                </h5>

                {/* Description */}
                <p className="card-text text-muted mb-3">
                    {category.description || 'No description provided.'}
                </p>

                {/* Actions */}
                <div className="d-flex gap-2 mt-auto pt-2">
                    <button
                        className="btn btn-sm btn-outline-secondary"
                        title="View Category"
                        onClick={() => onView(category)}
                    >
                        <i className="bi bi-eye"></i>
                    </button>

                    {onEdit && (
                        <button
                            className="btn btn-sm btn-outline-primary"
                            title="Edit Category"
                            onClick={() => onEdit(category)}
                        >
                            <i className="bi bi-pencil-square"></i>
                        </button>
                    )}

                    {onDelete && (
                        <button
                            className="btn btn-sm btn-outline-danger"
                            title="Delete Category"
                            onClick={() => onDelete(category)}
                        >
                            <i className="bi bi-trash"></i>
                        </button>
                    )}
                </div>

            </div>
        </div>
    );
}

export default CategoryCard;
