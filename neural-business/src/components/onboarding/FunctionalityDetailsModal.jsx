import { useEffect } from 'react';
import { createPortal } from 'react-dom';

// Tooltip icon
const TooltipIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M8 14.6667C11.6819 14.6667 14.6667 11.6819 14.6667 8C14.6667 4.3181 11.6819 1.33333 8 1.33333C4.3181 1.33333 1.33333 4.3181 1.33333 8C1.33333 11.6819 4.3181 14.6667 8 14.6667Z" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M8 10.6667V8" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M8 5.33333H8.00667" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Microphone icon
const MicrophoneIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M10 1.66667C9.11594 1.66667 8.26810 2.01786 7.64298 2.64298C7.01786 3.26810 6.66667 4.11594 6.66667 5V10C6.66667 10.8841 7.01786 11.7319 7.64298 12.357C8.26810 12.9821 9.11594 13.3333 10 13.3333C10.8841 13.3333 11.7319 12.9821 12.357 12.357C12.9821 11.7319 13.3333 10.8841 13.3333 10V5C13.3333 4.11594 12.9821 3.26810 12.357 2.64298C11.7319 2.01786 10.8841 1.66667 10 1.66667Z" stroke="#fcfcfc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M16.6667 8.33333V10C16.6667 11.7681 15.9643 13.4638 14.714 14.714C13.4638 15.9643 11.7681 16.6667 10 16.6667C8.23189 16.6667 6.53620 15.9643 5.28595 14.714C4.03571 13.4638 3.33333 11.7681 3.33333 10V8.33333" stroke="#fcfcfc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M10 16.6667V18.3333" stroke="#fcfcfc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Money icon
const MoneyIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M10 0.833328V19.1667" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M14.1667 4.16667H7.91667C7.14312 4.16667 6.40125 4.47396 5.85427 5.02094C5.30729 5.56792 5 6.30979 5 7.08334C5 7.85688 5.30729 8.59875 5.85427 9.14573C6.40125 9.69271 7.14312 10 7.91667 10H12.0833C12.8569 10 13.5987 10.3073 14.1457 10.8543C14.6927 11.4013 15 12.1431 15 12.9167C15 13.6902 14.6927 14.4321 14.1457 14.9791C13.5987 15.5261 12.8569 15.8333 12.0833 15.8333H5" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Arrow up green icon
const ArrowUpGreenIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M7 11.0833V2.91666" stroke="#12b76a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M2.91667 7L7 2.91667L11.0833 7" stroke="#12b76a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const FunctionalityDetailsModal = ({ isOpen, onClose, itemData }) => {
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

  if (!isOpen || !itemData) return null;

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
      {/* Custom scrollbar styles */}
      <style>{`
        .functionality-details-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .functionality-details-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .functionality-details-scrollbar::-webkit-scrollbar-thumb {
          background-color: #3e3d41;
          border-radius: 3px;
        }
        .functionality-details-scrollbar::-webkit-scrollbar-thumb:hover {
          background-color: #565659;
        }
      `}</style>

      {/* Gradient Border Wrapper */}
      <div
        style={{
          background: 'linear-gradient(135deg, var(--color-neutral-900) 0%, var(--color-primary-500) 100%)',
          borderRadius: '20px',
          padding: '1px',
          width: 'calc(100% - 40px)',
          maxWidth: '500px',
          maxHeight: '85vh',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Container */}
        <div
          style={{
            backgroundColor: '#0e0d12',
            borderRadius: '19px',
            width: '100%',
            height: '100%',
            maxHeight: 'calc(85vh - 2px)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}
        >
        {/* Header - Fixed */}
        <div style={{ padding: '20px 20px 15px 20px', flexShrink: 0 }}>
          <h2 className="typography-text-xl-semibold text-[#fcfcfc]" style={{ margin: 0 }}>
            Detalhes da funcionalidades
          </h2>
          <p className="typography-text-sm-regular text-[#9f9ea0]" style={{ margin: 0 }}>
            Visualização completa das informações.
          </p>
        </div>

        {/* Scrollable Content */}
        <div
          className="functionality-details-scrollbar"
          style={{
            flex: 1,
            overflowY: 'auto',
            overflowX: 'hidden',
            padding: '0 20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '15px',
            scrollbarWidth: 'thin',
            scrollbarColor: '#3e3d41 transparent',
          }}
        >
          {/* Nome field */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label className="typography-text-sm-medium text-[#fcfcfc]">Nome</label>
            <div
              style={{
                width: '100%',
                backgroundColor: '#26252a',
                border: '1px solid #6a5acd',
                borderRadius: '8px',
                padding: '10px 14px',
                boxSizing: 'border-box',
              }}
            >
              <span className="typography-text-sm-regular text-[#fcfcfc]">
                {itemData.name || 'Nome da funcionalidade'}
              </span>
            </div>
          </div>

          {/* Descrição field */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <label className="typography-text-sm-medium text-[#fcfcfc]">Descrição</label>
              <button
                type="button"
                style={{
                  padding: '2px',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                <TooltipIcon />
              </button>
            </div>
            <div
              style={{
                position: 'relative',
                width: '100%',
                backgroundColor: '#26252a',
                border: '1px solid #3e3d41',
                borderRadius: '8px',
                padding: '10px 14px',
                minHeight: '128px',
                boxSizing: 'border-box',
              }}
            >
              <span className="typography-text-sm-regular text-[#fcfcfc]">
                {itemData.description || 'Placeholder text...'}
              </span>
              <button
                type="button"
                style={{
                  position: 'absolute',
                  bottom: '9px',
                  right: '6px',
                  backgroundColor: '#0e0d12',
                  border: '1px solid #3e3d41',
                  borderRadius: '999px',
                  padding: '8px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <MicrophoneIcon />
              </button>
            </div>
          </div>

          {/* Valor de venda field */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label className="typography-text-sm-medium text-[#fcfcfc]">Valor de venda</label>
            <div
              style={{
                width: '100%',
                backgroundColor: '#26252a',
                border: '1px solid #3e3d41',
                borderRadius: '8px',
                padding: '10px 14px',
                boxSizing: 'border-box',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <MoneyIcon />
              <span className="typography-text-sm-regular text-[#fcfcfc]">
                {itemData.saleValue || 'R$ 119,90'}
              </span>
            </div>
          </div>

          {/* Valor de venda unitário field */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label className="typography-text-sm-medium text-[#fcfcfc]">Valor de venda unitário</label>
            <div
              style={{
                width: '100%',
                backgroundColor: '#26252a',
                border: '1px solid #3e3d41',
                borderRadius: '8px',
                padding: '10px 14px',
                boxSizing: 'border-box',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <MoneyIcon />
              <span className="typography-text-sm-regular text-[#fcfcfc]">
                R$ 30,90
              </span>
            </div>
            <p className="typography-text-sm-regular text-[#9f9ea0]" style={{ margin: 0 }}>
              Esse é o valor de venda unitário da quantidade de <strong>Multi-Chats</strong> que o usuário escolher.
            </p>
          </div>

          {/* Valor de custo row */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '100%',
            }}
          >
            <span className="typography-text-sm-medium text-[#fcfcfc]">Valor de custo</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <span className="typography-text-md-semibold text-[#fcfcfc]">
                {itemData.costValue || 'R$ 89,90'}
              </span>
              <button
                type="button"
                style={{
                  padding: 0,
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <TooltipIcon />
              </button>
            </div>
          </div>

          {/* Lucro obtido row */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '100%',
            }}
          >
            <span className="typography-text-sm-medium text-[#fcfcfc]">Lucro obtido</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <span className="typography-text-md-semibold text-[#fcfcfc]">
                {itemData.profit || 'R$ 119,90'}
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
                <ArrowUpGreenIcon />
                <span className="typography-text-xs-regular text-[#9f9ea0]">
                  {itemData.profitPercent || '100%'}
                </span>
              </div>
              <button
                type="button"
                style={{
                  padding: 0,
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <TooltipIcon />
              </button>
            </div>
          </div>
        </div>

        {/* Footer - Fixed */}
        <div
          style={{
            padding: '15px 20px 20px 20px',
            flexShrink: 0,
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
            onClick={onClose}
            style={{
              padding: '10px 18px',
              borderRadius: '8px',
              backgroundColor: '#6a5acd',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            <span className="typography-text-md-semibold text-[#fcfcfc]">Salvar alterações</span>
          </button>
        </div>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

export default FunctionalityDetailsModal;
