import React, { useState } from 'react';
import { Team } from '../types';
import { Pencil, Check } from 'lucide-react';

interface GameStatusProps {
  currentTurn: Team.RED | Team.BLUE;
  scores: { [Team.RED]: number; [Team.BLUE]: number };
  winner: Team | null;
  onEndTurn: () => void;
  gameStarted: boolean;
}

export const GameStatus: React.FC<GameStatusProps> = ({ currentTurn, scores, winner, onEndTurn, gameStarted }) => {
  const [redTeamName, setRedTeamName] = useState("TEAM ROOD");
  const [blueTeamName, setBlueTeamName] = useState("TEAM BLAUW");
  const [isEditing, setIsEditing] = useState<Team | null>(null);

  if (!gameStarted) return null;

  return (
    <div className="flex flex-col md:flex-row items-center justify-between bg-white p-5 rounded-[14px] border border-[#DEDEDE] shadow-sm mb-8 w-full max-w-5xl mx-auto">
      {/* Score Board */}
      <div className="flex items-center space-x-6 md:space-x-8 mb-4 md:mb-0 w-full md:w-auto justify-center">
        
        {/* Red Team */}
        <div className={`flex flex-col items-center p-3.5 rounded-[10px] min-w-[130px] transition-all
          ${currentTurn === Team.RED 
            ? 'bg-red-50 border-2 border-[#FF0000] shadow-sm ring-1 ring-red-100' 
            : 'opacity-75 border-2 border-transparent'}`}>
          <span className="text-[#FF0000] font-heading font-black text-4xl leading-none">{scores[Team.RED]}</span>
          {isEditing === Team.RED ? (
            <div className="flex items-center mt-1.5 w-full">
              <input 
                type="text" 
                value={redTeamName}
                onChange={(e) => setRedTeamName(e.target.value)}
                onBlur={() => setIsEditing(null)}
                autoFocus
                className="text-xs font-heading font-bold text-center bg-white border border-[#FF5500] rounded px-1.5 py-0.5 w-full uppercase focus:outline-none"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') setIsEditing(null);
                }}
              />
            </div>
          ) : (
            <button 
              className="flex items-center justify-center mt-1.5 group select-none hover:opacity-100 focus:outline-none"
              onClick={() => setIsEditing(Team.RED)}
            >
              <span className="text-xs font-heading font-extrabold text-red-900 tracking-wider uppercase">{redTeamName}</span>
              <Pencil className="w-3 h-3 ml-1 text-red-400 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          )}
          <span className="text-[9px] font-heading font-semibold text-red-500 tracking-widest uppercase mt-0.5 opacity-80">AGENTEN OVER</span>
        </div>

        <div className="font-heading font-black text-gray-300 text-3xl select-none">VS</div>

        {/* Blue Team */}
        <div className={`flex flex-col items-center p-3.5 rounded-[10px] min-w-[130px] transition-all
          ${currentTurn === Team.BLUE 
            ? 'bg-blue-50 border-2 border-[#1E40AF] shadow-sm ring-1 ring-blue-100' 
            : 'opacity-75 border-2 border-transparent'}`}>
          <span className="text-[#1E40AF] font-heading font-black text-4xl leading-none">{scores[Team.BLUE]}</span>
          {isEditing === Team.BLUE ? (
            <div className="flex items-center mt-1.5 w-full">
              <input 
                type="text" 
                value={blueTeamName}
                onChange={(e) => setBlueTeamName(e.target.value)}
                onBlur={() => setIsEditing(null)}
                autoFocus
                className="text-xs font-heading font-bold text-center bg-white border border-[#FF5500] rounded px-1.5 py-0.5 w-full uppercase focus:outline-none"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') setIsEditing(null);
                }}
              />
            </div>
          ) : (
            <button 
              className="flex items-center justify-center mt-1.5 group select-none hover:opacity-100 focus:outline-none"
              onClick={() => setIsEditing(Team.BLUE)}
            >
              <span className="text-xs font-heading font-extrabold text-blue-900 tracking-wider uppercase">{blueTeamName}</span>
              <Pencil className="w-3 h-3 ml-1 text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          )}
          <span className="text-[9px] font-heading font-semibold text-blue-500 tracking-widest uppercase mt-0.5 opacity-80">AGENTEN OVER</span>
        </div>
      </div>

      {/* Turn Indicator */}
      <div className="flex-1 flex flex-col items-center justify-center text-center px-4 mb-4 md:mb-0">
        {winner ? (
          <div className="animate-bounce mt-2">
            <span className={`text-2xl sm:text-3xl font-heading font-extrabold px-6 py-2 rounded-full shadow-md text-white uppercase tracking-wider
              ${winner === Team.RED ? 'bg-[#FF0000]' : 'bg-[#1E40AF]'}`}>
              🎉 {winner === Team.RED ? redTeamName : blueTeamName} WINT! 🎉
            </span>
          </div>
        ) : (
          <div className="flex flex-col items-center">
            <span className="text-gray-400 font-heading font-bold text-[9px] uppercase tracking-[0.2em] mb-1">AAN DE BEURT</span>
            <div className={`text-2xl font-heading font-black uppercase tracking-wide leading-none
              ${currentTurn === Team.RED ? 'text-[#FF0000]' : 'text-[#1E40AF]'}`}>
              {currentTurn === Team.RED ? redTeamName : blueTeamName}
            </div>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="w-full md:w-auto flex justify-center">
         {!winner && (
            <button 
              onClick={onEndTurn}
              className="btn-primary w-full md:w-auto px-6 py-3 border-none rounded-lg bg-gradient-to-r from-[#FF0000] via-[#FF5500] to-[#FF8C00] text-white font-heading font-bold text-sm tracking-widest uppercase cursor-pointer transition-all duration-200 shadow hover:translate-y-[-1px] hover:shadow-[0_8px_24px_rgba(255,80,0,0.3)] active:translate-y-0"
            >
              Einde Beurt
            </button>
         )}
      </div>
    </div>
  );
};
