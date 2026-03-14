import { Link } from 'react-router';
import { Button } from '../components/ui/button';
import { Home } from 'lucide-react';

export const NotFoundPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
        <p className="text-2xl text-gray-600 mb-8">Trang không tồn tại</p>
        <Link to="/">
          <Button>
            <Home className="mr-2 h-4 w-4" />
            Về trang chủ
          </Button>
        </Link>
      </div>
    </div>
  );
};