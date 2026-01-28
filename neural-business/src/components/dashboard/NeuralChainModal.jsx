import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ActivationSettingsModal } from './ActivationSettingsModal';
import { ParametersModal } from './ParametersModal';
import { ExecutionSettingsModal } from './ExecutionSettingsModal';
import vectorGrid from '../../assets/icons/vector grid.svg';
import ativacaoIcon from '../../assets/icons/ativação.svg';
import execucaoIcon from '../../assets/icons/execução.svg';
import paramsIcon from '../../assets/icons/params.svg';
import boxIconNeuralChain from '../../assets/icons/box icon_neural chain.svg';

const PlayIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M10 18.3333C14.6024 18.3333 18.3333 14.6024 18.3333 10C18.3333 5.39763 14.6024 1.66667 10 1.66667C5.39763 1.66667 1.66667 5.39763 1.66667 10C1.66667 14.6024 5.39763 18.3333 10 18.3333Z" stroke="#fcfcfc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M8.33333 6.66667L13.3333 10L8.33333 13.3333V6.66667Z" fill="#fcfcfc" stroke="#fcfcfc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const CloseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M12 4L4 12M4 4L12 12" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Card component for Neural Chain options
const NeuralChainCard = ({ icon, title, onClick }) => (
  <div
    onClick={onClick}
    className="flex-1 rounded-[20px] p-[1px] cursor-pointer transition-all hover:scale-[1.02] overflow-hidden"
    style={{
      background: 'radial-gradient(65% 100% at 30% 100%, var(--color-primary-500) 0%, var(--color-neutral-900) 100%)',
    }}
  >
    <div
      className="flex flex-col items-center gap-[15px] p-[25px] rounded-[19px] overflow-hidden relative min-h-[236px] h-full"
      style={{
        background: 'radial-gradient(50% 50% at 50% 0%, rgba(106, 90, 205, 0.4) 0%, var(--color-neutral-900) 100%)',
      }}
    >
    {/* Light effect (purple glow at top) */}
    <div
      className="absolute top-[-14px] left-1/2 transform -translate-x-1/2 w-[310px] h-[155px] pointer-events-none"
      style={{
        transform: 'translateX(-50%) rotate(180deg)',
      }}
    >
      <div
        className="absolute left-1/2 top-[71px] w-[179px] h-[90px] opacity-40"
        style={{
          transform: 'translateX(-50%)',
          background: 'radial-gradient(ellipse at center, rgba(106, 90, 205, 0.8) 0%, rgba(106, 90, 205, 0.4) 40%, transparent 70%)',
        }}
      />
    </div>

    {/* Grid overlay */}
    <img
      src={vectorGrid}
      alt=""
      className="absolute top-[-20px] left-1/2 transform -translate-x-1/2 w-full h-[178px] pointer-events-none"
    />

    {/* Icon container */}
    <div className="flex items-center justify-center relative z-10">
      <img
        src={boxIconNeuralChain}
        alt=""
        className="absolute w-[100px] h-[100px]"
      />
      <img
        src={icon}
        alt=""
        className="w-[60px] h-[60px] relative z-10 p-[15px]"
        style={{
          filter: 'drop-shadow(0px 0px 15px var(--color-primary-500)) drop-shadow(0px 0px 30px var(--color-primary-500)) drop-shadow(0px 0px 45px var(--color-primary-500))',
        }}
      />
    </div>

    {/* Title with gradient */}
    <p
      className="text-[26px] text-center w-full relative z-10 bg-clip-text"
      style={{
        fontFamily: 'Geist, sans-serif',
        fontWeight: 600,
        lineHeight: '32px',
        background: 'linear-gradient(105deg, var(--color-neutral-25) 0%, var(--color-primary-500) 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        color: 'transparent',
      }}
    >
      {title}
    </p>

    {/* Tutorial button */}
    <button
      className="flex items-center gap-[8px] px-[14px] py-[8px] rounded-[8px] relative z-10 cursor-pointer transition-colors hover:bg-[#26252a]"
      style={{
        backgroundColor: '#0e0d12',
        border: '1px solid #3e3d41',
      }}
    >
      <span className="typography-text-sm-semibold text-[#fcfcfc]">Assistir tutorial</span>
      <PlayIcon />
    </button>
    </div>
  </div>
);

export const NeuralChainModal = ({ isOpen, onClose }) => {
  const [isActivationModalOpen, setIsActivationModalOpen] = useState(false);
  const [isParametersModalOpen, setIsParametersModalOpen] = useState(false);
  const [isExecutionModalOpen, setIsExecutionModalOpen] = useState(false);

  // Close modal with ESC
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape' && !isActivationModalOpen && !isParametersModalOpen && !isExecutionModalOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEsc);
    }

    return () => {
      document.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen, onClose, isActivationModalOpen, isParametersModalOpen, isExecutionModalOpen]);

  if (!isOpen) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleCardClick = (cardType) => {
    if (cardType === 'activation') {
      setIsActivationModalOpen(true);
    } else if (cardType === 'parameters') {
      setIsParametersModalOpen(true);
    } else if (cardType === 'execution') {
      setIsExecutionModalOpen(true);
    }
  };

  const modalContent = (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 99999,
      }}
      onClick={handleBackdropClick}
    >
      {/* Modal Container */}
      <div
        className="flex flex-col gap-[10px] p-[20px] overflow-hidden"
        style={{
          backgroundColor: '#0e0d12',
          borderRadius: '30px',
          width: '100%',
          maxWidth: '900px',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center gap-[10px] flex-1">
            <h2 className="typography-display-xs-semibold text-[#fcfcfc]">Neural Chain</h2>

            {/* Tutorial button in header */}
            <button
              className="flex items-center gap-[8px] px-[14px] py-[8px] rounded-[8px] cursor-pointer transition-colors hover:bg-[#26252a]"
              style={{
                backgroundColor: '#0e0d12',
                border: '1px solid #3e3d41',
              }}
            >
              <span className="typography-text-sm-semibold text-[#fcfcfc]">Assistir tutorial</span>
              <PlayIcon />
            </button>
          </div>

          {/* Close button */}
          <button
            onClick={onClose}
            className="cursor-pointer hover:opacity-70 transition-opacity"
          >
            <CloseIcon />
          </button>
        </div>

        {/* Cards Container */}
        <div className="flex gap-[10px] flex-1 min-h-[236px]">
          <NeuralChainCard
            icon={ativacaoIcon}
            title="Configurações de Ativação"
            onClick={() => handleCardClick('activation')}
          />
          <NeuralChainCard
            icon={execucaoIcon}
            title="Configurações de Execução"
            onClick={() => handleCardClick('execution')}
          />
          <NeuralChainCard
            icon={paramsIcon}
            title="Parâmetros do Neural Chain"
            onClick={() => handleCardClick('parameters')}
          />
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-[15px] cursor-pointer">
          <button
            onClick={onClose}
            className="px-[18px] py-[10px] rounded-[8px] cursor-pointer transition-colors hover:bg-[#26252a]"
            style={{ backgroundColor: '#0e0d12' }}
          >
            <span className="typography-text-md-semibold text-[#fcfcfc]">Cancelar</span>
          </button>
          <button
            onClick={onClose}
            className="px-[18px] py-[10px] rounded-[8px] cursor-pointer transition-colors hover:bg-[#7a6add]"
            style={{ backgroundColor: '#6a5acd' }}
          >
            <span className="typography-text-md-semibold text-[#fcfcfc]">Concluir e salvar</span>
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {createPortal(modalContent, document.body)}
      <ActivationSettingsModal
        isOpen={isActivationModalOpen}
        onClose={() => setIsActivationModalOpen(false)}
      />
      <ParametersModal
        isOpen={isParametersModalOpen}
        onClose={() => setIsParametersModalOpen(false)}
      />
      <ExecutionSettingsModal
        isOpen={isExecutionModalOpen}
        onClose={() => setIsExecutionModalOpen(false)}
      />
    </>
  );
};

export default NeuralChainModal;
