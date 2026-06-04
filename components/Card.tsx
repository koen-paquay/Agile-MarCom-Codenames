import React from 'react';
import { CardData, Team } from '../types';
import { Skull, CheckCircle, HelpCircle, Shield, AlertTriangle } from 'lucide-react';

interface CardProps {
  card: CardData;
  isSpymaster: boolean;
  onReveal: (id: number) => void;
  canClick: boolean;
}

// Deterministic emoji helper mapping for healthcare, agile, marketing, and backup words
export const getEmojiForWord = (word: string): string => {
  const cleanWord = word.toUpperCase().trim();
  const map: { [key: string]: string } = {
    "PATIËNT": "🤒",
    "AGILE": "🔄",
    "AVG": "🔒",
    "SCRUM": "🤝",
    "KPI": "📈",
    "MERK": "🏷️",
    "TRIAGE": "🩺",
    "SPRINT": "🏃‍♂️",
    "VIRAAL": "🦠",
    "DATA": "📊",
    "VERPLEEGKUNDIGE": "🧑‍⚕️",
    "KANBAN": "📋",
    "MEDIA": "📣",
    "KLINIEK": "🏥",
    "STAKEHOLDER": "👥",
    "PIVOT": "↩️",
    "COPY": "✍️",
    "EPD": "💻",
    "BLOCKER": "🚫",
    "EMAIL": "📧",
    "RETRO": "🔙",
    "ARTS": "👨‍⚕️",
    "LANCERING": "🚀",
    "BRIEFING": "📝",
    "SCOPE": "🎯"
  };
  
  if (map[cleanWord]) return map[cleanWord];
  
  // Rule-based mappings
  if (cleanWord.includes("PATIENT") || cleanWord.includes("PATIËNT")) return "🤒";
  if (cleanWord.includes("DOKTER") || cleanWord.includes("ARTS") || cleanWord.includes("MEDICUS")) return "👨‍⚕️";
  if (cleanWord.includes("ZORG") || cleanWord.includes("MEDISCH")) return "❤️";
  if (cleanWord.includes("VIRAAL") || cleanWord.includes("VIRUS") || cleanWord.includes("BAKTERIE")) return "🦠";
  if (cleanWord.includes("RECLAME") || cleanWord.includes("CAMPAGNE") || cleanWord.includes("MARKETING")) return "📢";
  if (cleanWord.includes("COMMUNICATIE") || cleanWord.includes("MEDIA") || cleanWord.includes("NIEUWS")) return "📣";
  if (cleanWord.includes("PIL") || cleanWord.includes("MEDICIJN") || cleanWord.includes("RECEPT")) return "💊";
  if (cleanWord.includes("HART") || cleanWord.includes("CARDIO")) return "💖";
  if (cleanWord.includes("ZIEKENHUIS") || cleanWord.includes("KLINIEK") || cleanWord.includes("INTENSIVE")) return "🏥";
  if (cleanWord.includes("VERPLEEG") || cleanWord.includes("NURSE")) return "🧑‍⚕️";
  if (cleanWord.includes("PRODUCT") || cleanWord.includes("KLANT") || cleanWord.includes("MERK") || cleanWord.includes("SERVICE")) return "🏷️";
  if (cleanWord.includes("AGILE") || cleanWord.includes("SNELL") || cleanWord.includes("FLEXIBEL")) return "🔄";
  if (cleanWord.includes("LEAN")) return "🌱";
  if (cleanWord.includes("SCRUM") || cleanWord.includes("TEAM") || cleanWord.includes("ORGANISATIE")) return "👥";
  if (cleanWord.includes("PR") || cleanWord.includes("PERS") || cleanWord.includes("JOURNALIST")) return "📰";
  if (cleanWord.includes("ONLINE") || cleanWord.includes("WEBSITE") || cleanWord.includes("DIGITAAL")) return "🌐";
  if (cleanWord.includes("STRATEGIE") || cleanWord.includes("SCOPE") || cleanWord.includes("DOEL") || cleanWord.includes("TARGET")) return "🎯";
  if (cleanWord.includes("STATISTIEK") || cleanWord.includes("KPI") || cleanWord.includes("METING") || cleanWord.includes("REPORT")) return "📈";
  if (cleanWord.includes("TIJD") || cleanWord.includes("SPRINT") || cleanWord.includes("DEADLINE") || cleanWord.includes("SPOED")) return "⏱️";
  if (cleanWord.includes("BLOKKADE") || cleanWord.includes("BLOCKER") || cleanWord.includes("STOP")) return "🚫";
  if (cleanWord.includes("GELD") || cleanWord.includes("BUDGET") || cleanWord.includes("FINANCIEËN")) return "💰";
  if (cleanWord.includes("STAKEHOLDER") || cleanWord.includes("PARTNER") || cleanWord.includes("BELANGHEBBENDE")) return "🤝";
  if (cleanWord.includes("LANCERING") || cleanWord.includes("START")) return "🚀";
  if (cleanWord.includes("EPD") || cleanWord.includes("DOSSIER") || cleanWord.includes("COMPUTER")) return "🖥️";
  if (cleanWord.includes("PRIVACY") || cleanWord.includes("AVG") || cleanWord.includes("BEVEILIGING") || cleanWord.includes("WET")) return "🔒";
  if (cleanWord.includes("TRIAGE") || cleanWord.includes("KIEZEN") || cleanWord.includes("SPOEDHULP")) return "🚑";

  // General fallback hash mechanism
  const emojis = [
    "💡", "✨", "🔥", "🚀", "📢", "💬", "🔍", "📂", "💼", "🧠", 
    "🎨", "⚡", "🎯", "📊", "📈", "🩹", "🩹", "🩺", "🧪", "🩻",
    "🧬", "🩹", "📱", "💻", "🧩", "⚙️", "🌟", "📣", "📝", "🏥"
  ];
  let hash = 0;
  for (let i = 0; i < cleanWord.length; i++) {
    hash = cleanWord.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % emojis.length;
  return emojis[index];
};

export const Card: React.FC<CardProps> = ({ card, isSpymaster, onReveal, canClick }) => {
  const emoji = getEmojiForWord(card.word);

  const handleClick = () => {
    if (canClick && !card.revealed) {
      onReveal(card.id);
    }
  };

  // Styles for Spymaster unrevealed view (with translucent team borders)
  const getSpymasterUnrevealedStyle = (type: Team) => {
    switch (type) {
      case Team.RED:
        return "bg-red-50 border-2 border-red-500 text-red-900 shadow-sm";
      case Team.BLUE:
        return "bg-blue-50 border-2 border-blue-500 text-blue-900 shadow-sm";
      case Team.ASSASSIN:
        return "bg-gray-100 border-2 border-black text-black shadow-sm ring-2 ring-black";
      default:
        return "bg-gray-50 border-2 border-dashed border-gray-400 text-gray-700 shadow-sm";
    }
  };

  return (
    <div 
      className={`relative h-28 sm:h-36 w-full select-none cursor-pointer`}
      style={{ perspective: '1000px' }}
      onClick={handleClick}
    >
      <div 
        className={`w-full h-full relative card-flip duration-500 ${card.revealed ? 'is-revealed' : ''}`}
      >
        {/* FRONT OF CARD: Word and Emoji */}
        <div 
          className={`card-face absolute inset-0 rounded-[14px] flex flex-col items-center justify-between p-3 text-center border transition-all duration-300
            ${isSpymaster 
              ? getSpymasterUnrevealedStyle(card.type)
              : `bg-[#F5F5F5] border-[#DEDEDE] text-[#111111] hover:bg-[#EBEBEB] hover:border-[#FF5500] hover:shadow-md hover:-translate-y-0.5`
            }`}
        >
          {/* Spymaster indicators inside unrevealed card */}
          {isSpymaster && (
            <div className="absolute top-2 right-2 flex items-center space-x-1">
              <span className={`text-[9px] font-black tracking-wider uppercase px-1.5 py-0.5 rounded
                ${card.type === Team.RED ? 'bg-red-500 text-white' :
                  card.type === Team.BLUE ? 'bg-blue-500 text-white' :
                  card.type === Team.ASSASSIN ? 'bg-black text-white' : 'bg-gray-300 text-gray-800'}`}>
                {card.type === Team.RED ? 'ROOD' :
                 card.type === Team.BLUE ? 'BLAUW' :
                 card.type === Team.ASSASSIN ? 'DOOD' : 'NEUTRAAL'}
              </span>
            </div>
          )}

          {/* Emoticon representation */}
          <div className="text-3xl sm:text-4xl mt-2 select-none filter drop-shadow">
            {emoji}
          </div>

          {/* Word styling - Barlow font, medium weight, clean */}
          <div className="font-heading font-extrabold tracking-wide text-xs sm:text-sm md:text-base text-inherit uppercase truncate max-w-full pb-1 leading-tight">
            {card.word}
          </div>
        </div>

        {/* BACK OF CARD: Only the state ("goed", "geen punt", "dood") */}
        <div 
          className={`card-face card-back absolute inset-0 rounded-[14px] flex flex-col items-center justify-center p-3 text-center text-white border shadow-inner
            ${card.type === Team.RED 
              ? 'bg-[#FF0000] border-[#FF0000]' 
              : card.type === Team.BLUE 
                ? 'bg-[#1E40AF] border-[#1E40AF]' 
                : card.type === Team.ASSASSIN 
                  ? 'bg-[#111111] border-[#000000] ring-4 ring-red-600 ring-inset' 
                  : 'bg-[#CCCCCC] border-[#CCCCCC] text-[#333333]'
            }`}
        >
          {/* Visual representations & Large text state labels */}
          {card.type === Team.RED && (
            <div className="flex flex-col items-center justify-center animate-pulse">
              <CheckCircle className="w-8 h-8 sm:w-10 sm:h-10 mb-1 text-white" />
              <span className="font-heading font-black text-xl sm:text-2xl tracking-wider text-white">
                GOED!
              </span>
              <span className="font-heading font-bold text-[10px] tracking-widest text-red-100 uppercase opacity-90 mt-0.5">
                AGENT ROOD
              </span>
            </div>
          )}

          {card.type === Team.BLUE && (
            <div className="flex flex-col items-center justify-center animate-pulse">
              <CheckCircle className="w-8 h-8 sm:w-10 sm:h-10 mb-1 text-white" />
              <span className="font-heading font-black text-xl sm:text-2xl tracking-wider text-white">
                GOED!
              </span>
              <span className="font-heading font-bold text-[10px] tracking-widest text-blue-100 uppercase opacity-90 mt-0.5">
                AGENT BLAUW
              </span>
            </div>
          )}

          {card.type === Team.NEUTRAL && (
            <div className="flex flex-col items-center justify-center text-gray-700">
              <HelpCircle className="w-8 h-8 sm:w-10 sm:h-10 mb-1 text-gray-600 opacity-80" />
              <span className="font-heading font-black text-xl sm:text-2xl tracking-wider">
                GEEN PUNT
              </span>
              <span className="font-heading font-bold text-[10px] tracking-widest text-gray-500 uppercase mt-0.5">
                OMSTANDER
              </span>
            </div>
          )}

          {card.type === Team.ASSASSIN && (
            <div className="flex flex-col items-center justify-center text-red-500">
              <Skull className="w-8 h-8 sm:w-10 sm:h-10 mb-1 animate-bounce" />
              <span className="font-heading font-black text-xl sm:text-2xl tracking-wider text-red-500">
                DOOD
              </span>
              <span className="font-heading font-bold text-[10px] tracking-widest text-gray-400 uppercase mt-0.5">
                MOORDAANSLAG
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
