import { useState, useRef, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { ScrollArea } from '../components/ui/scroll-area';
import { Badge } from '../components/ui/badge';
import { Send, Users, MessageCircle, Flag, MoreVertical, Lock, ArrowRight } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../components/ui/dialog';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';

interface ChatMessage {
  id: string;
  userId: string;
  username: string;
  userRole: string;
  message: string;
  timestamp: Date;
  avatar: string;
}

interface ChatRoom {
  id: string;
  name: string;
  level?: string;          // required level to enter (N5/N4/N3)
  userCount: number;
  color: string;
  emoji: string;
}

const chatRooms: ChatRoom[] = [
  { id: '1', name: 'Phòng chung', userCount: 48, color: 'bg-gray-100 text-gray-700', emoji: '🌐' },
  { id: '2', name: 'N5 - Sơ cấp',    level: 'N5', userCount: 25, color: 'bg-emerald-100 text-emerald-800', emoji: '🟢' },
  { id: '3', name: 'N4 - Trung cấp', level: 'N4', userCount: 18, color: 'bg-blue-100 text-blue-800',    emoji: '🔵' },
  { id: '4', name: 'N3 - Nâng cao',  level: 'N3', userCount: 12, color: 'bg-purple-100 text-purple-800', emoji: '🟣' },
];

// ── access control ────────────────────────────────────────────────────────────
const LEVEL_ORDER: Record<string, number> = { N5: 1, N4: 2, N3: 3 };

function canEnterRoom(room: ChatRoom, userRole: string, userLevel?: string): boolean {
  if (userRole === 'admin' || userRole === 'moderator') return true;  // staff: all rooms
  if (!room.level) return true;                                        // Phòng chung: everyone
  if (!userLevel) return false;                                        // unranked: only common room
  return (LEVEL_ORDER[userLevel] ?? 0) >= (LEVEL_ORDER[room.level] ?? 0);
}

// ── mock messages per room ────────────────────────────────────────────────────
const ROOM_MESSAGES: Record<string, ChatMessage[]> = {
  '1': [
    { id: 'c1', userId: '3', username: 'Nguyễn Văn A', userRole: 'learner', message: 'Chào mọi người! みなさん、こんにちは！', timestamp: new Date(Date.now() - 600000), avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=learner' },
    { id: 'c2', userId: '4', username: 'Trần Thị B', userRole: 'learner', message: 'Hôm nay học gì rồi mọi người?', timestamp: new Date(Date.now() - 480000), avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=learner2' },
    { id: 'c3', userId: '2', username: 'Người điều hành', userRole: 'moderator', message: 'Chào các bạn! Hôm nay thảo luận về trợ từ は và が nhé!', timestamp: new Date(Date.now() - 300000), avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=moderator' },
    { id: 'c4', userId: '5', username: 'Học viên X', userRole: 'learner', message: 'MUA KHÓA HỌC TIẾNG NHẬT GIÁ RẺ TẠI EXAMPLE.COM!!!', timestamp: new Date(Date.now() - 120000), avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=spammer' },
  ],
  '2': [
    { id: 'n5a', userId: '3', username: 'Nguyễn Văn A', userRole: 'learner', message: 'Bạn nào học あ-row rồi? Tôi đang ôn luyện!', timestamp: new Date(Date.now() - 900000), avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=learner' },
    { id: 'n5b', userId: '6', username: 'Học viên C', userRole: 'learner', message: 'Tôi học xong か-row rồi! Khó quá 😅', timestamp: new Date(Date.now() - 600000), avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=learnerC' },
    { id: 'n5c', userId: '2', username: 'Người điều hành', userRole: 'moderator', message: 'Cố lên các bạn N5! Học Hiragana xong thì mọi thứ dễ hơn nhiều 💪', timestamp: new Date(Date.now() - 180000), avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=moderator' },
  ],
  '3': [
    { id: 'n4a', userId: '4', username: 'Trần Thị B', userRole: 'learner', message: '〜てもいいですか — Bạn có thể giải thích cách dùng không?', timestamp: new Date(Date.now() - 1200000), avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=learner2' },
    { id: 'n4b', userId: '7', username: 'Học viên D', userRole: 'learner', message: 'Đó là mẫu câu xin phép, ví dụ: 「入ってもいいですか」— Tôi vào được không?', timestamp: new Date(Date.now() - 600000), avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=learnerD' },
  ],
  '4': [
    { id: 'n3a', userId: '4', username: 'Trần Thị B', userRole: 'learner', message: '「やむを得ない」— rất hay! Câu này mình gặp trong bài đọc N3 hôm qua', timestamp: new Date(Date.now() - 3600000), avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=learner2' },
    { id: 'n3b', userId: '8', username: 'Học viên E', userRole: 'learner', message: 'Cùng ôn 〜ざるを得ない nào, khó nhớ quá!', timestamp: new Date(Date.now() - 1800000), avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=learnerE' },
  ],
};

// ── component ─────────────────────────────────────────────────────────────────
export const ChatPage = () => {
  const { user } = useAuth();
  const [messages, setMessages] = useState<ChatMessage[]>(ROOM_MESSAGES['1']);
  const [inputMessage, setInputMessage] = useState('');
  const [selectedRoom, setSelectedRoom] = useState(chatRooms[0]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Report dialog
  const [reportDialogOpen, setReportDialogOpen] = useState(false);
  const [reportingMessage, setReportingMessage] = useState<ChatMessage | null>(null);
  const [reportReason, setReportReason] = useState('');
  const [reportDetails, setReportDetails] = useState('');

  // Locked room popup
  const [lockedRoom, setLockedRoom] = useState<ChatRoom | null>(null);

  useEffect(() => {
    setMessages(ROOM_MESSAGES[selectedRoom.id] ?? []);
  }, [selectedRoom]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // ── handlers ──────────────────────────────────────────────────────────────

  const handleRoomClick = (room: ChatRoom) => {
    const accessible = canEnterRoom(room, user?.role ?? 'learner', user?.level);
    if (!accessible) {
      setLockedRoom(room);
      return;
    }
    setSelectedRoom(room);
  };

  const handleSendMessage = () => {
    if (!inputMessage.trim() || !user) return;
    const newMsg: ChatMessage = {
      id: Date.now().toString(),
      userId: user.id,
      username: user.displayName,
      userRole: user.role,
      message: inputMessage,
      timestamp: new Date(),
      avatar: user.avatar || ''
    };
    setMessages(prev => [...prev, newMsg]);
    setInputMessage('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleOpenReport = (msg: ChatMessage) => {
    setReportingMessage(msg);
    setReportDialogOpen(true);
    setReportReason('');
    setReportDetails('');
  };

  const handleSubmitReport = () => {
    if (!reportReason || !reportingMessage) return;
    toast.success(`Đã gửi báo cáo về tin nhắn của ${reportingMessage.username}. Moderator sẽ xem xét.`);
    setReportDialogOpen(false);
    setReportingMessage(null);
  };

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'admin':     return 'bg-red-100 text-red-800';
      case 'moderator': return 'bg-orange-100 text-orange-800';
      default:          return 'bg-blue-100 text-blue-800';
    }
  };

  const getRoleLabel = (role: string) => {
    switch (role) {
      case 'admin':     return 'Admin';
      case 'moderator': return 'Mod';
      default:          return 'Học viên';
    }
  };

  // Level order for locked popup
  const lockedLevelLabel: Record<string, string> = {
    N4: 'N4 — Trung cấp',
    N3: 'N3 — Nâng cao',
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-1">Chat</h1>
          <p className="text-gray-600">Trò chuyện với các học viên khác</p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {/* ── Sidebar ── */}
          <Card className="md:col-span-1 h-fit">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Users className="h-5 w-5" />
                Phòng chat
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 p-3">
              {chatRooms.map((room) => {
                const accessible = canEnterRoom(room, user?.role ?? 'learner', user?.level);
                const isActive = selectedRoom.id === room.id;

                return (
                  <button
                    key={room.id}
                    onClick={() => handleRoomClick(room)}
                    className={`w-full p-3 rounded-xl text-left transition-all ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-md'
                        : accessible
                          ? 'bg-gray-50 hover:bg-gray-100 text-gray-800'
                          : 'bg-gray-50 text-gray-400 cursor-pointer hover:bg-red-50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-1.5">
                        <span className="text-base">{room.emoji}</span>
                        <span className="font-medium text-sm">{room.name}</span>
                      </div>
                      {!accessible && <Lock className="h-3.5 w-3.5 text-gray-400" />}
                      {room.level && accessible && (
                        <Badge variant="outline" className={`text-xs px-1.5 py-0 ${isActive ? 'border-white/40 text-white' : ''}`}>
                          {room.level}
                        </Badge>
                      )}
                    </div>
                    <div className={`flex items-center gap-1 text-xs ${isActive ? 'text-white/70' : 'text-gray-500'}`}>
                      <div className={`w-1.5 h-1.5 rounded-full ${accessible ? 'bg-green-400' : 'bg-gray-300'}`} />
                      <span>{room.userCount} người online</span>
                    </div>
                    {!accessible && (
                      <p className="text-xs text-red-400 mt-1">🔒 Cần cấp {room.level}</p>
                    )}
                  </button>
                );
              })}

              {/* Level info */}
              {user?.role === 'learner' && (
                <div className="mt-3 p-3 bg-blue-50 rounded-xl text-xs text-blue-800 border border-blue-100">
                  <p className="font-medium mb-1">Cấp độ của bạn: <strong>{user.level ?? 'Chưa xếp loại'}</strong></p>
                  <p className="text-blue-600">Phòng cao hơn cấp độ sẽ bị khóa 🔒</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* ── Chat Area ── */}
          <Card className="md:col-span-3">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="h-5 w-5" />
                  <span>{selectedRoom.emoji} {selectedRoom.name}</span>
                </CardTitle>
                <Badge variant="outline">{selectedRoom.userCount} người online</Badge>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              {/* Messages */}
              <ScrollArea className="h-[500px] px-6 py-4">
                <div className="space-y-4">
                  <AnimatePresence>
                    {messages.map((msg) => (
                      <motion.div
                        key={msg.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2 }}
                        className={`flex gap-3 group ${msg.userId === user?.id ? 'flex-row-reverse' : ''}`}
                      >
                        <img
                          src={msg.avatar}
                          alt={msg.username}
                          className="h-10 w-10 rounded-full flex-shrink-0 bg-gray-100"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(msg.username)}&background=6366f1&color=fff&size=40`;
                          }}
                        />
                        <div className={`flex-1 ${msg.userId === user?.id ? 'text-right' : ''}`}>
                          <div className={`flex items-center gap-2 mb-1 ${msg.userId === user?.id ? 'justify-end' : ''}`}>
                            {msg.userId !== user?.id && (
                              <>
                                <span className="font-medium text-sm text-gray-800">{msg.username}</span>
                                <Badge className={`text-xs ${getRoleBadge(msg.userRole)}`}>
                                  {getRoleLabel(msg.userRole)}
                                </Badge>
                              </>
                            )}
                            <span className="text-xs text-gray-400">
                              {msg.timestamp.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                          <div className={`flex items-start gap-2 ${msg.userId === user?.id ? 'justify-end' : ''}`}>
                            <div
                              className={`inline-block px-4 py-2 rounded-2xl text-sm max-w-xs break-words ${
                                msg.userId === user?.id
                                  ? 'bg-blue-600 text-white rounded-tr-sm'
                                  : 'bg-gray-100 text-gray-900 rounded-tl-sm'
                              }`}
                            >
                              {msg.message}
                            </div>
                            {msg.userId !== user?.id && user?.role === 'learner' && (
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <MoreVertical className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="start">
                                  <DropdownMenuItem onClick={() => handleOpenReport(msg)} className="text-red-600 cursor-pointer">
                                    <Flag className="h-4 w-4 mr-2" />
                                    Báo cáo tin nhắn
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                  <div ref={messagesEndRef} />
                </div>
              </ScrollArea>

              {/* Input */}
              <div className="p-4 border-t bg-white">
                <div className="flex gap-2">
                  <Input
                    placeholder={`Nhập tin nhắn vào ${selectedRoom.name}...`}
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyDown={handleKeyPress}
                    className="flex-1"
                  />
                  <Button onClick={handleSendMessage} disabled={!inputMessage.trim()} className="bg-blue-600 hover:bg-blue-700">
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-xs text-gray-400 mt-1.5">Enter gửi · Shift+Enter xuống dòng</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* ── Locked Room Popup ── */}
      <Dialog open={!!lockedRoom} onOpenChange={() => setLockedRoom(null)}>
        <DialogContent className="sm:max-w-sm text-center">
          <DialogHeader>
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Lock className="h-8 w-8 text-gray-400" />
            </div>
            <DialogTitle className="text-xl">
              Phòng {lockedRoom?.name} bị khóa 🔒
            </DialogTitle>
            <DialogDescription className="text-base mt-2">
              Bạn chưa đủ cấp độ để vào phòng này.
            </DialogDescription>
          </DialogHeader>

          <div className="py-2">
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-800">
              <p className="font-semibold mb-1">Yêu cầu cấp độ:</p>
              <p className="text-2xl font-black text-amber-600">{lockedRoom?.level}</p>
              <p className="text-xs mt-1 text-amber-700">
                {lockedLevelLabel[lockedRoom?.level ?? ''] ?? lockedRoom?.level}
              </p>
            </div>

            <div className="mt-4 text-sm text-gray-600 space-y-1">
              <p>Cấp độ hiện tại của bạn: <strong className="text-blue-600">{user?.level ?? 'Chưa xếp loại'}</strong></p>
              <p className="text-xs text-gray-400">
                Tiếp tục học tập và tích lũy XP để được Moderator xem xét nâng cấp lên {lockedRoom?.level}
              </p>
            </div>
          </div>

          <DialogFooter className="flex gap-2 sm:flex-row">
            <Button variant="outline" onClick={() => setLockedRoom(null)} className="flex-1">
              Đóng
            </Button>
            <Button
              onClick={() => setLockedRoom(null)}
              className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              asChild
            >
              <a href="/app/learning">
                Tiếp tục học
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ── Report Dialog ── */}
      <Dialog open={reportDialogOpen} onOpenChange={setReportDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Báo cáo tin nhắn</DialogTitle>
            <DialogDescription>
              Hãy cho chúng tôi biết lý do bạn muốn báo cáo tin nhắn này.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="reason">Lý do báo cáo</Label>
              <Select value={reportReason} onValueChange={setReportReason}>
                <SelectTrigger>
                  <SelectValue placeholder="Chọn lý do" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="spam">Spam</SelectItem>
                  <SelectItem value="abusive">Ngôn từ xúc phạm</SelectItem>
                  <SelectItem value="offensive">Ngôn từ gây khó chịu</SelectItem>
                  <SelectItem value="other">Khác</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="details">Chi tiết báo cáo</Label>
              <Textarea
                id="details"
                value={reportDetails}
                onChange={(e) => setReportDetails(e.target.value)}
                placeholder="Nhập thêm thông tin nếu cần"
                className="h-20"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setReportDialogOpen(false)}>Hủy bỏ</Button>
            <Button onClick={handleSubmitReport} disabled={!reportReason}>Gửi báo cáo</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};
