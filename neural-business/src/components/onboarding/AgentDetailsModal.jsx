import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import iconClose from '../../assets/icons/close.svg';
import iconSparkle from '../../assets/icons/sparkle.svg';
import iconCheck from '../../assets/icons/check.svg';

// Import agent images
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

// Import background elements
import element1 from '../../assets/images/agents/element-1.png';
import element2 from '../../assets/images/agents/element-2.png';
import element3 from '../../assets/images/agents/element-3.png';
import element4 from '../../assets/images/agents/element-4.png';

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

const levelDetails = {
  1: {
    name: 'Agente Básico',
    description: 'Ideal para tarefas simples e atendimento inicial. Perfeito para começar sua jornada de automação.',
    features: [
      'Atendimento básico ao cliente',
      'Respostas a perguntas frequentes',
      'Coleta de informações iniciais',
      'Encaminhamento para atendente humano',
    ],
    tokens: '4K tokens/resposta',
    speed: 'Resposta rápida',
  },
  2: {
    name: 'Agente Intermediário',
    description: 'Capacidade intermediária com melhor compreensão de contexto e memória de conversação.',
    features: [
      'Todas as funcionalidades do Nível 1',
      'Memória de contexto estendida',
      'Compreensão de intenções complexas',
      'Personalização de respostas',
    ],
    tokens: '8K tokens/resposta',
    speed: 'Resposta rápida',
  },
  3: {
    name: 'Agente Avançado',
    description: 'Processamento avançado para tarefas complexas com raciocínio multi-etapas.',
    features: [
      'Todas as funcionalidades do Nível 2',
      'Raciocínio multi-etapas',
      'Análise de sentimentos',
      'Integração com APIs externas',
      'Suporte a múltiplos idiomas',
    ],
    tokens: '16K tokens/resposta',
    speed: 'Resposta moderada',
  },
  4: {
    name: 'Agente Premium',
    description: 'Alta performance com raciocínio sofisticado e capacidade de resolver problemas complexos.',
    features: [
      'Todas as funcionalidades do Nível 3',
      'Raciocínio avançado',
      'Tomada de decisões complexas',
      'Análise preditiva',
      'Automação de fluxos complexos',
      'Suporte prioritário',
    ],
    tokens: '32K tokens/resposta',
    speed: 'Resposta moderada',
  },
  5: {
    name: 'Agente Elite',
    description: 'Máxima capacidade de processamento e inteligência. O mais poderoso da nossa linha.',
    features: [
      'Todas as funcionalidades do Nível 4',
      'Capacidade máxima de processamento',
      'Raciocínio em cadeia avançado',
      'Aprendizado adaptativo',
      'Personalização total',
      'Integração enterprise',
      'SLA garantido',
    ],
    tokens: '64K tokens/resposta',
    speed: 'Resposta otimizada',
  },
};

export const AgentDetailsModal = ({ isOpen, onClose, level, gender = 'Feminino', onSelect }) => {
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen || !level) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const details = levelDetails[level];
  const agentImage = agentImagesByGender[gender]?.[level];
  const genderLabel = gender;

  const modalContent = (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 100000,
      }}
      onClick={handleBackdropClick}
    >
      <div
        className="flex bg-[#0e0d12] rounded-[20px] overflow-hidden"
        style={{ maxWidth: '800px', maxHeight: '90vh' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left side - Agent preview */}
        <div className="relative w-[320px] h-[500px] overflow-hidden">
          {/* Background decorative elements */}
          <div className="absolute inset-0 overflow-hidden">
            <div
              className="absolute"
              style={{
                top: '-80px',
                right: '-100px',
                width: '280px',
                height: '340px',
                transform: 'rotate(188deg) skewX(5deg)',
                opacity: 0.6,
              }}
            >
              <img src={element1} alt="" className="w-full h-full object-cover" />
            </div>
            <div
              className="absolute"
              style={{
                top: '-80px',
                right: '-100px',
                width: '280px',
                height: '340px',
                transform: 'rotate(188deg) skewX(5deg)',
                opacity: 0.4,
              }}
            >
              <img src={element2} alt="" className="w-full h-full object-cover" />
            </div>
            <div
              className="absolute"
              style={{
                bottom: '-140px',
                left: '-30px',
                width: '280px',
                height: '320px',
                transform: 'rotate(350deg) scaleY(-1) skewX(8deg)',
                opacity: 0.5,
              }}
            >
              <img src={element3} alt="" className="w-full h-full object-cover" />
            </div>
            <div
              className="absolute"
              style={{
                bottom: '-140px',
                left: '-30px',
                width: '280px',
                height: '320px',
                transform: 'rotate(350deg) scaleY(-1) skewX(8deg)',
                opacity: 0.3,
              }}
            >
              <img src={element4} alt="" className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Agent Image */}
          <div className="absolute inset-0" style={{ top: '150px' }}>
            <img
              src={agentImage}
              alt={`Agent Level ${level}`}
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* Gradient overlay */}
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(14,13,18,1) 100%)',
            }}
          />

          {/* Content overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-[20px]">
            <div className="flex items-center gap-[4px] mb-[8px]">
              <img src={iconSparkle} alt="" className="w-[16px] h-[16px]" />
              <span className="text-[#fcfcfc] typography-text-xxs-medium uppercase">
                ESPECIALIDADE DO AGENTE
              </span>
            </div>
            <div className="flex items-start mb-[8px]">
              <span className="px-[8px] py-[2px] bg-[#0e0d12] border border-[#3e3d41] rounded-[5px] text-[#fcfcfc] typography-text-xs-medium">
                {genderLabel}
              </span>
            </div>
            <span className="text-[#fcfcfc] typography-display-sm-semibold">
              NÍVEL {level}
            </span>
          </div>
        </div>

        {/* Right side - Details */}
        <div className="flex-1 p-[30px] flex flex-col">
          {/* Header */}
          <div className="flex items-start justify-between mb-[20px]">
            <div>
              <h2 className="text-[#fcfcfc] typography-display-xs-semibold mb-[4px]">
                {details.name}
              </h2>
              <p className="text-[#9f9ea0] typography-text-sm-regular">
                {details.description}
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-[8px] rounded-[8px] cursor-pointer hover:bg-[#26252a] transition-colors"
            >
              <img src={iconClose} alt="Fechar" className="w-[16px] h-[16px] opacity-60" />
            </button>
          </div>

          {/* Stats */}
          <div className="flex gap-[15px] mb-[20px]">
            <div className="flex-1 p-[15px] bg-[rgba(38,37,42,0.4)] rounded-[10px]">
              <p className="text-[#9f9ea0] typography-text-xs-medium mb-[4px]">Capacidade</p>
              <p className="text-[#fcfcfc] typography-text-md-semibold">{details.tokens}</p>
            </div>
            <div className="flex-1 p-[15px] bg-[rgba(38,37,42,0.4)] rounded-[10px]">
              <p className="text-[#9f9ea0] typography-text-xs-medium mb-[4px]">Performance</p>
              <p className="text-[#fcfcfc] typography-text-md-semibold">{details.speed}</p>
            </div>
          </div>

          {/* Features */}
          <div className="flex-1 overflow-y-auto mb-[20px]">
            <h3 className="text-[#fcfcfc] typography-text-md-semibold mb-[12px]">
              Funcionalidades incluídas
            </h3>
            <div className="flex flex-col gap-[10px]">
              {details.features.map((feature, index) => (
                <div key={index} className="flex items-center gap-[10px]">
                  <div className="w-[20px] h-[20px] rounded-full bg-[rgba(106,90,205,0.2)] flex items-center justify-center shrink-0">
                    <img src={iconCheck} alt="" className="w-[12px] h-[12px]" />
                  </div>
                  <span className="text-[#fcfcfc] typography-text-sm-regular">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-[12px]">
            <button
              onClick={onClose}
              className="flex-1 px-[20px] py-[12px] bg-[#26252a] border border-[#3e3d41] rounded-[10px] text-[#fcfcfc] typography-text-sm-semibold cursor-pointer hover:bg-[#3e3d41] transition-colors"
            >
              Voltar
            </button>
            <button
              onClick={() => {
                onSelect?.(level);
                onClose();
              }}
              className="flex-1 px-[20px] py-[12px] bg-[#6a5acd] rounded-[10px] text-[#fcfcfc] typography-text-sm-semibold cursor-pointer hover:bg-[#7b6bd8] transition-colors"
            >
              Selecionar Nível {level}
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

export default AgentDetailsModal;
