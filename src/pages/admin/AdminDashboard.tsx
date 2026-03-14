import { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { mockAuthAPI, User } from '../../services/mockAuth';
import {
  Card, CardContent, CardDescription, CardHeader, CardTitle,
} from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '../../components/ui/table';
import {
  Users, MessageSquare, TrendingUp, Shield, ShieldCheck,
  User as UserIcon, Ban, UserCheck, DollarSign, ArrowUpRight,
  ArrowDownRight, Gamepad2, Star, AlertTriangle, BarChart3,
  Lightbulb, Target, Zap, ChevronRight, Activity,
} from 'lucide-react';
import {
  Dialog, DialogContent, DialogDescription, DialogFooter,
  DialogHeader, DialogTitle,
} from '../../components/ui/dialog';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '../../components/ui/select';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';

// ─── Mock Data ───────────────────────────────────────────────────────────────

const revenueMonthly = [
  { month: 'T8/24', revenue: 12400000, users: 320, newUsers: 45 },
  { month: 'T9/24', revenue: 15800000, users: 390, newUsers: 70 },
  { month: 'T10/24', revenue: 18200000, users: 450, newUsers: 60 },
  { month: 'T11/24', revenue: 21500000, users: 530, newUsers: 80 },
  { month: 'T12/24', revenue: 27300000, users: 640, newUsers: 110 },
  { month: 'T1/25', revenue: 24100000, users: 710, newUsers: 70 },
  { month: 'T2/25', revenue: 29600000, users: 790, newUsers: 80 },
  { month: 'T3/25', revenue: 33400000, users: 880, newUsers: 90 },
];

const revenuePlan = [
  { month: 'T8/24', actual: 12400000, target: 15000000 },
  { month: 'T9/24', actual: 15800000, target: 16000000 },
  { month: 'T10/24', actual: 18200000, target: 18000000 },
  { month: 'T11/24', actual: 21500000, target: 20000000 },
  { month: 'T12/24', actual: 27300000, target: 25000000 },
  { month: 'T1/25', actual: 24100000, target: 26000000 },
  { month: 'T2/25', actual: 29600000, target: 28000000 },
  { month: 'T3/25', actual: 33400000, target: 32000000 },
];

const packageData = [
  { name: 'Miễn phí', value: 520, color: '#94a3b8' },
  { name: 'N5 Basic', value: 210, color: '#60a5fa' },
  { name: 'N4-N5 Combo', value: 95, color: '#818cf8' },
  { name: 'N3 Pro', value: 55, color: '#c084fc' },
];

const weeklyActivity = [
  { day: 'T2', sessions: 320, lessons: 210, games: 145 },
  { day: 'T3', sessions: 285, lessons: 195, games: 130 },
  { day: 'T4', sessions: 410, lessons: 270, games: 180 },
  { day: 'T5', sessions: 380, lessons: 240, games: 160 },
  { day: 'T6', sessions: 510, lessons: 310, games: 220 },
  { day: 'T7', sessions: 620, lessons: 390, games: 290 },
  { day: 'CN', sessions: 540, lessons: 330, games: 250 },
];

const topLevels = [
  { level: 'N5', learners: 520, pct: 59 },
  { level: 'N4', learners: 230, pct: 26 },
  { level: 'N3', learners: 130, pct: 15 },
];

const suggestions = [
  {
    icon: <Target className="h-5 w-5 text-blue-600" />,
    color: 'bg-blue-50 border-blue-200',
    tag: 'Tăng trưởng',
    tagColor: 'bg-blue-100 text-blue-700',
    title: 'Tăng chuyển đổi gói N4-N5 Combo',
    desc: 'Chỉ có 95/880 học viên dùng gói Combo. Thêm banner khuyến mãi "Nâng cấp N4" sau khi hoàn thành N5 có thể tăng 20-30% doanh thu.',
  },
  {
    icon: <Zap className="h-5 w-5 text-yellow-600" />,
    color: 'bg-yellow-50 border-yellow-200',
    tag: 'Tối ưu',
    tagColor: 'bg-yellow-100 text-yellow-700',
    title: 'Thứ 7 & CN là peak giờ cao điểm',
    desc: 'Lượt học cuối tuần cao hơn 60% so với ngày thường. Nên lên lịch push notification nhắc nhở vào 9h sáng thứ 7 để tăng engagement.',
  },
  {
    icon: <Lightbulb className="h-5 w-5 text-purple-600" />,
    color: 'bg-purple-50 border-purple-200',
    tag: 'Nội dung',
    tagColor: 'bg-purple-100 text-purple-700',
    title: 'Bổ sung bài kiểm tra thử JLPT',
    desc: '55 học viên N3 là nhóm có mức chi trả cao nhất. Gói "Luyện thi JLPT N3" với đề thi thử sẽ là sản phẩm premium tiếp theo.',
  },
  {
    icon: <Users className="h-5 w-5 text-green-600" />,
    color: 'bg-green-50 border-green-200',
    tag: 'Cộng đồng',
    tagColor: 'bg-green-100 text-green-700',
    title: 'Chương trình giới thiệu bạn bè',
    desc: 'Tỷ lệ giữ chân học viên hiện ~78%. Hệ thống referral "Mời bạn - nhận 1 tuần Premium miễn phí" có thể tăng user acquisition thêm 35%.',
  },
];

const formatVNDFull = (val: number) =>
  new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(val);

// ─── Custom Chart Components (no recharts) ───────────────────────────────────

/** Simple SVG area/line chart */
const CustomAreaChart = ({
  data,
  series,
  height = 200,
  yFormatter = (v: number) => String(v),
}: {
  data: Record<string, number | string>[];
  series: { key: string; label: string; color: string; dashed?: boolean; fill?: string }[];
  height?: number;
  yFormatter?: (v: number) => string;
}) => {
  const W = 600;
  const H = height;
  const PAD = { top: 12, right: 12, bottom: 28, left: 52 };
  const cW = W - PAD.left - PAD.right;
  const cH = H - PAD.top - PAD.bottom;

  const allVals = data.flatMap((d) => series.map((s) => Number(d[s.key]) || 0));
  const maxVal = Math.max(...allVals) * 1.1 || 1;

  const xStep = cW / (data.length - 1);
  const toX = (i: number) => PAD.left + i * xStep;
  const toY = (v: number) => PAD.top + cH - (v / maxVal) * cH;

  const getPath = (key: string) =>
    data.map((d, i) => `${i === 0 ? 'M' : 'L'}${toX(i)},${toY(Number(d[key]) || 0)}`).join(' ');

  const getArea = (key: string) =>
    `${getPath(key)} L${toX(data.length - 1)},${PAD.top + cH} L${toX(0)},${PAD.top + cH} Z`;

  const yTicks = 4;

  return (
    <div className="w-full" style={{ aspectRatio: `${W}/${H}` }}>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-full">
        {/* Y grid & labels */}
        {Array.from({ length: yTicks + 1 }).map((_, i) => {
          const v = (maxVal * i) / yTicks;
          const y = toY(v);
          return (
            <g key={`ygrid-${i}`}>
              <line x1={PAD.left} y1={y} x2={W - PAD.right} y2={y} stroke="#f0f0f0" strokeWidth={1} />
              <text x={PAD.left - 6} y={y + 4} textAnchor="end" fontSize={10} fill="#9ca3af">
                {yFormatter(v)}
              </text>
            </g>
          );
        })}

        {/* Areas */}
        {series.filter((s) => s.fill).map((s) => (
          <path key={`area-${s.key}`} d={getArea(s.key)} fill={s.fill} opacity={0.25} />
        ))}

        {/* Lines */}
        {series.map((s) => (
          <path
            key={`line-${s.key}`}
            d={getPath(s.key)}
            fill="none"
            stroke={s.color}
            strokeWidth={2.5}
            strokeDasharray={s.dashed ? '6 4' : undefined}
          />
        ))}

        {/* Dots */}
        {series.map((s) =>
          data.map((d, i) => (
            <circle key={`dot-${s.key}-${i}`} cx={toX(i)} cy={toY(Number(d[s.key]) || 0)} r={3.5} fill={s.color} />
          ))
        )}

        {/* X labels */}
        {data.map((d, i) => (
          <text key={`xlabel-${i}`} x={toX(i)} y={H - 6} textAnchor="middle" fontSize={10} fill="#9ca3af">
            {d.month as string}
          </text>
        ))}
      </svg>
      {/* Legend */}
      <div className="flex gap-4 justify-center mt-1">
        {series.map((s) => (
          <div key={`legend-${s.key}`} className="flex items-center gap-1.5 text-xs text-gray-500">
            <svg width={20} height={8}>
              <line x1={0} y1={4} x2={20} y2={4} stroke={s.color} strokeWidth={2.5} strokeDasharray={s.dashed ? '4 3' : undefined} />
            </svg>
            {s.label}
          </div>
        ))}
      </div>
    </div>
  );
};

/** Simple grouped bar chart */
const CustomBarChart = ({
  data,
  series,
  height = 200,
}: {
  data: Record<string, number | string>[];
  series: { key: string; label: string; color: string }[];
  height?: number;
}) => {
  const allVals = data.flatMap((d) => series.map((s) => Number(d[s.key]) || 0));
  const maxVal = Math.max(...allVals) * 1.1 || 1;

  return (
    <div style={{ height }}>
      <div className="flex items-end justify-between gap-1 h-full pb-6 pt-2">
        {data.map((d) => (
          <div key={String(d.day)} className="flex-1 flex flex-col items-center gap-0.5">
            <div className="w-full flex items-end justify-center gap-px" style={{ height: height - 48 }}>
              {series.map((s) => {
                const pct = (Number(d[s.key]) || 0) / maxVal;
                return (
                  <div
                    key={`${String(d.day)}-${s.key}`}
                    className="flex-1 rounded-t-sm transition-all"
                    style={{ height: `${pct * 100}%`, background: s.color }}
                    title={`${s.label}: ${d[s.key]}`}
                  />
                );
              })}
            </div>
            <span className="text-xs text-gray-400">{d.day}</span>
          </div>
        ))}
      </div>
      <div className="flex gap-4 justify-center">
        {series.map((s) => (
          <div key={`bl-${s.key}`} className="flex items-center gap-1.5 text-xs text-gray-500">
            <div className="w-3 h-3 rounded-sm" style={{ background: s.color }} />
            {s.label}
          </div>
        ))}
      </div>
    </div>
  );
};

/** SVG donut chart */
const CustomDonutChart = ({
  data,
  size = 140,
}: {
  data: { name: string; value: number; color: string }[];
  size?: number;
}) => {
  const total = data.reduce((s, d) => s + d.value, 0);
  const R = 55;
  const r = 35;
  const cx = size / 2;
  const cy = size / 2;

  let angle = -Math.PI / 2;
  const slices = data.map((d) => {
    const sweep = (d.value / total) * 2 * Math.PI;
    const x1 = cx + R * Math.cos(angle);
    const y1 = cy + R * Math.sin(angle);
    angle += sweep;
    const x2 = cx + R * Math.cos(angle);
    const y2 = cy + R * Math.sin(angle);
    const x3 = cx + r * Math.cos(angle);
    const y3 = cy + r * Math.sin(angle);
    const x4 = cx + r * Math.cos(angle - sweep);
    const y4 = cy + r * Math.sin(angle - sweep);
    const large = sweep > Math.PI ? 1 : 0;
    return { ...d, path: `M${x1},${y1} A${R},${R} 0 ${large},1 ${x2},${y2} L${x3},${y3} A${r},${r} 0 ${large},0 ${x4},${y4} Z` };
  });

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {slices.map((s) => (
        <path key={`donut-${s.name}`} d={s.path} fill={s.color} />
      ))}
      <text x={cx} y={cy - 5} textAnchor="middle" fontSize={13} fill="#374151" fontWeight="600">{total}</text>
      <text x={cx} y={cy + 12} textAnchor="middle" fontSize={9} fill="#9ca3af">học viên</text>
    </svg>
  );
};

/** Multi-line SVG chart */
const CustomLineChart = ({
  data,
  series,
  height = 240,
  yFormatters,
}: {
  data: Record<string, number | string>[];
  series: { key: string; label: string; color: string; dashed?: boolean; axis?: 'left' | 'right' }[];
  height?: number;
  yFormatters?: { left?: (v: number) => string; right?: (v: number) => string };
}) => {
  const W = 620;
  const H = height;
  const PAD = { top: 12, right: 52, bottom: 28, left: 56 };
  const cW = W - PAD.left - PAD.right;
  const cH = H - PAD.top - PAD.bottom;

  const leftSeries = series.filter((s) => s.axis !== 'right');
  const rightSeries = series.filter((s) => s.axis === 'right');

  const leftVals = data.flatMap((d) => leftSeries.map((s) => Number(d[s.key]) || 0));
  const rightVals = data.flatMap((d) => rightSeries.map((s) => Number(d[s.key]) || 0));

  const leftMax = Math.max(...leftVals, 1) * 1.1;
  const rightMax = Math.max(...rightVals, 1) * 1.1;

  const xStep = cW / (data.length - 1);
  const toX = (i: number) => PAD.left + i * xStep;
  const toYLeft = (v: number) => PAD.top + cH - (v / leftMax) * cH;
  const toYRight = (v: number) => PAD.top + cH - (v / rightMax) * cH;

  const getToY = (s: typeof series[0]) =>
    s.axis === 'right' ? toYRight : toYLeft;

  const getPath = (s: typeof series[0]) =>
    data.map((d, i) => `${i === 0 ? 'M' : 'L'}${toX(i)},${getToY(s)(Number(d[s.key]) || 0)}`).join(' ');

  const yTicks = 4;
  const fmtLeft = yFormatters?.left ?? ((v: number) => String(Math.round(v)));
  const fmtRight = yFormatters?.right ?? ((v: number) => String(Math.round(v)));

  return (
    <div className="w-full" style={{ aspectRatio: `${W}/${H}` }}>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-full">
        {/* Grid & left Y */}
        {Array.from({ length: yTicks + 1 }).map((_, i) => {
          const v = (leftMax * i) / yTicks;
          const y = toYLeft(v);
          return (
            <g key={`lg-${i}`}>
              <line x1={PAD.left} y1={y} x2={W - PAD.right} y2={y} stroke="#f0f0f0" strokeWidth={1} />
              <text x={PAD.left - 6} y={y + 4} textAnchor="end" fontSize={10} fill="#9ca3af">{fmtLeft(v)}</text>
            </g>
          );
        })}

        {/* Right Y */}
        {rightSeries.length > 0 && Array.from({ length: yTicks + 1 }).map((_, i) => {
          const v = (rightMax * i) / yTicks;
          const y = toYRight(v);
          return (
            <text key={`rg-${i}`} x={W - PAD.right + 6} y={y + 4} textAnchor="start" fontSize={10} fill="#9ca3af">
              {fmtRight(v)}
            </text>
          );
        })}

        {/* Lines */}
        {series.map((s) => (
          <path
            key={`lc-${s.key}`}
            d={getPath(s)}
            fill="none"
            stroke={s.color}
            strokeWidth={2.5}
            strokeDasharray={s.dashed ? '6 4' : undefined}
          />
        ))}

        {/* Dots */}
        {series.map((s) =>
          data.map((d, i) => (
            <circle key={`ld-${s.key}-${i}`} cx={toX(i)} cy={getToY(s)(Number(d[s.key]) || 0)} r={4} fill={s.color} />
          ))
        )}

        {/* X labels */}
        {data.map((d, i) => (
          <text key={`lx-${i}`} x={toX(i)} y={H - 6} textAnchor="middle" fontSize={10} fill="#9ca3af">
            {d.month as string}
          </text>
        ))}
      </svg>
      <div className="flex gap-4 justify-center mt-1 flex-wrap">
        {series.map((s) => (
          <div key={`ll-${s.key}`} className="flex items-center gap-1.5 text-xs text-gray-500">
            <svg width={20} height={8}>
              <line x1={0} y1={4} x2={20} y2={4} stroke={s.color} strokeWidth={2.5} strokeDasharray={s.dashed ? '4 3' : undefined} />
            </svg>
            {s.label}
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── Component ───────────────────────────────────────────────────────────────

export const AdminDashboard = () => {
  const { user } = useAuth();
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [activeTab, setActiveTab] = useState<'overview' | 'revenue' | 'users' | 'suggestions'>('overview');

  const [editRoleDialogOpen, setEditRoleDialogOpen] = useState(false);
  const [banDialogOpen, setBanDialogOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [newRole, setNewRole] = useState('');
  const [banReason, setBanReason] = useState('');
  const [banDuration, setBanDuration] = useState('permanent');

  useEffect(() => {
    mockAuthAPI.getAllUsers().then(setAllUsers);
  }, []);

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'admin': return <ShieldCheck className="h-4 w-4 text-red-500" />;
      case 'moderator': return <Shield className="h-4 w-4 text-orange-500" />;
      default: return <UserIcon className="h-4 w-4 text-blue-500" />;
    }
  };

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'admin': return <Badge className="bg-red-100 text-red-800">Admin</Badge>;
      case 'moderator': return <Badge className="bg-orange-100 text-orange-800">Moderator</Badge>;
      default: return <Badge className="bg-blue-100 text-blue-800">Learner</Badge>;
    }
  };

  const currentRevenue = revenueMonthly[revenueMonthly.length - 1].revenue;
  const prevRevenue = revenueMonthly[revenueMonthly.length - 2].revenue;
  const revenueGrowth = (((currentRevenue - prevRevenue) / prevRevenue) * 100).toFixed(1);
  const isRevenueUp = currentRevenue >= prevRevenue;
  const totalRevenue = revenueMonthly.reduce((sum, m) => sum + m.revenue, 0);
  const totalPaidUsers = packageData.slice(1).reduce((s, p) => s + p.value, 0);

  const tabs = [
    { id: 'overview', label: 'Tổng quan', icon: <BarChart3 className="h-4 w-4" /> },
    { id: 'revenue', label: 'Doanh thu', icon: <DollarSign className="h-4 w-4" /> },
    { id: 'users', label: 'Người dùng', icon: <Users className="h-4 w-4" /> },
    { id: 'suggestions', label: 'Đề xuất', icon: <Lightbulb className="h-4 w-4" /> },
  ] as const;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/30 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-pink-500 rounded-xl flex items-center justify-center">
                <ShieldCheck className="h-5 w-5 text-white" />
              </div>
              Admin Dashboard
            </h1>
            <p className="text-gray-500 mt-1">
              Chào mừng, <span className="font-semibold text-gray-700">{user?.displayName}</span>
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500 bg-white px-4 py-2 rounded-xl border border-gray-200 shadow-sm">
            <Activity className="h-4 w-4 text-green-500 animate-pulse" />
            Hệ thống hoạt động bình thường
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-white border border-gray-200 rounded-xl p-1 mb-8 w-fit shadow-sm overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow'
                  : 'text-gray-500 hover:text-gray-800 hover:bg-gray-50'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* ── OVERVIEW TAB ── */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="border-0 shadow-md bg-gradient-to-br from-green-500 to-emerald-600 text-white col-span-2 lg:col-span-1">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-9 h-9 bg-white/20 rounded-lg flex items-center justify-center">
                      <DollarSign className="h-5 w-5 text-white" />
                    </div>
                    <span className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${isRevenueUp ? 'bg-white/20' : 'bg-red-400/30'}`}>
                      {isRevenueUp ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                      {revenueGrowth}%
                    </span>
                  </div>
                  <div className="text-2xl font-bold mb-0.5">{formatVNDFull(currentRevenue)}</div>
                  <p className="text-green-100 text-xs">Doanh thu tháng 3/2025</p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-md">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-9 h-9 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Users className="h-5 w-5 text-blue-600" />
                    </div>
                    <span className="flex items-center gap-1 text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-full">
                      <ArrowUpRight className="h-3 w-3" />+90
                    </span>
                  </div>
                  <div className="text-2xl font-bold text-gray-900">880</div>
                  <p className="text-gray-500 text-xs">Tổng học viên</p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-md">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-9 h-9 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Star className="h-5 w-5 text-purple-600" />
                    </div>
                    <span className="text-xs font-semibold text-purple-600 bg-purple-50 px-2 py-1 rounded-full">
                      {Math.round((totalPaidUsers / 880) * 100)}% tỷ lệ
                    </span>
                  </div>
                  <div className="text-2xl font-bold text-gray-900">{totalPaidUsers}</div>
                  <p className="text-gray-500 text-xs">Học viên trả phí</p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-md">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-9 h-9 bg-orange-100 rounded-lg flex items-center justify-center">
                      <MessageSquare className="h-5 w-5 text-orange-600" />
                    </div>
                    <span className="flex items-center gap-1 text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-full">
                      <ArrowUpRight className="h-3 w-3" />+12%
                    </span>
                  </div>
                  <div className="text-2xl font-bold text-gray-900">1,284</div>
                  <p className="text-gray-500 text-xs">Tin nhắn hôm nay</p>
                </CardContent>
              </Card>
            </div>

            {/* Charts row */}
            <div className="grid lg:grid-cols-3 gap-6">
              <Card className="border-0 shadow-md lg:col-span-2">
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-green-600" />
                    Doanh thu 8 tháng gần nhất
                  </CardTitle>
                  <CardDescription>So sánh thực tế vs kế hoạch</CardDescription>
                </CardHeader>
                <CardContent>
                  <CustomAreaChart
                    data={revenuePlan as any}
                    series={[
                      { key: 'target', label: 'Kế hoạch', color: '#6366f1', dashed: true, fill: '#6366f1' },
                      { key: 'actual', label: 'Thực tế', color: '#10b981', fill: '#10b981' },
                    ]}
                    height={180}
                    yFormatter={(v) => `${(v / 1000000).toFixed(0)}M`}
                  />
                </CardContent>
              </Card>

              <Card className="border-0 shadow-md">
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-purple-600" />
                    Phân bổ gói học
                  </CardTitle>
                  <CardDescription>Học viên theo gói</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-center mb-3">
                    <CustomDonutChart data={packageData} size={150} />
                  </div>
                  <div className="space-y-2">
                    {packageData.map((pkg) => (
                      <div key={`pkg-${pkg.name}`} className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <div className="w-2.5 h-2.5 rounded-full" style={{ background: pkg.color }} />
                          <span className="text-gray-600">{pkg.name}</span>
                        </div>
                        <span className="font-semibold text-gray-800">{pkg.value}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Weekly activity */}
            <Card className="border-0 shadow-md">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2">
                  <Gamepad2 className="h-5 w-5 text-blue-600" />
                  Hoạt động tuần này
                </CardTitle>
                <CardDescription>Phiên học, bài học hoàn thành và lượt chơi game</CardDescription>
              </CardHeader>
              <CardContent>
                <CustomBarChart
                  data={weeklyActivity as any}
                  series={[
                    { key: 'sessions', label: 'Phiên học', color: '#60a5fa' },
                    { key: 'lessons', label: 'Bài học', color: '#818cf8' },
                    { key: 'games', label: 'Chơi game', color: '#f472b6' },
                  ]}
                  height={220}
                />
              </CardContent>
            </Card>

            {/* Suggestion teaser */}
            <Card className="border-0 shadow-md border-l-4 border-l-yellow-400 bg-yellow-50">
              <CardContent className="p-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <Lightbulb className="h-6 w-6 text-yellow-600 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-800">Có 4 đề xuất tối ưu hóa đang chờ bạn xem xét</p>
                    <p className="text-sm text-gray-600">Tăng trưởng doanh thu, cải thiện retention và nội dung mới cho N3 Pro</p>
                  </div>
                </div>
                <Button onClick={() => setActiveTab('suggestions')} className="bg-yellow-500 hover:bg-yellow-600 text-white flex-shrink-0">
                  Xem ngay <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </CardContent>
            </Card>
          </div>
        )}

        {/* ── REVENUE TAB ── */}
        {activeTab === 'revenue' && (
          <div className="space-y-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Doanh thu tháng 3/25', value: formatVNDFull(33400000), sub: '+12.8% so tháng trước', icon: <DollarSign className="h-5 w-5 text-green-600" />, bg: 'bg-green-50', up: true },
                { label: 'Doanh thu tích lũy', value: formatVNDFull(totalRevenue), sub: 'Từ T8/2024 đến nay', icon: <TrendingUp className="h-5 w-5 text-blue-600" />, bg: 'bg-blue-50', up: true },
                { label: 'Trung bình/học viên', value: formatVNDFull(Math.round(currentRevenue / totalPaidUsers)), sub: 'ARPU tháng hiện tại', icon: <Star className="h-5 w-5 text-purple-600" />, bg: 'bg-purple-50', up: true },
                { label: 'Tỷ lệ chuyển đổi', value: `${Math.round((totalPaidUsers / 880) * 100)}%`, sub: 'Miễn phí → Trả phí', icon: <Target className="h-5 w-5 text-orange-600" />, bg: 'bg-orange-50', up: false },
              ].map((kpi, i) => (
                <Card key={`kpi-${i}`} className="border-0 shadow-md">
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between mb-3">
                      <div className={`w-9 h-9 ${kpi.bg} rounded-lg flex items-center justify-center`}>{kpi.icon}</div>
                      {kpi.up ? <ArrowUpRight className="h-4 w-4 text-green-500" /> : <AlertTriangle className="h-4 w-4 text-yellow-500" />}
                    </div>
                    <div className="text-xl font-bold text-gray-900 mb-0.5">{kpi.value}</div>
                    <p className="text-gray-500 text-xs">{kpi.label}</p>
                    <p className="text-gray-400 text-xs mt-0.5">{kpi.sub}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle>Biểu đồ doanh thu chi tiết</CardTitle>
                <CardDescription>Doanh thu theo tháng và số lượng học viên (8 tháng gần nhất)</CardDescription>
              </CardHeader>
              <CardContent>
                <CustomLineChart
                  data={revenueMonthly as any}
                  series={[
                    { key: 'revenue', label: 'Doanh thu', color: '#10b981', axis: 'left' },
                    { key: 'users', label: 'Tổng HV', color: '#6366f1', dashed: true, axis: 'right' },
                    { key: 'newUsers', label: 'HV mới', color: '#f59e0b', axis: 'right' },
                  ]}
                  height={260}
                  yFormatters={{
                    left: (v) => `${(v / 1000000).toFixed(0)}M`,
                    right: (v) => `${Math.round(v)}`,
                  }}
                />
              </CardContent>
            </Card>

            <div className="grid lg:grid-cols-2 gap-6">
              <Card className="border-0 shadow-md">
                <CardHeader>
                  <CardTitle>Doanh thu theo gói</CardTitle>
                  <CardDescription>Đóng góp của từng gói học tháng 3/2025</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { name: 'N3 Pro', revenue: 15400000, users: 55, color: '#c084fc' },
                    { name: 'N4-N5 Combo', revenue: 11400000, users: 95, color: '#818cf8' },
                    { name: 'N5 Basic', revenue: 6300000, users: 210, color: '#60a5fa' },
                    { name: 'Miễn phí', revenue: 300000, users: 520, color: '#94a3b8' },
                  ].map((pkg) => {
                    const pct = Math.round((pkg.revenue / currentRevenue) * 100);
                    return (
                      <div key={`revpkg-${pkg.name}`}>
                        <div className="flex items-center justify-between mb-1.5">
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full" style={{ background: pkg.color }} />
                            <span className="text-sm font-medium text-gray-800">{pkg.name}</span>
                            <span className="text-xs text-gray-500">({pkg.users} HV)</span>
                          </div>
                          <div className="text-right">
                            <span className="text-sm font-bold text-gray-900">{formatVNDFull(pkg.revenue)}</span>
                            <span className="text-xs text-gray-400 ml-2">{pct}%</span>
                          </div>
                        </div>
                        <div className="w-full bg-gray-100 rounded-full h-2">
                          <div className="h-2 rounded-full transition-all" style={{ width: `${pct}%`, background: pkg.color }} />
                        </div>
                      </div>
                    );
                  })}
                </CardContent>
              </Card>

              <Card className="border-0 shadow-md">
                <CardHeader>
                  <CardTitle>Phân bổ cấp độ học viên</CardTitle>
                  <CardDescription>Tỷ lệ học viên theo trình độ N5-N3</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-5 mt-2">
                    {topLevels.map((lv) => (
                      <div key={`lv-${lv.level}`}>
                        <div className="flex items-center justify-between mb-1.5">
                          <div className="flex items-center gap-2">
                            <Badge className="bg-indigo-100 text-indigo-700 font-bold">{lv.level}</Badge>
                            <span className="text-sm text-gray-600">{lv.learners} học viên</span>
                          </div>
                          <span className="text-sm font-semibold text-gray-800">{lv.pct}%</span>
                        </div>
                        <div className="w-full bg-gray-100 rounded-full h-3">
                          <div className="h-3 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500" style={{ width: `${lv.pct}%` }} />
                        </div>
                      </div>
                    ))}
                    <div className="bg-indigo-50 rounded-xl p-4 mt-4">
                      <p className="text-sm text-indigo-700 font-medium">💡 Nhận xét</p>
                      <p className="text-sm text-indigo-600 mt-1">
                        59% học viên vẫn đang ở N5 — đây là nhóm có tiềm năng upsell cao nhất sang gói N4-N5 Combo.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* ── USERS TAB ── */}
        {activeTab === 'users' && (
          <div className="space-y-6">
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: 'Tổng tài khoản', value: allUsers.length, icon: <Users className="h-4 w-4 text-blue-500" />, color: 'text-blue-600' },
                { label: 'Đang hoạt động', value: 3, icon: <UserCheck className="h-4 w-4 text-green-500" />, color: 'text-green-600' },
                { label: 'Báo cáo chờ xử lý', value: 2, icon: <AlertTriangle className="h-4 w-4 text-yellow-500" />, color: 'text-yellow-600' },
              ].map((s, i) => (
                <Card key={`ustat-${i}`} className="border-0 shadow-md">
                  <CardContent className="p-4 flex items-center gap-3">
                    <div className="w-9 h-9 bg-gray-100 rounded-lg flex items-center justify-center">{s.icon}</div>
                    <div>
                      <div className={`text-xl font-bold ${s.color}`}>{s.value}</div>
                      <div className="text-xs text-gray-500">{s.label}</div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle>Quản lý người dùng</CardTitle>
                <CardDescription>Danh sách tất cả tài khoản trong hệ thống</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Người dùng</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Vai trò</TableHead>
                      <TableHead>Trạng thái</TableHead>
                      <TableHead>Cấp độ</TableHead>
                      <TableHead>Hành động</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {allUsers.map((u) => {
                      const isCurrentUser = u.id === user?.id;
                      return (
                        <TableRow key={u.id}>
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <img src={u.avatar} alt={u.displayName} className="h-10 w-10 rounded-full" />
                              <div>
                                <p className="font-medium">
                                  {u.displayName}
                                  {isCurrentUser && <Badge className="ml-2 bg-purple-100 text-purple-800 text-xs">Bạn</Badge>}
                                </p>
                                <p className="text-sm text-gray-500">@{u.username}</p>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell className="text-sm text-gray-600">{u.email}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              {getRoleIcon(u.role)}
                              {getRoleBadge(u.role)}
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge className="bg-green-100 text-green-800">
                              <UserCheck className="h-3 w-3 mr-1" />Hoạt động
                            </Badge>
                          </TableCell>
                          <TableCell>
                            {u.level ? <Badge variant="outline">{u.level}</Badge> : <span className="text-gray-400">—</span>}
                          </TableCell>
                          <TableCell>
                            {isCurrentUser ? (
                              <span className="text-sm text-gray-400">Không thể tự chỉnh sửa</span>
                            ) : (
                              <div className="flex gap-2">
                                <Button size="sm" variant="outline"
                                  onClick={() => { setSelectedUser(u); setNewRole(u.role); setEditRoleDialogOpen(true); }}>
                                  Đổi vai trò
                                </Button>
                                <Button size="sm" variant="outline" className="text-red-600"
                                  onClick={() => { setSelectedUser(u); setBanReason(''); setBanDuration('permanent'); setBanDialogOpen(true); }}>
                                  <Ban className="h-4 w-4 mr-1" />Khóa
                                </Button>
                              </div>
                            )}
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle>Nhật ký hoạt động gần đây</CardTitle>
                <CardDescription>Các sự kiện trong hệ thống</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { user: 'Học viên Nguyễn Văn A', action: 'hoàn thành bài học Hiragana あ-row', time: '5 phút trước', type: 'success' },
                    { user: 'Người điều hành', action: 'xử lý 3 báo cáo vi phạm trong chat', time: '15 phút trước', type: 'warning' },
                    { user: 'Học viên Trần Thị B', action: 'đạt 500 điểm trong game Quiz Katakana', time: '30 phút trước', type: 'success' },
                    { user: 'Hệ thống', action: 'backup dữ liệu hoàn tất thành công', time: '1 giờ trước', type: 'info' },
                    { user: 'Học viên C', action: 'đăng ký tài khoản mới (gói N5 Basic)', time: '2 giờ trước', type: 'success' },
                  ].map((activity, index) => (
                    <div key={`act-${index}`} className="flex items-center gap-3 py-2.5 border-b last:border-0">
                      <div className={`w-2 h-2 rounded-full flex-shrink-0 ${
                        activity.type === 'success' ? 'bg-green-500' :
                        activity.type === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'
                      }`} />
                      <div className="flex-1">
                        <p className="text-sm">
                          <span className="font-medium">{activity.user}</span>
                          <span className="text-gray-600"> {activity.action}</span>
                        </p>
                        <p className="text-xs text-gray-400">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* ── SUGGESTIONS TAB ── */}
        {activeTab === 'suggestions' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 text-white">
              <div className="flex items-center gap-3 mb-2">
                <Lightbulb className="h-6 w-6 text-yellow-300" />
                <h2 className="text-xl font-bold">Đề xuất tối ưu hóa từ AI</h2>
              </div>
              <p className="text-indigo-100 text-sm">
                Dựa trên dữ liệu 8 tháng hoạt động, hệ thống đề xuất 4 hướng cải thiện để tăng doanh thu và trải nghiệm học viên.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              {suggestions.map((s, i) => (
                <Card key={`sug-${i}`} className={`border-0 shadow-md border-l-4 ${s.color}`}>
                  <CardContent className="p-5">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm flex-shrink-0">
                        {s.icon}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${s.tagColor}`}>{s.tag}</span>
                        </div>
                        <h3 className="font-semibold text-gray-900 mb-1.5">{s.title}</h3>
                        <p className="text-sm text-gray-600 leading-relaxed">{s.desc}</p>
                      </div>
                    </div>
                    <div className="mt-4 flex justify-end">
                      <Button size="sm" variant="outline" className="text-xs">
                        Xem chi tiết <ChevronRight className="h-3 w-3 ml-1" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle>Mục tiêu tháng 4/2025</CardTitle>
                <CardDescription>KPI theo dõi hiệu quả các đề xuất</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-3 gap-4">
                  {[
                    { label: 'Doanh thu mục tiêu', current: '33.4M', target: '38M', pct: 88, color: '#10b981' },
                    { label: 'Học viên trả phí mới', current: '90', target: '120', pct: 75, color: '#6366f1' },
                    { label: 'Tỷ lệ chuyển đổi', current: '41%', target: '50%', pct: 82, color: '#f59e0b' },
                  ].map((goal, i) => (
                    <div key={`goal-${i}`} className="bg-gray-50 rounded-xl p-4">
                      <p className="text-xs text-gray-500 mb-1">{goal.label}</p>
                      <div className="flex items-end gap-2 mb-2">
                        <span className="text-lg font-bold text-gray-900">{goal.current}</span>
                        <span className="text-xs text-gray-400 mb-0.5">/ {goal.target}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="h-2 rounded-full" style={{ width: `${goal.pct}%`, background: goal.color }} />
                      </div>
                      <p className="text-xs text-gray-400 mt-1">{goal.pct}% hoàn thành</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      {/* Edit Role Dialog */}
      <Dialog open={editRoleDialogOpen} onOpenChange={setEditRoleDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Chỉnh sửa vai trò</DialogTitle>
            <DialogDescription>Chọn vai trò mới cho người dùng {selectedUser?.displayName}.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label>Vai trò</Label>
              <Select value={newRole} onValueChange={setNewRole}>
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Chọn vai trò" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="learner">Learner</SelectItem>
                  <SelectItem value="moderator">Moderator</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditRoleDialogOpen(false)}>Hủy bỏ</Button>
            <Button onClick={() => setEditRoleDialogOpen(false)}>Lưu</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Ban Dialog */}
      <Dialog open={banDialogOpen} onOpenChange={setBanDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Khóa tài khoản</DialogTitle>
            <DialogDescription>Bạn có chắc chắn muốn khóa tài khoản của {selectedUser?.displayName}?</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label>Lý do</Label>
              <Textarea
                value={banReason}
                onChange={(e) => setBanReason(e.target.value)}
                placeholder="Nhập lý do khóa tài khoản..."
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label>Thời gian</Label>
              <Select value={banDuration} onValueChange={setBanDuration}>
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Chọn thời gian khóa" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1day">1 ngày</SelectItem>
                  <SelectItem value="1week">1 tuần</SelectItem>
                  <SelectItem value="1month">1 tháng</SelectItem>
                  <SelectItem value="permanent">Vĩnh viễn</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setBanDialogOpen(false)}>Hủy bỏ</Button>
            <Button className="bg-red-600 hover:bg-red-700" onClick={() => setBanDialogOpen(false)}>
              <Ban className="h-4 w-4 mr-2" /> Khóa tài khoản
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};