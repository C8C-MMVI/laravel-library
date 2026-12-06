
import { useEffect, useState } from 'react';

import api from '../../services/api';

import CategoryList from '../../components/categories/CategoryList';
import CategoryForm from '../../components/categories/CategoryForm';
import DeleteCategoryModal from '../../components/categories/DeleteCategoryModal';
import AdminCategoryDetails from './AdminCategoryDetails';

function AdminCategories() {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [selectedCategory, setSelectedCategory] = useState(null);
    const [categoryBooks, setCategoryBooks] = useState([]);
    const [booksLoading, setBooksLoading] = useState(false);
    const [booksError, setBooksError] = useState('');

    const [showForm, setShowForm] = useState(false);
    const [editingCategory, setEditingCategory] = useState(null);
    const [saving, setSaving] = useState(false);

    const [deletingCategory, setDeletingCategory] = useState(null);
    const [deleting, setDeleting] = useState(false);

    const fetchCategories = async () => {
        try {
            setLoading(true);
            setError('');

            const response = await api.get('/categories');
            const data = response.data.data || [];

            setCategories(data);
            return data;
        } catch (err) {
            console.error(err);
            setError('Unable to load categories. Please try again.');
            return [];
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    const handleView = async (category) => {
        setSelectedCategory(category);
        setCategoryBooks([]);
        setBooksError('');
        setBooksLoading(true);

        try {
            const response = await api.get(
                `/admin/categories/${category.id}/books`
            );

            setCategoryBooks(response.data.data || []);
        } catch (err) {
            console.error(err);
            setBooksError('Unable to load books for this category.');
        } finally {
            setBooksLoading(false);
        }
    };

    const handleBack = () => {
        setSelectedCategory(null);
        setCategoryBooks([]);
        setBooksError('');
    };

    const handleAdd = () => {
        setEditingCategory(null);
        setShowForm(true);
    };

    const handleEdit = (category) => {
        setEditingCategory(category);
        setShowForm(true);
    };

    const handleSave = async (formData) => {
        try {
            setSaving(true);

            if (editingCategory) {
                await api.put(
                    `/categories/${editingCategory.id}`,
                    formData
                );
            } else {
                await api.post('/categories', formData);
            }

            setShowForm(false);
            setEditingCategory(null);

            const updatedCategories = await fetchCategories();

            if (selectedCategory) {
                const updatedCategory = updatedCategories.find(
                    (category) => category.id === selectedCategory.id
                );

                if (updatedCategory) {
                    setSelectedCategory(updatedCategory);
                }
            }
        } catch (err) {
            console.error(err);
            alert('Unable to save category. Please try again.');
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async () => {
        if (!deletingCategory) return;

        try {
            setDeleting(true);

            await api.delete(`/categories/${deletingCategory.id}`);

            if (selectedCategory?.id === deletingCategory.id) {
                handleBack();
            }

            setDeletingCategory(null);
            await fetchCategories();
        } catch (err) {
            console.error(err);
            alert('Unable to delete category. Please try again.');
        } finally {
            setDeleting(false);
        }
    };

    return (
        <div className="space-y-6">

            {selectedCategory ? (
                <AdminCategoryDetails
                    category={selectedCategory}
                    books={categoryBooks}
                    onBack={handleBack}
                    onEdit={handleEdit}
                    loading={booksLoading}
                    error={booksError}
                />
            ) : (
                <>
                    {/* Page Heading */}
                    <section>
                        <p className="mb-1 text-xs font-bold tracking-[0.18em] text-[#A77B55]">
                            ADMINISTRATION
                        </p>

                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h2 className="m-0 font-serif text-3xl font-bold text-[#4B3025]">
                                    Category Management
                                </h2>

                                <p className="mb-0 mt-2 text-sm text-[#887665]">
                                    Manage the shared book categories available to all users.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={handleAdd}
                                className="inline-flex items-center gap-2 rounded-lg bg-[#4B3025] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#76513C]"
                            >
                                <i className="bi bi-plus-lg"></i>
                                Add Category
                            </button>
                        </div>
                    </section>

                    {/* Category Count */}
                    <section className="rounded-xl border border-[#DFD1BE] bg-white p-5 shadow-sm">
                        <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E9DDC9] text-[#76513C]">
                                <i className="bi bi-bookmarks text-2xl"></i>
                            </div>

                            <div>
                                <p className="mb-0 text-sm font-medium text-[#887665]">
                                    Total Categories
                                </p>

                                <h3 className="m-0 text-2xl font-bold text-[#4B3025]">
                                    {loading ? '—' : categories.length}
                                </h3>
                            </div>
                        </div>
                    </section>

                    {/* Category List */}
                    <section className="rounded-2xl border border-[#DFD1BE] bg-white p-5 shadow-sm">
                        <div className="mb-4">
                            <h3 className="m-0 text-lg font-bold text-[#4B3025]">
                                All Categories
                            </h3>

                            <p className="mb-0 mt-1 text-sm text-[#887665]">
                                Add, edit, view, or remove shared categories.
                            </p>
                        </div>

                        {loading ? (
                            <p className="py-6 text-center text-sm text-[#887665]">
                                Loading categories...
                            </p>
                        ) : error ? (
                            <p className="py-6 text-center text-sm text-red-600">
                                {error}
                            </p>
                        ) : (
                            <CategoryList
                                categories={categories}
                                onView={handleView}
                                onEdit={handleEdit}
                                onDelete={setDeletingCategory}
                            />
                        )}
                    </section>
                </>
            )}

            {/* Add / Edit Modal */}
            {showForm && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
                    onClick={() => !saving && setShowForm(false)}
                >
                    <div
                        className="w-full max-w-lg rounded-xl bg-white shadow-xl"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className="flex items-center justify-between border-b border-[#DFD1BE] px-5 py-4">
                            <h3 className="m-0 text-lg font-bold text-[#4B3025]">
                                {editingCategory
                                    ? 'Edit Category'
                                    : 'Add New Category'}
                            </h3>

                            <button
                                type="button"
                                onClick={() => setShowForm(false)}
                                disabled={saving}
                                className="text-xl text-[#887665] hover:text-[#4B3025]"
                            >
                                <i className="bi bi-x-lg"></i>
                            </button>
                        </div>

                        <div className="p-5">
                            <CategoryForm
                                category={editingCategory}
                                onSubmit={handleSave}
                                onCancel={() => setShowForm(false)}
                                saving={saving}
                            />
                        </div>
                    </div>
                </div>
            )}

            {/* Delete Confirmation */}
            <DeleteCategoryModal
                category={deletingCategory}
                onConfirm={handleDelete}
                onCancel={() => setDeletingCategory(null)}
                deleting={deleting}
            />

        </div>
    );
}

export default AdminCategories;
