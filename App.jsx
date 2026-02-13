import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Vitrine from './pages/Vitrine';
import Login from './pages/Login';
import AdminLayout from './layouts/AdminLayout';
import Dashboard from './components/admin/Dashboard';
import Agenda from './components/admin/Agenda';
import Clients from './components/admin/Clients';
import Settings from './components/admin/Settings';
import AdminServices from './components/admin/AdminServices';
import AdminPortfolio from './components/admin/AdminPortfolio';
import AdminReservations from './components/admin/AdminReservations';

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            refetchOnWindowFocus: false,
            retry: 1
        }
    }
});

function App() {
    return (
        <QueryClientProvider client={queryClient}>
            <AuthProvider>
                <BrowserRouter>
                    <Routes>
                        <Route path="/" element={<Vitrine />} />
                        <Route path="/login" element={<Login />} />

                        <Route path="/admin" element={
                            <ProtectedRoute>
                                <AdminLayout />
                            </ProtectedRoute>
                        }>
                            <Route index element={<Dashboard />} />
                            <Route path="agenda" element={<Agenda />} />
                            <Route path="clients" element={<Clients />} />
                            <Route path="services" element={<AdminServices />} />
                            <Route path="portfolio" element={<AdminPortfolio />} />
                            <Route path="reservations" element={<AdminReservations />} />
                            <Route path="settings" element={<Settings />} />
                        </Route>

                        {/* Fallback */}
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </BrowserRouter>

                {/* Toast Notifications */}
                <Toaster
                    position="top-right"
                    toastOptions={{
                        duration: 3000,
                        style: {
                            background: '#333',
                            color: '#fff',
                            borderRadius: '12px',
                            padding: '16px'
                        }
                    }}
                />
            </AuthProvider>
        </QueryClientProvider>
    );
}

export default App;
