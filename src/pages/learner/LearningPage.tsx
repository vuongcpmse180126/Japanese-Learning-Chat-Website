import { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { Progress } from '../../components/ui/progress';
import { Badge } from '../../components/ui/badge';
import { CheckCircle2, Circle, Lock } from 'lucide-react';

// ── data ──────────────────────────────────────────────────────────────────────

const hiraganaData = [
  { row: 'あ-row', chars: ['あ', 'い', 'う', 'え', 'お'], completed: true },
  { row: 'か-row', chars: ['か', 'き', 'く', 'け', 'こ'], completed: true },
  { row: 'さ-row', chars: ['さ', 'し', 'す', 'せ', 'そ'], completed: false },
  { row: 'た-row', chars: ['た', 'ち', 'つ', 'て', 'と'], completed: false },
  { row: 'な-row', chars: ['な', 'に', 'ぬ', 'ね', 'の'], completed: false },
  { row: 'は-row', chars: ['は', 'ひ', 'ふ', 'へ', 'ほ'], completed: false },
  { row: 'ま-row', chars: ['ま', 'み', 'む', 'め', 'も'], completed: false },
  { row: 'ら-row', chars: ['ら', 'り', 'る', 'れ', 'ろ'], completed: false },
];

const katakanaData = [
  { row: 'ア-row', chars: ['ア', 'イ', 'ウ', 'エ', 'オ'], completed: true },
  { row: 'カ-row', chars: ['カ', 'キ', 'ク', 'ケ', 'コ'], completed: false },
  { row: 'サ-row', chars: ['サ', 'シ', 'ス', 'セ', 'ソ'], completed: false },
  { row: 'タ-row', chars: ['タ', 'チ', 'ツ', 'テ', 'ト'], completed: false },
  { row: 'ナ-row', chars: ['ナ', 'ニ', 'ヌ', 'ネ', 'ノ'], completed: false },
];

const kanjiN5 = [
  { kanji: '一', meaning: 'một', onyomi: 'いち', completed: true },
  { kanji: '二', meaning: 'hai', onyomi: 'に', completed: true },
  { kanji: '三', meaning: 'ba', onyomi: 'さん', completed: true },
  { kanji: '四', meaning: 'bốn', onyomi: 'し/よん', completed: false },
  { kanji: '五', meaning: 'năm', onyomi: 'ご', completed: false },
  { kanji: '日', meaning: 'ngày/mặt trời', onyomi: 'にち', completed: false },
  { kanji: '月', meaning: 'tháng/mặt trăng', onyomi: 'げつ', completed: false },
  { kanji: '人', meaning: 'người', onyomi: 'じん', completed: false },
];

const kanjiN4 = [
  { kanji: '会', meaning: 'gặp/hội', onyomi: 'かい', completed: false },
  { kanji: '社', meaning: 'công ty', onyomi: 'しゃ', completed: false },
  { kanji: '電', meaning: 'điện', onyomi: 'でん', completed: false },
  { kanji: '車', meaning: 'xe', onyomi: 'しゃ', completed: false },
  { kanji: '駅', meaning: 'ga tàu', onyomi: 'えき', completed: false },
  { kanji: '話', meaning: 'nói/câu chuyện', onyomi: 'わ', completed: false },
];

const kanjiN3 = [
  { kanji: '独', meaning: 'độc lập', onyomi: 'どく', completed: false },
  { kanji: '育', meaning: 'nuôi dưỡng', onyomi: 'いく', completed: false },
  { kanji: '信', meaning: 'tin tưởng', onyomi: 'しん', completed: false },
  { kanji: '政', meaning: 'chính trị', onyomi: 'せい', completed: false },
  { kanji: '経', meaning: 'kinh tế/trải qua', onyomi: 'けい', completed: false },
  { kanji: '済', meaning: 'kinh tế/xong', onyomi: 'さい', completed: false },
];

const vocabN4 = [
  { word: '電車', reading: 'でんしゃ', meaning: 'Tàu điện', example: '電車で行きます' },
  { word: '会社', reading: 'かいしゃ', meaning: 'Công ty', example: '会社に勤めています' },
  { word: '病院', reading: 'びょういん', meaning: 'Bệnh viện', example: '病院へ行く' },
  { word: '図書館', reading: 'としょかん', meaning: 'Thư viện', example: '図書館で勉強する' },
  { word: '運動', reading: 'うんどう', meaning: 'Vận động', example: '毎日運動します' },
  { word: '文化', reading: 'ぶんか', meaning: 'Văn hóa', example: '日本の文化が好きです' },
];

const vocabN3 = [
  { word: '経験', reading: 'けいけん', meaning: 'Kinh nghiệm', example: '経験を積む' },
  { word: '影響', reading: 'えいきょう', meaning: 'Ảnh hưởng', example: '影響を受ける' },
  { word: '必要', reading: 'ひつよう', meaning: 'Cần thiết', example: '必要なものを買う' },
  { word: '可能', reading: 'かのう', meaning: 'Có thể', example: '可能な限り努力する' },
];

// ── helpers ──────────────────────────────────────────────────────────────────

const LEVEL_ORDER: Record<string, number> = { N5: 1, N4: 2, N3: 3 };

function canAccess(userLevel: string | undefined, requiredLevel: string): boolean {
  if (!userLevel) return requiredLevel === 'N5'; // unranked: only N5
  return (LEVEL_ORDER[userLevel] ?? 0) >= (LEVEL_ORDER[requiredLevel] ?? 0);
}

interface LockedOverlayProps { required: string }
const LockedOverlay = ({ required }: LockedOverlayProps) => (
  <div className="relative">
    <div className="absolute inset-0 bg-gray-50/90 backdrop-blur-[2px] z-10 rounded-lg flex flex-col items-center justify-center gap-2">
      <Lock className="h-8 w-8 text-gray-400" />
      <p className="text-sm font-semibold text-gray-600">Nội dung bị khóa</p>
      <p className="text-xs text-gray-500 text-center px-4">
        Cần đạt cấp độ <strong>{required}</strong> để mở khóa
      </p>
    </div>
  </div>
);

// ── Component ─────────────────────────────────────────────────────────────────

export const LearningPage = () => {
  const { user } = useAuth();
  const [selectedLesson, setSelectedLesson] = useState<string | null>(null);

  const level = user?.level;

  const levelBadge = level
    ? { N5: 'bg-emerald-100 text-emerald-700', N4: 'bg-blue-100 text-blue-700', N3: 'bg-purple-100 text-purple-700' }[level] ?? 'bg-gray-100 text-gray-600'
    : 'bg-gray-100 text-gray-600';

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between flex-wrap gap-3">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-1">Học tập</h1>
            <p className="text-gray-600">Học chữ cái Hiragana, Katakana và Kanji</p>
          </div>
          {level && (
            <Badge className={`px-4 py-2 text-sm ${levelBadge}`}>
              Cấp độ của bạn: {level}
            </Badge>
          )}
        </div>

        <Tabs defaultValue="hiragana" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="hiragana">Hiragana</TabsTrigger>
            <TabsTrigger value="katakana">Katakana</TabsTrigger>
            <TabsTrigger value="kanji">Kanji</TabsTrigger>
            <TabsTrigger value="vocab-n4" className="flex items-center gap-1">
              Từ vựng N4
              {!canAccess(level, 'N4') && <Lock className="h-3 w-3 text-gray-400" />}
            </TabsTrigger>
            <TabsTrigger value="vocab-n3" className="flex items-center gap-1">
              Từ vựng N3
              {!canAccess(level, 'N3') && <Lock className="h-3 w-3 text-gray-400" />}
            </TabsTrigger>
          </TabsList>

          {/* ── HIRAGANA ── */}
          <TabsContent value="hiragana" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Học Hiragana</CardTitle>
                <CardDescription>Bảng chữ cái cơ bản của tiếng Nhật — 46 ký tự</CardDescription>
                <Progress value={Math.round((hiraganaData.filter(r => r.completed).length / hiraganaData.length) * 100)} className="mt-2" />
                <p className="text-sm text-gray-500 mt-1">
                  {hiraganaData.filter(r => r.completed).length}/{hiraganaData.length} hàng đã hoàn thành
                </p>
              </CardHeader>
              <CardContent className="space-y-3">
                {hiraganaData.map((row, index) => (
                  <div
                    key={index}
                    className={`p-4 border rounded-lg ${row.completed ? 'bg-green-50 border-green-200' : 'bg-white'}`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        {row.completed
                          ? <CheckCircle2 className="h-5 w-5 text-green-600" />
                          : index <= 2 ? <Circle className="h-5 w-5 text-gray-400" />
                          : <Lock className="h-5 w-5 text-gray-300" />}
                        <span className="font-medium">{row.row}</span>
                      </div>
                      <Button
                        size="sm"
                        variant={row.completed ? 'outline' : 'default'}
                        disabled={index > 2 && !hiraganaData[index - 1]?.completed}
                      >
                        {row.completed ? 'Ôn tập' : 'Học ngay'}
                      </Button>
                    </div>
                    <div className="flex gap-3 justify-center py-2 flex-wrap">
                      {row.chars.map((char, i) => (
                        <div key={i} className="w-12 h-12 flex items-center justify-center bg-white border rounded-lg text-2xl shadow-sm">
                          {char}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* ── KATAKANA ── */}
          <TabsContent value="katakana" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Học Katakana</CardTitle>
                <CardDescription>Bảng chữ cái cho từ ngoại lai — 46 ký tự</CardDescription>
                <Progress value={Math.round((katakanaData.filter(r => r.completed).length / katakanaData.length) * 100)} className="mt-2" />
                <p className="text-sm text-gray-500 mt-1">
                  {katakanaData.filter(r => r.completed).length}/{katakanaData.length} hàng đã hoàn thành
                </p>
              </CardHeader>
              <CardContent className="space-y-3">
                {katakanaData.map((row, index) => (
                  <div
                    key={index}
                    className={`p-4 border rounded-lg ${row.completed ? 'bg-green-50 border-green-200' : 'bg-white'}`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        {row.completed
                          ? <CheckCircle2 className="h-5 w-5 text-green-600" />
                          : index <= 1 ? <Circle className="h-5 w-5 text-gray-400" />
                          : <Lock className="h-5 w-5 text-gray-300" />}
                        <span className="font-medium">{row.row}</span>
                      </div>
                      <Button
                        size="sm"
                        variant={row.completed ? 'outline' : 'default'}
                        disabled={index > 1 && !katakanaData[index - 1]?.completed}
                      >
                        {row.completed ? 'Ôn tập' : 'Học ngay'}
                      </Button>
                    </div>
                    <div className="flex gap-3 justify-center py-2 flex-wrap">
                      {row.chars.map((char, i) => (
                        <div key={i} className="w-12 h-12 flex items-center justify-center bg-white border rounded-lg text-2xl shadow-sm">
                          {char}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* ── KANJI (3 sections: N5 / N4 / N3) ── */}
          <TabsContent value="kanji" className="space-y-6">
            {/* Kanji N5 — always accessible */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      Kanji N5
                      <Badge className="bg-emerald-100 text-emerald-700">Sơ cấp</Badge>
                    </CardTitle>
                    <CardDescription>103 chữ Hán cơ bản cho trình độ N5</CardDescription>
                  </div>
                </div>
                <Progress value={Math.round((kanjiN5.filter(k => k.completed).length / kanjiN5.length) * 100)} className="mt-3" />
                <p className="text-sm text-gray-500 mt-1">
                  {kanjiN5.filter(k => k.completed).length}/{kanjiN5.length} chữ đã hoàn thành
                </p>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {kanjiN5.map((item, index) => (
                    <div
                      key={index}
                      className={`p-4 border rounded-lg text-center ${item.completed ? 'bg-green-50 border-green-200' : 'bg-white hover:bg-gray-50'} transition-colors`}
                    >
                      <div className="text-4xl mb-2">{item.kanji}</div>
                      <div className="text-sm font-medium mb-1">{item.meaning}</div>
                      <div className="text-xs text-gray-500 mb-2">{item.onyomi}</div>
                      <Button size="sm" variant="outline" className="w-full">
                        {item.completed ? 'Ôn tập' : 'Học'}
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Kanji N4 — locked for N5 */}
            <Card className={!canAccess(level, 'N4') ? 'opacity-70' : ''}>
              <CardHeader>
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      Kanji N4
                      <Badge className="bg-blue-100 text-blue-700">Trung cấp</Badge>
                      {!canAccess(level, 'N4') && <Lock className="h-4 w-4 text-gray-400" />}
                    </CardTitle>
                    <CardDescription>181 chữ Hán trình độ N4</CardDescription>
                  </div>
                  {!canAccess(level, 'N4') && (
                    <Badge variant="outline" className="text-gray-500">
                      🔒 Yêu cầu cấp độ N4
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent className="relative min-h-[180px]">
                {!canAccess(level, 'N4') && <LockedOverlay required="N4" />}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {kanjiN4.map((item, index) => (
                    <div key={index} className="p-4 border rounded-lg text-center bg-white">
                      <div className="text-4xl mb-2">{item.kanji}</div>
                      <div className="text-sm font-medium mb-1">{item.meaning}</div>
                      <div className="text-xs text-gray-500 mb-2">{item.onyomi}</div>
                      <Button size="sm" variant="outline" className="w-full" disabled={!canAccess(level, 'N4')}>Học</Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Kanji N3 — locked for N5 & N4 */}
            <Card className={!canAccess(level, 'N3') ? 'opacity-70' : ''}>
              <CardHeader>
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      Kanji N3
                      <Badge className="bg-purple-100 text-purple-700">Nâng cao</Badge>
                      {!canAccess(level, 'N3') && <Lock className="h-4 w-4 text-gray-400" />}
                    </CardTitle>
                    <CardDescription>370 chữ Hán trình độ N3</CardDescription>
                  </div>
                  {!canAccess(level, 'N3') && (
                    <Badge variant="outline" className="text-gray-500">
                      🔒 Yêu cầu cấp độ N3
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent className="relative min-h-[180px]">
                {!canAccess(level, 'N3') && <LockedOverlay required="N3" />}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {kanjiN3.map((item, index) => (
                    <div key={index} className="p-4 border rounded-lg text-center bg-white">
                      <div className="text-4xl mb-2">{item.kanji}</div>
                      <div className="text-sm font-medium mb-1">{item.meaning}</div>
                      <div className="text-xs text-gray-500 mb-2">{item.onyomi}</div>
                      <Button size="sm" variant="outline" className="w-full" disabled={!canAccess(level, 'N3')}>Học</Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* ── VOCAB N4 ── */}
          <TabsContent value="vocab-n4">
            <Card className={!canAccess(level, 'N4') ? 'opacity-75' : ''}>
              <CardHeader>
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      Từ vựng N4
                      <Badge className="bg-blue-100 text-blue-700">300+ từ</Badge>
                      {!canAccess(level, 'N4') && <Lock className="h-4 w-4 text-gray-400" />}
                    </CardTitle>
                    <CardDescription>Từ vựng trung cấp phục vụ kỳ thi JLPT N4</CardDescription>
                  </div>
                  {!canAccess(level, 'N4') && (
                    <Badge variant="outline" className="text-gray-500">🔒 Yêu cầu cấp độ N4</Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent className="relative">
                {!canAccess(level, 'N4') && (
                  <div className="flex flex-col items-center justify-center py-16 gap-3">
                    <Lock className="h-12 w-12 text-gray-300" />
                    <p className="text-gray-500 font-medium">Nội dung bị khóa</p>
                    <p className="text-sm text-gray-400 text-center max-w-xs">
                      Bạn cần đạt cấp độ <strong>N4</strong> để truy cập từ vựng này.<br />
                      Tiếp tục học N5 để được Moderator xem xét nâng cấp!
                    </p>
                  </div>
                )}
                {canAccess(level, 'N4') && (
                  <div className="space-y-3">
                    {vocabN4.map((vocab, i) => (
                      <div key={i} className="flex items-center justify-between p-4 border rounded-xl bg-white hover:bg-blue-50 transition-colors">
                        <div className="flex items-center gap-4">
                          <div className="text-2xl font-bold text-blue-700 w-16">{vocab.word}</div>
                          <div>
                            <div className="text-sm text-gray-500">{vocab.reading}</div>
                            <div className="font-medium text-gray-800">{vocab.meaning}</div>
                            <div className="text-xs text-gray-400 italic">{vocab.example}</div>
                          </div>
                        </div>
                        <Button size="sm" variant="outline">Flashcard</Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* ── VOCAB N3 ── */}
          <TabsContent value="vocab-n3">
            <Card className={!canAccess(level, 'N3') ? 'opacity-75' : ''}>
              <CardHeader>
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      Từ vựng N3
                      <Badge className="bg-purple-100 text-purple-700">650+ từ</Badge>
                      {!canAccess(level, 'N3') && <Lock className="h-4 w-4 text-gray-400" />}
                    </CardTitle>
                    <CardDescription>Từ vựng nâng cao phục vụ kỳ thi JLPT N3</CardDescription>
                  </div>
                  {!canAccess(level, 'N3') && (
                    <Badge variant="outline" className="text-gray-500">🔒 Yêu cầu cấp độ N3</Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent className="relative">
                {!canAccess(level, 'N3') && (
                  <div className="flex flex-col items-center justify-center py-16 gap-3">
                    <Lock className="h-12 w-12 text-gray-300" />
                    <p className="text-gray-500 font-medium">Nội dung bị khóa</p>
                    <p className="text-sm text-gray-400 text-center max-w-xs">
                      Bạn cần đạt cấp độ <strong>N3</strong> để truy cập từ vựng này.<br />
                      Hãy nỗ lực và được nâng cấp lên N3!
                    </p>
                  </div>
                )}
                {canAccess(level, 'N3') && (
                  <div className="space-y-3">
                    {vocabN3.map((vocab, i) => (
                      <div key={i} className="flex items-center justify-between p-4 border rounded-xl bg-white hover:bg-purple-50 transition-colors">
                        <div className="flex items-center gap-4">
                          <div className="text-2xl font-bold text-purple-700 w-16">{vocab.word}</div>
                          <div>
                            <div className="text-sm text-gray-500">{vocab.reading}</div>
                            <div className="font-medium text-gray-800">{vocab.meaning}</div>
                            <div className="text-xs text-gray-400 italic">{vocab.example}</div>
                          </div>
                        </div>
                        <Button size="sm" variant="outline">Flashcard</Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};
