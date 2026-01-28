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

// External link icon
const ExternalLinkIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M15 10.8333V15.8333C15 16.2754 14.8244 16.6993 14.5118 17.0118C14.1993 17.3244 13.7754 17.5 13.3333 17.5H4.16667C3.72464 17.5 3.30072 17.3244 2.98816 17.0118C2.67559 16.6993 2.5 16.2754 2.5 15.8333V6.66667C2.5 6.22464 2.67559 5.80072 2.98816 5.48816C3.30072 5.17559 3.72464 5 4.16667 5H9.16667" stroke="#fcfcfc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12.5 2.5H17.5V7.5" stroke="#fcfcfc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M8.33333 11.6667L17.5 2.5" stroke="#fcfcfc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Copy icon
const CopyIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M13.3333 6H7.33333C6.59695 6 6 6.59695 6 7.33333V13.3333C6 14.0697 6.59695 14.6667 7.33333 14.6667H13.3333C14.0697 14.6667 14.6667 14.0697 14.6667 13.3333V7.33333C14.6667 6.59695 14.0697 6 13.3333 6Z" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M3.33333 10H2.66667C2.31304 10 1.97391 9.85952 1.72386 9.60948C1.47381 9.35943 1.33333 9.02029 1.33333 8.66667V2.66667C1.33333 2.31304 1.47381 1.97391 1.72386 1.72386C1.97391 1.47381 2.31304 1.33333 2.66667 1.33333H8.66667C9.02029 1.33333 9.35943 1.47381 9.60948 1.72386C9.85952 1.97391 10 2.31304 10 2.66667V3.33333" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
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

const tabs = [
  { id: 'general', label: 'Dados gerais' },
  { id: 'subscription', label: 'Detalhes da assinatura' },
  { id: 'fiscal', label: 'Dados fiscais' },
];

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

export const AccountDetailsModal = ({
  isOpen,
  onClose,
  accountData,
  currentIndex = 0,
  totalAccounts = 1,
  onPrevious,
  onNext,
}) => {
  const [activeTab, setActiveTab] = useState('general');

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

  // Reset tab when modal opens
  useEffect(() => {
    if (isOpen) {
      setActiveTab('general');
    }
  }, [isOpen, accountData]);

  if (!isOpen || !accountData) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const renderGeneralData = () => (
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
        label="Telefone principal"
        value={accountData.clientPhone || '+551234567-8910'}
        showCopy
      />
      <DataRow
        label="Telefone de notificações"
        value={accountData.clientPhone || '+551234567-8910'}
        showCopy
      />
      <DataRow
        label="Periodicidade do plano"
        value="Mensal"
      />
      <DataRow
        label="Data de cadastro"
        value="16/12/2025 00:00"
      />
      <DataRow
        label="Primeiro pagamento"
        value={accountData.firstPayment || '16/12/2025 00:00'}
      />
      <DataRow
        label="Última cobrança"
        value={accountData.lastCharge || '16/12/2025 00:00'}
      />
      <DataRow
        label="Próxima cobrança"
        value={accountData.nextCharge || '16/12/2025 00:00'}
      />
    </div>
  );

  const renderSubscriptionDetails = () => (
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
      <DataRow label="Plano" value={accountData.planName || 'Nome do plano'} />
      <DataRow label="Funcionalidades" value={accountData.planFeatures?.replace('Funcionalidades: ', '') || '15'} />
      <DataRow label="Plataforma" value={accountData.planPlatform?.replace('Plataforma: ', '') || 'Nome'} />
      <DataRow label="Valor total" value={accountData.totalValue || 'R$ 1190,00'} />
      <DataRow label="Total pago" value={accountData.totalPaid || 'R$ 7140,00'} />
      <DataRow label="Status" value={accountData.subscriptionStatus || 'Ativa'} />
    </div>
  );

  const renderFiscalData = () => (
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
      <DataRow label="Nome do cliente" value={accountData.clientName || 'Nome do cliente'} />
      <DataRow label="Email" value={accountData.clientEmail || 'exemploemail@gmail.com'} />
      <DataRow label="Cupom aplicado" value={accountData.couponCode || 'CÓDIGODOCUPOM'} />
      <DataRow label="Desconto" value={accountData.couponDiscount?.replace('Desconto: ', '') || '0%'} />
      <DataRow label="Forma de pagamento" value={accountData.paymentMethod || 'Visa terminado em 1234'} />
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'general':
        return renderGeneralData();
      case 'subscription':
        return renderSubscriptionDetails();
      case 'fiscal':
        return renderFiscalData();
      default:
        return null;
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
              Detalhamento de conta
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
              {currentIndex + 1} de {totalAccounts} contas
            </span>
            <button
              type="button"
              onClick={onNext}
              disabled={currentIndex >= totalAccounts - 1}
              style={{
                background: 'transparent',
                border: 'none',
                cursor: currentIndex >= totalAccounts - 1 ? 'not-allowed' : 'pointer',
                padding: '2px',
                opacity: currentIndex >= totalAccounts - 1 ? 0.5 : 1,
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
                {accountData.clientName || 'Nome da Empresa'}
              </span>
              <span className="typography-text-sm-medium text-[#9f9ea0]">
                www.url.com.br
              </span>
            </div>
          </div>
          <button
            type="button"
            style={{
              backgroundColor: '#26252a',
              border: '1px solid #3e3d41',
              borderRadius: '8px',
              padding: '8px 14px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <span className="typography-text-sm-semibold text-[#fcfcfc]">Acessar</span>
            <ExternalLinkIcon />
          </button>
        </div>

        {/* Tabs */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '20px',
            borderBottom: '1px solid #3e3d41',
          }}
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              style={{
                background: 'transparent',
                border: 'none',
                borderBottom: activeTab === tab.id ? '2px solid #fcfcfc' : '2px solid transparent',
                padding: '10px 0',
                cursor: 'pointer',
                marginBottom: '-1px',
              }}
            >
              <span
                className={`typography-text-md-semibold ${
                  activeTab === tab.id ? 'text-[#fcfcfc]' : 'text-[#565659]'
                }`}
              >
                {tab.label}
              </span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div
          className="custom-scrollbar"
          style={{
            flex: 1,
            overflowY: 'auto',
          }}
        >
          {renderTabContent()}
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

export default AccountDetailsModal;
