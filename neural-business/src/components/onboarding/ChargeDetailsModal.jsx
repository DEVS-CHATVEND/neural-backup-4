import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';

// Arrow left icon (back button)
const ArrowLeftIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M15.8333 10H4.16667M4.16667 10L10 15.8333M4.16667 10L10 4.16667" stroke="#fcfcfc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Chevron left icon
const ChevronLeftIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M10 12L6 8L10 4" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Chevron right icon
const ChevronRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M6 4L10 8L6 12" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Copy icon
const CopyIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M13.3333 6H7.33333C6.59695 6 6 6.59695 6 7.33333V13.3333C6 14.0697 6.59695 14.6667 7.33333 14.6667H13.3333C14.0697 14.6667 14.6667 14.0697 14.6667 13.3333V7.33333C14.6667 6.59695 14.0697 6 13.3333 6Z" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M3.33333 10H2.66667C2.31304 10 1.97391 9.85952 1.72386 9.60948C1.47381 9.35943 1.33333 9.02029 1.33333 8.66667V2.66667C1.33333 2.31304 1.47381 1.97391 1.72386 1.72386C1.97391 1.47381 2.31304 1.33333 2.66667 1.33333H8.66667C9.02029 1.33333 9.35943 1.47381 9.60948 1.72386C9.85952 1.97391 10 2.31304 10 2.66667V3.33333" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Barcode icon for Boleto
const BarcodeIcon = () => (
  <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
    <rect x="3" y="5" width="2" height="20" fill="#fcfcfc"/>
    <rect x="7" y="5" width="1" height="20" fill="#fcfcfc"/>
    <rect x="10" y="5" width="3" height="20" fill="#fcfcfc"/>
    <rect x="15" y="5" width="1" height="20" fill="#fcfcfc"/>
    <rect x="18" y="5" width="2" height="20" fill="#fcfcfc"/>
    <rect x="22" y="5" width="1" height="20" fill="#fcfcfc"/>
    <rect x="25" y="5" width="2" height="20" fill="#fcfcfc"/>
  </svg>
);

// Default avatar placeholder
const DefaultAvatar = () => (
  <div
    style={{
      width: '40px',
      height: '40px',
      borderRadius: '999px',
      backgroundColor: '#26252a',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M16.6667 17.5V15.8333C16.6667 14.9493 16.3155 14.1014 15.6904 13.4763C15.0652 12.8512 14.2174 12.5 13.3333 12.5H6.66667C5.78261 12.5 4.93476 12.8512 4.30964 13.4763C3.68452 14.1014 3.33333 14.9493 3.33333 15.8333V17.5" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M10 9.16667C11.841 9.16667 13.3333 7.67428 13.3333 5.83333C13.3333 3.99238 11.841 2.5 10 2.5C8.15905 2.5 6.66667 3.99238 6.66667 5.83333C6.66667 7.67428 8.15905 9.16667 10 9.16667Z" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  </div>
);

// Status badge component
const StatusBadge = ({ status }) => {
  const getStyles = () => {
    switch (status) {
      case 'Pago':
        return {
          backgroundColor: 'rgba(5, 79, 49, 0.2)',
          borderColor: '#027a48',
        };
      case 'Pendente':
        return {
          backgroundColor: 'rgba(253, 176, 34, 0.2)',
          borderColor: '#fdb022',
        };
      case 'Atrasado':
        return {
          backgroundColor: 'rgba(240, 68, 56, 0.2)',
          borderColor: '#f04438',
        };
      case 'Ativo':
        return {
          backgroundColor: 'rgba(5, 79, 49, 0.2)',
          borderColor: '#027a48',
        };
      default:
        return {
          backgroundColor: 'rgba(106, 90, 205, 0.1)',
          borderColor: '#6a5acd',
        };
    }
  };

  const styles = getStyles();

  return (
    <span
      style={{
        padding: '2px 8px',
        borderRadius: '6px',
        border: `1px solid ${styles.borderColor}`,
        backgroundColor: styles.backgroundColor,
        fontSize: '12px',
        fontWeight: 500,
        lineHeight: '18px',
        color: '#fcfcfc',
      }}
    >
      {status}
    </span>
  );
};

// Data row component
const DataRow = ({ label, value, showCopy = false }) => {
  const handleCopy = () => {
    if (value) {
      navigator.clipboard.writeText(value);
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
      }}
    >
      <span className="typography-text-sm-medium text-[#9f9ea0]">{label}</span>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        {showCopy ? (
          <>
            <div
              style={{
                border: '1px solid #3e3d41',
                borderRadius: '8px',
                padding: '5px 10px',
              }}
            >
              <span className="typography-text-sm-medium text-[#fcfcfc]">{value}</span>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              style={{
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                padding: '2px',
              }}
            >
              <CopyIcon />
            </button>
          </>
        ) : (
          <span className="typography-text-sm-medium text-[#fcfcfc]">{value}</span>
        )}
      </div>
    </div>
  );
};

// Data row with icon for payment method
const DataRowWithIcon = ({ label, value, icon }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      width: '100%',
    }}
  >
    <span className="typography-text-sm-medium text-[#9f9ea0]">{label}</span>
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
      {icon}
      <span className="typography-text-sm-medium text-[#fcfcfc]">{value}</span>
    </div>
  </div>
);

// Data row with badge
const DataRowWithBadge = ({ label, status }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      width: '100%',
    }}
  >
    <span className="typography-text-sm-medium text-[#9f9ea0]">{label}</span>
    <StatusBadge status={status} />
  </div>
);

export const ChargeDetailsModal = ({
  isOpen,
  onClose,
  chargeData,
  currentIndex = 0,
  totalCharges = 1,
  onPrevious,
  onNext,
}) => {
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

  if (!isOpen || !chargeData) return null;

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
        alignItems: 'stretch',
        justifyContent: 'flex-end',
        zIndex: 100001,
      }}
      onClick={handleBackdropClick}
    >
      {/* Modal Container - Right side panel */}
      <div
        style={{
          backgroundColor: '#0e0d12',
          borderRadius: '20px 0 0 20px',
          width: '100%',
          maxWidth: '450px',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          padding: '20px',
          gap: '20px',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          {/* Left side - Back button and title */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                backgroundColor: '#0e0d12',
                border: 'none',
                borderRadius: '8px',
                padding: '12px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ArrowLeftIcon />
            </button>
            <h2 className="typography-text-lg-semibold text-[#fcfcfc]" style={{ margin: 0 }}>
              Detalhamento da cobrança
            </h2>
          </div>

          {/* Right side - Pagination */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button
              type="button"
              onClick={onPrevious}
              disabled={currentIndex === 0}
              style={{
                background: 'transparent',
                border: 'none',
                cursor: currentIndex === 0 ? 'not-allowed' : 'pointer',
                padding: '2px',
                opacity: currentIndex === 0 ? 0.5 : 1,
              }}
            >
              <ChevronLeftIcon />
            </button>
            <span className="typography-text-sm-regular text-[#9f9ea0]">
              {currentIndex + 1} de {totalCharges} cobranças
            </span>
            <button
              type="button"
              onClick={onNext}
              disabled={currentIndex >= totalCharges - 1}
              style={{
                background: 'transparent',
                border: 'none',
                cursor: currentIndex >= totalCharges - 1 ? 'not-allowed' : 'pointer',
                padding: '2px',
                opacity: currentIndex >= totalCharges - 1 ? 0.5 : 1,
              }}
            >
              <ChevronRightIcon />
            </button>
          </div>
        </div>

        {/* Company Info Card */}
        <div
          style={{
            backgroundColor: 'rgba(38, 37, 42, 0.4)',
            borderRadius: '8px',
            padding: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <DefaultAvatar />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span className="typography-text-lg-semibold text-[#fcfcfc]">
                {chargeData.clientName || 'Nome da Empresa'}
              </span>
              <span className="typography-text-sm-medium text-[#9f9ea0]">
                {chargeData.clientEmail || 'exemplo@email.com'}
              </span>
            </div>
          </div>
          <StatusBadge status="Ativo" />
        </div>

        {/* Charge Details */}
        <div
          style={{
            border: '1px solid #26252a',
            borderRadius: '8px',
            padding: '10px',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
          }}
        >
          <DataRow
            label="Número da fatura"
            value="687888716"
            showCopy
          />
          <DataRow
            label="Valor total"
            value={chargeData.value || 'R$ 1400,00'}
          />
          <DataRow
            label="Valor líquido"
            value={chargeData.value || 'R$ 1400,00'}
          />
          <DataRow
            label="Valor retido"
            value={chargeData.costValue || 'R$ 1400,00'}
          />
          <DataRowWithIcon
            label="Forma de pagamento"
            value="Boleto"
            icon={<BarcodeIcon />}
          />
          <DataRow
            label="Data de vencimento"
            value={chargeData.dueDate || '16/12/2025 00:00'}
          />
          <DataRow
            label="Data de criação"
            value={chargeData.createdDate || '16/12/2025 00:00'}
          />
          <DataRow
            label="Data de compensação"
            value={chargeData.paymentDate !== '-' ? chargeData.paymentDate : '16/12/2025 00:00'}
          />
          <DataRowWithBadge
            label="Status da cobrança"
            status={chargeData.status || 'Pago'}
          />
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

export default ChargeDetailsModal;
