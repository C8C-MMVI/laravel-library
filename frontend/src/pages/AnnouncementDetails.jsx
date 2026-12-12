
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';

function AnnouncementDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [announcement, setAnnouncement] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchAnnouncement = async () => {
            try {
                setLoading(true);
                setError('');

                const response = await api.get(`/announcements/${id}`);
                setAnnouncement(response.data.data);
            } catch (err) {
                console.error(err);
                setError(
                    err.response?.status === 404
                        ? 'This announcement could not be found.'
                        : 'Unable to load this announcement. Please try again.'
                );
            } finally {
                setLoading(false);
            }
        };

        fetchAnnouncement();
    }, [id]);

    const formatDate = (date) => {
        if (!date) return 'Unknown date';

        return new Date(date).toLocaleDateString(undefined, {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    return (
        <div className="mx-auto max-w-4xl space-y-6">

            {/* Back Button */}
            <button
                type="button"
                onClick={() => navigate(-1)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#76513C] transition hover:text-[#4B3025]"
            >
                <i className="bi bi-arrow-left"></i>
                Back
            </button>

            {loading ? (
                <div className="rounded-2xl border border-[#DFD1BE] bg-white p-10 text-center shadow-sm">
                    <p className="mb-0 text-sm text-[#887665]">
                        Loading announcement...
                    </p>
                </div>
            ) : error ? (
                <div className="rounded-2xl border border-[#DFD1BE] bg-white p-10 text-center shadow-sm">
                    <i className="bi bi-exclamation-circle text-3xl text-[#A77B55]"></i>
                    <p className="mb-0 mt-3 text-sm text-[#887665]">
                        {error}
                    </p>
                </div>
            ) : announcement ? (
                <article className="overflow-hidden rounded-2xl border border-[#DFD1BE] bg-white shadow-sm">

                    {/* Announcement Header */}
                    <div className="border-b border-[#DFD1BE] bg-[#F8F4EC] px-6 py-7 sm:px-9">
                        <div className="mb-4 flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-[#A77B55]">
                            <i className="bi bi-megaphone text-base"></i>
                            LIBRARY ANNOUNCEMENT
                        </div>

                        <h1 className="font-serif text-2xl font-bold leading-tight text-[#4B3025] sm:text-3xl">
                            {announcement.title}
                        </h1>

                        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#887665]">
                            <span className="flex items-center gap-2">
                                <i className="bi bi-person-circle"></i>
                                {announcement.user?.name || 'Administrator'}
                            </span>

                            <span className="flex items-center gap-2">
                                <i className="bi bi-calendar3"></i>
                                {formatDate(announcement.created_at)}
                            </span>
                        </div>
                    </div>

                    {/* Announcement Message */}
                    <div className="px-6 py-8 sm:px-9 sm:py-10">
                        <p className="whitespace-pre-line break-words text-sm leading-8 text-[#76513C] sm:text-base">
                            {announcement.message}
                        </p>
                    </div>

                    {/* Footer */}
                    <div className="border-t border-[#DFD1BE] px-6 py-4 sm:px-9">
                        <p className="mb-0 text-xs text-[#A18C78]">
                            The Reading Nook · Personal Library Management
                        </p>
                    </div>
                </article>
            ) : null}
        </div>
    );
}

export default AnnouncementDetails;
