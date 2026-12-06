
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

function AdminPage() {
    const { user } = useAuth();

    const managementCards = [
        {
            title: 'User Management',
            description: 'View registered accounts and manage user roles.',
            icon: 'bi-people',
            path: '/admin/users',
            action: 'Manage Users',
        },
        {
            title: 'Category Management',
            description: 'Create, update, and remove shared book categories.',
            icon: 'bi-collection',
            path: '/admin/categories',
            action: 'Manage Categories',
        },
    ];

    return (
        <div className="space-y-6">

            {/* Page Heading */}
            <section>
                <p className="mb-1 text-xs font-bold tracking-[0.18em] text-[#A77B55]">
                    ADMINISTRATION
                </p>

                <h2 className="m-0 font-serif text-3xl font-bold text-[#4B3025]">
                    Admin Dashboard
                </h2>

                <p className="mt-2 text-sm text-[#887665]">
                    Welcome back, {user?.name || 'Administrator'}.
                    Manage users and shared library resources from here.
                </p>
            </section>

            {/* Welcome Panel */}
            <section className="rounded-2xl bg-[#4B3025] p-6 text-[#F8F4EC] shadow-sm sm:p-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#A77B55]">
                            <i className="bi bi-shield-lock text-2xl"></i>
                        </div>

                        <h3 className="mb-2 font-serif text-2xl font-bold text-[#F8F4EC]">
                            System Administration
                        </h3>

                        <p className="mb-0 max-w-2xl text-sm leading-relaxed text-[#E9DDC9]">
                            Oversee registered users and maintain the shared
                            categories that help readers organize their books.
                        </p>
                    </div>

                    <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-[#E9DDC9]">
                        <i className="bi bi-person-check"></i>
                        Administrator
                    </span>
                </div>
            </section>

            {/* Management Sections */}
            <section>
                <div className="mb-4">
                    <h3 className="m-0 text-lg font-bold text-[#4B3025]">
                        Management
                    </h3>
                    <p className="mb-0 mt-1 text-sm text-[#887665]">
                        Choose an area to manage.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
                    {managementCards.map((card) => (
                        <div
                            key={card.title}
                            className="rounded-2xl border border-[#DFD1BE] bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md sm:p-6"
                        >
                            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#E9DDC9] text-[#76513C]">
                                <i className={`bi ${card.icon} text-2xl`}></i>
                            </div>

                            <h4 className="mb-2 text-lg font-bold text-[#4B3025]">
                                {card.title}
                            </h4>

                            <p className="mb-5 text-sm leading-relaxed text-[#887665]">
                                {card.description}
                            </p>

                            <Link
                                to={card.path}
                                className="inline-flex items-center gap-2 rounded-lg bg-[#76513C] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#4B3025]"
                            >
                                {card.action}
                                <i className="bi bi-arrow-right"></i>
                            </Link>
                        </div>
                    ))}
                </div>
            </section>

        </div>
    );
}

export default AdminPage;
