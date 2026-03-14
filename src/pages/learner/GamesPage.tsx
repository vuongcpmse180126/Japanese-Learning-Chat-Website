import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Gamepad2, Star, Trophy, Zap } from 'lucide-react';

interface Game {
  id: string;
  title: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  points: number;
  image: string;
  category: 'hiragana' | 'katakana' | 'kanji' | 'vocabulary';
}

const games: Game[] = [
  {
    id: '1',
    title: 'Ghép chữ Hiragana & Katakana',
    description: 'Ghép các ký tự Hiragana & Katakana với phát âm đúng',
    difficulty: 'easy',
    points: 50,
    image: '🎯',
    category: 'hiragana'
  },
  {
    id: '2',
    title: 'Quiz Katakana & Hiragana',
    description: 'Trả lời nhanh các câu hỏi về Katakana & Hiragana',
    difficulty: 'easy',
    points: 60,
    image: '❓',
    category: 'katakana'
  },
  {
    id: '3',
    title: 'Memory Game - Kanji',
    description: 'Lật thẻ và tìm cặp chữ Kanji giống nhau',
    difficulty: 'medium',
    points: 80,
    image: '🃏',
    category: 'kanji'
  },
  {
    id: '4',
    title: 'Đua tốc độ từ vựng',
    description: 'Trả lời nhanh nghĩa của từ tiếng Nhật',
    difficulty: 'medium',
    points: 100,
    image: '⚡',
    category: 'vocabulary'
  }
];

export const GamesPage = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredGames = selectedCategory === 'all' 
    ? games 
    : games.filter(g => g.category === selectedCategory);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Trò chơi học tập</h1>
          <p className="text-gray-600">Học tiếng Nhật qua các trò chơi vui nhộn</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Trò chơi đã chơi</CardTitle>
              <Gamepad2 className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">8</div>
              <p className="text-xs text-gray-500">Tổng số lần chơi</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Điểm cao nhất</CardTitle>
              <Trophy className="h-4 w-4 text-yellow-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">450</div>
              <p className="text-xs text-gray-500">Trong Đua tốc độ từ vựng</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Chuỗi thắng</CardTitle>
              <Zap className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">5</div>
              <p className="text-xs text-gray-500">Liên tiếp</p>
            </CardContent>
          </Card>
        </div>

        {/* Category Filter */}
        <div className="mb-6">
          <div className="flex gap-2 flex-wrap">
            <Button
              variant={selectedCategory === 'all' ? 'default' : 'outline'}
              onClick={() => setSelectedCategory('all')}
            >
              Tất cả
            </Button>
            <Button
              variant={selectedCategory === 'hiragana' ? 'default' : 'outline'}
              onClick={() => setSelectedCategory('hiragana')}
            >
              Hiragana
            </Button>
            <Button
              variant={selectedCategory === 'katakana' ? 'default' : 'outline'}
              onClick={() => setSelectedCategory('katakana')}
            >
              Katakana
            </Button>
            <Button
              variant={selectedCategory === 'kanji' ? 'default' : 'outline'}
              onClick={() => setSelectedCategory('kanji')}
            >
              Kanji
            </Button>
            <Button
              variant={selectedCategory === 'vocabulary' ? 'default' : 'outline'}
              onClick={() => setSelectedCategory('vocabulary')}
            >
              Từ vựng
            </Button>
          </div>
        </div>

        {/* Games Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGames.map((game) => (
            <Card key={game.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <div className="text-5xl">{game.image}</div>
                  <Badge className={getDifficultyColor(game.difficulty)}>
                    {game.difficulty === 'easy' && 'Dễ'}
                    {game.difficulty === 'medium' && 'Trung bình'}
                    {game.difficulty === 'hard' && 'Khó'}
                  </Badge>
                </div>
                <CardTitle>{game.title}</CardTitle>
                <CardDescription>{game.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-yellow-600">
                    <Star className="h-4 w-4" />
                    <span className="font-medium">{game.points} XP</span>
                  </div>
                  <Button>Chơi ngay</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Leaderboard Preview */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Bảng xếp hạng tuần</CardTitle>
            <CardDescription>Top 5 học viên có điểm cao nhất</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { rank: 1, name: 'Học viên Trần Thị B', points: 2500, avatar: '🥇' },
                { rank: 2, name: 'Học viên Nguyễn Văn A', points: 1250, avatar: '🥈' },
                { rank: 3, name: 'Học viên Lê Thị C', points: 980, avatar: '🥉' },
                { rank: 4, name: 'Học viên Phạm Văn D', points: 850, avatar: '👤' },
                { rank: 5, name: 'Học viên Hoàng Thị E', points: 720, avatar: '👤' }
              ].map((player) => (
                <div key={player.rank} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{player.avatar}</span>
                    <div>
                      <p className="font-medium">{player.name}</p>
                      <p className="text-sm text-gray-500">#{player.rank}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-purple-600">{player.points}</p>
                    <p className="text-xs text-gray-500">điểm</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};