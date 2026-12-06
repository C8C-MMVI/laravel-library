import { useEffect, useState } from 'react';
import api from '../../services/api';

function UserManagement() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                setLoading(true);
                setError('');

                const response = await api.get('/admin/users');
                setUsers(response.data.data || []);
            } catch (err) {
                console.error(err);
                setError('Unable to load users. Please try again.');
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, []);

    const formatDate = (date) => {
        if (!date) return '—';

        return new Date(date).toLocaleDateString('en-PH', {
            year: 'numeric',
            month: 'short',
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

                <h2 className="m-0 font-serif text-3xl font-bold text-[#4B3025]">
                    User Management
                </h2>

                <p className="mt-2 text-sm text-[#887665]">
                    View and monitor registered accounts in The Reading Nook.
                </p>
            </section>

            {/* User Count */}
            <section className="rounded-xl border border-[#DFD1BE] bg-white p-5 shadow-sm">
                <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E9DDC9] text-[#76513C]">
                        <i className="bi bi-people text-2xl"></i>
                    </div>

                    <div>
                        <p className="mb-0 text-sm font-medium text-[#887665]">
                            Registered Users
                        </p>

                        <h3 className="m-0 text-2xl font-bold text-[#4B3025]">
                            {loading ? '—' : users.length}
                        </h3>
                    </div>
                </div>
            </section>

            {/* User Table */}
            <section className="overflow-hidden rounded-2xl border border-[#DFD1BE] bg-white shadow-sm">
                <div className="border-b border-[#DFD1BE] px-5 py-4">
                    <h3 className="m-0 text-lg font-bold text-[#4B3025]">
                        Registered Accounts
                    </h3>
                    <p className="mb-0 mt-1 text-sm text-[#887665]">
                        List of accounts registered in the system.
                    </p>
                </div>

                {loading ? (
                    <div className="p-8 text-center text-sm text-[#887665]">
                        Loading users...
                    </div>
                ) : error ? (
                    <div className="p-6 text-center text-sm text-red-600">
                        {error}
                    </div>
                ) : users.length === 0 ? (
                    <div className="p-8 text-center text-sm text-[#887665]">
                        No registered users found.
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-[#F8F4EC] text-xs uppercase tracking-wider text-[#76513C]">
                                <tr>
                                    <th className="px-5 py-4">User</th>
                                    <th className="px-5 py-4">Email Address</th>
                                    <th className="px-5 py-4">Role</th>
                                    <th className="px-5 py-4">Date Registered</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-[#DFD1BE]">
                                {users.map((user) => (
                                    <tr
                                        key={user.id}
                                        className="transition hover:bg-[#F8F4EC]/70"
                                    >
                                        <td className="whitespace-nowrap px-5 py-4 font-semibold text-[#4B3025]">
                                            {user.name}
                                        </td>

                                        <td className="whitespace-nowrap px-5 py-4 text-[#76513C]">
                                            {user.email}
                                        </td>

                                        <td className="px-5 py-4">
                                            <span
                                                className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                                                    user.role === 'admin'
                                                        ? 'bg-[#E9DDC9] text-[#4B3025]'
                                                        : 'bg-[#F1EDE5] text-[#76513C]'
                                                }`}
                                            >
                                                {user.role === 'admin'
                                                    ? 'Administrator'
                                                    : 'Regular User'}
                                            </span>
                                        </td>

                                        <td className="whitespace-nowrap px-5 py-4 text-[#887665]">
                                            {formatDate(user.created_at)}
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

export default UserManagement;
