import { BrowserRouter, Routes, Route } from 'react-router-dom';

import { AuthProvider } from './context/AuthContext';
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

import BookForm from './components/books/BookForm';
import BookDetails from './components/books/BookDetails';

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    {/* Public Landing Page */}
                    <Route path="/" element={<LandingPage />} />

                    {/* Public Authentication Pages */}
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />

                    {/* Protected Library Pages */}
                    <Route element={<ProtectedRoute />}>
                        <Route element={<MainLayout />}>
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
                        </Route>
                    </Route>
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;
