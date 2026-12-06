
import { useAuth } from '../context/AuthContext';

function Navbar() {
    const { user } = useAuth();

    const roleLabel = user?.role === 'admin' ? 'Administrator' : 'Regular User';

    return (
        <header className="sticky top-0 z-20 flex h-[76px] items-center justify-between border-b border-[#DFD1BE] bg-[#F8F4EC]/95 px-5 backdrop-blur-md sm:px-8">
            <div>
                <span className="text-[10px] font-bold tracking-[0.2em] text-[#887665] sm:text-xs">
                    PERSONAL LIBRARY MANAGEMENT
                </span>
            </div>

            <div className="flex items-center gap-3 sm:gap-6">
                <div className="flex items-center gap-2 text-sm font-medium text-[#76513C]">
                    <i className="bi bi-bookmark text-base"></i>
                    <span className="hidden sm:inline">My Reading Space</span>
                </div>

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
