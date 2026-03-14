import { Link, useNavigate } from 'react-router';
import { useAuth } from '../contexts/AuthContext';
import { useRef, useState, useEffect } from 'react';
import { 
  BookOpen, 
  Gamepad2, 
  MessageSquare, 
  Settings, 
  LogOut, 
  User,
  Shield,
  ShieldCheck,
  ChevronDown,
  LayoutDashboard
} from 'lucide-react';

export const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  const handleLogout = async () => {
    setOpen(false);
    await logout();
    navigate('/');
  };

  const getRoleIcon = () => {
    switch (user?.role) {
      case 'admin':    return <ShieldCheck className="h-4 w-4 text-red-500" />;
      case 'moderator': return <Shield className="h-4 w-4 text-orange-500" />;
      default:         return <User className="h-4 w-4 text-blue-500" />;
    }
  };

  const getRoleLabel = () => {
    switch (user?.role) {
      case 'admin':     return 'Quản trị viên';
      case 'moderator': return 'Người điều hành';
      default:          return 'Học viên';
    }
  };

  const getRoleBadge = () => {
    switch (user?.role) {
      case 'admin':     return 'bg-gradient-to-r from-red-500 to-pink-500';
      case 'moderator': return 'bg-gradient-to-r from-orange-500 to-amber-500';
      default:          return 'bg-gradient-to-r from-blue-500 to-cyan-500';
    }
  };

  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/app/dashboard" className="flex items-center gap-2">
            <div className="flex gap-1">
              <div className="w-8 h-8 bg-blue-600 rounded transform -skew-x-12"></div>
              <div className="w-8 h-8 bg-purple-500 rounded transform -skew-x-12"></div>
              <div className="w-8 h-8 bg-cyan-400 rounded transform -skew-x-12"></div>
            </div>
            <span className="font-bold text-xl text-blue-700">YumeGo-ji</span>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-6">
            {user?.role === 'learner' && (
              <>
                <Link
                  to="/app/learning"
                  className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition-colors"
                >
                  <BookOpen className="h-5 w-5" />
                  <span>Học tập</span>
                </Link>
                <Link
                  to="/app/games"
                  className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition-colors"
                >
                  <Gamepad2 className="h-5 w-5" />
                  <span>Trò chơi</span>
                </Link>
              </>
            )}
            <Link
              to="/app/chat"
              className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition-colors"
            >
              <MessageSquare className="h-5 w-5" />
              <span>Chat</span>
            </Link>

            {/* User Menu — custom lightweight dropdown (no Radix Portal/animation lag) */}
            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setOpen(v => !v)}
                className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-gray-100 transition-colors focus:outline-none"
              >
                {/* Avatar */}
                <div className={`w-10 h-10 ${getRoleBadge()} rounded-full flex items-center justify-center text-white font-bold text-lg shadow-md`}>
                  {user?.displayName.charAt(0).toUpperCase()}
                </div>
                {/* User Info */}
                <div className="flex flex-col items-start">
                  <span className="text-sm font-semibold text-gray-900">{user?.displayName}</span>
                  <span className="text-xs text-gray-500 flex items-center gap-1">
                    {getRoleIcon()}
                    {getRoleLabel()}
                  </span>
                </div>
                <ChevronDown
                  className={`h-4 w-4 text-gray-500 transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
                />
              </button>

              {/* Dropdown panel */}
              {open && (
                <div className="absolute right-0 top-full mt-1 w-64 bg-white rounded-xl border border-gray-200 shadow-xl z-50 overflow-hidden">
                  {/* Header */}
                  <div className="p-4 border-b border-gray-100">
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`w-12 h-12 ${getRoleBadge()} rounded-full flex items-center justify-center text-white font-bold text-xl shadow-md`}>
                        {user?.displayName.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900">{user?.displayName}</p>
                        <p className="text-xs text-gray-500">@{user?.username}</p>
                      </div>
                    </div>
                    <div className={`${getRoleBadge()} text-white text-xs font-semibold px-3 py-1.5 rounded-full text-center`}>
                      {getRoleLabel()}
                    </div>
                  </div>

                  {/* Menu items */}
                  <div className="p-1">
                    <button
                      onClick={() => { setOpen(false); navigate('/app/dashboard'); }}
                      className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <LayoutDashboard className="h-4 w-4 text-gray-500" />
                      Dashboard
                    </button>

                    {(user?.role === 'admin' || user?.role === 'moderator') && (
                      <button
                        onClick={() => { setOpen(false); navigate(`/app/${user.role}`); }}
                        className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                      >
                        <Settings className="h-4 w-4 text-gray-500" />
                        Bảng điều khiển
                      </button>
                    )}

                    <div className="my-1 h-px bg-gray-100" />

                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors font-semibold"
                    >
                      <LogOut className="h-4 w-4" />
                      Đăng xuất
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};