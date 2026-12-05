
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';

function MainLayout() {
    return (
        <div className="flex min-h-screen bg-[#F8F4EC]">
            {/* Sidebar */}
            <Sidebar />

            {/* Main content section */}
            <div className="flex min-w-0 flex-1 flex-col">
                <Navbar />

                <main className="flex-1 p-4 sm:p-6 lg:p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

export default MainLayout;
