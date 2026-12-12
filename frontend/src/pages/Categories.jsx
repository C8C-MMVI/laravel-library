
import { useCallback, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import api from '../services/api';
import echo from '../lib/echo';
import { useAuth } from '../context/AuthContext';

import CategoryList from '../components/categories/CategoryList';
import CategoryForm from '../components/categories/CategoryForm';
import CategoryDetails from '../components/categories/CategoryDetails';
import DeleteCategoryModal from '../components/categories/DeleteCategoryModal';

function Categories() {
    const navigate = useNavigate();
    const { id } = useParams();
    const { user } = useAuth();

    const isAdmin = user?.role === 'admin';

    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [showForm, setShowForm] = useState(false);
    const [editingCategory, setEditingCategory] = useState(null);
    const [saving, setSaving] = useState(false);

    const [deletingCategory, setDeletingCategory] = useState(null);
    const [deleting, setDeleting] = useState(false);

    const fetchData = useCallback(async ({ showLoading = true } = {}) => {
        try {
            if (showLoading) setLoading(true);
            setError('');

            const response = await api.get('/categories');

            setCategories(response.data.data || []);
        } catch (err) {
            console.error(err);
            setError('Unable to load categories. Please check your API connection.');
        } finally {
            if (showLoading) setLoading(false);
        }
    }, []);

    // Initial category loading
    useEffect(() => {
        fetchData();
    }, [fetchData]);

    // Listen for category changes through Laravel Echo
    useEffect(() => {
        if (!user?.id) return;

        const channelName = 'categories';

        echo.private(channelName)
            .listen('.category.changed', (event) => {
                // Return to the category list if the category being viewed was deleted.
                if (
                    event.action === 'deleted' &&
                    Number(event.category_id) === Number(id)
                ) {
                    navigate('/categories');
                }

                // Refresh categories without showing the loading screen.
                fetchData({ showLoading: false });
            });

        return () => {
            echo.leave(channelName);
        };
    }, [user?.id, id, navigate, fetchData]);

    const selectedCategory = categories.find(
        (category) => Number(category.id) === Number(id)
    );

    const handleAdd = () => {
        if (!isAdmin) return;

        setEditingCategory(null);
        setShowForm(true);
    };

    const handleEdit = (category) => {
        if (!isAdmin) return;

        setEditingCategory(category);
        setShowForm(true);
    };

    const handleSave = async (formData) => {
        if (!isAdmin) return;

        try {
            setSaving(true);

            if (editingCategory) {
                await api.put(`/categories/${editingCategory.id}`, formData);
            } else {
                await api.post('/categories', formData);
            }

            setShowForm(false);
            setEditingCategory(null);
            await fetchData();
        } catch (err) {
            console.error(err);
            alert('Unable to save category. Please try again.');
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async () => {
        if (!isAdmin || !deletingCategory) return;

        try {
            setDeleting(true);

            await api.delete(`/categories/${deletingCategory.id}`);

            if (Number(id) === Number(deletingCategory.id)) {
                navigate('/categories');
            }

            setDeletingCategory(null);
            await fetchData();
        } catch (err) {
            console.error(err);
            alert('Unable to delete category. Please try again.');
        } finally {
            setDeleting(false);
        }
    };

    if (loading) {
        return <p>Loading categories...</p>;
    }

    if (error) {
        return <div className="alert alert-danger">{error}</div>;
    }

    return (
        <div>
            {id ? (
                selectedCategory ? (
                    <CategoryDetails
                        category={selectedCategory}
                        onBack={() => navigate('/categories')}
                        onEdit={isAdmin ? handleEdit : undefined}
                    />
                ) : (
                    <div>
                        <div className="alert alert-warning">
                            Category not found.
                        </div>

                        <button
                            className="btn btn-primary"
                            onClick={() => navigate('/categories')}
                        >
                            Back to Categories
                        </button>
                    </div>
                )
            ) : (
                <>
                    <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
                        <div>
                            <h2>Categories</h2>
                            <p className="page-description mb-0">
                                Browse and organize your books by category.
                            </p>
                        </div>

                        {isAdmin && (
                            <button
                                className="btn btn-primary"
                                onClick={handleAdd}
                            >
                                <i className="bi bi-plus-lg me-2"></i>
                                Add Category
                            </button>
                        )}
                    </div>

                    <CategoryList
                        categories={categories}
                        onView={(category) =>
                            navigate(`/categories/${category.id}`)
                        }
                        onEdit={isAdmin ? handleEdit : undefined}
                        onDelete={isAdmin ? setDeletingCategory : undefined}
                    />
                </>
            )}

            {isAdmin && showForm && (
                <div
                    className="modal d-block"
                    tabIndex="-1"
                    style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
                >
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">
                                    {editingCategory
                                        ? 'Edit Category'
                                        : 'Add New Category'}
                                </h5>

                                <button
                                    type="button"
                                    className="btn-close"
                                    onClick={() => setShowForm(false)}
                                    disabled={saving}
                                ></button>
                            </div>

                            <div className="modal-body">
                                <CategoryForm
                                    category={editingCategory}
                                    onSubmit={handleSave}
                                    onCancel={() => setShowForm(false)}
                                    saving={saving}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {isAdmin && (
                <DeleteCategoryModal
                    category={deletingCategory}
                    onConfirm={handleDelete}
                    onCancel={() => setDeletingCategory(null)}
                    deleting={deleting}
                />
            )}
        </div>
    );
}

export default Categories;
