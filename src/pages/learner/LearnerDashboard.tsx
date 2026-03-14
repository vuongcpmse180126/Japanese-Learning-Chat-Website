import { useAuth } from '../../contexts/AuthContext';
import { Link } from 'react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Progress } from '../../components/ui/progress';
import { Badge } from '../../components/ui/badge';
import {
  BookOpen,
  Gamepad2,
  MessageSquare,
  Star,
  Trophy,
  TrendingUp,
  Calendar,
  Zap,
  Lock,
  ChevronRight,
  GraduationCap
} from 'lucide-react';

// ── Level-based config ──────────────────────────────────────────────────────

type LevelKey = 'N5' | 'N4' | 'N3' | 'unranked';

interface LevelConfig {
  label: string;
  sublabel: string;
  color: string;           // text color
  bg: string;              // card bg gradient
  badgeBg: string;         // badge background
  rankLabel: string;
  rankNext: string;
  xpCurrent: number;
  xpToNext: number;
  streak: number;
  totalPoints: number;
  lessonsCompleted: number;
  progress: Array<{ label: string; value: number; color: string }>;
  recentActivities: Array<{ title: string; points: number; time: string }>;
  lockedNote?: string;
}

const LEVEL_CONFIG: Record<LevelKey, LevelConfig> = {
  unranked: {
    label: '—',
    sublabel: 'Chưa xếp loại',
    color: 'text-gray-500',
    bg: 'from-gray-50 to-gray-100',
    badgeBg: 'bg-gray-100 text-gray-600 border-gray-200',
    rankLabel: 'Chưa có rank',
    rankNext: 'Làm bài test xếp loại',
    xpCurrent: 0,
    xpToNext: 100,
    streak: 0,
    totalPoints: 0,
    lessonsCompleted: 0,
    progress: [],
    recentActivities: []
  },
  N5: {
    label: 'N5',
    sublabel: 'Sơ cấp',
    color: 'text-emerald-600',
    bg: 'from-emerald-50 to-green-50',
    badgeBg: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    rankLabel: 'Beginner',
    rankNext: 'Bronze (1000 XP)',
    xpCurrent: 250,
    xpToNext: 1000,
    streak: 7,
    totalPoints: 1250,
    lessonsCompleted: 15,
    progress: [
      { label: 'Hiragana (46 chữ)', value: 75, color: 'bg-emerald-500' },
      { label: 'Katakana (46 chữ)', value: 60, color: 'bg-teal-500' },
      { label: 'Kanji N5 (103 chữ)', value: 30, color: 'bg-green-600' },
    ],
    recentActivities: [
      { title: 'Hoàn thành bài Hiragana か-row', points: 50, time: '2 giờ trước' },
      { title: 'Chơi game Quiz Hiragana', points: 80, time: '5 giờ trước' },
      { title: 'Học 10 từ vựng N5 mới', points: 100, time: '1 ngày trước' },
      { title: 'Tham gia phòng chat N5', points: 20, time: '1 ngày trước' },
    ]
  },
  N4: {
    label: 'N4',
    sublabel: 'Trung cấp',
    color: 'text-blue-600',
    bg: 'from-blue-50 to-indigo-50',
    badgeBg: 'bg-blue-100 text-blue-700 border-blue-200',
    rankLabel: 'Bronze',
    rankNext: 'Silver (5000 XP)',
    xpCurrent: 3200,
    xpToNext: 5000,
    streak: 14,
    totalPoints: 3200,
    lessonsCompleted: 38,
    progress: [
      { label: 'Hiragana', value: 100, color: 'bg-emerald-500' },
      { label: 'Katakana', value: 100, color: 'bg-teal-500' },
      { label: 'Từ vựng N4 (300+ từ)', value: 55, color: 'bg-blue-500' },
      { label: 'Kanji N4 (181 chữ)', value: 30, color: 'bg-indigo-600' },
    ],
    recentActivities: [
      { title: 'Hoàn thành bài ngữ pháp て-form', points: 120, time: '1 giờ trước' },
      { title: 'Quiz từ vựng N4 — 20/20 đúng', points: 200, time: '3 giờ trước' },
      { title: 'Học 15 Kanji N4 mới', points: 150, time: '5 giờ trước' },
      { title: 'Chat trong phòng N4', points: 30, time: '1 ngày trước' },
    ]
  },
  N3: {
    label: 'N3',
    sublabel: 'Nâng cao',
    color: 'text-purple-600',
    bg: 'from-purple-50 to-violet-50',
    badgeBg: 'bg-purple-100 text-purple-700 border-purple-200',
    rankLabel: 'Silver',
    rankNext: 'Gold (10000 XP)',
    xpCurrent: 6500,
    xpToNext: 10000,
    streak: 21,
    totalPoints: 6500,
    lessonsCompleted: 72,
    progress: [
      { label: 'Từ vựng N3 (650+ từ)', value: 60, color: 'bg-purple-500' },
      { label: 'Kanji N3 (370 chữ)', value: 45, color: 'bg-violet-600' },
      { label: 'Ngữ pháp N3', value: 40, color: 'bg-indigo-500' },
      { label: 'Đọc hiểu N3', value: 20, color: 'bg-blue-600' },
    ],
    recentActivities: [
      { title: 'Hoàn thành bài đọc hiểu N3 — chủ đề văn hóa', points: 250, time: '30 phút trước' },
      { title: 'Học mẫu câu 〜にもかかわらず', points: 180, time: '2 giờ trước' },
      { title: 'Flash Kanji N3: 独・育・信', points: 120, time: '4 giờ trước' },
      { title: 'Giúp học viên N5 trong phòng chat', points: 50, time: '1 ngày trước' },
    ]
  }
};

// ──────────────────────────────────────────────────────────────────────────────

export const LearnerDashboard = () => {
  const { user } = useAuth();

  const levelKey: LevelKey = (user?.level as LevelKey) || 'unranked';
  const cfg = LEVEL_CONFIG[levelKey];
  const xpPct = cfg.xpToNext > 0 ? Math.round((cfg.xpCurrent / cfg.xpToNext) * 100) : 0;

  const levelColors: Record<LevelKey, string> = {
    N5: 'from-emerald-500 to-green-600',
    N4: 'from-blue-500 to-blue-700',
    N3: 'from-purple-600 to-indigo-700',
    unranked: 'from-gray-400 to-gray-600'
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Welcome ── */}
        <div className="mb-8 flex items-start justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-1">
              Xin chào, {user?.displayName}! 👋
            </h1>
            <p className="text-gray-600">Chào mừng bạn đến với nền tảng học tiếng Nhật</p>
          </div>
          {/* Level badge */}
          <div className={`flex items-center gap-3 px-4 py-2 rounded-2xl border bg-gradient-to-r ${cfg.bg} ${cfg.badgeBg}`}>
            <GraduationCap className="h-5 w-5" />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-black text-lg">{cfg.label}</span>
                <span className="text-xs opacity-75">{cfg.sublabel}</span>
              </div>
              <div className="text-xs opacity-70">Rank: {cfg.rankLabel}</div>
            </div>
          </div>
        </div>

        {/* ── Stats cards ── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="overflow-hidden">
            <div className={`h-1 bg-gradient-to-r ${levelColors[levelKey]}`} />
            <CardHeader className="flex flex-row items-center justify-between pb-2 pt-4">
              <CardTitle className="text-sm font-medium">Cấp độ hiện tại</CardTitle>
              <Star className="h-4 w-4 text-yellow-500" />
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${cfg.color}`}>{cfg.label}</div>
              <p className="text-xs text-gray-500">{cfg.sublabel}</p>
            </CardContent>
          </Card>

          <Card className="overflow-hidden">
            <div className="h-1 bg-gradient-to-r from-orange-400 to-red-500" />
            <CardHeader className="flex flex-row items-center justify-between pb-2 pt-4">
              <CardTitle className="text-sm font-medium">Chuỗi ngày học</CardTitle>
              <Calendar className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{cfg.streak} ngày</div>
              <p className="text-xs text-gray-500">Tiếp tục phát huy!</p>
            </CardContent>
          </Card>

          <Card className="overflow-hidden">
            <div className="h-1 bg-gradient-to-r from-purple-500 to-violet-600" />
            <CardHeader className="flex flex-row items-center justify-between pb-2 pt-4">
              <CardTitle className="text-sm font-medium">Điểm tích lũy</CardTitle>
              <Trophy className="h-4 w-4 text-purple-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">
                {cfg.totalPoints.toLocaleString()}
              </div>
              <p className="text-xs text-gray-500">XP kiếm được</p>
            </CardContent>
          </Card>

          <Card className="overflow-hidden">
            <div className="h-1 bg-gradient-to-r from-green-500 to-emerald-600" />
            <CardHeader className="flex flex-row items-center justify-between pb-2 pt-4">
              <CardTitle className="text-sm font-medium">Bài học hoàn thành</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{cfg.lessonsCompleted}</div>
              <p className="text-xs text-gray-500">Bài học</p>
            </CardContent>
          </Card>
        </div>

        {/* ── XP Progress to next rank ── */}
        <Card className="mb-8 overflow-hidden">
          <div className={`h-1.5 bg-gradient-to-r ${levelColors[levelKey]}`} />
          <CardContent className="pt-5 pb-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4 text-yellow-500" />
                <span className="text-sm font-medium text-gray-800">
                  Rank hiện tại: <span className={`font-bold ${cfg.color}`}>{cfg.rankLabel}</span>
                </span>
              </div>
              <span className="text-xs text-gray-500">
                {cfg.xpCurrent.toLocaleString()} / {cfg.xpToNext.toLocaleString()} XP → <strong>{cfg.rankNext}</strong>
              </span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
              <div
                className={`h-3 rounded-full bg-gradient-to-r ${levelColors[levelKey]} transition-all duration-700`}
                style={{ width: `${xpPct}%` }}
              />
            </div>
            <p className="text-xs text-gray-400 mt-1.5 text-right">{xpPct}% đến rank tiếp theo</p>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* ── Learning Progress ── */}
          <Card>
            <CardHeader>
              <CardTitle>Tiến độ học tập</CardTitle>
              <CardDescription>
                Nội dung cấp độ <strong>{cfg.label} — {cfg.sublabel}</strong>
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              {cfg.progress.length === 0 ? (
                <div className="text-center py-6 text-gray-500">
                  <GraduationCap className="h-10 w-10 mx-auto mb-2 text-gray-300" />
                  <p className="text-sm">Làm bài test xếp loại để xem tiến độ</p>
                </div>
              ) : (
                cfg.progress.map((item, i) => (
                  <div key={i}>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-sm font-medium text-gray-700">{item.label}</span>
                      <span className="text-sm text-gray-500">{item.value}%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                      <div
                        className={`h-2.5 rounded-full ${item.color} transition-all duration-700`}
                        style={{ width: `${item.value}%` }}
                      />
                    </div>
                  </div>
                ))
              )}

              {/* locked content hint for lower levels */}
              {(levelKey === 'N5' || levelKey === 'N4') && (
                <div className="flex items-center gap-2 pt-2 border-t text-xs text-gray-400">
                  <Lock className="h-3.5 w-3.5" />
                  {levelKey === 'N5'
                    ? 'Nội dung N4 & N3 sẽ mở khi bạn lên cấp'
                    : 'Nội dung N3 sẽ mở khi bạn lên cấp N3'}
                </div>
              )}
            </CardContent>
          </Card>

          {/* ── Quick Actions ── */}
          <Card>
            <CardHeader>
              <CardTitle>Hoạt động nhanh</CardTitle>
              <CardDescription>Bắt đầu học ngay hôm nay</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link to="/app/learning">
                <Button className="w-full justify-between group" variant="outline">
                  <div className="flex items-center">
                    <BookOpen className="mr-2 h-4 w-4 text-blue-500" />
                    Tiếp tục học tập
                    <Badge className={`ml-2 text-xs ${cfg.badgeBg}`}>{cfg.label}</Badge>
                  </div>
                  <ChevronRight className="h-4 w-4 text-gray-400 group-hover:text-gray-600" />
                </Button>
              </Link>
              <Link to="/app/games">
                <Button className="w-full justify-between group" variant="outline">
                  <div className="flex items-center">
                    <Gamepad2 className="mr-2 h-4 w-4 text-purple-500" />
                    Chơi trò chơi
                  </div>
                  <ChevronRight className="h-4 w-4 text-gray-400 group-hover:text-gray-600" />
                </Button>
              </Link>
              <Link to="/app/chat">
                <Button className="w-full justify-between group" variant="outline">
                  <div className="flex items-center">
                    <MessageSquare className="mr-2 h-4 w-4 text-green-500" />
                    Trò chuyện với học viên khác
                  </div>
                  <ChevronRight className="h-4 w-4 text-gray-400 group-hover:text-gray-600" />
                </Button>
              </Link>

              {/* Level info box */}
              <div className={`mt-4 p-3 rounded-xl bg-gradient-to-r ${cfg.bg} border ${cfg.badgeBg.includes('emerald') ? 'border-emerald-100' : cfg.badgeBg.includes('blue') ? 'border-blue-100' : cfg.badgeBg.includes('purple') ? 'border-purple-100' : 'border-gray-100'}`}>
                <p className="text-xs font-medium mb-1 flex items-center gap-1">
                  <GraduationCap className="h-3.5 w-3.5" />
                  Phòng chat dành cho bạn:
                </p>
                <div className="flex flex-wrap gap-1">
                  <Badge variant="outline" className="text-xs">🌐 Phòng chung</Badge>
                  {levelKey !== 'unranked' && (
                    <Badge variant="outline" className={`text-xs ${cfg.badgeBg}`}>
                      {cfg.label} {cfg.sublabel}
                    </Badge>
                  )}
                  {(levelKey === 'N4' || levelKey === 'N3') && (
                    <Badge variant="outline" className="text-xs bg-emerald-50 text-emerald-700">N5 Sơ cấp</Badge>
                  )}
                  {levelKey === 'N3' && (
                    <Badge variant="outline" className="text-xs bg-blue-50 text-blue-700">N4 Trung cấp</Badge>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* ── Recent Activity ── */}
        <Card>
          <CardHeader>
            <CardTitle>Hoạt động gần đây</CardTitle>
          </CardHeader>
          <CardContent>
            {cfg.recentActivities.length === 0 ? (
              <div className="text-center py-6 text-gray-500 text-sm">
                Chưa có hoạt động nào. Hãy bắt đầu học!
              </div>
            ) : (
              <div className="space-y-3">
                {cfg.recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-center justify-between py-2.5 border-b last:border-0">
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${cfg.color.replace('text-', 'bg-')}`} />
                      <div>
                        <p className="text-sm font-medium text-gray-800">{activity.title}</p>
                        <p className="text-xs text-gray-400">{activity.time}</p>
                      </div>
                    </div>
                    {activity.points > 0 && (
                      <Badge className="bg-amber-100 text-amber-700 border-amber-200">
                        +{activity.points} XP
                      </Badge>
                    )}
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

      </div>
    </div>
  );
};
