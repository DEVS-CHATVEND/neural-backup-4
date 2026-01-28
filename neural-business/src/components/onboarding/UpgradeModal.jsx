import { useEffect } from 'react';
import { createPortal } from 'react-dom';

// Close icon SVG inline
const CloseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 4L4 12M4 4L12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Info icon SVG inline (12x12 as per Figma)
const InfoIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 11C8.76142 11 11 8.76142 11 6C11 3.23858 8.76142 1 6 1C3.23858 1 1 3.23858 1 6C1 8.76142 3.23858 11 6 11Z" stroke="#2E90FA" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M6 8V6M6 4H6.005" stroke="#2E90FA" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Play icon SVG inline (20x20 as per Figma)
const PlayIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M4.16667 2.5L15.8333 10L4.16667 17.5V2.5Z" fill="#FCFCFC"/>
  </svg>
);

export const UpgradeModal = ({ isOpen, onClose }) => {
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

  if (!isOpen) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleWatchVideo = () => {
    console.log('Assistir vídeo clicked');
    // Add video logic here
  };

  const handleUpgrade = () => {
    console.log('Fazer upgrade clicked');
    // Add upgrade logic here
    onClose();
  };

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
        zIndex: 100001,
      }}
      onClick={handleBackdropClick}
    >
      {/* Gradient border wrapper */}
      <div
        style={{
          padding: '2px',
          borderRadius: '20px',
          background: 'linear-gradient(135deg, var(--color-neutral-900, #1a1a1f) 0%, var(--color-primary-500, #6a5acd) 100%)',
        }}
      >
        {/* Modal container */}
        <div
          className="bg-[#0e0d12] rounded-[20px] p-[20px] flex flex-col gap-[15px]"
          style={{ width: '480px', maxWidth: '90vw' }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-[15px]">
            <h2 className="text-[#fcfcfc] typography-text-lg-semibold flex-1">
              Aumente a inteligência do seu agente! 🚀
            </h2>
            <button
              onClick={onClose}
              className="cursor-pointer text-[#9f9ea0] hover:text-[#fcfcfc] transition-colors shrink-0"
            >
              <CloseIcon />
            </button>
          </div>

          {/* Explanatory text */}
          <p className="text-[#eff8ff] typography-text-sm-medium">
            Para utilizar agentes com níveis mais avançados de inteligência, é necessário fazer um upgrade do seu plano atual.
          </p>

          {/* Info badge */}
          <div
            className="flex items-center gap-[10px] pl-[6px] pr-[8px] py-[4px] rounded-[6px]"
            style={{
              backgroundColor: 'rgba(25, 65, 133, 0.2)',
              border: '1px solid rgba(25, 65, 133, 0.2)',
            }}
          >
            <InfoIcon />
            <span className="text-[#eff8ff] typography-text-sm-medium flex-1">
              Até que o upgrade seja concluído, seu agente continuará operando com o nível de inteligência atual até que a atualização do plano seja concluída.
            </span>
          </div>

          {/* Learn more text */}
          <p className="text-[#fcfcfc] typography-text-sm-medium">
            Saiba mais clicando nos botões abaixo:
          </p>

          {/* Action buttons */}
          <div className="flex gap-[15px] items-center">
            <button
              onClick={handleWatchVideo}
              className="flex-1 flex items-center justify-center gap-[8px] px-[14px] py-[8px] bg-[#0e0d12] rounded-[8px] text-[#fcfcfc] typography-text-sm-semibold cursor-pointer hover:bg-[#1a1a1f] transition-colors"
            >
              Assistir vídeo
              <PlayIcon />
            </button>
            <button
              onClick={handleUpgrade}
              className="button-gradient flex-1 flex items-center justify-center px-[14px] py-[8px] text-[#fcfcfc] typography-text-sm-semibold cursor-pointer"
            >
              Fazer upgrade 🚀
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

export default UpgradeModal;
