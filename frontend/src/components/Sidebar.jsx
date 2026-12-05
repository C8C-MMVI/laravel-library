import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Sidebar() {
    const navigate = useNavigate();
    const { logout } = useAuth();

    const menuItems = [
        { name: 'Home', path: '/home', icon: 'bi-house-door' },
        { name: 'Dashboard', path: '/dashboard', icon: 'bi-grid' },
        { name: 'My Books', path: '/books', icon: 'bi-book' },
        { name: 'Categories', path: '/categories', icon: 'bi-collection' },
        { name: 'My Notes', path: '/notes', icon: 'bi-journal-text' },
    ];

    const handleLogout = async () => {
        // Redirect first and pass the success message.
        navigate('/login', {
            replace: true,
            state: {
                message: 'You have successfully logged out.',
            },
        });

        // Then clear the authentication session.
        try {
            await logout();
        } catch (error) {
            console.error('Logout error:', error);
        }
    };

    return (
        <aside className="sticky top-0 flex h-screen w-72 shrink-0 flex-col border-r border-[#DFD1BE] bg-[#4B3025] text-[#F8F4EC]">

            {/* Brand */}
            <div className="flex items-center gap-3 border-b border-white/10 px-6 py-7">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#A77B55]">
                    <i className="bi bi-book-half text-2xl text-[#F8F4EC]"></i>
                </div>

                <div>
                    <h4 className="font-serif text-lg font-bold leading-tight text-[#F8F4EC]">
                        The Reading Nook
                    </h4>
                    <p className="mt-1 text-[9px] font-semibold tracking-[0.18em] text-[#D6BFA5]">
                        YOUR PERSONAL LIBRARY
                    </p>
                </div>
            </div>

            {/* Navigation */}
            <div className="px-4 pt-6">
                <p className="mb-3 px-3 text-[10px] font-bold tracking-[0.2em] text-[#C3A58A]">
                    LIBRARY MENU
                </p>

                <nav className="flex flex-col gap-[7px]">
                    {menuItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === '/home'}
                            className={({ isActive }) =>
                                `flex items-center gap-3 rounded-lg px-3.5 py-3 text-sm font-medium transition-all duration-200 ${
                                    isActive
                                        ? 'bg-[#A77B55] text-white'
                                        : 'text-[#E9DDC9] hover:bg-[#76513C] hover:text-white'
                                }`
                            }
                        >
                            <i className={`bi ${item.icon} text-lg`}></i>
                            <span>{item.name}</span>
                        </NavLink>
                    ))}
                </nav>
            </div>

            {/* Bottom Section */}
            <div className="mt-auto px-4 pb-4">
                <div className="border-t border-white/10 pt-4">

                    {/* Logout */}
                    <button
                        type="button"
                        onClick={handleLogout}
                        className="!flex !w-full !items-center !gap-3 !rounded-lg !border-0 !bg-transparent
                         !px-3.5 !py-3 !text-left !text-sm !font-medium !text-[#E9DDC9] transition-colors 
                         hover:!bg-white/10 hover:!text-white focus:!outline-none"
                    >
                        <i className="bi bi-box-arrow-right text-lg"></i>
                        <span>Logout</span>
                    </button>

                    {/* Footer */}
                    <div className="mt-3 flex items-center gap-2 px-3 py-2 text-xs text-[#D6BFA5]">
                        <i className="bi bi-bookmark-heart text-base"></i>
                        <span>A home for your stories.</span>
                    </div>
                </div>
            </div>
        </aside>
    );
}

export default Sidebar;
