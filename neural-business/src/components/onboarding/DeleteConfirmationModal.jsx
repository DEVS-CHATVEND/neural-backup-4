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

// Trash icon
const TrashIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M2.5 5H4.16667H17.5" stroke="#F04438" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M6.66667 5V3.33333C6.66667 2.89131 6.84226 2.46738 7.15482 2.15482C7.46738 1.84226 7.89131 1.66667 8.33333 1.66667H11.6667C12.1087 1.66667 12.5326 1.84226 12.8452 2.15482C13.1577 2.46738 13.3333 2.89131 13.3333 3.33333V5M15.8333 5V16.6667C15.8333 17.1087 15.6577 17.5326 15.3452 17.8452C15.0326 18.1577 14.6087 18.3333 14.1667 18.3333H5.83333C5.39131 18.3333 4.96738 18.1577 4.65482 17.8452C4.34226 17.5326 4.16667 17.1087 4.16667 16.6667V5H15.8333Z" stroke="#F04438" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const DeleteConfirmationModal = ({ isOpen, onClose, onConfirm, itemType = 'item' }) => {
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

  const getItemTypeText = () => {
    switch (itemType) {
      case 'coupon':
        return 'esse cupom';
      case 'affiliate':
        return 'esse afiliado';
      case 'remuneration':
        return 'essa remuneração';
      default:
        return 'este item';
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
          background: 'linear-gradient(135deg, var(--color-neutral-900, #0e0d12) 0%, var(--color-error-500, #f04438) 100%)',
          borderRadius: '20px',
          padding: '1px',
          width: 'calc(100% - 40px)',
          maxWidth: '400px',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            backgroundColor: '#0e0d12',
            borderRadius: '19px',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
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
          <h2 className="typography-text-md-semibold text-[#fcfcfc]" style={{ margin: 0 }}>
            Tem certeza que deseja excluir {getItemTypeText()}?
          </h2>
          <p className="typography-text-sm-regular text-[#9f9ea0]" style={{ margin: 0 }}>
            Esta ação não poderá ser desfeita.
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
              backgroundColor: 'rgba(122, 39, 26, 0.2)',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <TrashIcon />
            <span className="typography-text-md-semibold text-[#f04438]">Excluir</span>
          </button>
        </div>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

export default DeleteConfirmationModal;
