import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CheckCircle, XCircle, Trophy, BookOpen,
  Zap, ArrowRight, RotateCcw
} from 'lucide-react';
import { Button } from './ui/button';

interface PlacementTestModalProps {
  userName: string;
  onComplete: (level: 'N5' | 'N4' | 'N3') => void;
  onSkip?: () => void;
}

const QUESTIONS = [
  // ── N5 ──
  {
    id: 1, level: 'N5' as const, tag: 'Từ vựng N5',
    question: '「ありがとう」có nghĩa là gì?',
    options: ['Xin lỗi', 'Cảm ơn', 'Xin chào', 'Tạm biệt'],
    answer: 1
  },
  {
    id: 2, level: 'N5' as const, tag: 'Từ vựng N5',
    question: '「いぬ」(犬) có nghĩa là gì?',
    options: ['Con mèo', 'Con chim', 'Con chó', 'Con cá'],
    answer: 2
  },
  {
    id: 3, level: 'N5' as const, tag: 'Ngữ pháp N5',
    question: 'Điền vào chỗ trống:「わたし ___ がくせいです。」',
    options: ['が', 'を', 'は', 'に'],
    answer: 2
  },
  {
    id: 4, level: 'N5' as const, tag: 'Giao tiếp N5',
    question: '「おはようございます」được dùng vào lúc nào?',
    options: ['Buổi tối', 'Buổi trưa', 'Buổi sáng', 'Trước khi ngủ'],
    answer: 2
  },
  {
    id: 5, level: 'N5' as const, tag: 'Từ vựng N5',
    question: '「みず」(水) có nghĩa là gì?',
    options: ['Lửa', 'Đất', 'Nước', 'Không khí'],
    answer: 2
  },
  // ── N4 ──
  {
    id: 6, level: 'N4' as const, tag: 'Từ vựng N4',
    question: '「電車」(でんしゃ) có nghĩa là gì?',
    options: ['Xe buýt', 'Tàu điện', 'Xe đạp', 'Máy bay'],
    answer: 1
  },
  {
    id: 7, level: 'N4' as const, tag: 'Ngữ pháp N4',
    question: '「〜てもいいですか」diễn đạt điều gì?',
    options: ['Ra lệnh', 'Xin phép làm gì đó', 'Cấm đoán', 'Nghi ngờ'],
    answer: 1
  },
  {
    id: 8, level: 'N4' as const, tag: 'Ngữ pháp N4',
    question: '「〜ながら」có nghĩa là gì?',
    options: ['Vì...nên', 'Mặc dù', 'Vừa...vừa (đồng thời)', 'Sau khi'],
    answer: 2
  },
  {
    id: 9, level: 'N4' as const, tag: 'Từ vựng N4',
    question: '「きのう」có nghĩa là gì?',
    options: ['Hôm nay', 'Ngày mai', 'Hôm qua', 'Tuần trước'],
    answer: 2
  },
  {
    id: 10, level: 'N4' as const, tag: 'Ngữ pháp N4',
    question: 'Điền vào chỗ trống:「もっと上手 ___ なりたい」',
    options: ['が', 'に', 'を', 'で'],
    answer: 1
  },
  // ── N3 ──
  {
    id: 11, level: 'N3' as const, tag: 'Từ vựng N3',
    question: '「やむを得ない」có nghĩa là gì?',
    options: ['Rất vui mừng', 'Không thể tránh khỏi', 'Hoàn toàn tự do', 'Rất dễ dàng'],
    answer: 1
  },
  {
    id: 12, level: 'N3' as const, tag: 'Ngữ pháp N3',
    question: '「〜にもかかわらず」có nghĩa là gì?',
    options: ['Chính vì thế', 'Mặc dù / Dù cho', 'Để làm gì thì', 'Ngay khi'],
    answer: 1
  },
  {
    id: 13, level: 'N3' as const, tag: 'Từ vựng N3',
    question: '「緊張」(きんちょう) có nghĩa là gì?',
    options: ['Thư giãn', 'Vui vẻ', 'Căng thẳng / Hồi hộp', 'Buồn chán'],
    answer: 2
  },
  {
    id: 14, level: 'N3' as const, tag: 'Ngữ pháp N3',
    question: '「〜ざるを得ない」có nghĩa là gì?',
    options: ['Không được làm', 'Muốn làm', 'Không thể không làm', 'Có thể làm'],
    answer: 2
  },
  {
    id: 15, level: 'N3' as const, tag: 'Đọc hiểu N3',
    question: '「彼は来るかどうかわからない」có nghĩa là gì?',
    options: [
      'Anh ấy chắc chắn sẽ đến',
      'Không biết anh ấy có đến không',
      'Anh ấy sẽ không đến',
      'Anh ấy đã đến rồi'
    ],
    answer: 1
  }
];

const LEVEL_STYLE = {
  N5: {
    gradient: 'from-emerald-500 to-green-600',
    badge: 'bg-emerald-100 text-emerald-700',
    ring: 'ring-emerald-400',
    text: 'text-emerald-600',
    bar: 'bg-emerald-400',
    desc: 'Sơ cấp — Bắt đầu từ con số 0',
    room: 'N5 Sơ cấp'
  },
  N4: {
    gradient: 'from-blue-500 to-blue-700',
    badge: 'bg-blue-100 text-blue-700',
    ring: 'ring-blue-400',
    text: 'text-blue-600',
    bar: 'bg-blue-400',
    desc: 'Trung cấp — Phát triển kỹ năng',
    room: 'N4 Trung cấp'
  },
  N3: {
    gradient: 'from-purple-600 to-indigo-700',
    badge: 'bg-purple-100 text-purple-700',
    ring: 'ring-purple-400',
    text: 'text-purple-600',
    bar: 'bg-purple-400',
    desc: 'Nâng cao — Giao tiếp tự tin',
    room: 'N3 Nâng cao'
  }
};

export const PlacementTestModal = ({ userName, onComplete, onSkip }: PlacementTestModalProps) => {
  const [stage, setStage] = useState<'intro' | 'testing' | 'calculating' | 'result'>('intro');
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(Array(QUESTIONS.length).fill(null));
  const [selected, setSelected] = useState<number | null>(null);
  const [assignedLevel, setAssignedLevel] = useState<'N5' | 'N4' | 'N3'>('N5');
  const [score, setScore] = useState(0);

  const q = QUESTIONS[currentQ];
  const ls = LEVEL_STYLE[q?.level ?? 'N5'];

  const handleSelectAnswer = (optionIdx: number) => {
    if (selected !== null) return;
    setSelected(optionIdx);

    const newAnswers = [...answers];
    newAnswers[currentQ] = optionIdx;
    setAnswers(newAnswers);

    setTimeout(() => {
      if (currentQ < QUESTIONS.length - 1) {
        setCurrentQ(prev => prev + 1);
        setSelected(null);
      } else {
        doCalculate(newAnswers);
      }
    }, 900);
  };

  const doCalculate = (finalAnswers: (number | null)[]) => {
    setStage('calculating');
    let correct = 0;
    QUESTIONS.forEach((q, i) => {
      if (finalAnswers[i] === q.answer) correct++;
    });
    setScore(correct);

    const pct = (correct / QUESTIONS.length) * 100;
    const level: 'N5' | 'N4' | 'N3' = pct <= 40 ? 'N5' : pct <= 70 ? 'N4' : 'N3';
    setAssignedLevel(level);

    setTimeout(() => setStage('result'), 2800);
  };

  const resStyle = LEVEL_STYLE[assignedLevel];

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
      <AnimatePresence mode="wait">

        {/* ── INTRO ── */}
        {stage === 'intro' && (
          <motion.div
            key="intro"
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: -20 }}
            className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden"
          >
            <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-8 text-white text-center">
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="h-10 w-10" />
              </div>
              <h2 className="text-2xl font-bold mb-1">Bài Test Xếp Loại</h2>
              <p className="text-blue-100 text-sm">
                Xin chào, <strong className="text-white">{userName}</strong>! Hãy làm bài để hệ thống xếp bạn vào đúng cấp độ 🎉
              </p>
            </div>

            <div className="p-6">
              <p className="text-gray-600 text-sm text-center mb-4">
                <strong className="text-gray-900">15 câu hỏi</strong> — bao gồm từ vựng, ngữ pháp và đọc hiểu:
              </p>

              <div className="space-y-2 mb-5">
                {([
                  { level: 'N5', desc: '5 câu · Từ vựng & ngữ pháp cơ bản', style: 'bg-emerald-50 border-emerald-200 text-emerald-800' },
                  { level: 'N4', desc: '5 câu · Từ vựng & mẫu câu trung cấp', style: 'bg-blue-50 border-blue-200 text-blue-800' },
                  { level: 'N3', desc: '5 câu · Ngữ pháp & đọc hiểu nâng cao', style: 'bg-purple-50 border-purple-200 text-purple-800' },
                ] as const).map(item => (
                  <div key={item.level} className={`flex items-center gap-3 px-4 py-3 rounded-xl border ${item.style}`}>
                    <span className="font-black text-base w-8">{item.level}</span>
                    <span className="text-xs">{item.desc}</span>
                  </div>
                ))}
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 mb-5 text-xs text-amber-800">
                💡 Kết quả tự động xếp vào phòng N5 / N4 / N3. Moderator có thể điều chỉnh sau nếu cần.
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={() => setStage('testing')}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                >
                  Bắt Đầu Làm Bài
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                {onSkip && (
                  <Button variant="outline" onClick={onSkip}>
                    Bỏ qua
                  </Button>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {/* ── TESTING ── */}
        {stage === 'testing' && (
          <motion.div
            key={`q-${currentQ}`}
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -60 }}
            transition={{ duration: 0.28 }}
            className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden"
          >
            {/* Header bar */}
            <div className={`bg-gradient-to-r ${ls.gradient} p-5 text-white`}>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium opacity-80">
                  Câu {currentQ + 1} / {QUESTIONS.length}
                </span>
                <span className={`text-xs font-bold px-3 py-1 rounded-full bg-white/20`}>
                  {q.level} · {q.tag}
                </span>
              </div>
              {/* Progress bar */}
              <div className="w-full bg-white/20 rounded-full h-1.5">
                <div
                  className="bg-white rounded-full h-1.5 transition-all duration-500"
                  style={{ width: `${(currentQ / QUESTIONS.length) * 100}%` }}
                />
              </div>
            </div>

            <div className="p-6">
              <p className="text-gray-900 mb-5">{q.question}</p>

              <div className="space-y-3">
                {q.options.map((opt, i) => {
                  let cls = 'border-gray-200 hover:border-blue-400 hover:bg-blue-50 cursor-pointer text-gray-800';
                  if (selected !== null) {
                    if (i === q.answer) cls = 'border-emerald-500 bg-emerald-50 text-emerald-800';
                    else if (i === selected) cls = 'border-red-400 bg-red-50 text-red-700';
                    else cls = 'border-gray-100 bg-gray-50 text-gray-400 cursor-not-allowed';
                  }
                  return (
                    <button
                      key={i}
                      onClick={() => handleSelectAnswer(i)}
                      disabled={selected !== null}
                      className={`w-full text-left p-3.5 rounded-xl border-2 transition-all flex items-center gap-3 ${cls}`}
                    >
                      <span className="w-7 h-7 rounded-full border-2 border-current flex items-center justify-center text-xs font-bold flex-shrink-0">
                        {String.fromCharCode(65 + i)}
                      </span>
                      <span className="text-sm flex-1">{opt}</span>
                      {selected !== null && i === q.answer && (
                        <CheckCircle className="h-5 w-5 text-emerald-500 flex-shrink-0" />
                      )}
                      {selected !== null && i === selected && i !== q.answer && (
                        <XCircle className="h-5 w-5 text-red-500 flex-shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}

        {/* ── CALCULATING ── */}
        {stage === 'calculating' && (
          <motion.div
            key="calculating"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-8 text-center"
          >
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-5">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              >
                <Zap className="h-10 w-10 text-white" />
              </motion.div>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Đang phân tích kết quả...</h3>
            <p className="text-gray-500 text-sm mb-6">Hệ thống đang xếp loại trình độ của bạn</p>

            <div className="space-y-2 text-left">
              {[
                'Phân tích kết quả từ vựng...',
                'Đánh giá năng lực ngữ pháp...',
                'Xác định cấp độ phù hợp...'
              ].map((text, i) => (
                <motion.div
                  key={text}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.8 }}
                  className="flex items-center gap-2 text-sm text-gray-600"
                >
                  <motion.div
                    animate={{ scale: [1, 1.4, 1] }}
                    transition={{ delay: i * 0.8 + 0.2, duration: 0.4 }}
                    className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"
                  />
                  {text}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* ── RESULT ── */}
        {stage === 'result' && (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden"
          >
            {/* Result header */}
            <div className={`bg-gradient-to-br ${resStyle.gradient} p-8 text-white text-center`}>
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', bounce: 0.5, delay: 0.1 }}
                className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4"
              >
                <Trophy className="h-12 w-12" />
              </motion.div>

              <p className="text-white/80 text-sm mb-1">Cấp độ của bạn là</p>
              <motion.div
                initial={{ scale: 0.4, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', bounce: 0.4, delay: 0.3 }}
                className="text-7xl font-black tracking-tight mb-2"
              >
                {assignedLevel}
              </motion.div>
              <p className="text-white/90 text-sm">{resStyle.desc}</p>
            </div>

            <div className="p-6">
              {/* Score summary */}
              <div className="flex justify-center gap-8 mb-5 py-4 bg-gray-50 rounded-xl">
                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-900">{score}<span className="text-lg text-gray-400">/15</span></div>
                  <div className="text-xs text-gray-500 mt-1">Câu đúng</div>
                </div>
                <div className="w-px bg-gray-200" />
                <div className="text-center">
                  <div className={`text-3xl font-bold ${resStyle.text}`}>{Math.round((score / 15) * 100)}%</div>
                  <div className="text-xs text-gray-500 mt-1">Tỷ lệ đúng</div>
                </div>
                <div className="w-px bg-gray-200" />
                <div className="text-center">
                  <div className={`text-3xl font-bold ${resStyle.text}`}>{assignedLevel}</div>
                  <div className="text-xs text-gray-500 mt-1">Xếp loại</div>
                </div>
              </div>

              {/* Room assignment info */}
              <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mb-5">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-semibold text-blue-900">🏠 Phòng chat được phân vào:</span>
                </div>
                <p className="text-sm text-blue-800">
                  <strong>Phòng {resStyle.room}</strong> — phòng học dành cho cấp độ {assignedLevel}.
                </p>
                <p className="text-xs text-blue-500 mt-1.5">
                  <RotateCcw className="inline h-3 w-3 mr-1" />
                  Moderator có thể điều chỉnh cấp độ nếu bạn thấy chưa phù hợp.
                </p>
              </div>

              <Button
                onClick={() => onComplete(assignedLevel)}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              >
                Đăng nhập và Bắt Đầu Học 🚀
              </Button>
            </div>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
};
