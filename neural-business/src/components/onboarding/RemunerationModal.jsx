import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

// Tooltip icon
const TooltipIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M8 14.6667C11.6819 14.6667 14.6667 11.6819 14.6667 8C14.6667 4.3181 11.6819 1.33333 8 1.33333C4.3181 1.33333 1.33333 4.3181 1.33333 8C1.33333 11.6819 4.3181 14.6667 8 14.6667Z" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M8 10.6667V8" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M8 5.33333H8.00667" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Chevron down icon for dropdowns
const ChevronDownIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M5 7.5L10 12.5L15 7.5" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Custom Dropdown Component
const Dropdown = ({ value, onChange, options, placeholder }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const selectedOption = options.find(opt => opt.value === value);

  return (
    <div ref={dropdownRef} style={{ position: 'relative', width: '100%' }}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: '100%',
          backgroundColor: '#26252a',
          border: '1px solid #3e3d41',
          borderRadius: '8px',
          padding: '10px 14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          cursor: 'pointer',
          boxSizing: 'border-box',
        }}
      >
        <span className="typography-text-sm-regular" style={{ color: selectedOption ? '#fcfcfc' : '#9f9ea0' }}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDownIcon />
      </button>

      {isOpen && (
        <div
          style={{
            position: 'absolute',
            top: 'calc(100% + 4px)',
            left: 0,
            right: 0,
            backgroundColor: '#26252a',
            border: '1px solid #3e3d41',
            borderRadius: '8px',
            zIndex: 10,
            overflow: 'hidden',
          }}
        >
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => {
                onChange(option.value);
                setIsOpen(false);
              }}
              style={{
                width: '100%',
                padding: '10px 14px',
                backgroundColor: value === option.value ? '#3e3d41' : 'transparent',
                border: 'none',
                textAlign: 'left',
                cursor: 'pointer',
                display: 'block',
              }}
              onMouseEnter={(e) => {
                if (value !== option.value) {
                  e.target.style.backgroundColor = '#3e3d41';
                }
              }}
              onMouseLeave={(e) => {
                if (value !== option.value) {
                  e.target.style.backgroundColor = 'transparent';
                }
              }}
            >
              <span className="typography-text-sm-regular text-[#fcfcfc]">{option.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export const RemunerationModal = ({ isOpen, onClose, onSave, itemData, isEditing = false }) => {
  const [title, setTitle] = useState('');
  const [recurrenceType, setRecurrenceType] = useState('');
  const [paymentLimit, setPaymentLimit] = useState('');
  const [valueType, setValueType] = useState('');
  const [discountPercent, setDiscountPercent] = useState('');

  const recurrenceOptions = [
    { value: 'recorrente', label: 'Recorrente' },
    { value: 'unico', label: 'Único' },
  ];

  const valueTypeOptions = [
    { value: 'percentual', label: 'Percentual (%)' },
    { value: 'fixo', label: 'Fixo (R$)' },
  ];

  // Populate form when editing
  useEffect(() => {
    if (isEditing && itemData) {
      setTitle(itemData.description || '');
      setRecurrenceType(itemData.recurrence === 'Recorrente' ? 'recorrente' : 'unico');
      setPaymentLimit(itemData.limit === 'Ilimitado' ? '' : itemData.limit || '');
      setValueType(itemData.paymentType?.includes('Percentual') ? 'percentual' : 'fixo');
      setDiscountPercent(itemData.value?.replace('%', '') || '');
    } else {
      // Reset form for new remuneration
      setTitle('');
      setRecurrenceType('');
      setPaymentLimit('');
      setValueType('');
      setDiscountPercent('');
    }
  }, [isEditing, itemData, isOpen]);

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

  const handleSave = () => {
    const remunerationData = {
      title,
      recurrenceType,
      paymentLimit: paymentLimit || 'Ilimitado',
      valueType,
      discountPercent,
    };
    if (onSave) {
      onSave(remunerationData);
    }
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
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 100001,
      }}
      onClick={handleBackdropClick}
    >
      {/* Gradient Border Wrapper */}
      <div
        style={{
          background: 'linear-gradient(135deg, var(--color-neutral-900) 0%, var(--color-primary-500) 100%)',
          borderRadius: '20px',
          padding: '1px',
          width: 'calc(100% - 40px)',
          maxWidth: '487px',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Container */}
        <div
          style={{
            backgroundColor: '#0e0d12',
            borderRadius: '19px',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            padding: '20px',
            gap: '15px',
            boxSizing: 'border-box',
          }}
        >
        {/* Header */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <h2 className="typography-text-xl-semibold text-[#fcfcfc]" style={{ margin: 0 }}>
            {isEditing ? 'Editar remuneração' : 'Cadastrar nova remuneração'}
          </h2>
          <p className="typography-text-sm-regular text-[#9f9ea0]" style={{ margin: 0 }}>
            Gerencie as remunerações e mantenha o controle financeiro dos afiliados.
          </p>
        </div>

        {/* Título da remuneração field */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label className="typography-text-sm-medium text-[#fcfcfc]">Título da remuneração</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Título da remuneração"
            className="typography-text-sm-regular"
            style={{
              width: '100%',
              backgroundColor: '#26252a',
              border: '1px solid #3e3d41',
              borderRadius: '8px',
              padding: '10px 14px',
              color: '#fcfcfc',
              outline: 'none',
              boxSizing: 'border-box',
            }}
          />
          <p className="typography-text-sm-regular text-[#9f9ea0]" style={{ margin: 0 }}>
            Esse título aparecerá no painel de remunerações do afiliado.
          </p>
        </div>

        {/* Tipo de recorrência + Limite de pagamento row */}
        <div style={{ display: 'flex', gap: '15px' }}>
          {/* Tipo de recorrência */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <label className="typography-text-sm-medium text-[#fcfcfc]">Tipo de recorrência</label>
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
            <Dropdown
              value={recurrenceType}
              onChange={setRecurrenceType}
              options={recurrenceOptions}
              placeholder="Selecione"
            />
          </div>

          {/* Limite de pagamento */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 }}>
            <label className="typography-text-sm-medium text-[#fcfcfc]">Limite de pagamento</label>
            <input
              type="text"
              value={paymentLimit}
              onChange={(e) => setPaymentLimit(e.target.value)}
              placeholder="Ilimitado"
              className="typography-text-sm-regular"
              style={{
                width: '100%',
                backgroundColor: '#26252a',
                border: '1px solid #3e3d41',
                borderRadius: '8px',
                padding: '10px 14px',
                color: '#fcfcfc',
                outline: 'none',
                boxSizing: 'border-box',
              }}
            />
          </div>
        </div>

        {/* Tipo de valor + Percentual de desconto row */}
        <div style={{ display: 'flex', gap: '15px' }}>
          {/* Tipo de valor */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <label className="typography-text-sm-medium text-[#fcfcfc]">Tipo de valor</label>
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
            <Dropdown
              value={valueType}
              onChange={setValueType}
              options={valueTypeOptions}
              placeholder="Selecione"
            />
          </div>

          {/* Percentual de desconto */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 }}>
            <label className="typography-text-sm-medium text-[#fcfcfc]">Percentual de desconto</label>
            <input
              type="text"
              value={discountPercent}
              onChange={(e) => setDiscountPercent(e.target.value)}
              placeholder="0%"
              className="typography-text-sm-regular"
              style={{
                width: '100%',
                backgroundColor: '#26252a',
                border: '1px solid #3e3d41',
                borderRadius: '8px',
                padding: '10px 14px',
                color: '#fcfcfc',
                outline: 'none',
                boxSizing: 'border-box',
              }}
            />
          </div>
        </div>

        {/* Footer */}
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
            onClick={handleSave}
            style={{
              padding: '10px 18px',
              borderRadius: '8px',
              backgroundColor: '#6a5acd',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            <span className="typography-text-md-semibold text-[#fcfcfc]">Salvar remuneração</span>
          </button>
        </div>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

export default RemunerationModal;
