
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

function ProtectedRoute() {
    const { isAuthenticated, loading } = useAuth();

    // Wait until the authentication check is complete.
    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center min-vh-100">
                <div className="spinner-border text-secondary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    // Redirect unauthenticated users to Login.
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    // Allow authenticated users to access protected routes.
    return <Outlet />;
}

export default ProtectedRoute;
