import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Rocket, 
  Trophy, 
  Star, 
  MapPin, 
  ShieldAlert, 
  BookOpen, 
  CheckCircle2, 
  ChevronRight,
  RefreshCw,
  Home,
  User,
  Settings,
  X,
  Play,
  Navigation,
  Crosshair,
  Map as MapIcon,
  Info
} from 'lucide-react';

// Images from user request & high-quality space sources
const IMAGES = {
  astronaut: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBTDwE0vOQCPF8MEIq2JzW7Bigt3qxWwd960YyXko3_uzqdSqMd3wuBYuSNo_cStkdXj-Zsh1SJb6HNXIzU6l970V77FDo0fwTjk_h3bifYmfEzksKTSUqYtiR1hlSBvOKEc62-lTIMbPJijdyeapKeKXED24JeVHY-cJXTdtGYWdboIaFXPWoGv18WS9HFs_Q-FgRYYiz4cPzP6dV3slxY2xAvbAif_9w4J2uwwPZi2b1Ub3mzXrbr1jbgnkDA7RMRqkWaXM3ewjY',
  marsColony: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCXRN8WKkhbfi17p_r9lQUU9hjPK-20BCaHR6uPejxdec6cDVgNBLGwo6aZzGhimeqR53DXXW4Y-iJD26AhBfH3ImUEXkzrMDuqu8BbP3QqfGautxRuo_Qqvlow7w1YOZpiWcX7XM2KdCYlJQgZpawwVzWktLTl9Xsi-XcLerRLxcmVW8sTbTI_yrMdzZf4K8GwKjnakDiNXHbhBzNR0Z5Tzj9_V6T18COuqmyNvWlb42vtn6mC__BaRy22RBphZlPuc02K-V5WFds',
  commander: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDak6Llb8pzBNX7kGaRsSW7O28fFulUAcCFdwLgxKM6vYafcoR8QEFvf3SOxt2mVunM_mFrPAwR96-b7jUnLQJn7shG7G9JKKCI23Y4ovo7xqnKOz-uOIj6SmDMjo8v2ZjBqCVmVaxbEiv_nsgtNIhWaMImvVKP20Za53ZLtAuBmPJ0cLJMQaWtzBwofAa0Uc-sADHeIWSAqkP8NadRzNlksC9pkT8KKsqFfWnFKzO-5nkUy_pNqKIVvloCa9gE8xm7OL78VisRJxU',
  galaxy: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCTsbHjZuekYRdrOE36_Ai1YPJKKyAG04NSQ-AHoS0NRH0j3Z_KlzOOc-aSVagTii8uz3n9fE5rqP3DInvFtJod7KaSEKhNOrhbdaZpPcIzouOGDZg8BZGT29B6XTMYW63hIXF06GrHa5mXkN1-sUWV90k8aNIlmC74qCvzyM2TBK5K5Y8KtRgY1CjacgnJ32ET8MmQLux3tqvkd4Y2pZ5WgzdxoQw6fUhW8miZs6kBWsaYKVKFYNn8tE2AvL7LzCf6XMzu65jef_Y',
  nyscMap: 'https://nysc.kywa.or.kr/content/images/guide/guide_floor02.png',
  marsExplorationImages: [
    'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?auto=format&fit=crop&q=80&w=800',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCXRN8WKkhbfi17p_r9lQUU9hjPK-20BCaHR6uPejxdec6cDVgNBLGwo6aZzGhimeqR53DXXW4Y-iJD26AhBfH3ImUEXkzrMDuqu8BbP3QqfGautxRuo_Qqvlow7w1YOZpiWcX7XM2KdCYlJQgZpawwVzWktLTl9Xsi-XcLerRLxcmVW8sTbTI_yrMadsZf4K8GwKjnakDiNXHbhBzNR0Z5Tzj9_V6T18COuqmyNvWlb42vtn6mC__BaRy22RBphZlPuc02K-V5WFds',
    'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&q=80&w=800'
  ]
};

interface GameProps {
  onComplete: () => void;
  onExit: () => void;
}

// Map Hotspots Data
const MAP_HOTSPOTS = [
  {
    id: 'main',
    name: '본관 메인센터',
    coords: '34°35\'17"N 127°29\'12"E',
    x: '45%', y: '50%',
    question: "우주센터 본관의 주요 역할은 무엇인가요?",
    options: ["우주선 발사 전용", "우주 과학 교육 및 전시", "화성 거주지 연구", "로켓 엔진 제작"],
    correct: 1
  },
  {
    id: 'dorm',
    name: '생활관 (덕흥관)',
    coords: '34°35\'12"N 127°29\'14"E',
    x: '65%', y: '60%',
    question: "단기 교육을 받는 대원들이 머무는 곳의 이름은?",
    options: ["나로호텔", "고흥캠프", "덕흥관", "우주민박"],
    correct: 2
  },
  {
    id: 'launch',
    name: '로켓 발사장',
    coords: '34°35\'20"N 127°29\'05"E',
    x: '30%', y: '40%',
    question: "우리나라 최초의 자력 발사체 이름은?",
    options: ["나로호", "누리호", "아리랑호", "우궁호"],
    correct: 1
  },
  {
    id: 'planet',
    name: '천체투영관',
    coords: '34°35\'18"N 127°29\'08"E',
    x: '40%', y: '55%',
    question: "반구형 스크린에 밤하늘을 투영하는 장치는?",
    options: ["현미경", "투영기(Planetarium)", "반사경", "오르골"],
    correct: 1
  },
  {
    id: 'naro_center',
    name: '나로우주센터',
    coords: '34°25\'55"N 127°32\'06"E',
    x: '50%', y: '85%',
    question: "나로우주센터에서 발사된 우리나라 최초의 발사체는?",
    options: ["나로호", "누리호", "아리랑호", "천궁호"],
    correct: 0
  },
  {
    id: 'ssukseom',
    name: '쑥섬 (애도)',
    coords: '34°27\'25"N 127°07\'37"E',
    x: '15%', y: '80%',
    question: "쑥섬은 'OO이 가득한 섬'으로 유명합니다. OO은?",
    options: ["강아지", "고양이", "너구리", "토끼"],
    correct: 1
  },
  {
    id: 'nokdong',
    name: '녹동항',
    coords: '34°31\'33"N 127°08\'06"E',
    x: '10%', y: '30%',
    question: "녹동항에서 매주 토요일 밤에 열리는 화려한 공연은?",
    options: ["불꽃쇼", "드론쇼", "마술쇼", "레이저쇼"],
    correct: 1
  },
  {
    id: 'palyoung',
    name: '팔영대교',
    coords: '34°37\'08"N 127°28\'05"E',
    x: '40%', y: '15%',
    question: "팔영대교는 전라남도 고흥과 어디를 연결하나요?",
    options: ["순천", "여수", "완도", "보성"],
    correct: 1
  }
];

// New: GPS Satellite Map Component
const GPSMap: React.FC<{ onQuizSolve: (id: string) => void }> = ({ onQuizSolve }) => {
  const [selectedSpot, setSelectedSpot] = useState<typeof MAP_HOTSPOTS[0] | null>(null);
  const [quizState, setQuizState] = useState<'info' | 'quiz' | 'correct' | 'wrong'>('info');

  const handleSpotClick = (spot: typeof MAP_HOTSPOTS[0]) => {
    setSelectedSpot(spot);
    setQuizState('info');
  };

  const handleAnswer = (idx: number) => {
    if (selectedSpot && idx === selectedSpot.correct) {
      setQuizState('correct');
      onQuizSolve(selectedSpot.id);
    } else {
      setQuizState('wrong');
    }
  };

  return (
    <div className="w-full h-full flex flex-col gap-6 min-h-[800px]">
      {/* Map Section - Fixed height issue with absolute positioning */}
      <div className="flex-[5] min-h-[500px] glass-panel rounded-3xl overflow-hidden relative border-slate-700 shadow-2xl">
        {/* Google Maps Embed - Refined coordinates and satellite view format */}
        <iframe 
          title="NYSC Map"
          className="absolute inset-0 w-full h-full z-0"
          frameBorder="0" 
          style={{ border: 0 }} 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13160.414704874312!2d127.4816434!3d34.5881944!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3571d02c544e3e61%3A0xc304ec566810c99a!2z6rWt66a97LKt7IaM6YWE7Jqw7KO87IS87YSw!5e1!3m2!1sko!2skr!4v1716020000000!5m2!1sko!2skr"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>

        {/* Spot Detail Modal (Floating Over Map) */}
        <AnimatePresence>
            {selectedSpot && (
                <motion.div 
                    initial={{ x: 300, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: 300, opacity: 0 }}
                    className="absolute top-6 right-6 bottom-6 w-80 glass-panel rounded-2xl p-6 border-slate-700 shadow-2xl flex flex-col pointer-events-auto z-30 overflow-hidden"
                >
                    <div className="flex justify-between items-start mb-4">
                        <div className="bg-sky-500/10 text-sky-400 p-2 rounded-lg">
                            <Info className="w-5 h-5" />
                        </div>
                        <button onClick={() => setSelectedSpot(null)} className="p-1 hover:bg-slate-800 rounded-lg">
                            <X className="w-4 h-4 text-slate-500" />
                        </button>
                    </div>

                    <h3 className="text-xl font-display font-bold text-white mb-1 leading-tight">{selectedSpot.name}</h3>
                    <p className="text-[10px] font-mono text-sky-400 mb-6 bg-sky-950/30 p-2 rounded-lg border border-sky-900/30">
                        GPS: {selectedSpot.coords}
                    </p>

                    <div className="flex-1 overflow-y-auto no-scrollbar">
                        {quizState === 'info' && (
                            <div className="space-y-4">
                                <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 text-xs leading-relaxed text-slate-300">
                                    해당 위치의 보안 데이터를 갱신하기 위해 훈련 퀴즈를 완료해야 합니다.
                                </div>
                                <button 
                                    onClick={() => setQuizState('quiz')}
                                    className="w-full py-4 bg-sky-500 text-white font-bold rounded-xl glow-blue uppercase tracking-widest text-[10px]"
                                >
                                    미션 퀴즈 시작
                                </button>
                            </div>
                        )}

                        {quizState === 'quiz' && (
                            <div className="space-y-4">
                                <p className="text-sm font-bold text-white mb-6 leading-relaxed ring-1 ring-slate-800 p-3 rounded-lg bg-slate-950/50">{selectedSpot.question}</p>
                                <div className="grid grid-cols-1 gap-2">
                                    {selectedSpot.options.map((opt, i) => (
                                        <button 
                                            key={i}
                                            onClick={() => handleAnswer(i)}
                                            className="w-full text-left p-4 rounded-xl bg-slate-800 border border-slate-700 hover:border-sky-500 hover:bg-sky-900/20 text-xs transition-all group"
                                        >
                                            <span className="text-sky-500 mr-2 group-hover:text-white transition-colors">{i+1}.</span> {opt}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {quizState === 'correct' && (
                            <div className="text-center py-10">
                                <motion.div 
                                    initial={{ scale: 0 }} 
                                    animate={{ scale: 1 }} 
                                    className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-green-500/30"
                                >
                                    <CheckCircle2 className="w-8 h-8 text-green-500" />
                                </motion.div>
                                <h4 className="text-xl font-bold text-white mb-2">분석 완료</h4>
                                <p className="text-xs text-slate-500 mb-8">데이터 동기화가 성공적으로 완료되었습니다.</p>
                                <button 
                                    onClick={() => setSelectedSpot(null)}
                                    className="w-full py-3 bg-slate-800 text-white font-bold rounded-xl"
                                >
                                    다음 지역 탐사
                                </button>
                            </div>
                        )}

                        {quizState === 'wrong' && (
                            <div className="text-center py-10">
                                <ShieldAlert className="w-16 h-16 text-rose-500 mx-auto mb-4 animate-pulse" />
                                <h4 className="text-xl font-bold text-white mb-2 uppercase tracking-tighter">부정확한 신호</h4>
                                <p className="text-xs text-rose-400 mb-8 italic">데이터 오류가 감지되었습니다. 다시 입력이 필요합니다.</p>
                                <button 
                                    onClick={() => setQuizState('quiz')}
                                    className="w-full py-3 bg-rose-600 text-white font-bold rounded-xl shadow-lg shadow-rose-900/20"
                                >
                                    다시 훈련하기
                                </button>
                            </div>
                        )}
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
      </div>

      {/* Bottom Data Grid */}
      <div className="flex-1 flex flex-col gap-4">
        <div className="flex items-center gap-2 bg-sky-950/30 border border-sky-900/30 p-3 rounded-xl w-fit">
            <Info className="w-4 h-4 text-sky-400" />
            <p className="text-xs text-sky-200 font-medium tracking-tight">아래 지역 카드를 선택하여 해당 지역의 미션 퀴즈를 풀 수 있습니다.</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pb-4">
            {MAP_HOTSPOTS.map((hotspot) => (
                <motion.div 
                    key={hotspot.id}
                    whileHover={{ y: -4 }}
                    onClick={() => handleSpotClick(hotspot)}
                    className="bg-slate-900/50 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between group cursor-pointer hover:bg-slate-900 transition-all hover:border-sky-500/30"
                >
                    <div className="flex justify-between items-start mb-2">
                        <div className="text-sky-500 font-bold text-[10px] uppercase tracking-widest">{hotspot.id} sector</div>
                        <Info className="w-3 h-3 text-slate-700 group-hover:text-sky-400" />
                    </div>
                    <h4 className="text-sm font-bold text-white mb-1">{hotspot.name}</h4>
                    <p className="text-[9px] font-mono text-slate-500 group-hover:text-slate-300 transition-colors uppercase">{hotspot.coords}</p>
                    <div className="mt-4 flex items-center gap-2">
                        <div className="h-1 flex-1 bg-slate-800 rounded-full overflow-hidden">
                            <div className="h-full bg-sky-500 w-[100%] opacity-20"></div>
                        </div>
                    </div>
                </motion.div>
            ))}
        </div>
      </div>

    </div>
  );
};


// Mini Game 1: Space Quiz
const SpaceQuiz: React.FC<GameProps> = ({ onComplete, onExit }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const questions = [
    {
      q: "태양계에서 가장 큰 행성은 무엇인가요?",
      a: ["지구", "목성", "화성", "토성"],
      correct: 1
    },
    {
      q: "태양에서 가장 가까운 행성은?",
      a: ["금성", "수성", "지구", "화성"],
      correct: 1
    },
    {
      q: "반짝이는 별무리를 무엇이라고 하나요?",
      a: ["은하", "성단", "성운", "행성"],
      correct: 1
    }
  ];

  const handleAnswer = (idx: number) => {
    if (idx === questions[currentQuestion].correct) {
      setScore(score + 1);
    }
    
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setFinished(true);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-panel p-8 rounded-2xl w-full max-w-md text-center shadow-xl border-neon-blue/20 relative overflow-hidden"
    >
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <img src={IMAGES.galaxy} alt="Galaxy" className="w-full h-full object-cover" />
      </div>
      <div className="relative z-10">
        <h2 className="text-2xl font-display font-bold text-neon-blue mb-6 tracking-tight uppercase">우주 상식 퀴즈</h2>
        
        {!finished ? (
          <div>
            <div className="mb-4 text-[10px] text-sky-400 tracking-widest uppercase font-bold">질문 {currentQuestion + 1} / {questions.length}</div>
            <p className="text-lg mb-8 leading-tight text-white font-medium">{questions[currentQuestion].q}</p>
            <div className="grid grid-cols-1 gap-3">
              {questions[currentQuestion].a.map((ans, i) => (
                <button
                  key={i}
                  onClick={() => handleAnswer(i)}
                  className="py-4 px-6 bg-slate-800/80 hover:bg-sky-600/30 border border-slate-700/50 rounded-xl transition-all text-left text-on-surface hover:border-neon-blue backdrop-blur-sm"
                >
                  <span className="text-sky-500 mr-2 font-bold">{i+1}.</span> {ans}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="py-8">
            <CheckCircle2 className="w-16 h-16 text-neon-blue mx-auto mb-4" />
            <h3 className="text-2xl mb-2 font-bold text-white">미션 완료!</h3>
            <p className="text-slate-400 mb-8">당신의 점수는 {score} / {questions.length} 입니다.</p>
            <button 
              onClick={onComplete}
              className="w-full py-4 bg-sky-500 text-white font-bold rounded-xl glow-blue uppercase tracking-widest"
            >
              스탬프 획득
            </button>
          </div>
        )}
        <button onClick={onExit} className="mt-4 text-slate-500 text-xs hover:text-slate-300 transition-colors uppercase font-bold tracking-tighter italic">시스템 복귀</button>
      </div>
    </motion.div>
  );
};

// Mini Game 2: Meteor Dodge
const MeteorDodge: React.FC<GameProps> = ({ onComplete, onExit }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'gameOver' | 'win'>('idle');
  const [score, setScore] = useState(0);
  const WIN_SCORE = 15;

  useEffect(() => {
    if (gameState !== 'playing') return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let shipX = canvas.width / 2;
    let asteroids: { x: number; y: number; speed: number; size: number }[] = [];
    let frame = 0;
    let animationFrameId: number;

    const spawnAsteroid = () => {
      asteroids.push({
        x: Math.random() * canvas.width,
        y: -20,
        speed: 2 + Math.random() * 3,
        size: 15 + Math.random() * 20
      });
    };

    const update = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw stars background
      ctx.fillStyle = '#020617';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw ship
      ctx.fillStyle = '#0ea5e9';
      ctx.beginPath();
      ctx.moveTo(shipX, canvas.height - 40);
      ctx.lineTo(shipX - 15, canvas.height - 10);
      ctx.lineTo(shipX + 15, canvas.height - 10);
      ctx.closePath();
      ctx.fill();

      // Update & Draw asteroids
      asteroids.forEach((ast, index) => {
        ast.y += ast.speed;
        
        ctx.fillStyle = '#475569';
        ctx.beginPath();
        ctx.arc(ast.x, ast.y, ast.size, 0, Math.PI * 2);
        ctx.fill();

        // Collision detection
        const dx = ast.x - shipX;
        const dy = ast.y - (canvas.height - 25);
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < ast.size + 10) {
          setGameState('gameOver');
        }

        if (ast.y > canvas.height + 20) {
          asteroids.splice(index, 1);
          setScore(s => {
            if (s + 1 >= WIN_SCORE) {
              setGameState('win');
            }
            return s + 1;
          });
        }
      });

      if (frame % 30 === 0) spawnAsteroid();
      frame++;
      animationFrameId = requestAnimationFrame(update);
    };

    update();

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      shipX = e.clientX - rect.left;
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    return () => {
      cancelAnimationFrame(animationFrameId);
      canvas.removeEventListener('mousemove', handleMouseMove);
    };
  }, [gameState]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel p-6 rounded-3xl w-full max-w-lg text-center border-slate-700/50"
    >
      <div className="mb-4 flex justify-between items-center px-2">
        <h2 className="text-xl font-display font-bold text-sky-400 uppercase">운석 피하기 미션</h2>
        <div className="text-secondary font-bold text-sm">목표: {score} / {WIN_SCORE}</div>
      </div>
      
      <div className="relative overflow-hidden rounded-2xl bg-black border border-slate-700/50 mb-6 touch-none">
        <canvas 
          ref={canvasRef} 
          width={400} 
          height={400} 
          className="w-full max-w-full cursor-none"
        />
        
        {gameState === 'idle' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/80 p-8">
            <Rocket className="w-12 h-12 text-sky-400 mb-4 animate-bounce" />
            <h3 className="text-xl mb-4 text-center font-display font-medium">우주선을 움직여<br/>운석을 피하고 궤도를 탈출하세요!</h3>
            <button 
              onClick={() => { setGameState('playing'); setScore(0); }}
              className="px-8 py-3 bg-sky-500 text-white font-bold rounded-full glow-blue tracking-tighter"
            >
              시뮬레이션 시작
            </button>
          </div>
        )}

        {gameState === 'gameOver' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-rose-950/60 backdrop-blur-sm">
            <h3 className="text-2xl font-bold text-white mb-4 uppercase tracking-tighter">🚨 엔진 정지!</h3>
            <button 
              onClick={() => { setGameState('playing'); setScore(0); }}
              className="px-8 py-3 bg-white text-black font-bold rounded-full hover:scale-105 active:scale-95 transition-all text-xs"
            >
              시스템 재시동
            </button>
          </div>
        )}

        {gameState === 'win' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/90 backdrop-blur-md">
            <Trophy className="w-16 h-16 text-amber-400 mb-4" />
            <h3 className="text-2xl font-bold mb-6 text-white uppercase font-display">행성 진입 성공!</h3>
            <button 
              onClick={onComplete}
              className="px-8 py-3 bg-sky-500 text-white font-bold rounded-full glow-blue uppercase tracking-widest text-sm"
            >
              스탬프 수령
            </button>
          </div>
        )}
      </div>
      
      <button onClick={onExit} className="text-slate-500 text-xs hover:text-slate-300 transition-colors uppercase font-bold">센터 복귀</button>
    </motion.div>
  );
};

// New: Mars Exploration Process
const MarsExploration: React.FC<GameProps> = ({ onComplete, onExit }) => {
    const [step, setStep] = useState(0);
    const [videoWatched, setVideoWatched] = useState(false);

    const handleNext = () => {
        if (step < IMAGES.marsExplorationImages.length - 1) {
            setStep(step + 1);
        } else {
            setStep(IMAGES.marsExplorationImages.length); // Next is video
        }
    };

    return (
        <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-panel p-6 rounded-3xl w-full max-w-2xl bg-slate-900"
        >
            <div className="flex justify-between items-center mb-6">
                 <div>
                    <h2 className="text-2xl font-display font-bold text-orange-400 uppercase">화성 탐사 시뮬레이션</h2>
                    <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">단계: {Math.min(step + 1, 6)} / 6</p>
                 </div>
                 <button onClick={onExit} className="p-2 hover:bg-slate-800 rounded-lg transition-all">
                    <X className="w-6 h-6 text-slate-500" />
                 </button>
            </div>

            <div className="aspect-video w-full rounded-2xl overflow-hidden mb-6 bg-black shadow-2xl relative">
                {step < IMAGES.marsExplorationImages.length ? (
                    <motion.img 
                        key={step}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        src={IMAGES.marsExplorationImages[step]} 
                        className="w-full h-full object-cover" 
                    />
                ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-slate-950">
                        {videoWatched ? (
                            <div className="w-full h-full">
                                <iframe 
                                    className="w-full h-full"
                                    src="https://www.youtube.com/embed/P4boyXQuUIw?autoplay=1" 
                                    title="Mars Rover" 
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                                    allowFullScreen
                                ></iframe>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center">
                                <Play className="w-16 h-16 text-rose-500 mb-6 animate-pulse cursor-pointer hover:scale-110 transition-transform" onClick={() => setVideoWatched(true)} />
                                <h3 className="text-xl font-bold mb-2">마지막 단계: 탐사 로버 영상 보기</h3>
                                <p className="text-slate-400 text-sm mb-6">NASA의 큐리오시티 로버가 촬영한 생생한 화성 영상을 시청하세요.</p>
                                <button 
                                    onClick={() => setVideoWatched(true)}
                                    className="px-8 py-3 bg-rose-600/20 text-rose-400 border border-rose-500/30 font-bold rounded-xl"
                                >
                                    영상 감상하기
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </div>

            <div className="flex justify-between items-center">
                <p className="text-xs text-slate-400 max-w-xs italic">
                    {step < IMAGES.marsExplorationImages.length 
                        ? "화성 지표면과 기지의 모습을 꼼꼼히 확인하세요."
                        : videoWatched ? "영상을 모두 보셨다면 미션을 완료하세요!" : "영상을 시청하면 미션을 성공할 수 있습니다."}
                </p>
                {step < IMAGES.marsExplorationImages.length ? (
                    <button 
                        onClick={handleNext}
                        className="px-8 py-3 bg-orange-600 text-white font-bold rounded-xl shadow-xl hover:bg-orange-500 transition-all flex items-center gap-2"
                    >
                        다음 상세 확인 <ChevronRight className="w-4 h-4" />
                    </button>
                ) : videoWatched ? (
                    <button 
                        onClick={onComplete}
                        className="px-8 py-3 bg-green-600 text-white font-bold rounded-xl shadow-xl hover:bg-green-500 transition-all uppercase tracking-widest"
                    >
                        탐사 완료 & 스탬프 받기
                    </button>
                ) : null}
            </div>
        </motion.div>
    );
};

export default function App() {
  const [view, setView] = useState<'home' | 'gps'>('home');
  const [stamps, setStamps] = useState<boolean[]>([false, false, false]);
  const [activeGame, setActiveGame] = useState<number | null>(null);
  const [showFinalReward, setShowFinalReward] = useState(false);
  const [showMap, setShowMap] = useState(false);

  const missions = [
    { 
      id: 0, 
      title: "우주 과학실", 
      desc: "우주 지식을 테스트하고 지적 대원이 되세요.", 
      icon: <BookOpen className="w-6 h-6" />,
      color: "from-sky-500 to-indigo-600" 
    },
    { 
      id: 1, 
      title: "비행 시뮬레이터", 
      desc: "우주선을 조종해 치명적인 운석을 피하세요.", 
      icon: <Rocket className="w-6 h-6" />,
      color: "from-purple-500 to-pink-600" 
    },
    { 
      id: 2, 
      title: "화성 기지 탐사", 
      desc: "화성의 신비를 시각 정보로 탐험하세요.", 
      icon: <MapPin className="w-6 h-6" />,
      color: "from-orange-500 to-red-600" 
    }
  ];

  const handleCompleteMission = (id: number) => {
    const nextStamps = [...stamps];
    nextStamps[id] = true;
    setStamps(nextStamps);
    setActiveGame(null);
    
    if (nextStamps.every(s => s)) {
      setTimeout(() => setShowFinalReward(true), 1000);
    }
  };

  const handleStartMission = (id: number) => {
    setActiveGame(id);
  };

  return (
    <div className="min-h-screen bg-slate-950 pb-24 relative overflow-hidden text-slate-100 font-sans">
      {/* Background decoration */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 w-96 h-96 bg-sky-500/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-40 right-20 w-80 h-80 bg-cosmic-purple/5 rounded-full blur-[100px]" />
      </div>

      <header className="glass-panel sticky top-0 z-50 px-8 py-4 flex justify-between items-center shadow-lg border-b border-slate-800 bg-slate-900/50 backdrop-blur-md text-white">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full border-2 border-sky-500 p-0.5 overflow-hidden shadow-[0_0_15px_rgba(14,165,233,0.5)]">
            <img src={IMAGES.astronaut} alt="Profile" className="w-full h-full object-cover rounded-full" />
          </div>
          <h1 className="font-display font-bold text-lg tracking-tight uppercase">국립청소년우주센터 <span className="text-sky-400 font-normal ml-2 opacity-60">STAMP TOUR</span></h1>
        </div>
        <div className="flex items-center gap-2 bg-slate-800/80 px-4 py-1.5 rounded-full border border-sky-500/20">
          <span className="w-2 h-2 bg-sky-500 rounded-full animate-pulse"></span>
          <span className="text-sky-400 text-[10px] font-bold font-display uppercase tracking-wider">탐사 작전 중</span>
        </div>
      </header>

      <main className="max-w-[1200px] mx-auto p-6 relative z-10 h-full md:min-h-[calc(100vh-140px)]">
        {view === 'home' ? (
          <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-3 gap-4 h-full">
            {/* Stamp Status Card (Large) */}
            <section className="md:col-span-2 md:row-span-2 bg-slate-900 border border-slate-800 rounded-3xl p-6 flex flex-col backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute -right-20 -top-20 w-64 h-64 bg-cosmic-purple/10 rounded-full blur-3xl shadow-2xl transition-transform group-hover:scale-110"></div>
              
              <div className="flex justify-between items-start mb-6 relative z-10">
                <div>
                  <h2 className="text-2xl font-display font-bold text-white mb-1 uppercase tracking-tight">스탬프 현황</h2>
                  <p className="text-slate-400 text-sm">3개의 도전 과제 중 {stamps.filter(s => s).length}개를 획득했습니다.</p>
                </div>
                <div className="text-right">
                  <span className="text-4xl font-black text-sky-500">{Math.round((stamps.filter(s => s).length / 3) * 100)}%</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 flex-1 relative z-10">
                {missions.map((m, i) => (
                  <motion.div 
                    key={m.id}
                    whileHover={{ scale: 1.02 }}
                    className={`rounded-2xl flex flex-col items-center justify-center gap-3 p-4 relative overflow-hidden transition-all border-2 ${stamps[i] ? 'bg-slate-800/50 border-sky-500/50' : 'bg-slate-800/20 border-dashed border-slate-700 grayscale opacity-40'}`}
                  >
                    {stamps[i] && <div className="absolute top-0 right-0 p-1 bg-sky-500 text-[8px] font-bold px-2 rounded-bl-lg uppercase text-white">Completed</div>}
                    <div className={`text-5xl ${stamps[i] ? 'filter drop-shadow-[0_0_8px_rgba(14,165,233,0.8)]' : ''}`}>
                      {m.id === 0 ? "🔭" : m.id === 1 ? "🚀" : "🪐"}
                    </div>
                    <span className="text-[10px] font-bold text-center uppercase tracking-tighter text-slate-300">{m.title}</span>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* Mission Details Interface - Bento 3rd column */}
            <section className="md:col-span-1 md:row-span-2 bg-slate-900 border border-slate-800 rounded-3xl p-5 flex flex-col overflow-hidden">
              <div className="bg-sky-500/10 text-sky-400 text-[10px] font-bold px-2 py-1 rounded w-fit mb-3 uppercase tracking-wider">Missions Panel</div>
              <h3 className="text-lg font-display font-bold text-white mb-4 uppercase text-shadow">대기 중인 임무</h3>
              
              <div className="space-y-3 flex-1 overflow-y-auto no-scrollbar pr-1">
                {missions.map((m) => (
                  <motion.div 
                    key={m.id}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => !stamps[m.id] && handleStartMission(m.id)}
                    className={`p-4 rounded-xl border flex flex-col gap-2 transition-all group ${stamps[m.id] ? 'bg-slate-800/40 border-slate-800/50 grayscale' : 'bg-slate-800 border-slate-700 cursor-pointer hover:border-sky-500'}`}
                  >
                    <div className="flex justify-between items-center">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center bg-gradient-to-br ${m.color} shadow-lg shadow-black/40`}>
                        {m.icon}
                      </div>
                      {stamps[m.id] ? <CheckCircle2 className="w-4 h-4 text-green-500" /> : <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-sky-500" />}
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-white uppercase tracking-tighter">{m.title}</h5>
                      <p className="text-[10px] text-slate-500 leading-tight line-clamp-1">{m.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
              <p className="text-[10px] text-slate-600 text-center italic mt-4">시스템이 당신의 도전을 기다립니다.</p>
            </section>

            {/* Hero Detail / Info card - Bento 4th column top */}
            <section className="md:col-span-1 md:row-span-1 bg-slate-900 border border-slate-800 rounded-3xl p-5 relative group overflow-hidden">
              <div className="bg-rose-500/10 text-rose-400 text-[10px] font-bold px-2 py-1 rounded w-fit mb-2 uppercase tracking-wider">Highlight</div>
              <h3 className="text-lg font-bold text-white leading-tight">심우주 통신실</h3>
              <p className="text-[10px] text-slate-400 mb-3 line-clamp-2">지구와의 실시간 교신 상태를 확인하고 데이터를 송신하세요.</p>
              
              <div className="h-16 rounded-xl overflow-hidden relative border border-slate-800">
                <img src={IMAGES.galaxy} className="w-full h-full object-cover opacity-60 group-hover:scale-125 transition-transform duration-[3000ms]" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-[8px] font-black text-sky-400 animate-pulse uppercase">Signal Stable</span>
                </div>
              </div>
            </section>

            {/* Space Weather - Bento 4th column middle */}
            <section className="md:col-span-1 md:row-span-1 bg-gradient-to-br from-indigo-950 to-slate-900 border border-indigo-500/30 rounded-3xl p-5 flex flex-col justify-between group">
              <h3 className="text-xs font-bold text-indigo-300 flex items-center gap-2">
                <span className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse"></span> 실시간 우주 날씨
              </h3>
              <div className="flex items-end gap-3 my-2 group-hover:translate-x-1 transition-transform">
                <span className="text-4xl font-display font-light text-white leading-none">K5</span>
                <span className="text-[10px] text-indigo-400 mb-1 leading-tight uppercase font-bold">지자기 폭풍<br/>주의보</span>
              </div>
              <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden border border-white/5 shadow-inner">
                <div className="h-full bg-indigo-500 w-[70%]"></div>
              </div>
            </section>

            {/* Facilities / Map (Bottom Wide) */}
            <section className="md:col-span-3 md:row-span-1 bg-slate-900 border border-slate-800 rounded-3xl p-5 flex gap-6 backdrop-blur-sm">
              <div className="hidden lg:flex w-1/3 h-full bg-slate-800/50 rounded-2xl items-center justify-center relative overflow-hidden group border border-slate-700">
                <div className="absolute inset-0 bg-sky-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative z-10 text-center">
                  <MapPin className="w-6 h-6 text-sky-500 mx-auto mb-1 animate-bounce" />
                  <div className="text-[8px] font-bold text-sky-400 uppercase tracking-widest leading-none mb-1">Current Sector</div>
                  <div className="text-sm font-display font-bold text-white tracking-tight">1층 로비 홀</div>
                </div>
              </div>
              <div className="flex-1">
                <h3 className="font-display font-bold mb-3 text-white uppercase text-sm tracking-tight flex justify-between items-center">
                    센터 시설 및 공간 안내
                    <span className="text-[10px] font-normal text-slate-500">Facility Guide</span>
                </h3>
                <div className="grid grid-cols-2 gap-y-2 gap-x-4">
                  <div className="flex items-center gap-2 text-[11px] text-slate-400 group cursor-default">
                    <div className="w-2 h-2 rounded-full bg-sky-500 shadow-[0_0_5px_rgba(14,165,233,1)]"></div> S.O.S 과학전시관
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-slate-400 group cursor-default">
                    <div className="w-2 h-2 rounded-full bg-amber-500"></div> 4D 시뮬레이션실
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-slate-400 group cursor-default">
                    <div className="w-2 h-2 rounded-full bg-purple-500"></div> 천체 투영관
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-slate-400 group cursor-default">
                    <div className="w-2 h-2 rounded-full bg-emerald-500"></div> 로켓 발사장
                  </div>
                </div>
                <button 
                    onClick={() => setView('gps')}
                    className="mt-4 w-full bg-slate-800/80 hover:bg-sky-900/40 hover:text-sky-300 py-2.5 rounded-xl text-[10px] font-bold text-slate-400 border border-slate-700 transition-all uppercase tracking-widest"
                >
                  GPS 탐사 시스템 접속
                </button>
              </div>
            </section>

            {/* Honors Detail - Bento Bottom Right */}
            <section className="md:col-span-1 md:row-span-1 bg-slate-900 border border-slate-800 rounded-3xl p-5 flex flex-col items-center justify-center text-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-amber-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="w-14 h-14 bg-gradient-to-tr from-amber-500/80 to-yellow-200/50 rounded-full flex items-center justify-center text-4xl mb-2 shadow-2xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                🚀
              </div>
              <h3 className="text-xs font-bold text-white uppercase tracking-tight">명예 우주대원</h3>
              <p className="text-[9px] text-slate-500 mt-1 uppercase tracking-widest font-bold">Rank {stamps.filter(s => s).length + 1} 인증</p>
            </section>
          </div>
        ) : (
          <GPSMap onQuizSolve={(id) => console.log('Solved trivia for:', id)} />
        )}
      </main>

      <footer className="max-w-[1200px] mx-auto h-16 px-8 flex items-center justify-between text-[10px] text-slate-600 border-t border-slate-900/50 relative z-10 bg-slate-950">
        <div className="flex flex-col gap-1">
            <p>© 2026 국립청소년우주센터 스탬프투어</p>
            <p className="text-slate-700 uppercase tracking-tighter font-bold font-display">Center for National Youth Space Experience</p>
        </div>
        <div className="flex gap-6 items-center">
          <div className="flex flex-col items-end opacity-60">
              <span>ADMIN: 061-830-1500</span>
              <span>GPS: 전라남도 고흥군 동일면 덕흥양쪽길 200</span>
          </div>
          <span className="text-sky-600 font-black cursor-pointer hover:text-sky-400">SUPPORT</span>
        </div>
      </footer>

      {/* Navigation (Mobile Style Interface) */}
      <nav className="fixed bottom-0 left-0 right-0 glass-panel border-t border-slate-800/50 px-8 py-4 flex justify-center items-center z-50 backdrop-blur-2xl">
        <div className="flex items-center gap-16">
            <button 
                onClick={() => setView('home')}
                className={`flex flex-col items-center gap-1 transition-all ${view === 'home' ? 'text-sky-400' : 'text-slate-600 hover:text-slate-400'}`}
            >
                <Home className="w-6 h-6" />
                <span className="text-[10px] font-bold uppercase tracking-tighter">메인 홈</span>
            </button>
            <button 
                onClick={() => setView('gps')}
                className={`flex flex-col items-center gap-1 transition-all ${view === 'gps' ? 'text-sky-400' : 'text-slate-600 hover:text-slate-400'}`}
            >
                <Crosshair className="w-6 h-6" />
                <span className="text-[10px] font-bold uppercase tracking-tighter">GPS 탐사</span>
            </button>
        </div>
      </nav>

      {/* Modals Overlay */}
      <AnimatePresence>
        {activeGame !== null && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/95 backdrop-blur-xl p-6"
          >
            {activeGame === 0 && (
              <SpaceQuiz 
                onComplete={() => handleCompleteMission(0)} 
                onExit={() => setActiveGame(null)} 
              />
            )}
            {activeGame === 1 && (
              <MeteorDodge 
                onComplete={() => handleCompleteMission(1)} 
                onExit={() => setActiveGame(null)} 
              />
            )}
            {activeGame === 2 && (
              <MarsExploration 
                onComplete={() => handleCompleteMission(2)} 
                onExit={() => setActiveGame(null)} 
              />
            )}
          </motion.div>
        )}

        {showMap && (
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/90 backdrop-blur-md p-6"
            >
                <div className="glass-panel p-6 rounded-3xl w-full max-w-4xl relative shadow-2xl border-slate-700 bg-slate-900">
                    <button 
                        onClick={() => setShowMap(false)}
                        className="absolute right-6 top-6 p-2 bg-slate-800 rounded-full hover:bg-slate-700 z-10"
                    >
                        <X className="w-5 h-5 text-slate-400" />
                    </button>
                    <h2 className="text-xl font-display font-bold text-sky-400 mb-6 uppercase tracking-tight">센터 전체 시설 안내도</h2>
                    <div className="rounded-xl overflow-hidden bg-slate-800 border border-slate-700 min-h-[400px] flex items-center justify-center">
                        <img src={IMAGES.nyscMap} alt="Space Center Map" className="w-full h-auto max-h-[70vh] object-contain" />
                    </div>
                    <p className="mt-4 text-xs text-slate-500 text-center italic">국립청소년우주센터 공식 안내 정보를 바탕으로 제공됩니다.</p>
                </div>
            </motion.div>
        )}

        {showFinalReward && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-slate-950/98 backdrop-blur-2xl p-8 text-center"
          >
            <div className="max-w-sm">
              <div className="mb-8 relative inline-block">
                <Trophy className="w-32 h-32 text-amber-500 glow-blue mx-auto animate-bounce" />
                <div className="absolute inset-0 bg-sky-500/20 blur-3xl -z-10"></div>
              </div>
              <h2 className="text-4xl font-display font-bold text-white mb-4 uppercase tracking-tighter">탐사 수료증 획득!</h2>
              <p className="text-slate-400 mb-10 leading-relaxed font-medium">
                우수한 성적으로 모든 작전을 완수했습니다!<br/>
                국립청소년우주센터 명예 탐색가 수료 절차가 완료되었습니다.
              </p>
              <button 
                onClick={() => { setStamps([false, false, false]); setShowFinalReward(false); }}
                className="w-full py-4 bg-sky-500 text-white font-black rounded-2xl flex items-center justify-center gap-3 shadow-2xl glow-blue uppercase tracking-widest transition-all hover:scale-105 active:scale-95"
              >
                <RefreshCw className="w-5 h-5" /> 다시 작전 투입
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
