import { Link } from 'react-router';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { 
  BookOpen, 
  Gamepad2, 
  MessageSquare, 
  Star,
  Trophy,
  Users,
  Zap,
  ArrowRight,
  CheckCircle,
  Sparkles,
  X,
  Phone
} from 'lucide-react';
import { motion } from 'motion/react';

export const HomePage = () => {
  const features = [
    {
      icon: <BookOpen className="h-8 w-8" />,
      title: 'Học tập hiệu quả',
      description: 'Hiragana, Katakana, Kanji và hơn 1000 từ vựng',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: <Gamepad2 className="h-8 w-8" />,
      title: 'Trò chơi vui nhộn',
      description: 'Học qua mini games thú vị và tương tác',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: <MessageSquare className="h-8 w-8" />,
      title: 'Chat giao tiếp',
      description: 'Kết nối với học viên khắp Việt Nam',
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: <Trophy className="h-8 w-8" />,
      title: 'Xếp hạng & Thành tích',
      description: 'Thi đua và nhận phần thưởng hấp dẫn',
      color: 'from-yellow-500 to-orange-500'
    }
  ];

  const stats = [
    { label: 'Học viên', value: '10,000+', icon: <Users className="h-5 w-5" /> },
    { label: 'Bài học', value: '500+', icon: <BookOpen className="h-5 w-5" /> },
    { label: 'Trò chơi', value: '50+', icon: <Gamepad2 className="h-5 w-5" /> },
    { label: 'Đánh giá 5⭐', value: '98%', icon: <Star className="h-5 w-5" /> }
  ];

  const levels = [
    { level: 'N5', name: 'Sơ cấp', desc: 'Bắt đầu từ con số 0' },
    { level: 'N4', name: 'Trung cấp', desc: 'Phát triển kỹ năng' },
    { level: 'N3', name: 'Nâng cao', desc: 'Giao tiếp tự tin' }
  ];

  const pricingPlans = [
    {
      name: 'Miễn Phí',
      price: '0đ',
      priceNote: 'Mãi mãi miễn phí',
      color: 'from-slate-700 to-slate-800',
      buttonText: 'Bắt Đầu & Làm Bài Test Ngay',
      buttonStyle: 'bg-white text-slate-800 hover:bg-gray-100',
      popular: false,
      tag: null,
      description: 'Đăng ký → Làm bài test xếp loại → Tự động vào phòng N5/N4/N3.',
      features: [
        { text: 'Bài test xếp loại tự động (N5 / N4 / N3)', ok: true },
        { text: 'Tự động vào đúng phòng chat theo cấp độ', ok: true },
        { text: 'Học Hiragana & Katakana đầy đủ (92 chữ)', ok: true },
        { text: '100 từ vựng N5 cơ bản', ok: true },
        { text: '2 mini-game: Quiz Hiragana & Katakana', ok: true },
        { text: 'Tích XP qua chat & mini-game', ok: true },
        { text: 'Xếp hạng Beginner → Bronze trong cấp độ', ok: true },
        { text: 'Từ vựng & Kanji N4 – N3', ok: false },
        { text: 'Flashcard & Memory Match', ok: false },
        { text: 'AI Chatbot hỗ trợ 24/7', ok: false },
        { text: 'Đặt lại bài test xếp loại', ok: false },
      ],
    },
    {
      name: 'Học Viên Pro',
      price: '50K',
      priceOriginal: '150K',
      priceNote: 'hoặc 42K/tháng khi đăng ký cả năm',
      color: 'from-indigo-800 via-indigo-700 to-blue-800',
      buttonText: 'Dùng Thử 14 Ngày Miễn Phí',
      buttonStyle: 'bg-white text-indigo-700 hover:bg-indigo-50 shadow-lg',
      popular: true,
      tag: '🔥 Phổ biến nhất',
      description: 'Mở khóa toàn bộ lộ trình N5 → N3 cùng AI & hệ thống gamification đầy đủ.',
      features: [
        { text: 'Tất cả tính năng gói Miễn Phí', ok: true },
        { text: 'Kanji N5 → N3 đầy đủ (300+ chữ)', ok: true },
        { text: '1.000+ từ vựng N5 – N3 có phiên âm & ví dụ', ok: true },
        { text: 'Tất cả 4 mini-game không giới hạn lượt chơi', ok: true },
        { text: 'Chat 3 phòng N5 / N4 / N3 + lưu lịch sử', ok: true },
        { text: 'Flashcard & Memory Match nâng cao', ok: true },
        { text: 'AI Chatbot hỗ trợ học 24/7', ok: true },
        { text: 'Phân tích điểm yếu & gợi ý ôn tập cá nhân', ok: true },
        { text: 'XP đầy đủ: Beginner → Bronze → Silver → Gold', ok: true },
        { text: 'Đặt lại bài test xếp loại bất kỳ lúc nào', ok: true },
        { text: 'Moderator hỗ trợ điều chỉnh cấp độ thủ công', ok: true },
        { text: 'Badge & huy hiệu thành tích độc quyền', ok: true },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-lg border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="flex gap-1">
                <div className="w-8 h-8 bg-blue-600 rounded transform -skew-x-12"></div>
                <div className="w-8 h-8 bg-purple-500 rounded transform -skew-x-12"></div>
                <div className="w-8 h-8 bg-cyan-400 rounded transform -skew-x-12"></div>
              </div>
              <span className="font-bold text-xl text-blue-700">YumeGo-ji</span>
            </div>
            <div className="flex items-center gap-4">
              <a href="#pricing" className="text-gray-600 hover:text-blue-600 text-sm font-medium hidden sm:block">
                Bảng giá
              </a>
              <Link to="/login">
                <Button variant="ghost">Đăng nhập</Button>
              </Link>
              <Link to="/register">
                <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                  Đăng ký miễn phí
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Badge className="mb-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                <Sparkles className="h-3 w-3 mr-1" />
                Nền tảng học tiếng Nhật #1 Việt Nam
              </Badge>
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                Học Tiếng Nhật
                <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-transparent bg-clip-text">
                  Vui Nhộn & Hiệu Quả
                </span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Kết hợp học tập, trò chơi và giao tiếp thực tế. 
                Từ Hiragana đến N3, chúng tôi đồng hành cùng bạn mọi bước đường!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link to="/register" className="flex-1 sm:flex-initial">
                  <Button size="lg" className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                    Bắt đầu ngay miễn phí
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <a href="#pricing" className="flex-1 sm:flex-initial">
                  <Button size="lg" variant="outline" className="w-full">
                    Xem bảng giá
                  </Button>
                </a>
              </div>
              <div className="flex items-center gap-6 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>Hoàn toàn miễn phí</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>Không cần thẻ tín dụng</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1758521541324-d304c5303fe5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYW5ndWFnZSUyMGxlYXJuaW5nJTIwc3R1ZGVudCUyMGhhcHB5fGVufDF8fHx8MTc3Mjk2ODkwMXww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Học tiếng Nhật"
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-purple-600/20"></div>
              </div>
              {/* Floating cards */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-6 -left-6 bg-white rounded-lg shadow-xl p-4"
              >
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <Star className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Điểm của bạn</p>
                    <p className="font-bold text-blue-600">+150 XP</p>
                  </div>
                </div>
              </motion.div>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                className="absolute -bottom-6 -right-6 bg-white rounded-lg shadow-xl p-4"
              >
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                    <Zap className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Chuỗi học</p>
                    <p className="font-bold text-purple-600">7 ngày 🔥</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full text-white mb-3">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Tính năng nổi bật
            </h2>
            <p className="text-xl text-gray-600">
              Trải nghiệm học tập toàn diện với công nghệ hiện đại
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-shadow">
                  <CardContent className="p-6">
                    <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center text-white mb-4`}>
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Path Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">
              Lộ trình học tập rõ ràng
            </h2>
            <p className="text-xl text-blue-100">
              Từ người mới bắt đầu đến trình độ N3
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {levels.map((level, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <Card className="bg-white/10 backdrop-blur-lg border-white/20 text-white hover:bg-white/20 transition-all">
                  <CardContent className="p-6 text-center">
                    <div className="text-4xl font-bold mb-2">{level.level}</div>
                    <div className="text-xl font-semibold mb-2">{level.name}</div>
                    <div className="text-blue-100">{level.desc}</div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING SECTION ── */}
      <section id="pricing" className="py-24 bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-4 tracking-wide uppercase">
              Bảng Giá Gói Học
            </h2>
            <p className="text-gray-400 text-lg">
              Lựa chọn gói học phù hợp — nâng cấp hoặc hạ cấp bất kỳ lúc nào
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto grid sm:grid-cols-2 gap-6">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative flex flex-col"
              >
                {/* Popular badge */}
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                    <span className="bg-blue-500 text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider whitespace-nowrap">
                      + Phổ biến nhất
                    </span>
                  </div>
                )}

                <div
                  className={`relative flex flex-col flex-1 bg-gradient-to-b ${plan.color} rounded-2xl p-6 shadow-2xl ${
                    plan.popular ? 'ring-2 ring-blue-400 ring-offset-2 ring-offset-gray-950 mt-3' : ''
                  }`}
                >
                  {/* Header */}
                  <div className="mb-5">
                    <p className="text-gray-300 text-sm font-semibold mb-2 flex items-center gap-2">
                      {plan.name === 'Doanh Nghiệp' ? (
                        <span className="text-purple-300">✦</span>
                      ) : plan.name === 'Chuyên Nghiệp' ? (
                        <span className="text-blue-300">⚡</span>
                      ) : plan.name === 'Cơ Bản' ? (
                        <span className="text-gray-300">📦</span>
                      ) : (
                        <span className="text-gray-300">🚀</span>
                      )}
                      {plan.name}
                      {'tag' in plan && plan.tag && (
                        <span className="ml-auto bg-orange-500/20 border border-orange-400/40 text-orange-300 text-xs font-bold px-2 py-0.5 rounded-full whitespace-nowrap">
                          {plan.tag as string}
                        </span>
                      )}
                    </p>

                    {plan.name === 'Doanh Nghiệp' ? (
                      <div>
                        <p className="text-white text-3xl font-bold">{plan.price}</p>
                        <p className="text-gray-300 text-xs mt-1">{plan.priceNote}</p>
                      </div>
                    ) : (
                      <div>
                        {'priceOriginal' in plan && plan.priceOriginal && (
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-gray-400 text-sm line-through">{plan.priceOriginal as string}đ</span>
                            <span className="bg-orange-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                              -67% OFF
                            </span>
                          </div>
                        )}
                        <div className="flex items-baseline gap-1">
                          <span className="text-white text-4xl font-bold">{plan.price}</span>
                          {plan.price !== '0đ' && <span className="text-gray-300 text-sm">đ/tháng</span>}
                        </div>
                        <p className="text-gray-300 text-xs mt-1">{plan.priceNote}</p>
                      </div>
                    )}

                    {plan.description && (
                      <p className="text-gray-300 text-xs mt-3 leading-relaxed">{plan.description}</p>
                    )}
                  </div>

                  {/* CTA Button */}
                  <Link to="/register" className="mb-6 block">
                    <button
                      className={`w-full py-2.5 rounded-xl text-sm font-semibold transition-all ${plan.buttonStyle} ${
                        plan.name === 'Doanh Nghiệp' ? 'flex items-center justify-center gap-2' : ''
                      }`}
                    >
                      {plan.name === 'Doanh Nghiệp' && <Phone className="h-4 w-4" />}
                      {plan.buttonText}
                    </button>
                  </Link>

                  {/* Divider */}
                  <div className="border-t border-white/10 mb-5" />

                  {/* Features */}
                  <ul className="space-y-2.5 flex-1">
                    {plan.features.map((feat, fi) => (
                      <li key={fi} className="flex items-start gap-2.5">
                        {feat.ok ? (
                          <CheckCircle className="h-4 w-4 text-green-400 flex-shrink-0 mt-0.5" />
                        ) : (
                          <X className="h-4 w-4 text-gray-500 flex-shrink-0 mt-0.5" />
                        )}
                        <span className={`text-xs leading-relaxed ${feat.ok ? 'text-gray-200' : 'text-gray-500 line-through'}`}>
                          {feat.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom note */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center text-gray-500 text-sm mt-10"
          >
            Tất cả gói đều được dùng thử 14 ngày miễn phí • Hủy bất cứ lúc nào • Không tính phí ẩn
          </motion.p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Sẵn sàng bắt đầu hành trình của bạn?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Tham gia cùng hàng ngàn học viên đang học tiếng Nhật mỗi ngày
            </p>
            <Link to="/register">
              <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-lg px-8 py-6">
                Đăng ký miễn phí ngay
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            {/* Brand column */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex gap-1">
                  <div className="w-6 h-6 bg-blue-600 rounded transform -skew-x-12"></div>
                  <div className="w-6 h-6 bg-purple-500 rounded transform -skew-x-12"></div>
                  <div className="w-6 h-6 bg-cyan-400 rounded transform -skew-x-12"></div>
                </div>
                <span className="font-bold text-lg">YumeGo-ji</span>
              </div>
              <p className="text-gray-400 text-sm mb-5">
                Nền tảng học tiếng Nhật số 1 tại Việt Nam
              </p>

              {/* Social icons */}
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider mb-3">Kết nối với chúng tôi</p>
                <div className="flex gap-3">
                  {/* Gmail */}
                  <a
                    href="mailto:contact@yumegoji.vn"
                    title="Gmail"
                    className="w-9 h-9 rounded-xl flex items-center justify-center bg-gray-800 hover:bg-red-500 transition-all duration-200 group"
                  >
                    <svg viewBox="0 0 24 24" className="w-4.5 h-4.5 w-[18px] h-[18px]" fill="none">
                      <rect width="24" height="24" rx="4" fill="transparent"/>
                      <path d="M2 6.5C2 5.67 2.67 5 3.5 5h17C21.33 5 22 5.67 22 6.5v11c0 .83-.67 1.5-1.5 1.5h-17C2.67 19 2 18.33 2 17.5v-11z" fill="white" fillOpacity="0.15"/>
                      <path d="M2 7l10 7 10-7" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                      <path d="M2 7l10 7 10-7M2 7v10.5C2 18.33 2.67 19 3.5 19h17c.83 0 1.5-.67 1.5-1.5V7" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                    </svg>
                  </a>

                  {/* Zalo */}
                  <a
                    href="https://zalo.me/yumegoji"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Zalo"
                    className="w-9 h-9 rounded-xl flex items-center justify-center bg-gray-800 hover:bg-blue-500 transition-all duration-200"
                  >
                    <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="white">
                      <path d="M12 2C6.477 2 2 6.145 2 11.243c0 2.913 1.408 5.51 3.604 7.225L4.8 21.6l3.37-1.674A10.37 10.37 0 0012 20.486c5.523 0 10-4.145 10-9.243C22 6.145 17.523 2 12 2zM8.5 13.5H7V9h1.5v4.5zm3.25 0h-1.5V9h1.5v1.5L13 9h1.5l-1.75 2.25L14.5 13.5H13l-1.25-1.75v1.75zm4.25 0h-2.5V9H15c.83 0 1.5.67 1.5 1.5v1c0 .46-.21.87-.54 1.15l.79 1.35h-1.75l-.5-.85v.85z"/>
                      <path d="M14.5 10.5h-1v.75h1a.375.375 0 000-.75z" fill="white"/>
                    </svg>
                  </a>

                  {/* Facebook */}
                  <a
                    href="https://facebook.com/yumegoji"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Facebook"
                    className="w-9 h-9 rounded-xl flex items-center justify-center bg-gray-800 hover:bg-blue-600 transition-all duration-200"
                  >
                    <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="white">
                      <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
                    </svg>
                  </a>

                  {/* TikTok */}
                  <a
                    href="https://tiktok.com/@yumegoji"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="TikTok"
                    className="w-9 h-9 rounded-xl flex items-center justify-center bg-gray-800 hover:bg-pink-500 transition-all duration-200"
                  >
                    <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="white">
                      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.2 8.2 0 004.79 1.53V6.79a4.85 4.85 0 01-1.02-.1z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Khóa học</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Hiragana & Katakana</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Kanji N5-N3</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Ngữ pháp</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Từ vựng</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Tính năng</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Trò chơi</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Chat room</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Xếp hạng</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Thành tích</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Liên hệ</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Về chúng tôi</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Hỗ trợ</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Điều khoản</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Chính sách</a></li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-400">
              © 2026 YumeGo-ji. Made with ❤️ in Vietnam
            </p>
            {/* Social icons row (compact) */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-600 mr-1">Theo dõi:</span>
              {[
                { href: 'mailto:contact@yumegoji.vn', label: 'Gmail', color: 'hover:text-red-400',
                  icon: <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 7 10-7"/></svg> },
                { href: 'https://zalo.me/yumegoji', label: 'Zalo', color: 'hover:text-blue-400',
                  icon: <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor"><path d="M12 2C6.477 2 2 6.145 2 11.243c0 2.913 1.408 5.51 3.604 7.225L4.8 21.6l3.37-1.674A10.37 10.37 0 0012 20.486c5.523 0 10-4.145 10-9.243C22 6.145 17.523 2 12 2z"/><path d="M8 9.5h1v4H8zm3.5 0H13c.55 0 1 .45 1 1v.5c0 .31-.14.58-.35.77l.85 1.73h-1.1l-.65-1.35H11.5V13.5h-1V9.5h3z" fill="white"/><path d="M12.9 10.5h-1.4v1h1.4a.5.5 0 000-1z" fill="white"/></svg> },
                { href: 'https://facebook.com/yumegoji', label: 'Facebook', color: 'hover:text-blue-500',
                  icon: <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg> },
                { href: 'https://tiktok.com/@yumegoji', label: 'TikTok', color: 'hover:text-pink-400',
                  icon: <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.34 6.34 0 106.34 6.33V8.69a8.2 8.2 0 004.79 1.53V6.79a4.85 4.85 0 01-1.02-.1z"/></svg> },
              ].map(s => (
                <a key={s.label} href={s.href} target={s.href.startsWith('mailto') ? '_self' : '_blank'} rel="noopener noreferrer"
                  title={s.label}
                  className={`text-gray-500 ${s.color} transition-colors duration-200`}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};