import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, Trophy, Star, ArrowLeft, ArrowRight, CheckCircle, 
  XCircle, Home, Brain, Sparkles, Target, Award, Zap,
  ChevronRight, RotateCcw, BarChart3, GraduationCap
} from 'lucide-react';
import { topics, Topic, Question } from './data/topics';

type Page = 'home' | 'topic' | 'lesson' | 'quiz' | 'result';

interface QuizState {
  currentQuestion: number;
  answers: number[];
  score: number;
  showExplanation: boolean;
  selectedAnswer: number | null;
}

interface Progress {
  [topicId: string]: {
    lessonsCompleted: boolean;
    quizScore: number;
    quizAttempts: number;
    bestScore: number;
  };
}

function App() {
  const [page, setPage] = useState<Page>('home');
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [lessonStep, setLessonStep] = useState(0);
  const [quizState, setQuizState] = useState<QuizState>({
    currentQuestion: 0,
    answers: [],
    score: 0,
    showExplanation: false,
    selectedAnswer: null,
  });
  const [progress, setProgress] = useState<Progress>(() => {
    const saved = localStorage.getItem('mathProgress');
    return saved ? JSON.parse(saved) : {};
  });
  const [totalStars, setTotalStars] = useState(0);

  useEffect(() => {
    localStorage.setItem('mathProgress', JSON.stringify(progress));
    let stars = 0;
    Object.values(progress).forEach(p => {
      if (p.lessonsCompleted) stars += 1;
      stars += Math.floor(p.bestScore / 10);
    });
    setTotalStars(stars);
  }, [progress]);

  const startLesson = (topic: Topic) => {
    setSelectedTopic(topic);
    setLessonStep(0);
    setPage('lesson');
  };

  const startQuiz = (topic: Topic) => {
    setSelectedTopic(topic);
    setQuizState({
      currentQuestion: 0,
      answers: [],
      score: 0,
      showExplanation: false,
      selectedAnswer: null,
    });
    setPage('quiz');
  };

  const handleAnswer = (answerIndex: number) => {
    if (quizState.selectedAnswer !== null) return;
    
    const isCorrect = answerIndex === selectedTopic!.questions[quizState.currentQuestion].correctAnswer;
    
    setQuizState(prev => ({
      ...prev,
      selectedAnswer: answerIndex,
      showExplanation: true,
      score: isCorrect ? prev.score + 1 : prev.score,
      answers: [...prev.answers, answerIndex],
    }));
  };

  const nextQuestion = () => {
    if (!selectedTopic) return;
    
    if (quizState.currentQuestion < selectedTopic.questions.length - 1) {
      setQuizState(prev => ({
        ...prev,
        currentQuestion: prev.currentQuestion + 1,
        showExplanation: false,
        selectedAnswer: null,
      }));
    } else {
      // Quiz finished
      const finalScore = quizState.score;
      const percentage = Math.round((finalScore / selectedTopic.questions.length) * 100);
      
      setProgress(prev => ({
        ...prev,
        [selectedTopic.id]: {
          lessonsCompleted: prev[selectedTopic.id]?.lessonsCompleted || false,
          quizScore: percentage,
          quizAttempts: (prev[selectedTopic.id]?.quizAttempts || 0) + 1,
          bestScore: Math.max(prev[selectedTopic.id]?.bestScore || 0, percentage),
        }
      }));
      
      setPage('result');
    }
  };

  const completeLesson = () => {
    if (!selectedTopic) return;
    setProgress(prev => ({
      ...prev,
      [selectedTopic.id]: {
        ...prev[selectedTopic.id],
        lessonsCompleted: true,
        quizScore: prev[selectedTopic.id]?.quizScore || 0,
        quizAttempts: prev[selectedTopic.id]?.quizAttempts || 0,
        bestScore: prev[selectedTopic.id]?.bestScore || 0,
      }
    }));
    startQuiz(selectedTopic);
  };

  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  // HOME PAGE
  if (page === 'home') {
    return (
      <AnimatePresence mode="wait">
        <motion.div
          key="home"
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-8 px-4 shadow-lg">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold flex items-center gap-2">
                    <GraduationCap className="w-8 h-8" />
                    MathSMP
                  </h1>
                  <p className="text-indigo-100 mt-1">Belajar Matematika SMP Jadi Menyenangkan!</p>
                </div>
                <div className="flex items-center gap-2 bg-white/20 rounded-full px-4 py-2">
                  <Star className="w-5 h-5 text-yellow-300 fill-yellow-300" />
                  <span className="font-bold">{totalStars}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="max-w-4xl mx-auto px-4 -mt-4">
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-white rounded-xl p-4 shadow-md text-center">
                <div className="text-2xl font-bold text-indigo-600">
                  {Object.values(progress).filter(p => p.lessonsCompleted).length}
                </div>
                <div className="text-xs text-gray-500 mt-1">Materi Selesai</div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-md text-center">
                <div className="text-2xl font-bold text-green-600">
                  {Object.values(progress).filter(p => p.quizAttempts > 0).length}
                </div>
                <div className="text-xs text-gray-500 mt-1">Kuis Dikerjakan</div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-md text-center">
                <div className="text-2xl font-bold text-purple-600">
                  {Object.values(progress).reduce((acc, p) => acc + (p.bestScore || 0), 0)}
                </div>
                <div className="text-xs text-gray-500 mt-1">Total Poin</div>
              </div>
            </div>
          </div>

          {/* Topics Grid */}
          <div className="max-w-4xl mx-auto px-4 py-8">
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-indigo-600" />
              Pilih Materi
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {topics.map((topic, index) => (
                <motion.div
                  key={topic.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => {
                    setSelectedTopic(topic);
                    setPage('topic');
                  }}
                >
                  <div className={`bg-gradient-to-r ${topic.color} p-4 text-white`}>
                    <div className="text-3xl mb-2">{topic.icon}</div>
                    <h3 className="font-bold text-lg">{topic.title}</h3>
                  </div>
                  <div className="p-4">
                    <p className="text-gray-600 text-sm">{topic.description}</p>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-1">
                        <Target className="w-4 h-4 text-gray-400" />
                        <span className="text-xs text-gray-500">{topic.questions.length} soal</span>
                      </div>
                      {progress[topic.id]?.lessonsCompleted && (
                        <CheckCircle className="w-5 h-5 text-green-500" />
                      )}
                    </div>
                    {progress[topic.id]?.bestScore > 0 && (
                      <div className="mt-2 bg-gray-100 rounded-full h-2 overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-green-400 to-green-600 rounded-full transition-all"
                          style={{ width: `${progress[topic.id].bestScore}%` }}
                        />
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Tips */}
          <div className="max-w-4xl mx-auto px-4 pb-8">
            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-yellow-600 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-yellow-800">Tips Belajar</h4>
                  <p className="text-sm text-yellow-700 mt-1">
                    Baca materi terlebih dahulu, lalu kerjakan kuis untuk menguji pemahamanmu. 
                    Ulangi sampai mendapat skor sempurna! 💪
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    );
  }

  // TOPIC DETAIL PAGE
  if (page === 'topic' && selectedTopic) {
    const topicProgress = progress[selectedTopic.id];
    return (
      <AnimatePresence mode="wait">
        <motion.div
          key="topic"
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50"
        >
          <div className={`bg-gradient-to-r ${selectedTopic.color} text-white py-8 px-4`}>
            <div className="max-w-4xl mx-auto">
              <button 
                onClick={() => setPage('home')}
                className="flex items-center gap-1 text-white/80 hover:text-white mb-4 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Kembali
              </button>
              <div className="text-4xl mb-2">{selectedTopic.icon}</div>
              <h1 className="text-3xl font-bold">{selectedTopic.title}</h1>
              <p className="text-white/80 mt-1">{selectedTopic.description}</p>
            </div>
          </div>

          <div className="max-w-4xl mx-auto px-4 py-8">
            <div className="grid gap-4">
              {/* Lesson Card */}
              <motion.div 
                className="bg-white rounded-2xl shadow-md p-6"
                whileHover={{ scale: 1.01 }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                      <BookOpen className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800">Materi Pelajaran</h3>
                      <p className="text-sm text-gray-500">{selectedTopic.lessons.length} bagian materi</p>
                    </div>
                  </div>
                  {topicProgress?.lessonsCompleted && (
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-medium">
                      ✓ Selesai
                    </span>
                  )}
                </div>
                <button
                  onClick={() => startLesson(selectedTopic)}
                  className={`mt-4 w-full py-3 rounded-xl font-semibold text-white bg-gradient-to-r ${selectedTopic.color} hover:opacity-90 transition-opacity flex items-center justify-center gap-2`}
                >
                  <BookOpen className="w-5 h-5" />
                  {topicProgress?.lessonsCompleted ? 'Baca Ulang Materi' : 'Mulai Belajar'}
                  <ChevronRight className="w-5 h-5" />
                </button>
              </motion.div>

              {/* Quiz Card */}
              <motion.div 
                className="bg-white rounded-2xl shadow-md p-6"
                whileHover={{ scale: 1.01 }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                      <Brain className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800">Kuis & Latihan</h3>
                      <p className="text-sm text-gray-500">{selectedTopic.questions.length} soal latihan</p>
                    </div>
                  </div>
                  {topicProgress?.bestScore > 0 && (
                    <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-medium">
                      Skor: {topicProgress.bestScore}%
                    </span>
                  )}
                </div>
                <button
                  onClick={() => startQuiz(selectedTopic)}
                  className="mt-4 w-full py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-purple-500 to-purple-700 hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                >
                  <Zap className="w-5 h-5" />
                  Mulai Kuis
                  <ChevronRight className="w-5 h-5" />
                </button>
              </motion.div>

              {/* Progress Card */}
              {topicProgress && (
                <motion.div 
                  className="bg-white rounded-2xl shadow-md p-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                      <BarChart3 className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800">Progress Kamu</h3>
                      <p className="text-sm text-gray-500">Statistik pembelajaran</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center p-3 bg-gray-50 rounded-xl">
                      <div className="text-lg font-bold text-blue-600">
                        {topicProgress.lessonsCompleted ? '✓' : '✗'}
                      </div>
                      <div className="text-xs text-gray-500">Materi</div>
                    </div>
                    <div className="text-center p-3 bg-gray-50 rounded-xl">
                      <div className="text-lg font-bold text-purple-600">
                        {topicProgress.quizAttempts}x
                      </div>
                      <div className="text-xs text-gray-500">Percobaan</div>
                    </div>
                    <div className="text-center p-3 bg-gray-50 rounded-xl">
                      <div className="text-lg font-bold text-green-600">
                        {topicProgress.bestScore}%
                      </div>
                      <div className="text-xs text-gray-500">Skor Terbaik</div>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    );
  }

  // LESSON PAGE
  if (page === 'lesson' && selectedTopic) {
    return (
      <AnimatePresence mode="wait">
        <motion.div
          key="lesson"
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50"
        >
          <div className={`bg-gradient-to-r ${selectedTopic.color} text-white py-6 px-4`}>
            <div className="max-w-4xl mx-auto">
              <button 
                onClick={() => setPage('topic')}
                className="flex items-center gap-1 text-white/80 hover:text-white mb-3 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Kembali
              </button>
              <h1 className="text-xl font-bold">{selectedTopic.title} - Materi</h1>
              <div className="flex items-center gap-2 mt-2">
                <div className="flex-1 bg-white/30 rounded-full h-2">
                  <div 
                    className="bg-white rounded-full h-2 transition-all"
                    style={{ width: `${((lessonStep + 1) / selectedTopic.lessons.length) * 100}%` }}
                  />
                </div>
                <span className="text-sm text-white/80">
                  {lessonStep + 1}/{selectedTopic.lessons.length}
                </span>
              </div>
            </div>
          </div>

          <div className="max-w-4xl mx-auto px-4 py-8">
            <motion.div
              key={lessonStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                  <span className="font-bold text-indigo-600">{lessonStep + 1}</span>
                </div>
                <div className="w-2 h-2 bg-gray-300 rounded-full" />
                <h2 className="text-lg font-semibold text-gray-700">
                  Bagian {lessonStep + 1} dari {selectedTopic.lessons.length}
                </h2>
              </div>
              
              <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-100">
                <p className="text-gray-800 text-lg leading-relaxed">
                  {selectedTopic.lessons[lessonStep]}
                </p>
              </div>

              <div className="flex justify-between mt-8">
                <button
                  onClick={() => setLessonStep(Math.max(0, lessonStep - 1))}
                  disabled={lessonStep === 0}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gray-100 text-gray-700 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Sebelumnya
                </button>
                
                {lessonStep < selectedTopic.lessons.length - 1 ? (
                  <button
                    onClick={() => setLessonStep(lessonStep + 1)}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
                  >
                    Selanjutnya
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    onClick={completeLesson}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-green-600 text-white hover:bg-green-700 transition-colors"
                  >
                    <CheckCircle className="w-4 h-4" />
                    Selesai & Mulai Kuis
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>
    );
  }

  // QUIZ PAGE
  if (page === 'quiz' && selectedTopic) {
    const question = selectedTopic.questions[quizState.currentQuestion];
    const progressPercent = ((quizState.currentQuestion + 1) / selectedTopic.questions.length) * 100;

    return (
      <AnimatePresence mode="wait">
        <motion.div
          key="quiz"
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50"
        >
          <div className={`bg-gradient-to-r ${selectedTopic.color} text-white py-6 px-4`}>
            <div className="max-w-4xl mx-auto">
              <button 
                onClick={() => setPage('topic')}
                className="flex items-center gap-1 text-white/80 hover:text-white mb-3 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Keluar Kuis
              </button>
              <div className="flex items-center justify-between">
                <h1 className="text-xl font-bold">Kuis: {selectedTopic.title}</h1>
                <div className="flex items-center gap-2 bg-white/20 rounded-full px-3 py-1">
                  <Trophy className="w-4 h-4 text-yellow-300" />
                  <span className="font-bold">{quizState.score}/{quizState.currentQuestion + (quizState.selectedAnswer !== null ? 1 : 0)}</span>
                </div>
              </div>
              <div className="mt-3 bg-white/30 rounded-full h-2">
                <div 
                  className="bg-white rounded-full h-2 transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <p className="text-sm text-white/80 mt-1">
                Soal {quizState.currentQuestion + 1} dari {selectedTopic.questions.length}
              </p>
            </div>
          </div>

          <div className="max-w-4xl mx-auto px-4 py-8">
            <motion.div
              key={quizState.currentQuestion}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              {/* Difficulty Badge */}
              <div className="mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  question.difficulty === 'mudah' ? 'bg-green-100 text-green-700' :
                  question.difficulty === 'sedang' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {question.difficulty === 'mudah' ? '🟢 Mudah' : 
                   question.difficulty === 'sedang' ? '🟡 Sedang' : '🔴 Sulit'}
                </span>
              </div>

              {/* Question */}
              <h2 className="text-xl font-bold text-gray-800 mb-6">
                {question.question}
              </h2>

              {/* Options */}
              <div className="space-y-3">
                {question.options.map((option, index) => {
                  let buttonStyle = 'bg-gray-50 border-gray-200 hover:bg-indigo-50 hover:border-indigo-300';
                  
                  if (quizState.selectedAnswer !== null) {
                    if (index === question.correctAnswer) {
                      buttonStyle = 'bg-green-50 border-green-500 ring-2 ring-green-200';
                    } else if (index === quizState.selectedAnswer && index !== question.correctAnswer) {
                      buttonStyle = 'bg-red-50 border-red-500 ring-2 ring-red-200';
                    } else {
                      buttonStyle = 'bg-gray-50 border-gray-200 opacity-50';
                    }
                  }

                  return (
                    <motion.button
                      key={index}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleAnswer(index)}
                      disabled={quizState.selectedAnswer !== null}
                      className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-center gap-3 ${buttonStyle}`}
                    >
                      <span className="w-8 h-8 rounded-full bg-white border-2 border-current flex items-center justify-center text-sm font-bold shrink-0">
                        {String.fromCharCode(65 + index)}
                      </span>
                      <span className="font-medium text-gray-800">{option}</span>
                      {quizState.selectedAnswer !== null && index === question.correctAnswer && (
                        <CheckCircle className="w-5 h-5 text-green-500 ml-auto" />
                      )}
                      {quizState.selectedAnswer !== null && index === quizState.selectedAnswer && index !== question.correctAnswer && (
                        <XCircle className="w-5 h-5 text-red-500 ml-auto" />
                      )}
                    </motion.button>
                  );
                })}
              </div>

              {/* Explanation */}
              <AnimatePresence>
                {quizState.showExplanation && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-6"
                  >
                    <div className={`p-4 rounded-xl ${
                      quizState.selectedAnswer === question.correctAnswer 
                        ? 'bg-green-50 border border-green-200' 
                        : 'bg-orange-50 border border-orange-200'
                    }`}>
                      <div className="flex items-start gap-2">
                        {quizState.selectedAnswer === question.correctAnswer ? (
                          <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 shrink-0" />
                        ) : (
                          <XCircle className="w-5 h-5 text-orange-600 mt-0.5 shrink-0" />
                        )}
                        <div>
                          <p className={`font-semibold ${
                            quizState.selectedAnswer === question.correctAnswer ? 'text-green-700' : 'text-orange-700'
                          }`}>
                            {quizState.selectedAnswer === question.correctAnswer ? 'Benar! 🎉' : 'Kurang tepat 😊'}
                          </p>
                          <p className="text-gray-700 mt-1 text-sm">
                            {question.explanation}
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Next Button */}
              {quizState.showExplanation && (
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onClick={nextQuestion}
                  className="mt-6 w-full py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-500 to-purple-600 hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                >
                  {quizState.currentQuestion < selectedTopic.questions.length - 1 ? (
                    <>
                      Soal Berikutnya
                      <ArrowRight className="w-5 h-5" />
                    </>
                  ) : (
                    <>
                      Lihat Hasil
                      <Trophy className="w-5 h-5" />
                    </>
                  )}
                </motion.button>
              )}
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>
    );
  }

  // RESULT PAGE
  if (page === 'result' && selectedTopic) {
    const totalQuestions = selectedTopic.questions.length;
    const percentage = Math.round((quizState.score / totalQuestions) * 100);
    const topicProgress = progress[selectedTopic.id];

    let message = '';
    let emoji = '';
    let messageColor = '';
    
    if (percentage >= 90) {
      message = 'Luar Biasa! Kamu sangat menguasai materi ini!';
      emoji = '🏆';
      messageColor = 'text-yellow-600';
    } else if (percentage >= 70) {
      message = 'Bagus! Terus tingkatkan pemahamanmu!';
      emoji = '🌟';
      messageColor = 'text-green-600';
    } else if (percentage >= 50) {
      message = 'Cukup baik! Coba baca ulang materinya ya.';
      emoji = '💪';
      messageColor = 'text-blue-600';
    } else {
      message = 'Jangan menyerah! Baca materi dan coba lagi!';
      emoji = '📚';
      messageColor = 'text-purple-600';
    }

    return (
      <AnimatePresence mode="wait">
        <motion.div
          key="result"
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="bg-white rounded-3xl shadow-xl p-8 max-w-md w-full text-center"
          >
            <div className="text-6xl mb-4">{emoji}</div>
            <h1 className="text-2xl font-bold text-gray-800 mb-2">Kuis Selesai!</h1>
            <p className={`font-medium ${messageColor} mb-6`}>{message}</p>

            {/* Score Circle */}
            <div className="relative w-40 h-40 mx-auto mb-6">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50" cy="50" r="45"
                  fill="none"
                  stroke="#e5e7eb"
                  strokeWidth="8"
                />
                <circle
                  cx="50" cy="50" r="45"
                  fill="none"
                  stroke={percentage >= 70 ? '#10b981' : percentage >= 50 ? '#f59e0b' : '#ef4444'}
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={`${percentage * 2.83} 283`}
                  className="transition-all duration-1000"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-gray-800">{percentage}%</span>
                <span className="text-sm text-gray-500">{quizState.score}/{totalQuestions} benar</span>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-gray-50 rounded-xl p-3">
                <div className="text-lg font-bold text-indigo-600">
                  {topicProgress?.quizAttempts || 1}x
                </div>
                <div className="text-xs text-gray-500">Percobaan</div>
              </div>
              <div className="bg-gray-50 rounded-xl p-3">
                <div className="text-lg font-bold text-green-600">
                  {topicProgress?.bestScore || percentage}%
                </div>
                <div className="text-xs text-gray-500">Skor Terbaik</div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <button
                onClick={() => startQuiz(selectedTopic)}
                className="w-full py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-500 to-purple-600 hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-5 h-5" />
                Coba Lagi
              </button>
              <button
                onClick={() => startLesson(selectedTopic)}
                className="w-full py-3 rounded-xl font-semibold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 transition-colors flex items-center justify-center gap-2"
              >
                <BookOpen className="w-5 h-5" />
                Baca Materi
              </button>
              <button
                onClick={() => setPage('home')}
                className="w-full py-3 rounded-xl font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
              >
                <Home className="w-5 h-5" />
                Kembali ke Beranda
              </button>
            </div>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    );
  }

  return null;
}

export default App;
