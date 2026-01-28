import { useState } from 'react';
import iconSparkle from '../../assets/icons/sparkle.svg';
import iconArrowRight from '../../assets/icons/arrow-right.svg';
import { AgentDetailsModal } from './AgentDetailsModal';
import gradientBlue from '../../assets/icons/gradient 1_blue.svg';
import gradientGreen from '../../assets/icons/gradient 2_green.svg';

// Import agent images locally
import agentLevel1Female from '../../assets/images/agents/agent-level1-female.png';
import agentLevel1Male from '../../assets/images/agents/agent-level1-male.png';
import agentLevel2Female from '../../assets/images/agents/agent-level2-female.png';
import agentLevel2Male from '../../assets/images/agents/agent-level2-male.png';
import agentLevel3Female from '../../assets/images/agents/agent-level3-female.png';
import agentLevel3Male from '../../assets/images/agents/agent-level3-male.png';
import agentLevel4Female from '../../assets/images/agents/agent-level4-female.png';
import agentLevel4Male from '../../assets/images/agents/agent-level4-male.png';
import agentLevel5Female from '../../assets/images/agents/agent-level5-female.png';
import agentLevel5Male from '../../assets/images/agents/agent-level5-male.png';

// Agent images organized by gender
const agentImagesByGender = {
  Feminino: {
    1: agentLevel1Female,
    2: agentLevel2Female,
    3: agentLevel3Female,
    4: agentLevel4Female,
    5: agentLevel5Female,
  },
  Masculino: {
    1: agentLevel1Male,
    2: agentLevel2Male,
    3: agentLevel3Male,
    4: agentLevel4Male,
    5: agentLevel5Male,
  },
};

// Level descriptions
const levelDescriptions = {
  1: 'Agente básico para tarefas simples e atendimento inicial.',
  2: 'Capacidade intermediária com melhor compreensão de contexto.',
  3: 'Processamento avançado para tarefas complexas.',
  4: 'Alta performance com raciocínio sofisticado.',
  5: 'Máxima capacidade de processamento e inteligência.',
};

// Levels 1-5
const levels = [1, 2, 3, 4, 5];

const AgentCard = ({ level, image, genderLabel, isSelected, onClick, onDetailsClick }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative flex flex-col items-start p-[10px] rounded-[17px] cursor-pointer transition-all duration-300 overflow-hidden ${
        isSelected
          ? 'bg-[rgba(106,90,205,0.3)] ring-2 ring-[#6a5acd]'
          : 'bg-[rgba(38,37,42,0.4)] hover:bg-[rgba(38,37,42,0.6)]'
      }`}
      style={{ width: '220px', height: '380px' }}
    >
      {/* Inner container */}
      <div className="relative w-full h-full rounded-[14px] overflow-hidden bg-[#0e0d12]">
        {/* Background Green Gradient - Layer 0 */}
        <img
          src={gradientGreen}
          alt=""
          className="absolute z-0 pointer-events-none"
          style={{ left: -14.64, top: 80, filter: 'blur(20px)', opacity: 0.7 }}
        />

        {/* Agent Image - Layer 1 */}
        <img
          src={image}
          alt={`Agent Level ${level} ${genderLabel}`}
          className="absolute inset-0 w-full h-full object-cover object-top z-[1]"
        />

        {/* Blue Gradient - Layer 2 */}
        <img
          src={gradientBlue}
          alt=""
          className="absolute z-10 pointer-events-none"
          style={{ left: 20, top: -75.8, transform: 'scale(1.15)' }}
        />

        {/* Gradient overlay - Layer 3 */}
        <div
          className="absolute inset-0 z-20 transition-all duration-300"
          style={{
            background: isHovered
              ? 'linear-gradient(215deg, rgba(0,0,0,0) 20%, rgba(0,0,0,0.95) 75%)'
              : 'linear-gradient(226deg, rgba(0,0,0,0) 40%, rgba(0,0,0,0.9) 90%)',
          }}
        />

        {/* Content overlay - Layer 4 (top) */}
        <div className="relative z-30 flex flex-col justify-between h-full p-[12px] pb-[12px]">
          {/* Top - Specialty tag */}
          <div className="flex items-center gap-[4px]">
            <img src={iconSparkle} alt="" className="w-[16px] h-[16px]" />
            <span className="text-[#fcfcfc] text-[10px] font-medium uppercase tracking-wide">
              Especialidade do agente
            </span>
          </div>

          {/* Bottom section - all content at bottom */}
          <div className="flex flex-col gap-[8px]">
            {/* Description - visible on hover */}
            <div className={`overflow-hidden transition-all duration-300 ${isHovered ? 'max-h-[50px] opacity-100' : 'max-h-0 opacity-0'}`}>
              <p className="text-[#9f9ea0] text-[10px] font-normal leading-[15px]">
                {levelDescriptions[level]}
              </p>
            </div>

            {/* Gender badge and Level */}
            <div className="flex flex-col gap-[4px]">
              <div className="flex items-start">
                <span className="px-[8px] py-[2px] bg-[#0e0d12] border border-[#3e3d41] rounded-[5px] text-[#fcfcfc] text-[10px] font-medium">
                  {genderLabel}
                </span>
              </div>
              <span className="text-[#fcfcfc] text-[24px] font-semibold tracking-[-0.5px]">
                NÍVEL {level}
              </span>
            </div>

            {/* Button - visible on hover */}
            <div className={`overflow-hidden transition-all duration-300 ${isHovered ? 'max-h-[36px] opacity-100' : 'max-h-0 opacity-0'}`}>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDetailsClick?.();
                }}
                className="flex items-center gap-[6px] px-[12px] py-[8px] bg-[#0e0d12] border border-[#6a5acd] rounded-[7px] text-[#fcfcfc] text-[12px] font-semibold cursor-pointer hover:bg-[#1a1920] transition-colors"
              >
                Saiba mais
                <img src={iconArrowRight} alt="" className="w-[16px] h-[16px]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const IntelligencesContent = ({ gender = 'Feminino' }) => {
  const [selectedLevel, setSelectedLevel] = useState(null);
  const [detailsModalOpen, setDetailsModalOpen] = useState(false);
  const [detailsLevel, setDetailsLevel] = useState(null);

  // Get images for the selected gender
  const agentImages = agentImagesByGender[gender] || agentImagesByGender['Feminino'];
  const genderLabel = gender;

  const handleOpenDetails = (level) => {
    setDetailsLevel(level);
    setDetailsModalOpen(true);
  };

  const handleSelectFromModal = (level) => {
    setSelectedLevel(level);
  };

  return (
    <div className="flex flex-col gap-[20px]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-[4px]">
          <span className="text-[#fcfcfc] text-[16px] font-semibold leading-[24px]">
            Escolha o nível do seu agente
          </span>
          <span className="text-[#9f9ea0] text-[14px] font-normal leading-[20px]">
            Selecione o nível de inteligência do seu agente.
          </span>
        </div>
      </div>

      {/* Agents Grid - Only 5 levels for selected gender */}
      <div className="flex flex-wrap gap-[15px]">
        {levels.map((level) => (
          <AgentCard
            key={level}
            level={level}
            image={agentImages[level]}
            genderLabel={genderLabel}
            isSelected={selectedLevel === level}
            onClick={() => setSelectedLevel(level)}
            onDetailsClick={() => handleOpenDetails(level)}
          />
        ))}
      </div>

      {/* Info text */}
      <div className="flex items-center gap-[10px] px-[15px] py-[10px] bg-[rgba(25,65,133,0.2)] border border-[#2e90fa] rounded-[8px]">
        <p className="flex-1 text-[#d1e9ff] text-[14px] font-medium leading-[20px]">
          <span className="font-bold">Dica:</span> Agentes de níveis mais altos possuem maior capacidade de processamento e compreensão, ideais para tarefas complexas.
        </p>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button className="px-[18px] py-[10px] bg-[#6a5acd] rounded-[8px] text-[#fcfcfc] text-[16px] font-semibold leading-[24px] cursor-pointer hover:bg-[#7b6bd8] transition-colors border-none">
          Salvar seleção
        </button>
      </div>

      {/* Agent Details Modal */}
      <AgentDetailsModal
        isOpen={detailsModalOpen}
        onClose={() => setDetailsModalOpen(false)}
        level={detailsLevel}
        gender={gender}
        onSelect={handleSelectFromModal}
      />
    </div>
  );
};

export default IntelligencesContent;
