import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';

import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/auth/ProtectedRoute';

import MainLayout from './layouts/MainLayout';

import LandingPage from './pages/LandingPAge';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

import Dashboard from './pages/Dashboard';
import Books from './pages/Books';
import Categories from './pages/Categories';
import Notes from './pages/Notes';
import Home from './pages/Home';

import AdminPage from './pages/admin/AdminPage';
import UserManagement from './pages/admin/UserManagement';
import AdminCategories from './pages/admin/AdminCategories';
import AdminAnnouncements from './pages/admin/AdminAnnouncements';
import AnnouncementDetails from './pages/AnnouncementDetails';

import BookForm from './components/books/BookForm';
import BookDetails from './components/books/BookDetails';

// Admin-only access
function AdminRoute() {
    const { user } = useAuth();

    if (user?.role !== 'admin') {
        return <Navigate to="/dashboard" replace />;
    }

    return <Outlet />;
}

// Regular-user-only access
function UserRoute() {
    const { user } = useAuth();

    if (user?.role !== 'user') {
        return <Navigate to="/admin" replace />;
    }

    return <Outlet />;
}

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    {/* Public Pages */}
                    <Route path="/" element={<LandingPage />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />

                    {/* Authenticated Pages */}
                    <Route element={<ProtectedRoute />}>
                        <Route element={<MainLayout />}>

                            {/* Regular User Pages */}
                            <Route element={<UserRoute />}>
                                <Route path="/home" element={<Home />} />
                                <Route path="/dashboard" element={<Dashboard />} />

                                {/* Books */}
                                <Route path="/books" element={<Books />} />
                                <Route path="/books/create" element={<BookForm />} />
                                <Route path="/books/:id" element={<BookDetails />} />
                                <Route path="/books/:id/edit" element={<BookForm />} />

                                {/* Categories */}
                                <Route path="/categories" element={<Categories />} />
                                <Route path="/categories/:id" element={<Categories />} />

                                {/* Notes */}
                                <Route path="/notes" element={<Notes />} />
                                <Route path="/notes/:id" element={<Notes />} />

                                {/* Announcements */}
                                <Route path="/announcements/:id" element={<AnnouncementDetails />} />
                            </Route>

                            {/* Admin-only Pages */}
                            <Route element={<AdminRoute />}>
                                <Route path="/admin" element={<AdminPage />} />
                                <Route path="/admin/users" element={<UserManagement />} />
                                <Route path="/admin/categories" element={<AdminCategories />} />
                                <Route path="/admin/announcements" element={<AdminAnnouncements />} />
                            </Route>

                        </Route>
                    </Route>
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;
