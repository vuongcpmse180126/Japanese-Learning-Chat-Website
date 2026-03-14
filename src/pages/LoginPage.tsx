import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router';
import { useAuth } from '../contexts/AuthContext';
import { mockAuthAPI } from '../services/mockAuth';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Alert, AlertDescription } from '../components/ui/alert';
import { Eye, EyeOff, LogIn, ArrowLeft, Sparkles, Shield, ShieldCheck, User as UserIcon } from 'lucide-react';
import { motion } from 'motion/react';

export const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/app/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(username, password);
      navigate('/app/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Đăng nhập thất bại');
    } finally {
      setLoading(false);
    }
  };

  const mockCredentials = mockAuthAPI.getMockCredentials();

  const handleQuickLogin = async (user: string, pass: string) => {
    setUsername(user);
    setPassword(pass);
    setError('');
    setLoading(true);

    try {
      await login(user, pass);
      navigate('/app/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Đăng nhập thất bại');
      setLoading(false);
    }
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'admin':
        return <ShieldCheck className="h-5 w-5 text-red-500" />;
      case 'moderator':
        return <Shield className="h-5 w-5 text-orange-500" />;
      default:
        return <UserIcon className="h-5 w-5 text-blue-500" />;
    }
  };

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'admin':
        return 'bg-gradient-to-r from-red-500 to-pink-500';
      case 'moderator':
        return 'bg-gradient-to-r from-orange-500 to-amber-500';
      default:
        return 'bg-gradient-to-r from-blue-500 to-cyan-500';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex gap-1">
                <div className="w-8 h-8 bg-blue-600 rounded transform -skew-x-12"></div>
                <div className="w-8 h-8 bg-purple-500 rounded transform -skew-x-12"></div>
                <div className="w-8 h-8 bg-cyan-400 rounded transform -skew-x-12"></div>
              </div>
              <span className="font-bold text-xl text-blue-700">YumeGo-ji</span>
            </Link>
            <Link to="/">
              <Button variant="ghost">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Về trang chủ
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-5xl grid md:grid-cols-5 gap-6">
          {/* Login Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="md:col-span-2"
          >
            <Card className="shadow-2xl border-0">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <LogIn className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-2xl">Đăng nhập</CardTitle>
                <CardDescription>
                  Chào mừng bạn trở lại!
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  {error && (
                    <Alert variant="destructive">
                      <AlertDescription>{error}</AlertDescription>
                    </Alert>
                  )}

                  <div className="space-y-2">
                    <Label htmlFor="username">Tên đăng nhập</Label>
                    <Input
                      id="username"
                      type="text"
                      placeholder="Nhập tên đăng nhập"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password">Mật khẩu</Label>
                    <div className="relative">
                      <Input
                        id="password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Nhập mật khẩu"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded" />
                      <span className="text-gray-600">Ghi nhớ đăng nhập</span>
                    </label>
                    <a href="#" className="text-blue-600 hover:underline">
                      Quên mật khẩu?
                    </a>
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700" 
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Đang đăng nhập...
                      </>
                    ) : (
                      <>
                        <LogIn className="mr-2 h-4 w-4" />
                        Đăng nhập
                      </>
                    )}
                  </Button>

                  <div className="text-center text-sm">
                    <span className="text-gray-600">Chưa có tài khoản? </span>
                    <Link to="/register" className="text-blue-600 hover:underline font-medium">
                      Đăng ký ngay
                    </Link>
                  </div>
                </form>
              </CardContent>
            </Card>
          </motion.div>

          {/* Demo Accounts */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="md:col-span-3"
          >
            <Card className="shadow-2xl border-0 bg-gradient-to-br from-blue-50 to-purple-50">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Sparkles className="h-6 w-6 text-purple-600" />
                  <CardTitle className="text-2xl">Tài khoản Demo - Trải nghiệm ngay!</CardTitle>
                </div>
                <CardDescription className="text-base">
                  Click vào tài khoản để đăng nhập nhanh (mật khẩu = tên đăng nhập)
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockCredentials.map((cred, index) => (
                  <motion.div
                    key={cred.username}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="relative group"
                  >
                    <div 
                      className="p-5 bg-white border-2 border-gray-200 rounded-xl hover:border-blue-400 hover:shadow-xl cursor-pointer transition-all duration-300"
                      onClick={() => handleQuickLogin(cred.username, cred.password)}
                    >
                      <div className="flex items-center gap-4">
                        {/* Role Icon */}
                        <div className={`w-14 h-14 ${getRoleBadgeColor(cred.role)} rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                          <div className="text-white">
                            {getRoleIcon(cred.role)}
                          </div>
                        </div>

                        {/* Info */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="font-bold text-lg text-gray-900">{cred.username}</p>
                            <span className={`px-2 py-0.5 text-xs font-semibold text-white ${getRoleBadgeColor(cred.role)} rounded-full`}>
                              {cred.role === 'admin' && 'ADMIN'}
                              {cred.role === 'moderator' && 'MOD'}
                              {cred.role === 'learner' && 'LEARNER'}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600">
                            {cred.role === 'admin' && '🛡️ Quản trị viên - Toàn quyền hệ thống'}
                            {cred.role === 'moderator' && '🔰 Người điều hành - Quản lý nội dung'}
                            {cred.role === 'learner' && '📚 Học viên - Học tập & trò chơi'}
                          </p>
                        </div>

                        {/* Login Button */}
                        <Button
                          size="lg"
                          className={`${getRoleBadgeColor(cred.role)} text-white font-semibold group-hover:shadow-lg transition-all`}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleQuickLogin(cred.username, cred.password);
                          }}
                          disabled={loading}
                        >
                          <LogIn className="mr-2 h-4 w-4" />
                          Đăng nhập
                        </Button>
                      </div>
                    </div>

                    {/* Hover effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 to-purple-500/0 group-hover:from-blue-500/5 group-hover:to-purple-500/5 rounded-xl pointer-events-none transition-all" />
                  </motion.div>
                ))}

                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="mt-6 p-5 bg-white rounded-xl border-2 border-purple-200 shadow-md"
                >
                  <h4 className="font-bold text-purple-900 mb-4 flex items-center gap-2">
                    <Sparkles className="h-5 w-5" />
                    Chức năng theo vai trò:
                  </h4>
                  <ul className="text-sm text-gray-700 space-y-3">
                    <li className="flex items-start gap-3">
                      <ShieldCheck className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-red-600">Admin:</span>{' '}
                        <span>Quản lý người dùng, phân quyền, xem thống kê toàn hệ thống</span>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <Shield className="h-5 w-5 text-orange-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-orange-600">Moderator:</span>{' '}
                        <span>Xử lý báo cáo vi phạm, hỗ trợ học viên, quản lý cộng đồng</span>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <UserIcon className="h-5 w-5 text-blue-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-blue-600">Learner:</span>{' '}
                        <span>Học Hiragana/Katakana/Kanji N5-N3, chơi 4 mini-game, chat realtime</span>
                      </div>
                    </li>
                  </ul>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
};