import { useEffect } from 'react';
import { createPortal } from 'react-dom';

// Alert circle icon (red)
const AlertCircleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M10 18.3333C14.6024 18.3333 18.3333 14.6024 18.3333 10C18.3333 5.39763 14.6024 1.66667 10 1.66667C5.39763 1.66667 1.66667 5.39763 1.66667 10C1.66667 14.6024 5.39763 18.3333 10 18.3333Z" stroke="#F04438" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M10 6.66667V10" stroke="#F04438" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M10 13.3333H10.0083" stroke="#F04438" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const RemoveFunctionalityModal = ({ isOpen, onClose, onConfirm, featureName = '' }) => {
  // Close modal with ESC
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
        zIndex: 100001,
      }}
      onClick={handleBackdropClick}
    >
      {/* Modal Container with Gradient Border */}
      <div
        style={{
          background: 'linear-gradient(180deg, #F04438 0%, rgba(240, 68, 56, 0.2) 100%)',
          borderRadius: '20px',
          padding: '1px',
          width: '458px',
          minWidth: '458px',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            backgroundColor: '#0e0d12',
            borderRadius: '19px',
            display: 'flex',
            flexDirection: 'column',
            padding: '20px',
            gap: '15px',
          }}
        >
        {/* Alert Icon */}
        <div
          style={{
            backgroundColor: 'rgba(145, 32, 24, 0.16)',
            borderRadius: '999px',
            padding: '5px',
            width: 'fit-content',
          }}
        >
          <div
            style={{
              backgroundColor: 'rgba(122, 39, 26, 0.15)',
              borderRadius: '999px',
              padding: '12px',
              width: '34px',
              height: '34px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxSizing: 'border-box',
            }}
          >
            <AlertCircleIcon />
          </div>
        </div>

        {/* Text Content */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <h2 className="typography-text-md-semibold text-[#fcfcfc]" style={{ margin: 0, lineHeight: '24px' }}>
            Tem certeza que deseja remover essa funcionalidade?
          </h2>
          <p className="typography-text-sm-regular text-[#9f9ea0]" style={{ margin: 0, lineHeight: '20px' }}>
            Ao remover esta funcionalidade, todos os dados associados a ela serão permanentemente apagados.
          </p>
        </div>

        {/* Footer */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <button
            type="button"
            onClick={onClose}
            style={{
              padding: '10px 18px',
              borderRadius: '8px',
              backgroundColor: '#0e0d12',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            <span className="typography-text-md-semibold text-[#fcfcfc]">Cancelar</span>
          </button>
          <button
            type="button"
            onClick={() => {
              if (onConfirm) {
                onConfirm();
              }
              onClose();
            }}
            style={{
              padding: '10px 18px',
              borderRadius: '8px',
              backgroundColor: '#6a5acd',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            <span className="typography-text-md-semibold text-[#fcfcfc]">Remover</span>
          </button>
        </div>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

export default RemoveFunctionalityModal;
