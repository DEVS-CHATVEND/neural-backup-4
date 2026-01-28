import { useState } from 'react';
import iconPlayCircle from '../../assets/icons/play-circle.svg';
import iconUserVoice from '../../assets/icons/user-voice.svg';
import iconInfoCircle from '../../assets/icons/info-circle.svg';
import iconChevronDown from '../../assets/icons/chevron-down.svg';
import iconAgent from '../../assets/icons/icon-agent.png';
import lvl0 from '../../assets/icons/lvl0.png';
import lvl1 from '../../assets/icons/lvl1.png';
import lvl2 from '../../assets/icons/lvl2.png';
import lvl3 from '../../assets/icons/lvl3.png';
import lvl4 from '../../assets/icons/lvl4.png';

const levelIcons = {
  1: lvl0,
  2: lvl1,
  3: lvl2,
  4: lvl3,
  5: lvl4,
};

const levelDescriptions = {
  1: 'Ideal para começar',
  2: 'Bom para tarefas simples',
  3: 'Equilibrado',
  4: 'Avançado',
  5: 'Máxima capacidade',
};

// Cores por nível de inteligência (conforme design Figma)
const levelColors = {
  1: '#3e3d41', // Neutro
  2: '#2E90FA', // Info/500 - Azul
  3: '#F79009', // Warning/500 - Laranja
  4: '#12B76A', // Success/500 - Verde
  5: '#6A5ACD', // Primary/500 - Roxo
};

const IntelligenceLevelSelector = ({ level, onChange }) => {
  const levels = [1, 2, 3, 4, 5];

  // Gera o gradiente da barra de progresso baseado no nível atual
  const getProgressGradient = () => {
    // Posições dos níveis: 1=0%, 2=25%, 3=50%, 4=75%, 5=100%
    const gradientStops = [
      { pos: 0, color: '#3e3d41' },      // Nível 1 - Cinza
      { pos: 25, color: '#2E90FA' },     // Nível 2 - Azul
      { pos: 50, color: '#F79009' },     // Nível 3 - Laranja
      { pos: 75, color: '#12B76A' },     // Nível 4 - Verde
      { pos: 100, color: '#6A5ACD' },    // Nível 5 - Roxo
    ];

    // Calcula a posição do nível atual (0-100%)
    const currentPosition = ((level - 1) / 4) * 100;

    // Gera as paradas do gradiente até o nível atual, depois fica cinza escuro
    let gradient = 'linear-gradient(90deg, ';

    for (let i = 0; i < gradientStops.length; i++) {
      const stop = gradientStops[i];
      if (stop.pos <= currentPosition) {
        gradient += `${stop.color} ${stop.pos}%, `;
      } else {
        // Adiciona transição para cinza escuro após o nível atual
        gradient += `#26252a ${currentPosition}%, #26252a 100%`;
        break;
      }
      // Se é o último stop e o nível atual é 5
      if (i === gradientStops.length - 1) {
        gradient = gradient.slice(0, -2); // Remove última vírgula e espaço
      }
    }

    gradient += ')';
    return gradient;
  };

  return (
    <div className="flex flex-col gap-[20px] w-full">
      {/* Header */}
      <div className="flex items-center justify-between w-full">
        <div className="flex flex-col">
          <span className="text-[#fcfcfc] typography-text-md-semibold leading-[24px]">Nível de inteligência</span>
          <span className="text-[#9f9ea0] typography-text-xs-medium leading-[18px]">{levelDescriptions[level]}</span>
        </div>
        <div className="px-[8px] py-[2px] bg-[#0e0d12] border border-[#3e3d41] rounded-[6px]">
          <span className="text-[#fcfcfc] typography-text-xs-medium leading-[18px]">Nível {level} de inteligência</span>
        </div>
      </div>

      {/* Slider - aligned with cards below */}
      <div className="flex flex-col gap-[6px] w-full">
        <div className="relative flex items-center w-full h-[30px]">
          {/* Progress bar with gradient */}
          <div
            className="absolute top-1/2 h-[10px] rounded-full -translate-y-1/2 transition-all duration-300"
            style={{
              left: 'calc((100% - 60px) / 10 + 15px)',
              right: 'calc((100% - 60px) / 10 + 15px)',
              background: getProgressGradient()
            }}
          />

          {/* Level buttons container - same gap as cards */}
          <div className="relative z-10 flex items-center gap-[15px] w-full">
            {levels.map((lvl) => (
              <div key={lvl} className="flex-1 flex justify-center">
                <button
                  onClick={() => onChange(lvl)}
                  className={`w-[30px] h-[30px] rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 border-none p-[5px] ${
                    lvl === level
                      ? 'shadow-[0px_0px_0px_4px_rgba(255,255,255,0.1)]'
                      : ''
                  }`}
                  style={{ background: '#26252a' }}
                >
                  <div
                    className="w-[20px] h-[20px] rounded-full flex items-center justify-center transition-all duration-300"
                    style={{
                      background: lvl === level ? levelColors[level] : '#26252a'
                    }}
                  >
                    <div
                      className="w-[10px] h-[10px] rounded-full transition-all duration-300"
                      style={{
                        background: lvl === level ? '#fcfcfc' : '#6e6e71'
                      }}
                    />
                  </div>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Level numbers - same gap as cards */}
        <div className="flex items-center gap-[15px] w-full">
          {levels.map((lvl) => (
            <span
              key={lvl}
              className={`flex-1 text-center typography-text-xs-semibold leading-[18px] transition-colors duration-300 ${
                lvl === level ? 'text-[#fcfcfc]' : 'text-[#9f9ea0]'
              }`}
            >
              {lvl}
            </span>
          ))}
        </div>
      </div>

      {/* Level cards */}
      <div className="flex items-start gap-[15px] w-full">
        {levels.map((lvl) => {
          const isSelected = lvl === level;
          const cardColor = levelColors[lvl];

          return (
            <button
              key={lvl}
              onClick={() => onChange(lvl)}
              className={`flex-1 h-[116px] flex flex-col items-center justify-center gap-[10px] p-[10px] rounded-[8px] cursor-pointer transition-all duration-300 border ${
                isSelected
                  ? 'bg-[#26252a]'
                  : 'bg-[rgba(38,37,42,0.4)] border-[#26252a] hover:bg-[#26252a]'
              }`}
              style={{
                borderColor: isSelected ? cardColor : undefined
              }}
            >
              {/* Hexagonal icon with level image */}
              <div className="w-[58px] h-[68px] flex items-center justify-center relative">
                {/* Hexagon shape with gradient */}
                <svg width="58" height="68" viewBox="0 0 58 68" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute">
                  <defs>
                    <linearGradient id={`hexGradient${lvl}`} x1="29" y1="0" x2="29" y2="68" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor={isSelected ? cardColor : '#6e6e71'} />
                      <stop offset="100%" stopColor="#0e0d12" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M29 0L54.98 14.5V43.5L29 58L3.02 43.5V14.5L29 0Z"
                    fill={`url(#hexGradient${lvl})`}
                  />
                </svg>
                {/* Level PNG icon */}
                <img
                  src={levelIcons[lvl]}
                  alt={`Nível ${lvl}`}
                  className={`w-[28px] h-[28px] object-contain relative z-10 transition-opacity duration-300 -mt-[10px] ${
                    isSelected ? 'opacity-100' : 'opacity-60'
                  }`}
                />
              </div>
              <span className="text-[#fcfcfc] typography-text-xs-semibold leading-[18px]">Nível {lvl}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export const MyAgentContent = () => {
  const [agentName, setAgentName] = useState('Sofia Oliveira');
  const [agentGender, setAgentGender] = useState('Feminino');
  const [intelligenceLevel, setIntelligenceLevel] = useState(1);

  return (
    <div className="flex flex-col gap-[20px]">
      {/* Agent Profile Card */}
      <div className="flex items-start justify-between p-[10px] border border-[#3e3d41] rounded-[8px]">
        <div className="flex items-start gap-[15px]">
          {/* Avatar */}
          <div className="w-[100px] h-[100px] rounded-full overflow-hidden bg-gradient-to-b from-[#6a5acd] to-[#0e0d12]">
            <img
              src={iconAgent}
              alt="Agent avatar"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
          </div>

          {/* Agent Info */}
          <div className="flex flex-col gap-[8px] w-[369px]">
            <span className="text-[#fcfcfc] typography-text-lg-medium leading-[28px]">Safira Oliveira</span>

            {/* Gender Badge */}
            <div className="flex items-start">
              <span className="px-[8px] py-[2px] bg-[rgba(106,90,205,0.1)] border border-[#6a5acd] rounded-[6px] text-[#fcfcfc] typography-text-xs-medium leading-[18px]">
                Feminino
              </span>
            </div>

            {/* Intelligence Level Badge */}
            <div className="flex items-start">
              <span className="px-[8px] py-[2px] bg-[rgba(25,65,133,0.2)] border border-[#175cd3] rounded-[6px] text-[#fcfcfc] typography-text-xs-medium leading-[18px]">
                Nível 2 de inteligência
              </span>
            </div>
          </div>
        </div>

        {/* Watch Video Button */}
        <button className="flex items-center gap-[8px] px-[14px] py-[8px] bg-[#26252a] border border-[#3e3d41] rounded-[8px] cursor-pointer hover:bg-[#3e3d41] transition-colors">
          <img src={iconPlayCircle} alt="" className="w-[20px] h-[20px]" />
          <span className="text-[#fcfcfc] typography-text-sm-semibold leading-[20px]">Assistir vídeo</span>
        </button>
      </div>

      {/* Agent Settings Card */}
      <div className="bg-[#26252a] border border-[#3e3d41] rounded-[8px] overflow-hidden">
        {/* Header */}
        <div className="flex items-center p-[10px] border-b border-[#3e3d41]">
          <span className="text-[#fcfcfc] typography-text-md-semibold leading-[24px]">Configurações do agente</span>
        </div>

        {/* Content */}
        <div className="bg-[#0e0d12] px-[15px] py-[10px] flex flex-col gap-[10px]">
          {/* Agent Name Input */}
          <div className="flex flex-col gap-[6px] w-full">
            <label className="text-[#fcfcfc] typography-text-sm-medium leading-[20px]">Nome do agente</label>
            <div className="flex items-center gap-[8px] h-[40px] bg-[#26252a] border border-[#3e3d41] rounded-[8px] px-[14px] py-[10px]">
              <img src={iconUserVoice} alt="" className="w-[20px] h-[20px]" />
              <input
                type="text"
                value={agentName}
                onChange={(e) => setAgentName(e.target.value)}
                placeholder="Nome do agente"
                className="flex-1 bg-transparent text-[#fcfcfc] typography-text-sm-regular leading-[20px] placeholder:text-[#9f9ea0] outline-none border-none"
              />
            </div>
            <p className="text-[#9f9ea0] typography-text-sm-regular leading-[20px]">
              Este nome será usado para identificar seu agente.
            </p>
          </div>

          {/* Agent Gender Dropdown */}
          <div className="flex flex-col gap-[6px] w-full">
            <label className="text-[#fcfcfc] typography-text-sm-medium leading-[20px]">Gênero do agente</label>
            <div className="flex items-center gap-[8px] h-[40px] bg-[#26252a] border border-[#3e3d41] rounded-[8px] px-[14px] py-[10px] cursor-pointer">
              <img src={iconAgent} alt="" className="w-[20px] h-[20px] rounded-full object-cover" />
              <span className="flex-1 text-[#fcfcfc] typography-text-md-regular leading-[24px]">{agentGender}</span>
              <img src={iconChevronDown} alt="" className="w-[16px] h-[16px]" />
            </div>
            <p className="text-[#9f9ea0] typography-text-sm-regular leading-[20px]">
              Escolha o gênero da voz e personalidade do seu agente. "Indefinido" alterna aleatoriamente.
            </p>
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-[#3e3d41] rounded-full" />

          {/* Intelligence Level Selector */}
          <IntelligenceLevelSelector
            level={intelligenceLevel}
            onChange={setIntelligenceLevel}
          />

          {/* Info Alert */}
          <div className="flex items-center gap-[10px] px-[15px] py-[10px] bg-[rgba(25,65,133,0.2)] border border-[#2e90fa] rounded-[8px]">
            <img src={iconInfoCircle} alt="" className="w-[20px] h-[20px]" />
            <p className="flex-1 text-[#d1e9ff] typography-text-sm-medium leading-[20px]">
              <span className="font-bold">Nível de Inteligência</span>: Determina a complexidade e precisão das respostas. Nível 1 é básico, Nível 5 oferece a maior capacidade de processamento e compreensão.
            </p>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button className="px-[18px] py-[10px] bg-[#6a5acd] rounded-[8px] text-[#fcfcfc] typography-text-md-semibold leading-[24px] cursor-pointer hover:bg-[#7b6bd8] transition-colors border-none">
          Salvar alterações
        </button>
      </div>
    </div>
  );
};

export default MyAgentContent;
