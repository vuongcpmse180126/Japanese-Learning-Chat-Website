import { Outlet } from 'react-router';
import { Navbar } from '../components/Navbar';
import { useAuth } from '../contexts/AuthContext';
import { AIChatbot } from '../components/AIChatbot';

export const RootLayout = () => {
  const { isAuthenticated, isLoading, user } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {isAuthenticated && <Navbar />}
      <main>
        <Outlet />
      </main>
      {/* AIChatbot chỉ hiển thị cho Learner — tránh lag dropdown admin/moderator */}
      {isAuthenticated && user?.role === 'learner' && <AIChatbot />}
    </div>
  );
};
