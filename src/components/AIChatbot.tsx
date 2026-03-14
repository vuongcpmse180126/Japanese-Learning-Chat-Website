import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, Bot, ChevronDown, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const suggestedQuestions = [
  'Hiragana là gì?',
  'Cách học Kanji N5?',
  'Sự khác biệt は và が?',
  'Lộ trình học N3?',
];

const botResponses: Record<string, string> = {
  default:
    'Xin chào! Tôi là trợ lý AI của YumeGo-ji 🌸 Tôi có thể giúp bạn giải đáp câu hỏi về tiếng Nhật từ N5 đến N3. Hãy hỏi tôi bất cứ điều gì!',
  hiragana:
    'Hiragana (ひらがな) là bảng chữ cái cơ bản nhất của tiếng Nhật, gồm 46 ký tự cơ bản. Đây là bước đầu tiên bạn cần học! Trong YumeGo-ji, bạn có thể học từng hàng chữ một tại mục Học tập → Hiragana 📚',
  katakana:
    'Katakana (カタカナ) cũng có 46 ký tự, thường dùng để viết từ ngoại lai (tiếng Anh, v.v.). Ví dụ: コーヒー (cà phê), テレビ (tivi). Bạn có thể luyện tập qua game "Quiz Katakana & Hiragana" nhé! 🎮',
  kanji:
    'Kanji N5 gồm 103 chữ Hán cơ bản. Cách học hiệu quả:\n1. Học theo chủ đề (số, ngày tháng, thiên nhiên)\n2. Viết đi viết lại nhiều lần\n3. Luyện qua Memory Game Kanji trên YumeGo-ji\n4. Đọc ví dụ trong câu văn thực tế ✨',
  'ha ga':
    'は (wa) vs が (ga) - Sự khác biệt:\n• は là trợ từ chủ đề, nhấn mạnh thông tin sau nó\n• が là trợ từ chủ ngữ, nhấn mạnh chủ ngữ\nVí dụ:\n• 私はAです = Tôi (thì) là A\n• 私がAです = Chính tôi là A\nThực ra cần ngữ cảnh để hiểu rõ hơn nhé! 💡',
  n5: 'Lộ trình N5 trên YumeGo-ji:\n✅ Hiragana (46 ký tự)\n✅ Katakana (46 ký tự)\n📖 Kanji N5 (103 chữ)\n📖 Từ vựng ~800 từ\n📖 Ngữ pháp cơ bản\nThời gian ước tính: 3-6 tháng học đều đặn mỗi ngày 🎯',
  n4: 'Lộ trình N4 sau khi đã có N5:\n📖 Kanji N4 (~166 chữ thêm)\n📖 Từ vựng ~1500 từ\n📖 Ngữ pháp trung cấp\nBạn cần nắm chắc N5 trước nhé! Hãy luyện tập trong phòng chat N4 💪',
  n3: 'Lộ trình N3 - Mục tiêu cao nhất của YumeGo-ji:\n📖 Kanji N3 (~367 chữ thêm)\n📖 Từ vựng ~3000 từ\n📖 Ngữ pháp nâng cao\n💬 Tham gia phòng chat N3 để thực hành giao tiếp\nĐây là mức độ đọc hiểu báo tiếng Nhật cơ bản! 🌟',
  game: 'YumeGo-ji có 4 mini-game thú vị:\n🎯 Ghép chữ Hiragana & Katakana\n❓ Quiz Katakana & Hiragana\n🃏 Memory Game Kanji\n⚡ Đua tốc độ từ vựng\nMỗi game giúp bạn kiếm XP và leo bảng xếp hạng! 🏆',
  chat: 'YumeGo-ji có 4 phòng chat:\n💬 Phòng chung - Cho tất cả mọi người\n🔵 N5 Sơ cấp - Dành cho người mới\n🟡 N4 Trung cấp - Phát triển kỹ năng\n🟠 N3 Nâng cao - Luyện giao tiếp tự tin\nBạn cũng có thể báo cáo tin nhắn vi phạm để giữ cộng đồng lành mạnh! 🛡️',
};

function getBotReply(userMessage: string): string {
  const msg = userMessage.toLowerCase();
  if (msg.includes('hiragana') && !msg.includes('katakana')) return botResponses.hiragana;
  if (msg.includes('katakana') && !msg.includes('hiragana')) return botResponses.katakana;
  if (msg.includes('katakana') && msg.includes('hiragana')) return botResponses.katakana;
  if (msg.includes('kanji')) return botResponses.kanji;
  if (msg.includes('は') || msg.includes('が') || msg.includes('wa') || msg.includes('ga') || msg.includes('khác biệt')) return botResponses['ha ga'];
  if (msg.includes('n5') || msg.includes('n 5')) return botResponses.n5;
  if (msg.includes('n4') || msg.includes('n 4')) return botResponses.n4;
  if (msg.includes('n3') || msg.includes('n 3') || msg.includes('lộ trình')) return botResponses.n3;
  if (msg.includes('game') || msg.includes('trò chơi')) return botResponses.game;
  if (msg.includes('chat') || msg.includes('phòng')) return botResponses.chat;
  if (msg.includes('xin chào') || msg.includes('hello') || msg.includes('hi')) {
    return 'Xin chào! Chào mừng bạn đến với YumeGo-ji 🌸 Bạn muốn hỏi gì về tiếng Nhật nào?';
  }
  if (msg.includes('cảm ơn') || msg.includes('thank')) {
    return 'Không có gì! Chúc bạn học tốt và chinh phục tiếng Nhật nhé! がんばって！💪🌟';
  }
  return 'Câu hỏi hay đó! Tôi đang học để trả lời tốt hơn 😊 Bạn có thể hỏi tôi về Hiragana, Katakana, Kanji N5-N3, ngữ pháp, các game hoặc phòng chat nhé!';
}

export const AIChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '0',
      role: 'assistant',
      content: botResponses.default,
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesEndRef.current && isOpen) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSend = (text?: string) => {
    const messageText = text || input.trim();
    if (!messageText) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: messageText,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const reply = getBotReply(messageText);
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: reply,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 800 + Math.random() * 600);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Floating Button */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
        <AnimatePresence>
          {!isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="bg-white rounded-xl shadow-lg px-3 py-2 text-sm text-gray-700 border border-purple-200 whitespace-nowrap"
            >
              Hỏi AI về tiếng Nhật! 🇯🇵
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          onClick={() => setIsOpen((v) => !v)}
          className="relative w-16 h-16 rounded-full shadow-2xl flex items-center justify-center cursor-pointer border-4 border-white overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #6366f1, #ec4899)' }}
          animate={{
            y: [0, -12, 0],
          }}
          transition={{
            duration: 1.6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          whileHover={{ scale: 1.1, y: 0 }}
          whileTap={{ scale: 0.95 }}
        >
          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDown className="w-7 h-7 text-white" />
              </motion.div>
            ) : (
              <motion.div
                key="bot"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col items-center"
              >
                <span className="text-2xl">🤖</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Pulse ring */}
          {!isOpen && (
            <motion.div
              className="absolute inset-0 rounded-full border-2 border-purple-400"
              animate={{ scale: [1, 1.5, 1], opacity: [0.8, 0, 0.8] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          )}
        </motion.button>
      </div>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 30 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="fixed bottom-28 right-6 z-50 w-[360px] max-w-[calc(100vw-2rem)] bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden"
            style={{ maxHeight: '520px' }}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-indigo-600 to-pink-500 p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-xl">
                🤖
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-1">
                  <p className="text-white font-semibold text-sm">YumeGo-ji AI</p>
                  <Sparkles className="w-3 h-3 text-yellow-300" />
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <p className="text-white/80 text-xs">Trợ lý học tiếng Nhật N5-N3</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white/70 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50" style={{ minHeight: 0 }}>
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  {msg.role === 'assistant' && (
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center text-sm flex-shrink-0 mt-1">
                      🤖
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] px-3 py-2 rounded-2xl text-sm whitespace-pre-line ${
                      msg.role === 'user'
                        ? 'bg-indigo-600 text-white rounded-tr-sm'
                        : 'bg-white text-gray-800 shadow-sm border border-gray-100 rounded-tl-sm'
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex gap-2 items-end">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center text-sm flex-shrink-0">
                    🤖
                  </div>
                  <div className="bg-white border border-gray-100 shadow-sm rounded-2xl rounded-tl-sm px-4 py-3 flex gap-1 items-center">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        className="w-2 h-2 bg-indigo-400 rounded-full"
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                      />
                    ))}
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggested Questions */}
            {messages.length <= 2 && (
              <div className="px-4 py-2 bg-white border-t border-gray-100">
                <p className="text-xs text-gray-400 mb-2">Câu hỏi gợi ý:</p>
                <div className="flex flex-wrap gap-1">
                  {suggestedQuestions.map((q) => (
                    <button
                      key={q}
                      onClick={() => handleSend(q)}
                      className="text-xs px-2 py-1 bg-indigo-50 text-indigo-700 rounded-full border border-indigo-200 hover:bg-indigo-100 transition-colors"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div className="p-3 border-t border-gray-200 bg-white flex gap-2 items-center">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Nhập câu hỏi về tiếng Nhật..."
                className="flex-1 text-sm rounded-full border-gray-200"
              />
              <Button
                onClick={() => handleSend()}
                disabled={!input.trim() || isTyping}
                size="sm"
                className="rounded-full w-9 h-9 p-0 bg-gradient-to-r from-indigo-600 to-pink-500 hover:from-indigo-700 hover:to-pink-600 flex-shrink-0"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};