import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Alert, AlertDescription } from '../components/ui/alert';
import { Eye, EyeOff, UserPlus, ArrowLeft, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { mockAuthAPI, User } from '../services/mockAuth';
import { PlacementTestModal } from '../components/PlacementTestModal';

export const RegisterPage = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    displayName: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [registeredUser, setRegisteredUser] = useState<User | null>(null);
  const [showPlacementTest, setShowPlacementTest] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Mật khẩu xác nhận không khớp');
      return;
    }
    if (formData.password.length < 6) {
      setError('Mật khẩu phải có ít nhất 6 ký tự');
      return;
    }

    setIsRegistering(true);
    try {
      const user = await mockAuthAPI.register({
        username: formData.username,
        email: formData.email,
        displayName: formData.displayName,
        password: formData.password
      });
      setRegisteredUser(user);
      setShowPlacementTest(true);
    } catch (err: any) {
      setError(err.message || 'Đăng ký thất bại. Vui lòng thử lại.');
    } finally {
      setIsRegistering(false);
    }
  };

  const handleTestComplete = async (level: 'N5' | 'N4' | 'N3') => {
    if (registeredUser) {
      await mockAuthAPI.updateLearnerLevel(registeredUser.id, level);
    }
    setShowPlacementTest(false);
    navigate('/login', {
      state: {
        successMessage: `Đăng ký thành công! Cấp độ của bạn: ${level}. Hãy đăng nhập để bắt đầu học.`
      }
    });
  };

  // Remove handleSkipTest — test is mandatory

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Placement Test Modal */}
      {showPlacementTest && registeredUser && (
        <PlacementTestModal
          userName={registeredUser.displayName}
          onComplete={handleTestComplete}
        />
      )}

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

      {/* Registration Form */}
      <div className="flex items-center justify-center px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <Card className="shadow-2xl border-0">
            <CardHeader className="text-center pb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <UserPlus className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-2xl">Đăng ký tài khoản</CardTitle>
              <CardDescription>
                Tham gia cộng đồng học tiếng Nhật ngay hôm nay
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
                  <Label htmlFor="displayName">Họ và tên</Label>
                  <Input
                    id="displayName"
                    name="displayName"
                    type="text"
                    placeholder="Nguyễn Văn A"
                    value={formData.displayName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="username">Tên đăng nhập</Label>
                  <Input
                    id="username"
                    name="username"
                    type="text"
                    placeholder="username"
                    value={formData.username}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="email@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Mật khẩu</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Ít nhất 6 ký tự"
                      value={formData.password}
                      onChange={handleChange}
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

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Xác nhận mật khẩu</Label>
                  <div className="relative">
                    <Input
                      id="confirmPassword"
                      name="confirmPassword"
                      type={showConfirmPassword ? 'text' : 'password'}
                      placeholder="Nhập lại mật khẩu"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                    >
                      {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                  disabled={isRegistering}
                >
                  {isRegistering ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                      Đang xử lý...
                    </>
                  ) : (
                    <>
                      <UserPlus className="mr-2 h-4 w-4" />
                      Đăng ký & Làm Bài Test Xếp Loại
                    </>
                  )}
                </Button>

                <div className="text-center text-sm">
                  <span className="text-gray-600">Đã có tài khoản? </span>
                  <Link to="/login" className="text-blue-600 hover:underline font-medium">
                    Đăng nhập ngay
                  </Link>
                </div>
              </form>

              {/* Info box */}
              <div className="mt-5 p-4 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl border border-blue-100">
                <p className="text-sm text-blue-900 font-medium mb-2">
                  📋 Quy trình sau khi đăng ký:
                </p>
                <ul className="text-xs text-blue-800 space-y-1.5">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-3.5 w-3.5 text-blue-500 flex-shrink-0" />
                    Làm bài test xếp loại 15 câu (N5 / N4 / N3)
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-3.5 w-3.5 text-blue-500 flex-shrink-0" />
                    Hệ thống tự động phân vào phòng học phù hợp
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-3.5 w-3.5 text-blue-500 flex-shrink-0" />
                    Bắt đầu học ngay, miễn phí hoàn toàn
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Bằng việc đăng ký, bạn đồng ý với{' '}
              <a href="#" className="text-blue-600 hover:underline">Điều khoản dịch vụ</a>
              {' '}và{' '}
              <a href="#" className="text-blue-600 hover:underline">Chính sách bảo mật</a>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};