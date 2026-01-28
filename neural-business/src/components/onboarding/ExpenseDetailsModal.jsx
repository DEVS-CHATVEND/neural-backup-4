import { useEffect } from 'react';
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

// Trash icon
const TrashIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M2.5 5H4.16667H17.5" stroke="#F04438" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M6.66667 5V3.33333C6.66667 2.89131 6.84226 2.46738 7.15482 2.15482C7.46738 1.84226 7.89131 1.66667 8.33333 1.66667H11.6667C12.1087 1.66667 12.5326 1.84226 12.8452 2.15482C13.1577 2.46738 13.3333 2.89131 13.3333 3.33333V5M15.8333 5V16.6667C15.8333 17.1087 15.6577 17.5326 15.3452 17.8452C15.0326 18.1577 14.6087 18.3333 14.1667 18.3333H5.83333C5.39131 18.3333 4.96738 18.1577 4.65482 17.8452C4.34226 17.5326 4.16667 17.1087 4.16667 16.6667V5H15.8333Z" stroke="#F04438" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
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
const DataRow = ({ label, value, isDescription = false }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      width: '100%',
    }}
  >
    <span className="typography-text-sm-medium text-[#9f9ea0]" style={{ flexShrink: 0 }}>{label}</span>
    <span
      className="typography-text-sm-medium text-[#fcfcfc]"
      style={{
        textAlign: 'right',
        maxWidth: '322px',
        wordBreak: isDescription ? 'break-word' : 'normal',
      }}
    >
      {value}
    </span>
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

export const ExpenseDetailsModal = ({
  isOpen,
  onClose,
  expenseData,
  currentIndex = 0,
  totalExpenses = 1,
  onPrevious,
  onNext,
  onEdit,
  onDelete,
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

  if (!isOpen || !expenseData) return null;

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
              Detalhamento da despesa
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
              {currentIndex + 1} de {totalExpenses} despesas
            </span>
            <button
              type="button"
              onClick={onNext}
              disabled={currentIndex >= totalExpenses - 1}
              style={{
                background: 'transparent',
                border: 'none',
                cursor: currentIndex >= totalExpenses - 1 ? 'not-allowed' : 'pointer',
                padding: '2px',
                opacity: currentIndex >= totalExpenses - 1 ? 0.5 : 1,
              }}
            >
              <ChevronRightIcon />
            </button>
          </div>
        </div>

        {/* Expense Details */}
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
            label="Nome da despesa"
            value={expenseData.title || 'Nome da Despesa'}
          />
          <DataRow
            label="Descrição da despesa"
            value={expenseData.description || 'Lorem ipsum dolor sit amet...'}
            isDescription
          />
          <DataRow
            label="Categoria"
            value={expenseData.category || 'Nome da Categoria'}
          />
          <DataRow
            label="Valor da despesa"
            value={expenseData.value || 'R$ 1400,00'}
          />
          <DataRow
            label="Data de vencimento"
            value={expenseData.dueDate || '16/12/2025 00:00'}
          />
          <DataRow
            label="Data de pagamento"
            value={expenseData.paymentDate || '16/12/2025 00:00'}
          />
          <DataRowWithBadge
            label="Status da cobrança"
            status={expenseData.status || 'Pago'}
          />
        </div>

        {/* Footer Buttons */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            gap: '15px',
          }}
        >
          <button
            type="button"
            onClick={() => onDelete && onDelete(expenseData)}
            style={{
              backgroundColor: 'rgba(122, 39, 26, 0.2)',
              border: 'none',
              borderRadius: '8px',
              padding: '8px 14px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <TrashIcon />
            <span className="typography-text-sm-semibold text-[#f04438]">Excluir</span>
          </button>
          <button
            type="button"
            onClick={() => onEdit && onEdit(expenseData)}
            style={{
              backgroundColor: '#6a5acd',
              border: 'none',
              borderRadius: '8px',
              padding: '8px 14px',
              cursor: 'pointer',
            }}
          >
            <span className="typography-text-sm-semibold text-[#fcfcfc]">Editar despesa</span>
          </button>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

export default ExpenseDetailsModal;
