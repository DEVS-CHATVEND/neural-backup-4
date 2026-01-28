import { useState } from 'react';

const levelDescriptions = {
  1: 'Ideal para começar',
  2: 'Básico aprimorado',
  3: 'Intermediário',
  4: 'Avançado',
  5: 'Máximo potencial',
};

// Cores por nível de inteligência (conforme design Figma)
const levelColors = {
  1: '#3e3d41', // Neutro
  2: '#2E90FA', // Info/500 - Azul
  3: '#F79009', // Warning/500 - Laranja
  4: '#12B76A', // Success/500 - Verde
  5: '#6A5ACD', // Primary/500 - Roxo
};

export const IntelligenceLevelSlider = ({ level = 1, onLevelChange }) => {
  const [currentLevel, setCurrentLevel] = useState(level);

  const handleLevelClick = (newLevel) => {
    setCurrentLevel(newLevel);
    if (onLevelChange) {
      onLevelChange(newLevel);
    }
  };

  // Gera o gradiente da barra de progresso baseado no nível atual
  const getProgressGradient = () => {
    // Posições dos níveis: 1=0%, 2=25%, 3=50%, 4=75%, 5=100%
    const currentPosition = ((currentLevel - 1) / 4) * 100;

    if (currentLevel === 1) {
      return '#3e3d41';
    }

    const gradientColors = [];

    // Nível 1 -> 2
    if (currentLevel >= 2) {
      gradientColors.push('#3e3d41 0%');
      gradientColors.push('#2E90FA 25%');
    }
    // Nível 2 -> 3
    if (currentLevel >= 3) {
      gradientColors.push('#F79009 50%');
    }
    // Nível 3 -> 4
    if (currentLevel >= 4) {
      gradientColors.push('#12B76A 75%');
    }
    // Nível 4 -> 5
    if (currentLevel >= 5) {
      gradientColors.push('#6A5ACD 100%');
    }

    // Adiciona o cinza escuro após o nível atual
    if (currentLevel < 5) {
      gradientColors.push(`#26252a ${currentPosition}%`);
      gradientColors.push('#26252a 100%');
    }

    return `linear-gradient(90deg, ${gradientColors.join(', ')})`;
  };

  return (
    <div className="flex flex-col gap-[20px] items-start w-[425px]">
      {/* Header */}
      <div className="flex items-center justify-between w-full">
        <div className="flex flex-col items-start">
          <span className="typography-text-md-semibold text-[#fcfcfc]">
            Nível de inteligência
          </span>
          <span className="typography-text-xs-medium text-[#9f9ea0]">
            {levelDescriptions[currentLevel]}
          </span>
        </div>
        <div className="bg-[#0e0d12] border border-[#3e3d41] rounded-[6px] px-[8px] py-[2px]">
          <span className="typography-text-xs-medium text-[#fcfcfc]">
            Nível {currentLevel} de inteligência
          </span>
        </div>
      </div>

      {/* Slider */}
      <div className="flex flex-col gap-[6px] items-start w-full">
        <div className="bg-[#0e0d12] rounded-full p-[10px] w-full">
          <div className="relative">
            {/* Progress bar with gradient */}
            <div
              className="h-[10px] rounded-full w-full absolute top-[10px] transition-all duration-300"
              style={{ background: getProgressGradient() }}
            />

            {/* Dots container */}
            <div className="flex items-center justify-between w-full relative">
              {[1, 2, 3, 4, 5].map((dotLevel) => (
                <button
                  key={dotLevel}
                  onClick={() => handleLevelClick(dotLevel)}
                  className={`w-[30px] h-[30px] rounded-full flex items-center justify-center overflow-hidden p-[5px] cursor-pointer transition-all duration-300 ${
                    dotLevel === currentLevel
                      ? 'bg-[#26252a] shadow-[0px_0px_0px_4px_rgba(255,255,255,0.1)]'
                      : 'bg-[#26252a]'
                  }`}
                >
                  <div
                    className="w-full h-full rounded-full flex items-center justify-center transition-all duration-300"
                    style={{
                      backgroundColor: dotLevel === currentLevel ? levelColors[currentLevel] : '#26252a'
                    }}
                  >
                    <div
                      className={`w-[10px] h-[10px] rounded-full transition-all duration-300 ${
                        dotLevel === currentLevel ? 'bg-[#fcfcfc]' : 'bg-[#6e6e71]'
                      }`}
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Level numbers */}
        <div className="flex items-center justify-between w-full px-[10px]">
          {[1, 2, 3, 4, 5].map((num) => (
            <span
              key={num}
              className={`typography-text-xs-semibold w-[30px] text-center transition-colors duration-300 ${
                num === currentLevel ? 'text-[#fcfcfc]' : 'text-[#9f9ea0]'
              }`}
            >
              {num}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
