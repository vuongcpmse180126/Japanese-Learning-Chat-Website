import { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../components/ui/table';
import {
  MessageSquare,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Users,
  TrendingUp,
  Flag,
  Ban,
  GraduationCap,
  ChevronDown,
  RotateCcw,
  Loader2
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel
} from '../../components/ui/dropdown-menu';
import { toast } from 'sonner';
import { mockAuthAPI, User } from '../../services/mockAuth';

interface Report {
  id: string;
  reportedUser: string;
  reportedBy: string;
  reason: string;
  room: string;
  message: string;
  timestamp: Date;
  status: 'pending' | 'resolved' | 'dismissed';
}

interface ChatStats {
  room: string;
  activeUsers: number;
  messagesCount: number;
  lastActivity: string;
}

const LEVEL_STYLE: Record<string, { badge: string; dot: string; label: string }> = {
  N5: { badge: 'bg-emerald-100 text-emerald-700 border-emerald-200', dot: 'bg-emerald-500', label: 'N5 Sơ cấp' },
  N4: { badge: 'bg-blue-100 text-blue-700 border-blue-200', dot: 'bg-blue-500', label: 'N4 Trung cấp' },
  N3: { badge: 'bg-purple-100 text-purple-700 border-purple-200', dot: 'bg-purple-500', label: 'N3 Nâng cao' },
  unranked: { badge: 'bg-gray-100 text-gray-500 border-gray-200', dot: 'bg-gray-400', label: 'Chưa xếp loại' }
};

export const ModeratorDashboard = () => {
  const { user } = useAuth();

  const [reports, setReports] = useState<Report[]>([
    {
      id: '1',
      reportedUser: 'user_xyz',
      reportedBy: 'Học viên A',
      reason: 'Spam',
      room: 'N5 - Sơ cấp',
      message: 'Mua khóa học giá rẻ tại...',
      timestamp: new Date(Date.now() - 1000 * 60 * 5),
      status: 'pending'
    },
    {
      id: '2',
      reportedUser: 'user_abc',
      reportedBy: 'Học viên B',
      reason: 'Ngôn từ không phù hợp',
      room: 'Phòng chung',
      message: 'Nội dung vi phạm quy định...',
      timestamp: new Date(Date.now() - 1000 * 60 * 15),
      status: 'pending'
    }
  ]);

  const [chatStats] = useState<ChatStats[]>([
    { room: 'N5 - Sơ cấp', activeUsers: 12, messagesCount: 156, lastActivity: '2 phút trước' },
    { room: 'N4 - Trung cấp', activeUsers: 8, messagesCount: 89, lastActivity: '5 phút trước' },
    { room: 'N3 - Nâng cao', activeUsers: 5, messagesCount: 45, lastActivity: '10 phút trước' },
    { room: 'Phòng chung', activeUsers: 20, messagesCount: 234, lastActivity: '1 phút trước' }
  ]);

  // Learner management state
  const [learners, setLearners] = useState<User[]>([]);
  const [learnersLoading, setLearnersLoading] = useState(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const stats = {
    pendingReports: reports.filter(r => r.status === 'pending').length,
    resolvedToday: 8,
    activeChats: 4,
    totalUsers: 45
  };

  // ── Load learners ──
  const loadLearners = async () => {
    setLearnersLoading(true);
    try {
      const data = await mockAuthAPI.getAllLearners();
      setLearners(data);
    } catch {
      toast.error('Không thể tải danh sách học viên');
    } finally {
      setLearnersLoading(false);
    }
  };

  useEffect(() => {
    loadLearners();
  }, []);

  // ── Handlers: Reports ──
  const handleWarnUser = (reportId: string, userId: string) => {
    setReports(prev => prev.map(r => r.id === reportId ? { ...r, status: 'resolved' as const } : r));
    toast.success(`Đã gửi cảnh báo đến ${userId}!`);
  };

  const handleRecommendBan = (reportId: string, userId: string) => {
    setReports(prev => prev.map(r => r.id === reportId ? { ...r, status: 'resolved' as const } : r));
    toast.success(`Đã gửi đề xuất khóa tài khoản ${userId} đến Admin!`);
  };

  const handleDismissReport = (reportId: string) => {
    setReports(prev => prev.map(r => r.id === reportId ? { ...r, status: 'dismissed' as const } : r));
    toast.info('Đã bỏ qua báo cáo.');
  };

  // ── Handlers: Learner level management ──
  const handleChangeLevel = async (learnerId: string, newLevel: string, learnerName: string) => {
    setUpdatingId(learnerId);
    try {
      await mockAuthAPI.updateLearnerLevel(learnerId, newLevel);
      setLearners(prev => prev.map(l => l.id === learnerId ? { ...l, level: newLevel } : l));
      toast.success(`Đã chuyển ${learnerName} lên cấp độ ${newLevel} ✓`);
    } catch {
      toast.error('Cập nhật thất bại. Vui lòng thử lại.');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleResetTest = async (learnerId: string, learnerName: string) => {
    setUpdatingId(learnerId);
    try {
      await mockAuthAPI.resetPlacementTest(learnerId);
      setLearners(prev => prev.map(l => l.id === learnerId ? { ...l, level: undefined } : l));
      toast.success(`Đã reset bài test xếp loại của ${learnerName}`);
    } catch {
      toast.error('Reset thất bại. Vui lòng thử lại.');
    } finally {
      setUpdatingId(null);
    }
  };

  const getLevelStyle = (level?: string) =>
    LEVEL_STYLE[level ?? 'unranked'] ?? LEVEL_STYLE['unranked'];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Moderator Dashboard</h1>
          <p className="text-gray-600">Chào mừng, {user?.displayName}</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Báo cáo chờ xử lý</CardTitle>
              <AlertTriangle className="h-4 w-4 text-yellow-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">{stats.pendingReports}</div>
              <p className="text-xs text-gray-500">Cần xem xét</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Đã xử lý hôm nay</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{stats.resolvedToday}</div>
              <p className="text-xs text-gray-500">Báo cáo</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Phòng chat hoạt động</CardTitle>
              <MessageSquare className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{stats.activeChats}</div>
              <p className="text-xs text-gray-500">Đang online</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Học viên đang quản lý</CardTitle>
              <Users className="h-4 w-4 text-purple-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">{learners.length}</div>
              <p className="text-xs text-gray-500">Học viên</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="reports" className="space-y-6">
          <TabsList>
            <TabsTrigger value="reports" className="flex items-center gap-2">
              <Flag className="h-4 w-4" />
              Báo cáo vi phạm
              {stats.pendingReports > 0 && (
                <Badge className="bg-yellow-500 text-white ml-1">
                  {stats.pendingReports}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="learners" className="flex items-center gap-2">
              <GraduationCap className="h-4 w-4" />
              Quản lý học viên
              <Badge variant="outline" className="ml-1">{learners.length}</Badge>
            </TabsTrigger>
            <TabsTrigger value="chat-stats" className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4" />
              Thống kê Chat
            </TabsTrigger>
          </TabsList>

          {/* ── Reports Tab ── */}
          <TabsContent value="reports">
            <Card>
              <CardHeader>
                <CardTitle>Báo cáo vi phạm từ người dùng</CardTitle>
                <CardDescription>
                  Xem xét và xử lý các báo cáo về spam, ngôn từ không phù hợp
                </CardDescription>
              </CardHeader>
              <CardContent>
                {reports.filter(r => r.status === 'pending').length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <CheckCircle className="h-12 w-12 mx-auto mb-2 text-green-500" />
                    <p>Không có báo cáo nào cần xử lý</p>
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Người bị báo cáo</TableHead>
                        <TableHead>Lý do</TableHead>
                        <TableHead>Nội dung</TableHead>
                        <TableHead>Phòng</TableHead>
                        <TableHead>Thời gian</TableHead>
                        <TableHead>Hành động</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {reports
                        .filter(r => r.status === 'pending')
                        .map((report) => (
                          <TableRow key={report.id}>
                            <TableCell>
                              <div>
                                <p className="font-medium">{report.reportedUser}</p>
                                <p className="text-xs text-gray-500">Báo cáo bởi: {report.reportedBy}</p>
                              </div>
                            </TableCell>
                            <TableCell>
                              <Badge variant="outline" className="bg-red-50 text-red-700">
                                {report.reason}
                              </Badge>
                            </TableCell>
                            <TableCell className="max-w-xs truncate">{report.message}</TableCell>
                            <TableCell>
                              <Badge variant="outline">{report.room}</Badge>
                            </TableCell>
                            <TableCell className="text-sm text-gray-500">
                              {report.timestamp.toLocaleTimeString('vi-VN')}
                            </TableCell>
                            <TableCell>
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button size="sm" variant="outline">
                                    Hành động
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end" className="w-56">
                                  <DropdownMenuLabel>Xử lý báo cáo</DropdownMenuLabel>
                                  <DropdownMenuSeparator />
                                  <DropdownMenuItem
                                    onClick={() => handleWarnUser(report.id, report.reportedUser)}
                                    className="cursor-pointer"
                                  >
                                    <AlertTriangle className="h-4 w-4 mr-2 text-yellow-600" />
                                    <div>
                                      <p className="font-medium">Cảnh báo người dùng</p>
                                      <p className="text-xs text-gray-500">Gửi cảnh báo, lưu vào hồ sơ</p>
                                    </div>
                                  </DropdownMenuItem>
                                  <DropdownMenuItem
                                    onClick={() => handleRecommendBan(report.id, report.reportedUser)}
                                    className="cursor-pointer"
                                  >
                                    <Ban className="h-4 w-4 mr-2 text-red-600" />
                                    <div>
                                      <p className="font-medium">Đề xuất khóa tài khoản</p>
                                      <p className="text-xs text-gray-500">Gửi yêu cầu đến Admin</p>
                                    </div>
                                  </DropdownMenuItem>
                                  <DropdownMenuSeparator />
                                  <DropdownMenuItem
                                    onClick={() => handleDismissReport(report.id)}
                                    className="cursor-pointer"
                                  >
                                    <XCircle className="h-4 w-4 mr-2 text-gray-600" />
                                    <div>
                                      <p className="font-medium">Bỏ qua</p>
                                      <p className="text-xs text-gray-500">Báo cáo không có căn cứ</p>
                                    </div>
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </TableCell>
                          </TableRow>
                        ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* ── Learner Management Tab ── */}
          <TabsContent value="learners">
            <Card>
              <CardHeader className="flex flex-row items-start justify-between">
                <div>
                  <CardTitle>Quản lý học viên</CardTitle>
                  <CardDescription>
                    Xem và điều chỉnh cấp độ N5 / N4 / N3 của từng học viên
                  </CardDescription>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={loadLearners}
                  disabled={learnersLoading}
                  className="flex items-center gap-2"
                >
                  {learnersLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <RotateCcw className="h-4 w-4" />
                  )}
                  Làm mới
                </Button>
              </CardHeader>
              <CardContent>
                {learnersLoading ? (
                  <div className="flex items-center justify-center py-12 text-gray-500">
                    <Loader2 className="h-6 w-6 animate-spin mr-3" />
                    Đang tải danh sách học viên...
                  </div>
                ) : learners.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <Users className="h-12 w-12 mx-auto mb-2 text-gray-400" />
                    <p>Chưa có học viên nào</p>
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Học viên</TableHead>
                        <TableHead>Tên đăng nhập</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Cấp độ hiện tại</TableHead>
                        <TableHead>Ngày tham gia</TableHead>
                        <TableHead className="text-right">Điều chỉnh cấp độ</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {learners.map((learner) => {
                        const ls = getLevelStyle(learner.level);
                        const isUpdating = updatingId === learner.id;

                        return (
                          <TableRow key={learner.id}>
                            {/* Avatar + Name */}
                            <TableCell>
                              <div className="flex items-center gap-3">
                                <img
                                  src={learner.avatar}
                                  alt={learner.displayName}
                                  className="w-9 h-9 rounded-full bg-gray-100"
                                  onError={(e) => {
                                    (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(learner.displayName)}&background=6366f1&color=fff`;
                                  }}
                                />
                                <div>
                                  <p className="font-medium text-gray-900">{learner.displayName}</p>
                                  <p className="text-xs text-gray-500">ID: {learner.id.slice(0, 12)}…</p>
                                </div>
                              </div>
                            </TableCell>

                            {/* Username */}
                            <TableCell>
                              <span className="font-mono text-sm text-gray-700">{learner.username}</span>
                            </TableCell>

                            {/* Email */}
                            <TableCell className="text-sm text-gray-600">{learner.email}</TableCell>

                            {/* Level badge */}
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <div className={`w-2 h-2 rounded-full ${ls.dot}`} />
                                <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${ls.badge}`}>
                                  {ls.label}
                                </span>
                              </div>
                            </TableCell>

                            {/* Joined date */}
                            <TableCell className="text-sm text-gray-500">
                              {learner.joinedAt ?? '—'}
                            </TableCell>

                            {/* Actions */}
                            <TableCell className="text-right">
                              {isUpdating ? (
                                <div className="flex items-center justify-end gap-2 text-gray-500">
                                  <Loader2 className="h-4 w-4 animate-spin" />
                                  <span className="text-xs">Đang cập nhật...</span>
                                </div>
                              ) : (
                                <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                    <Button size="sm" variant="outline" className="flex items-center gap-1">
                                      <GraduationCap className="h-3.5 w-3.5" />
                                      Chỉnh cấp độ
                                      <ChevronDown className="h-3.5 w-3.5" />
                                    </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent align="end" className="w-52">
                                    <DropdownMenuLabel className="text-xs text-gray-500">
                                      Chuyển cấp độ sang
                                    </DropdownMenuLabel>
                                    <DropdownMenuSeparator />

                                    {/* N5 */}
                                    <DropdownMenuItem
                                      onClick={() => handleChangeLevel(learner.id, 'N5', learner.displayName)}
                                      disabled={learner.level === 'N5'}
                                      className="cursor-pointer"
                                    >
                                      <div className="w-2 h-2 rounded-full bg-emerald-500 mr-2 flex-shrink-0" />
                                      <div>
                                        <p className="font-medium">N5 — Sơ cấp</p>
                                        <p className="text-xs text-gray-400">Từ vựng & Hiragana cơ bản</p>
                                      </div>
                                      {learner.level === 'N5' && (
                                        <CheckCircle className="h-4 w-4 ml-auto text-emerald-500" />
                                      )}
                                    </DropdownMenuItem>

                                    {/* N4 */}
                                    <DropdownMenuItem
                                      onClick={() => handleChangeLevel(learner.id, 'N4', learner.displayName)}
                                      disabled={learner.level === 'N4'}
                                      className="cursor-pointer"
                                    >
                                      <div className="w-2 h-2 rounded-full bg-blue-500 mr-2 flex-shrink-0" />
                                      <div>
                                        <p className="font-medium">N4 — Trung cấp</p>
                                        <p className="text-xs text-gray-400">Từ vựng & ngữ pháp mở rộng</p>
                                      </div>
                                      {learner.level === 'N4' && (
                                        <CheckCircle className="h-4 w-4 ml-auto text-blue-500" />
                                      )}
                                    </DropdownMenuItem>

                                    {/* N3 */}
                                    <DropdownMenuItem
                                      onClick={() => handleChangeLevel(learner.id, 'N3', learner.displayName)}
                                      disabled={learner.level === 'N3'}
                                      className="cursor-pointer"
                                    >
                                      <div className="w-2 h-2 rounded-full bg-purple-500 mr-2 flex-shrink-0" />
                                      <div>
                                        <p className="font-medium">N3 — Nâng cao</p>
                                        <p className="text-xs text-gray-400">Kanji & giao tiếp phức tạp</p>
                                      </div>
                                      {learner.level === 'N3' && (
                                        <CheckCircle className="h-4 w-4 ml-auto text-purple-500" />
                                      )}
                                    </DropdownMenuItem>

                                    <DropdownMenuSeparator />

                                    {/* Reset test */}
                                    <DropdownMenuItem
                                      onClick={() => handleResetTest(learner.id, learner.displayName)}
                                      className="cursor-pointer text-orange-600 focus:text-orange-700"
                                    >
                                      <RotateCcw className="h-4 w-4 mr-2" />
                                      <div>
                                        <p className="font-medium">Reset bài test xếp loại</p>
                                        <p className="text-xs text-gray-400">Học viên làm lại bài test</p>
                                      </div>
                                    </DropdownMenuItem>
                                  </DropdownMenuContent>
                                </DropdownMenu>
                              )}
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                )}

                {/* Legend */}
                {!learnersLoading && learners.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-3 pt-4 border-t">
                    <span className="text-xs text-gray-500 font-medium">Cấp độ:</span>
                    {Object.entries(LEVEL_STYLE).map(([key, val]) => (
                      <div key={key} className="flex items-center gap-1.5 text-xs text-gray-600">
                        <div className={`w-2 h-2 rounded-full ${val.dot}`} />
                        {val.label}
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* ── Chat Stats Tab ── */}
          <TabsContent value="chat-stats">
            <Card>
              <CardHeader>
                <CardTitle>Thống kê hoạt động Chat</CardTitle>
                <CardDescription>Theo dõi hoạt động của các phòng chat</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Phòng chat</TableHead>
                      <TableHead>Người dùng online</TableHead>
                      <TableHead>Số tin nhắn</TableHead>
                      <TableHead>Hoạt động gần nhất</TableHead>
                      <TableHead>Trạng thái</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {chatStats.map((stat, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{stat.room}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Users className="h-4 w-4 text-green-500" />
                            <span className="font-semibold">{stat.activeUsers}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <MessageSquare className="h-4 w-4 text-blue-500" />
                            <span>{stat.messagesCount} tin nhắn</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-sm text-gray-500">{stat.lastActivity}</TableCell>
                        <TableCell>
                          <Badge className="bg-green-100 text-green-800">
                            <TrendingUp className="h-3 w-3 mr-1" />
                            Hoạt động tốt
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Recent Activity */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Hoạt động quản lý gần đây</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { action: 'Đã cảnh báo user_xyz về spam', time: '10 phút trước', type: 'warning' },
                { action: 'Đã đề xuất Admin khóa tài khoản user_abc', time: '25 phút trước', type: 'recommend-ban' },
                { action: 'Đã chuyển Nguyễn Văn C từ N5 lên N4', time: '45 phút trước', type: 'level-change' },
                { action: 'Đã bỏ qua báo cáo không có căn cứ', time: '1 giờ trước', type: 'dismissed' },
                { action: 'Đã reset bài test xếp loại cho học viên mới', time: '2 giờ trước', type: 'reset' },
              ].map((activity, index) => (
                <div key={index} className="flex items-center justify-between py-2 border-b last:border-0">
                  <div className="flex items-center gap-2">
                    {activity.type === 'warning' && <AlertTriangle className="h-4 w-4 text-yellow-500" />}
                    {activity.type === 'recommend-ban' && <Ban className="h-4 w-4 text-red-500" />}
                    {activity.type === 'dismissed' && <XCircle className="h-4 w-4 text-gray-500" />}
                    {activity.type === 'level-change' && <GraduationCap className="h-4 w-4 text-blue-500" />}
                    {activity.type === 'reset' && <RotateCcw className="h-4 w-4 text-orange-500" />}
                    <p className="text-sm">{activity.action}</p>
                  </div>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
