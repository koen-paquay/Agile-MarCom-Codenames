import React, { useState, useEffect, useCallback } from 'react';
import { Card } from './components/Card';
import { GameStatus } from './components/GameStatus';
import { CardData, Team, GameState, WORD_COUNT } from './types';
import { DEFAULT_WORDS } from './constants';
import { generateGameWords } from './services/geminiService';
import { RefreshCw, Eye, EyeOff, Info, Sparkles, AlertCircle } from 'lucide-react';

const App: React.FC = () => {
  // Game State
  const [gameState, setGameState] = useState<GameState>({
    cards: [],
    currentTurn: Team.RED,
    scores: { [Team.RED]: 9, [Team.BLUE]: 8 },
    winner: null,
    log: [],
    startingTeam: Team.RED
  });

  // UI State
  const [isSpymaster, setIsSpymaster] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [gameId, setGameId] = useState(0); // Force re-render/reset

  // Initialize Game
  const initGame = useCallback(async (useAI = false) => {
    setIsLoading(true);
    let words = [...DEFAULT_WORDS];

    if (useAI) {
      try {
        const aiWords = await generateGameWords();
        if (aiWords && aiWords.length === WORD_COUNT) {
          words = aiWords;
        }
      } catch (e) {
        console.error("AI Generation failed, falling back to default.", e);
      }
    } else {
      // Shuffle default words if not using AI
      words = words.sort(() => Math.random() - 0.5).slice(0, WORD_COUNT);
    }

    // Determine starting team randomly
    const startingTeam = Math.random() > 0.5 ? Team.RED : Team.BLUE;
    const secondTeam = startingTeam === Team.RED ? Team.BLUE : Team.RED;

    // Create Card Distribution
    // 9 for starter, 8 for second, 1 assassin, 7 bystanders
    const types: Team[] = [
      ...Array(9).fill(startingTeam),
      ...Array(8).fill(secondTeam),
      Team.ASSASSIN,
      ...Array(7).fill(Team.NEUTRAL)
    ];

    // Shuffle types
    const shuffledTypes = types.sort(() => Math.random() - 0.5);

    // Create Card Objects
    const cards: CardData[] = words.map((word, index) => ({
      id: index,
      word,
      type: shuffledTypes[index],
      revealed: false
    }));

    setGameState({
      cards,
      currentTurn: startingTeam,
      scores: {
        [startingTeam]: 9,
        [secondTeam]: 8
      },
      winner: null,
      log: [`Spel gestart! Team ${startingTeam === Team.RED ? 'Rood' : 'Blauw'} begint.`],
      startingTeam
    });

    setIsSpymaster(false);
    setIsLoading(false);
    setGameId(prev => prev + 1);
  }, []);

  // Initial Load
  useEffect(() => {
    initGame(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCardClick = (id: number) => {
    if (gameState.winner || isSpymaster) return;

    const cardIndex = gameState.cards.findIndex(c => c.id === id);
    const card = gameState.cards[cardIndex];

    if (card.revealed) return;

    const newCards = [...gameState.cards];
    newCards[cardIndex] = { ...card, revealed: true };

    let newTurn = gameState.currentTurn;
    let newWinner = gameState.winner;
    const newScores = { ...gameState.scores };

    // Game Logic
    if (card.type === Team.ASSASSIN) {
      newWinner = gameState.currentTurn === Team.RED ? Team.BLUE : Team.RED;
    } else if (card.type === Team.NEUTRAL) {
      newTurn = gameState.currentTurn === Team.RED ? Team.BLUE : Team.RED;
    } else if (card.type !== gameState.currentTurn) {
      // Picked opponent's card
      newScores[card.type]--; // Decrease remaining agents for opponent
      if (newScores[card.type] === 0) newWinner = card.type;
      newTurn = gameState.currentTurn === Team.RED ? Team.BLUE : Team.RED;
    } else {
      // Picked own card
      newScores[gameState.currentTurn]--;
      if (newScores[gameState.currentTurn] === 0) newWinner = gameState.currentTurn;
      // Turn continues unless winner found
    }

    setGameState(prev => ({
      ...prev,
      cards: newCards,
      currentTurn: newTurn,
      scores: newScores,
      winner: newWinner,
    }));
  };

  const handleEndTurn = () => {
    setGameState(prev => ({
      ...prev,
      currentTurn: prev.currentTurn === Team.RED ? Team.BLUE : Team.RED
    }));
  };

  return (
    <div className="min-h-screen bg-white text-[#111111] pb-16 font-sans">
      
      {/* HEADER structure using Brand guideline #5 */}
      <header className="border-b border-[#DEDEDE] bg-white sticky top-0 z-50 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-3.5 flex items-center justify-between">
          <div className="flex items-center space-x-3.5">
            <img
              src="https://pizza.agilefanatics.com/images/logo.png"
              alt="Agile Fanatics"
              className="h-8 w-auto block"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
            <div className="h-5 w-px bg-[#DEDEDE] hidden sm:block"></div>
            <span className="font-heading font-black text-lg sm:text-xl tracking-widest uppercase bg-gradient-to-r from-[#FF0000] via-[#FF5500] to-[#FF8C00] bg-clip-text text-transparent">
              Agile Fanatics &middot; Codenames
            </span>
          </div>
          
          <div className="text-right hidden md:block">
            <span className="text-[10px] text-gray-500 font-heading font-bold tracking-widest uppercase">
              Health &amp; Comms Editie
            </span>
          </div>
        </div>
      </header>

      {/* Hero section */}
      <section className="hero bg-white py-10 border-b border-[#DEDEDE] mb-8">
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <span className="eyebrow inline-block">WERKSFEER &amp; PRODUCTIVITEIT</span>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-heading font-black tracking-tight leading-none mb-4">
            AGILE CODENAMES<br />
            <span className="gradient-text uppercase">Zorg &amp; Communicatie</span>
          </h1>
          
          <p className="max-w-xl mx-auto text-sm sm:text-base text-gray-600 leading-relaxed font-body mb-8">
            Speel Codenames met termen uit zorgmarketing, agile werken, patiëntencommunicatie en AVG-reguleringen. Match de juiste begrippen, communiceer tactisch en ontwijk de gevaarlijke blocker-assassin.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
             <button 
               onClick={() => initGame(false)}
               disabled={isLoading}
               className="btn-secondary flex items-center space-x-2 px-5 py-3 hover:border-gray-500 hover:text-black transition-all bg-white"
             >
               <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
               <span>STANDAARD RESET</span>
             </button>
             
             <button 
               onClick={() => initGame(true)}
               disabled={isLoading}
               className="btn-primary flex items-center space-x-2 px-6 py-3.5 text-white bg-gradient-to-r from-[#FF0000] via-[#FF5500] to-[#FF8C00] rounded-lg transition-all"
             >
               <Sparkles className="w-4 h-4 text-white" />
               <span>NIEUWE AI WOORDEN</span>
             </button>
          </div>
        </div>
      </section>

      <main className="max-w-6xl mx-auto px-6">
        
        {/* Game Status Panel */}
        <GameStatus 
          currentTurn={gameState.currentTurn}
          scores={gameState.scores}
          winner={gameState.winner}
          onEndTurn={handleEndTurn}
          gameStarted={true}
        />

        {/* Spymaster Toggle */}
        <div className="flex justify-between items-center mb-6">
          <div className="text-xs font-heading font-bold text-gray-400 tracking-wider">
             KLIK OP EEN KAARTJE OM EEN REVEAL TE DOEN &middot; TEAMSPELERS MODUS
          </div>
          <button 
             onClick={() => setIsSpymaster(!isSpymaster)}
             className={`flex items-center space-x-2 px-5 py-2.5 rounded-full text-xs font-heading font-bold tracking-widest uppercase border-2 transition-all shadow-sm
               ${isSpymaster 
                 ? 'bg-[#111111] text-white border-black ring-2 ring-offset-2 ring-[#FF5500]' 
                 : 'bg-white text-gray-600 border-[#DEDEDE] hover:border-black hover:text-[#111111]'}`}
          >
             {isSpymaster ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
             <span>{isSpymaster ? 'SLUIT SPIONNENMEESTER' : 'WORD SPIONNENMEESTER'}</span>
          </button>
        </div>

        {/* Grid and Spinner */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 bg-[#F5F5F5] rounded-[14px] border border-[#DEDEDE]">
            <div className="spinner mb-4"></div>
            <p className="font-heading font-bold text-lg text-[#FF5550] uppercase tracking-widest animate-pulse">
              De Agile goden raadplegen...
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-5 select-none">
            {gameState.cards.map(card => (
              <Card 
                key={`${gameId}-${card.id}`} 
                card={card} 
                isSpymaster={isSpymaster}
                onReveal={handleCardClick}
                canClick={!isSpymaster && !gameState.winner && !card.revealed}
              />
            ))}
          </div>
        )}

        {/* Info Debrief Accent Card */}
        <div className="mt-12 bg-[#F5F5F5] border border-[#DEDEDE] border-l-4 border-[#FF5500] rounded-lg p-6 max-w-3xl mx-auto shadow-sm">
          <div className="flex items-start space-x-3">
             <AlertCircle className="w-6 h-6 text-[#FF5500] shrink-0 mt-0.5" />
             <div>
                <h3 className="font-heading font-extrabold text-lg text-gray-900 uppercase tracking-wider mb-2 leading-none">
                   Spelregels &amp; Tactiek
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed font-body">
                   De <strong>Spionnenmeesters</strong> proberen hints te geven bestaande uit één enkel woord en één cijfer (bijv. <em>&quot;Aandacht, 3&quot;</em>). Dit cijfer geeft aan hoeveel woorden op het bord te maken hebben met de hint.
                   Teamspelers overleggen en selecteren de kaartjes. Bij een goed gekozen agent gaat de beurt verder. Een neutrale omstander (&quot;geen punt&quot;) of een kaart van de tegenstander beëindigt direct je beurt. De <strong>Assassin (&quot;Dood&quot;)</strong> triggeren betekent direct verloren!
                </p>
             </div>
          </div>
        </div>

        {/* Brand Footer */}
        <footer className="mt-16 text-center text-gray-500 text-sm flex flex-col items-center border-t border-[#DEDEDE] pt-8 bg-white select-none">
           <p className="font-body text-xs text-gray-400">
             &copy; {new Date().getFullYear()} Agile Fanatics &bull; Alle rechten voorbehouden.
           </p>
        </footer>
      </main>
    </div>
  );
};

export default App;
