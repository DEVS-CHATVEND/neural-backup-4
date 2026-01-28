import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';

// Plus icon
const PlusIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M10 4.16667V15.8333M4.16667 10H15.8333" stroke="#fcfcfc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Search icon
const SearchIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M9.16667 15.8333C12.8486 15.8333 15.8333 12.8486 15.8333 9.16667C15.8333 5.48477 12.8486 2.5 9.16667 2.5C5.48477 2.5 2.5 5.48477 2.5 9.16667C2.5 12.8486 5.48477 15.8333 9.16667 15.8333Z" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M17.5 17.5L13.875 13.875" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Calendar icon
const CalendarIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M15.8333 3.33333H4.16667C3.24619 3.33333 2.5 4.07952 2.5 5V16.6667C2.5 17.5871 3.24619 18.3333 4.16667 18.3333H15.8333C16.7538 18.3333 17.5 17.5871 17.5 16.6667V5C17.5 4.07952 16.7538 3.33333 15.8333 3.33333Z" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M13.3333 1.66667V5" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M6.66667 1.66667V5" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M2.5 8.33333H17.5" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Chevron down icon
const ChevronDownIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M4 6L8 10L12 6" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const AddExpenseModal = ({ isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    value: '',
    category: '',
    dueDate: '',
    paymentDate: '',
    status: '',
  });

  // Reset form when modal opens
  useEffect(() => {
    if (isOpen) {
      setFormData({
        name: '',
        description: '',
        value: '',
        category: '',
        dueDate: '',
        paymentDate: '',
        status: '',
      });
    }
  }, [isOpen]);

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

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSave = () => {
    onSave(formData);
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
      {/* Modal Container */}
      <div
        style={{
          backgroundColor: '#0e0d12',
          borderRadius: '20px',
          width: '100%',
          maxWidth: '620px',
          display: 'flex',
          flexDirection: 'column',
          padding: '20px',
          gap: '15px',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <h2 className="typography-text-xl-semibold text-[#fcfcfc]" style={{ margin: 0 }}>
            Adicionar Despesa
          </h2>
          <p className="typography-text-sm-regular text-[#9f9ea0]" style={{ margin: 0 }}>
            Adicione suas despesas e tenha o controle absoluto do seu negócio.
          </p>
        </div>

        {/* Nome da despesa */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label className="typography-text-sm-medium text-[#fcfcfc]">
            Nome da despesa
          </label>
          <input
            type="text"
            placeholder="Nome da despesa"
            value={formData.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
            style={{
              backgroundColor: '#26252a',
              border: '1px solid #3e3d41',
              borderRadius: '8px',
              padding: '10px 14px',
              color: '#fcfcfc',
              fontSize: '14px',
              lineHeight: '20px',
              outline: 'none',
              height: '40px',
            }}
          />
        </div>

        {/* Descrição da Despesa */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label className="typography-text-sm-medium text-[#fcfcfc]">
            Descrição da Despesa
          </label>
          <textarea
            placeholder="Escreva aqui uma breve descrição sobre o que é a despesa..."
            value={formData.description}
            onChange={(e) => handleInputChange('description', e.target.value)}
            style={{
              backgroundColor: '#26252a',
              border: '1px solid #3e3d41',
              borderRadius: '8px',
              padding: '10px 14px',
              color: '#fcfcfc',
              fontSize: '14px',
              lineHeight: '20px',
              outline: 'none',
              minHeight: '128px',
              resize: 'vertical',
            }}
          />
        </div>

        {/* Valor da despesa */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label className="typography-text-sm-medium text-[#fcfcfc]">
            Valor da despesa
          </label>
          <div
            style={{
              backgroundColor: '#26252a',
              border: '1px solid #3e3d41',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              height: '40px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 14px', flex: 1 }}>
              <span className="typography-text-sm-regular text-[#9f9ea0]">R$</span>
              <input
                type="text"
                placeholder="0,00"
                value={formData.value}
                onChange={(e) => handleInputChange('value', e.target.value)}
                style={{
                  backgroundColor: 'transparent',
                  border: 'none',
                  color: '#fcfcfc',
                  fontSize: '14px',
                  lineHeight: '20px',
                  outline: 'none',
                  flex: 1,
                }}
              />
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                padding: '10px 12px',
                borderLeft: '1px solid #3e3d41',
                cursor: 'pointer',
              }}
            >
              <span className="typography-text-md-regular text-[#e7e7e7]">BRL</span>
              <ChevronDownIcon />
            </div>
          </div>
        </div>

        {/* Categoria da despesa */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label className="typography-text-sm-medium text-[#fcfcfc]">
            Categoria da despesa
          </label>
          <div
            style={{
              backgroundColor: '#26252a',
              border: '1px solid #3e3d41',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 14px',
              height: '40px',
              cursor: 'pointer',
            }}
          >
            <SearchIcon />
            <span className="typography-text-sm-regular text-[#9f9ea0]" style={{ flex: 1 }}>
              Placeholder text
            </span>
            <ChevronDownIcon />
          </div>
        </div>

        {/* + Categoria button */}
        <button
          type="button"
          style={{
            backgroundColor: '#6a5acd',
            border: 'none',
            borderRadius: '8px',
            padding: '8px 14px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            cursor: 'pointer',
            width: 'fit-content',
          }}
        >
          <PlusIcon />
          <span className="typography-text-sm-semibold text-[#fcfcfc]">Categoria</span>
        </button>

        {/* Date fields row */}
        <div style={{ display: 'flex', gap: '15px' }}>
          {/* Data de vencimento */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 }}>
            <label className="typography-text-sm-medium text-[#fcfcfc]">
              Data de vencimento
            </label>
            <div
              style={{
                backgroundColor: '#26252a',
                border: '1px solid #3e3d41',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 14px',
                height: '40px',
              }}
            >
              <CalendarIcon />
              <input
                type="text"
                placeholder="dd/mm/aaaa"
                value={formData.dueDate}
                onChange={(e) => handleInputChange('dueDate', e.target.value)}
                style={{
                  backgroundColor: 'transparent',
                  border: 'none',
                  color: '#fcfcfc',
                  fontSize: '14px',
                  lineHeight: '20px',
                  outline: 'none',
                  flex: 1,
                }}
              />
            </div>
          </div>

          {/* Data de pagamento */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 }}>
            <label className="typography-text-sm-medium text-[#fcfcfc]">
              Data de pagamento
            </label>
            <div
              style={{
                backgroundColor: '#26252a',
                border: '1px solid #3e3d41',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 14px',
                height: '40px',
              }}
            >
              <CalendarIcon />
              <input
                type="text"
                placeholder="dd/mm/aaaa"
                value={formData.paymentDate}
                onChange={(e) => handleInputChange('paymentDate', e.target.value)}
                style={{
                  backgroundColor: 'transparent',
                  border: 'none',
                  color: '#fcfcfc',
                  fontSize: '14px',
                  lineHeight: '20px',
                  outline: 'none',
                  flex: 1,
                }}
              />
            </div>
          </div>
        </div>

        {/* Status da despesa */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label className="typography-text-sm-medium text-[#fcfcfc]">
            Status da despesa
          </label>
          <div
            style={{
              backgroundColor: '#26252a',
              border: '1px solid #3e3d41',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '10px 14px',
              height: '40px',
              cursor: 'pointer',
            }}
          >
            <span className="typography-text-sm-regular text-[#9f9ea0]">
              Selecione
            </span>
            <ChevronDownIcon />
          </div>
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
            onClick={onClose}
            style={{
              backgroundColor: '#0e0d12',
              border: 'none',
              borderRadius: '8px',
              padding: '10px 18px',
              cursor: 'pointer',
            }}
          >
            <span className="typography-text-md-semibold text-[#fcfcfc]">Cancelar</span>
          </button>
          <button
            type="button"
            onClick={handleSave}
            style={{
              backgroundColor: '#6a5acd',
              border: 'none',
              borderRadius: '8px',
              padding: '10px 18px',
              cursor: 'pointer',
            }}
          >
            <span className="typography-text-md-semibold text-[#fcfcfc]">Salvar despesa</span>
          </button>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

export default AddExpenseModal;
