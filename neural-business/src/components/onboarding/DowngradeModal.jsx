import { useEffect } from 'react';
import { createPortal } from 'react-dom';

// Close icon SVG inline
const CloseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 4L4 12M4 4L12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Warning icon SVG inline (12x12 to match Figma pattern)
const WarningIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 4.5V6.5M6 8.5H6.005M5.14479 1.93L0.909793 9C0.822473 9.1512 0.776273 9.3226 0.775787 9.4973C0.7753 9.6719 0.820537 9.8436 0.907 9.9953C0.993467 10.147 1.11815 10.2734 1.26873 10.3619C1.41931 10.4503 1.59037 10.4979 1.76499 10.5H10.235C10.4096 10.4979 10.5807 10.4503 10.7313 10.3619C10.8818 10.2734 11.0065 10.147 11.093 9.9953C11.1795 9.8436 11.2247 9.6719 11.2242 9.4973C11.2237 9.3226 11.1775 9.1512 11.0902 9L6.85519 1.93C6.76617 1.78304 6.64037 1.66155 6.49037 1.57765C6.34034 1.49374 6.17123 1.45001 5.99929 1.45001C5.82735 1.45001 5.65829 1.49374 5.50825 1.57765C5.3582 1.66155 5.23247 1.78304 5.14339 1.93H5.14479Z" stroke="#F79009" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const DowngradeModal = ({ isOpen, onClose }) => {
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

  const handleKeepAgent = () => {
    console.log('Manter agente clicked');
    onClose();
  };

  const handleConfirmDowngrade = () => {
    console.log('Confirmar downgrade clicked');
    // Add downgrade logic here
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
          background: 'linear-gradient(135deg, var(--color-neutral-900, #1a1a1f) 0%, #F79009 100%)',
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
            <h2 className="text-[#FFFAEB] typography-text-lg-semibold flex-1">
              Reduzir o nível de inteligência do agente ⚡
            </h2>
            <button
              onClick={onClose}
              className="cursor-pointer text-[#9f9ea0] hover:text-[#fcfcfc] transition-colors shrink-0"
            >
              <CloseIcon />
            </button>
          </div>

          {/* Explanatory text */}
          <p className="text-[#FFFAEB] typography-text-sm-medium">
            Ao fazer downgrade, seu agente terá capacidade reduzida de processamento e poderá não conseguir lidar com tarefas mais complexas.
          </p>

          {/* Warning badge */}
          <div
            className="flex items-center gap-[10px] pl-[6px] pr-[8px] py-[4px] rounded-[6px]"
            style={{
              backgroundColor: 'rgba(121, 46, 13, 0.2)',
              border: '1px solid rgba(121, 46, 13, 0.2)',
            }}
          >
            <WarningIcon />
            <span className="text-[#FFFAEB] typography-text-sm-medium flex-1">
              Esta ação pode afetar a qualidade das respostas do seu agente.
            </span>
          </div>

          {/* Additional info text */}
          <p className="text-[#fcfcfc] typography-text-sm-medium">
            Você pode fazer upgrade novamente a qualquer momento para recuperar as funcionalidades completas.
          </p>

          {/* Action buttons */}
          <div className="flex gap-[15px] items-center">
            <button
              onClick={handleKeepAgent}
              className="flex-1 flex items-center justify-center px-[14px] py-[8px] bg-[#0e0d12] rounded-[8px] text-[#fcfcfc] typography-text-sm-semibold cursor-pointer hover:bg-[#1a1a1f] transition-colors"
            >
              Manter agente
            </button>
            <button
              onClick={handleConfirmDowngrade}
              className="flex-1 flex items-center justify-center px-[14px] py-[8px] bg-[#0e0d12] border-2 border-[#F79009] rounded-[8px] text-[#fcfcfc] typography-text-sm-semibold cursor-pointer hover:bg-[#1a1a1f] transition-colors"
            >
              Confirmar downgrade
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

export default DowngradeModal;
