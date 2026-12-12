
import { useEffect, useState } from 'react';
import api from '../../services/api';

function AdminAnnouncements() {
    const [announcements, setAnnouncements] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [showForm, setShowForm] = useState(false);
    const [editingAnnouncement, setEditingAnnouncement] = useState(null);
    const [saving, setSaving] = useState(false);
    const [deletingId, setDeletingId] = useState(null);

    const [form, setForm] = useState({
        title: '',
        message: '',
    });

    const fetchAnnouncements = async () => {
        try {
            setLoading(true);
            setError('');

            const response = await api.get('/announcements');
            setAnnouncements(response.data.data || []);
        } catch (err) {
            console.error(err);
            setError('Unable to load announcements. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAnnouncements();
    }, []);

    const handleAdd = () => {
        setEditingAnnouncement(null);
        setForm({ title: '', message: '' });
        setShowForm(true);
    };

    const handleEdit = (announcement) => {
        setEditingAnnouncement(announcement);
        setForm({
            title: announcement.title,
            message: announcement.message,
        });
        setShowForm(true);
    };

    const handleSave = async (event) => {
        event.preventDefault();

        try {
            setSaving(true);

            if (editingAnnouncement) {
                await api.put(
                    `/announcements/${editingAnnouncement.id}`,
                    form
                );
            } else {
                await api.post('/announcements', form);
            }

            setShowForm(false);
            setEditingAnnouncement(null);
            setForm({ title: '', message: '' });

            await fetchAnnouncements();
        } catch (err) {
            console.error(err);
            alert(
                err.response?.data?.message ||
                'Unable to save announcement. Please try again.'
            );
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (announcement) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${announcement.title}"?`
        );

        if (!confirmed) return;

        try {
            setDeletingId(announcement.id);

            await api.delete(`/announcements/${announcement.id}`);
            await fetchAnnouncements();
        } catch (err) {
            console.error(err);
            alert('Unable to delete announcement. Please try again.');
        } finally {
            setDeletingId(null);
        }
    };

    const formatDate = (date) => {
        if (!date) return 'Unknown date';

        return new Date(date).toLocaleDateString(undefined, {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    return (
        <div className="space-y-6">
            {/* Page Heading */}
            <section>
                <p className="mb-1 text-xs font-bold tracking-[0.18em] text-[#A77B55]">
                    ADMINISTRATION
                </p>

                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h2 className="m-0 font-serif text-3xl font-bold text-[#4B3025]">
                            Announcement Management
                        </h2>

                        <p className="mb-0 mt-2 text-sm text-[#887665]">
                            Publish important messages for all library users.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={handleAdd}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#4B3025] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#76513C]"
                    >
                        <i className="bi bi-plus-lg"></i>
                        New Announcement
                    </button>
                </div>
            </section>

            {/* Announcement Count */}
            <section className="rounded-xl border border-[#DFD1BE] bg-white p-5 shadow-sm">
                <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E9DDC9] text-[#76513C]">
                        <i className="bi bi-megaphone text-2xl"></i>
                    </div>

                    <div>
                        <p className="mb-0 text-sm font-medium text-[#887665]">
                            Total Announcements
                        </p>

                        <h3 className="m-0 text-2xl font-bold text-[#4B3025]">
                            {loading ? '—' : announcements.length}
                        </h3>
                    </div>
                </div>
            </section>

            {/* Announcement List */}
            <section className="rounded-2xl border border-[#DFD1BE] bg-white p-5 shadow-sm">
                <div className="mb-4">
                    <h3 className="m-0 text-lg font-bold text-[#4B3025]">
                        Published Announcements
                    </h3>

                    <p className="mb-0 mt-1 text-sm text-[#887665]">
                        Manage messages visible to all authenticated users.
                    </p>
                </div>

                {loading ? (
                    <p className="py-6 text-center text-sm text-[#887665]">
                        Loading announcements...
                    </p>
                ) : error ? (
                    <p className="py-6 text-center text-sm text-red-600">
                        {error}
                    </p>
                ) : announcements.length === 0 ? (
                    <div className="py-10 text-center">
                        <i className="bi bi-megaphone text-3xl text-[#B49A80]"></i>
                        <p className="mb-0 mt-3 text-sm text-[#887665]">
                            No announcements have been published yet.
                        </p>
                    </div>
                ) : (
                    <div className="divide-y divide-[#DFD1BE]">
                        {announcements.map((announcement) => (
                            <article
                                key={announcement.id}
                                className="flex flex-col gap-4 py-5 sm:flex-row sm:items-start sm:justify-between"
                            >
                                <div className="min-w-0 flex-1">
                                    <h4 className="mb-1 text-base font-bold text-[#4B3025]">
                                        {announcement.title}
                                    </h4>

                                    <p className="mb-2 whitespace-pre-line break-words text-sm text-[#76513C]">
                                        {announcement.message}
                                    </p>

                                    <p className="mb-0 text-xs text-[#A18C78]">
                                        Posted by {announcement.user?.name || 'Administrator'}
                                        {' · '}
                                        {formatDate(announcement.created_at)}
                                    </p>
                                </div>

                                <div className="flex shrink-0 items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={() => handleEdit(announcement)}
                                        className="rounded-lg border border-[#DFD1BE] px-3 py-2 text-sm font-medium text-[#76513C] transition hover:bg-[#F8F4EC]"
                                    >
                                        <i className="bi bi-pencil mr-1"></i>
                                        Edit
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => handleDelete(announcement)}
                                        disabled={deletingId === announcement.id}
                                        className="rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                                    >
                                        <i className="bi bi-trash mr-1"></i>
                                        {deletingId === announcement.id
                                            ? 'Deleting...'
                                            : 'Delete'}
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </section>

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
                                {editingAnnouncement
                                    ? 'Edit Announcement'
                                    : 'Create Announcement'}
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

                        <form onSubmit={handleSave} className="space-y-4 p-5">
                            <div>
                                <label className="mb-1 block text-sm font-semibold text-[#4B3025]">
                                    Announcement Title
                                </label>

                                <input
                                    type="text"
                                    value={form.title}
                                    onChange={(event) =>
                                        setForm({
                                            ...form,
                                            title: event.target.value,
                                        })
                                    }
                                    maxLength={255}
                                    required
                                    className="w-full rounded-lg border border-[#DFD1BE] px-3 py-2.5 text-sm text-[#4B3025] outline-none focus:border-[#A77B55]"
                                    placeholder="Enter announcement title"
                                />
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-semibold text-[#4B3025]">
                                    Message
                                </label>

                                <textarea
                                    value={form.message}
                                    onChange={(event) =>
                                        setForm({
                                            ...form,
                                            message: event.target.value,
                                        })
                                    }
                                    required
                                    rows={6}
                                    className="w-full resize-y rounded-lg border border-[#DFD1BE] px-3 py-2.5 text-sm text-[#4B3025] outline-none focus:border-[#A77B55]"
                                    placeholder="Write your announcement..."
                                />
                            </div>

                            <div className="flex justify-end gap-2 border-t border-[#DFD1BE] pt-4">
                                <button
                                    type="button"
                                    onClick={() => setShowForm(false)}
                                    disabled={saving}
                                    className="rounded-lg border border-[#DFD1BE] px-4 py-2 text-sm font-semibold text-[#76513C] hover:bg-[#F8F4EC]"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="rounded-lg bg-[#4B3025] px-4 py-2 text-sm font-semibold text-white hover:bg-[#76513C] disabled:opacity-50"
                                >
                                    {saving
                                        ? 'Saving...'
                                        : editingAnnouncement
                                            ? 'Save Changes'
                                            : 'Publish Announcement'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default AdminAnnouncements;
