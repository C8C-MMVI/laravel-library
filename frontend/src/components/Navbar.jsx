import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import echo from '../lib/echo';

function Navbar() {
    const { user } = useAuth();
    const navigate = useNavigate();

    const [latestAnnouncement, setLatestAnnouncement] = useState(null);
    const [showNotifications, setShowNotifications] = useState(false);

    const roleLabel = user?.role === 'admin' ? 'Administrator' : 'Regular User';

    useEffect(() => {
        let active = true;

        const fetchLatestAnnouncement = async () => {
            try {
                const response = await api.get('/announcements');
                const announcements = response.data.data || [];

                if (active) {
                    setLatestAnnouncement(announcements[0] || null);
                }
            } catch (error) {
                console.error('Unable to load announcements:', error);
            }
        };

        fetchLatestAnnouncement();

        echo.private('announcements')
            .listen('.announcement.changed', () => {
                fetchLatestAnnouncement();
            });

        return () => {
            active = false;
            echo.leave('announcements');
        };
    }, [user?.id]);

    const formatDate = (date) => {
        if (!date) return '';

        return new Date(date).toLocaleDateString(undefined, {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
    };

    const openAnnouncement = () => {
        if (!latestAnnouncement) return;

        setShowNotifications(false);
        navigate(`/announcements/${latestAnnouncement.id}`);
    };

    return (
        <header className="sticky top-0 z-20 flex h-[76px] items-center justify-between border-b border-[#DFD1BE] bg-[#F8F4EC]/95 px-5 backdrop-blur-md sm:px-8">

            {/* Brand */}
            <div>
                <span className="text-[10px] font-bold tracking-[0.2em] text-[#887665] sm:text-xs">
                    PERSONAL LIBRARY MANAGEMENT
                </span>
            </div>

            <div className="flex items-center gap-3 sm:gap-6">

                {/* Reading Space */}
                <div className="flex items-center gap-2 text-sm font-medium text-[#76513C]">
                    <i className="bi bi-bookmark text-base"></i>
                    <span className="hidden sm:inline">My Reading Space</span>
                </div>

                {/* Announcement Notifications */}
                <div className="relative">
                    <button
                        type="button"
                        onClick={() => setShowNotifications((previous) => !previous)}
                        aria-label="Announcements"
                        aria-expanded={showNotifications}
                        className="relative flex h-10 w-10 items-center justify-center rounded-full text-[#76513C] transition hover:bg-[#E9DDC9]"
                    >
                        <i className="bi bi-bell text-xl"></i>

                        {latestAnnouncement && (
                            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#A77B55] ring-2 ring-[#F8F4EC]"></span>
                        )}
                    </button>

                    {showNotifications && (
                        <div className="absolute right-0 top-12 z-50 w-[min(340px,calc(100vw-2rem))] overflow-hidden rounded-xl border border-[#DFD1BE] bg-white shadow-xl">

                            {/* Dropdown Header */}
                            <div className="flex items-center justify-between border-b border-[#DFD1BE] px-4 py-3">
                                <h3 className="m-0 text-sm font-bold text-[#4B3025]">
                                    Announcements
                                </h3>

                                <i className="bi bi-megaphone text-lg text-[#A77B55]"></i>
                            </div>

                            {/* Latest Announcement */}
                            {latestAnnouncement ? (
                                <div className="p-4">
                                    <p className="mb-1 text-[10px] font-bold tracking-wider text-[#A77B55]">
                                        LATEST ANNOUNCEMENT
                                    </p>

                                    <h4 className="mb-1 line-clamp-2 text-sm font-bold text-[#4B3025]">
                                        {latestAnnouncement.title}
                                    </h4>

                                    <p className="mb-2 line-clamp-3 whitespace-pre-line text-xs leading-relaxed text-[#76513C]">
                                        {latestAnnouncement.message}
                                    </p>

                                    <p className="mb-3 text-[10px] text-[#A18C78]">
                                        {formatDate(latestAnnouncement.created_at)}
                                    </p>

                                    <button
                                        type="button"
                                        onClick={openAnnouncement}
                                        className="flex w-full items-center justify-between rounded-lg bg-[#F8F4EC] px-3 py-2 text-xs font-semibold text-[#76513C] transition hover:bg-[#E9DDC9]"
                                    >
                                        <span>Read full announcement</span>
                                        <i className="bi bi-arrow-right"></i>
                                    </button>
                                </div>
                            ) : (
                                <div className="px-4 py-8 text-center">
                                    <i className="bi bi-bell-slash text-2xl text-[#B49A80]"></i>
                                    <p className="mb-0 mt-2 text-xs text-[#887665]">
                                        No announcements yet.
                                    </p>
                                </div>
                            )}

                            {/* Admin Management Link */}
                            {user?.role === 'admin' && (
                                <div className="border-t border-[#DFD1BE] p-3">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setShowNotifications(false);
                                            navigate('/admin/announcements');
                                        }}
                                        className="flex w-full items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-[#76513C] transition hover:bg-[#F8F4EC]"
                                    >
                                        <i className="bi bi-gear"></i>
                                        Manage Announcements
                                    </button>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* User Profile */}
                <div className="flex items-center gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DFD1BE] bg-[#E9DDC9] text-[#4B3025]">
                        <i className="bi bi-person-fill text-xl"></i>
                    </div>

                    <div className="flex flex-col">
                        <span className="text-sm font-semibold text-[#4B3025]">
                            {user?.name || 'Reader'}
                        </span>

                        <span className="text-xs font-medium text-[#887665]">
                            {roleLabel}
                        </span>
                    </div>
                </div>
            </div>
        </header>
    );
}

export default Navbar;
