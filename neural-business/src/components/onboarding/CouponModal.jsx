import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';

// Tooltip icon
const TooltipIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M8 14.6667C11.6819 14.6667 14.6667 11.6819 14.6667 8C14.6667 4.3181 11.6819 1.33333 8 1.33333C4.3181 1.33333 1.33333 4.3181 1.33333 8C1.33333 11.6819 4.3181 14.6667 8 14.6667Z" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M8 10.6667V8" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M8 5.33333H8.00667" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Percent icon
const PercentIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M14.1667 14.1667C14.6269 14.1667 15 13.7936 15 13.3333C15 12.8731 14.6269 12.5 14.1667 12.5C13.7064 12.5 13.3333 12.8731 13.3333 13.3333C13.3333 13.7936 13.7064 14.1667 14.1667 14.1667Z" fill="#9f9ea0" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M5.83333 7.5C6.29357 7.5 6.66667 7.1269 6.66667 6.66667C6.66667 6.20643 6.29357 5.83333 5.83333 5.83333C5.3731 5.83333 5 6.20643 5 6.66667C5 7.1269 5.3731 7.5 5.83333 7.5Z" fill="#9f9ea0" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M15 5L5 15" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Chevron down icon
const ChevronDownIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M4 6L8 10L12 6" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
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

// Minus icon
const MinusIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M3.33333 8H12.6667" stroke="#6e6e71" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Plus icon
const PlusIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M8 3.33333V12.6667M3.33333 8H12.6667" stroke="#fcfcfc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Toggle component
const Toggle = ({ enabled, onChange }) => (
  <button
    type="button"
    onClick={(e) => {
      e.preventDefault();
      e.stopPropagation();
      onChange(!enabled);
    }}
    className="shrink-0"
    style={{
      width: '36px',
      height: '20px',
      borderRadius: '12px',
      backgroundColor: enabled ? '#6a5acd' : '#26252a',
      border: enabled ? '1px solid rgba(92, 78, 178, 0.85)' : '1px solid #565659',
      position: 'relative',
      cursor: 'pointer',
      transition: 'background-color 0.2s ease',
    }}
  >
    <span
      style={{
        position: 'absolute',
        top: '2px',
        left: enabled ? '17px' : '2px',
        width: '14px',
        height: '14px',
        borderRadius: '50%',
        backgroundColor: '#ffffff',
        transition: 'left 0.2s ease',
        boxShadow: '0 1px 2px rgba(0,0,0,0.2)',
      }}
    />
  </button>
);

export const CouponModal = ({ isOpen, onClose, onSave, itemData, isEditing = false }) => {
  const [couponName, setCouponName] = useState('');
  const [couponCode, setCouponCode] = useState('');
  const [usageLimit, setUsageLimit] = useState(0);
  const [discountType, setDiscountType] = useState('');
  const [discountPercentage, setDiscountPercentage] = useState('');
  const [startDate, setStartDate] = useState('');
  const [expireDate, setExpireDate] = useState('');
  const [isActive, setIsActive] = useState(true);

  // Populate form when editing
  useEffect(() => {
    if (isEditing && itemData) {
      setCouponName(itemData.name || '');
      setCouponCode(itemData.code || '');
      setUsageLimit(parseInt(itemData.codeNum?.split('/')[1]) || 100);
      setDiscountType(itemData.type || '');
      setDiscountPercentage('');
      setStartDate(itemData.startDate || '');
      setExpireDate(itemData.expireDate || '');
      setIsActive(true);
    } else {
      // Reset form for new coupon
      setCouponName('');
      setCouponCode('');
      setUsageLimit(0);
      setDiscountType('');
      setDiscountPercentage('');
      setStartDate('');
      setExpireDate('');
      setIsActive(true);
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
    const couponData = {
      name: couponName,
      code: couponCode,
      usageLimit,
      discountType,
      discountPercentage,
      startDate,
      expireDate,
      isActive,
    };
    if (onSave) {
      onSave(couponData);
    }
    onClose();
  };

  const incrementLimit = () => setUsageLimit(prev => prev + 1);
  const decrementLimit = () => setUsageLimit(prev => Math.max(0, prev - 1));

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
        .coupon-modal-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .coupon-modal-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .coupon-modal-scrollbar::-webkit-scrollbar-thumb {
          background-color: #3e3d41;
          border-radius: 3px;
        }
        .coupon-modal-scrollbar::-webkit-scrollbar-thumb:hover {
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
          maxWidth: '620px',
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
            {isEditing ? 'Editar cupom' : 'Criar novo cupom'}
          </h2>
          <p className="typography-text-sm-regular text-[#9f9ea0]" style={{ margin: 0 }}>
            Configure todo os detalhes do seu {isEditing ? '' : 'novo '}cupom.
          </p>
        </div>

        {/* Scrollable Content */}
        <div
          className="coupon-modal-scrollbar"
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
          {/* Nome do cupom */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label className="typography-text-sm-medium text-[#fcfcfc]">Nome do cupom</label>
            <input
              type="text"
              value={couponName}
              onChange={(e) => setCouponName(e.target.value)}
              placeholder="Nome do Cupom"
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
              Nome descritivo para identificação.
            </p>
          </div>

          {/* Código do cupom + Limite de uso */}
          <div style={{ display: 'flex', gap: '15px' }}>
            {/* Código do cupom */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 }}>
              <label className="typography-text-sm-medium text-[#fcfcfc]">Código do cupom</label>
              <input
                type="text"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                placeholder="NOMEDOCUPOM"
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
                  textTransform: 'uppercase',
                }}
              />
              <p className="typography-text-sm-regular text-[#9f9ea0]" style={{ margin: 0 }}>
                Letras maiúsculas e números apenas.
              </p>
            </div>

            {/* Limite de uso */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '190px' }}>
              <label className="typography-text-sm-medium text-[#fcfcfc]">Limite de uso</label>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  backgroundColor: '#26252a',
                  border: '1px solid #3e3d41',
                  borderRadius: '8px',
                  padding: '10px 14px',
                  height: '40px',
                  boxSizing: 'border-box',
                }}
              >
                <button
                  type="button"
                  onClick={decrementLimit}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    padding: 0,
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  <MinusIcon />
                </button>
                <span className="typography-text-sm-regular text-[#9f9ea0]">{usageLimit}</span>
                <button
                  type="button"
                  onClick={incrementLimit}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    padding: 0,
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  <PlusIcon />
                </button>
              </div>
              <p className="typography-text-sm-regular text-[#9f9ea0]" style={{ margin: 0 }}>
                Quantidade de utilizações.
              </p>
            </div>
          </div>

          {/* Tipo de desconto + Percentual de desconto */}
          <div style={{ display: 'flex', gap: '15px' }}>
            {/* Tipo de desconto */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <label className="typography-text-sm-medium text-[#fcfcfc]">Tipo de desconto</label>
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
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  backgroundColor: '#26252a',
                  border: '1px solid #3e3d41',
                  borderRadius: '8px',
                  padding: '10px 14px',
                  height: '40px',
                  boxSizing: 'border-box',
                  cursor: 'pointer',
                }}
              >
                <PercentIcon />
                <select
                  value={discountType}
                  onChange={(e) => setDiscountType(e.target.value)}
                  className="typography-text-sm-regular"
                  style={{
                    flex: 1,
                    backgroundColor: 'transparent',
                    border: 'none',
                    color: discountType ? '#fcfcfc' : '#9f9ea0',
                    outline: 'none',
                    cursor: 'pointer',
                    appearance: 'none',
                  }}
                >
                  <option value="" disabled>Selecione</option>
                  <option value="Percentual (%)">Percentual (%)</option>
                  <option value="Fixo (R$)">Fixo (R$)</option>
                </select>
                <ChevronDownIcon />
              </div>
            </div>

            {/* Percentual de desconto */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 }}>
              <label className="typography-text-sm-medium text-[#fcfcfc]">Percentual de desconto</label>
              <input
                type="text"
                value={discountPercentage}
                onChange={(e) => setDiscountPercentage(e.target.value)}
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

          {/* Data de início + Data de expiração */}
          <div style={{ display: 'flex', gap: '15px' }}>
            {/* Data de início */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 }}>
              <label className="typography-text-sm-medium text-[#fcfcfc]">Data de início</label>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  backgroundColor: '#26252a',
                  border: '1px solid #3e3d41',
                  borderRadius: '8px',
                  padding: '10px 14px',
                  height: '40px',
                  boxSizing: 'border-box',
                }}
              >
                <CalendarIcon />
                <input
                  type="text"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  placeholder="dd/mm/aaaa"
                  className="typography-text-sm-regular"
                  style={{
                    flex: 1,
                    backgroundColor: 'transparent',
                    border: 'none',
                    color: startDate ? '#fcfcfc' : '#9f9ea0',
                    outline: 'none',
                  }}
                />
              </div>
            </div>

            {/* Data de expiração */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 }}>
              <label className="typography-text-sm-medium text-[#fcfcfc]">Data de expiração</label>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  backgroundColor: '#26252a',
                  border: '1px solid #3e3d41',
                  borderRadius: '8px',
                  padding: '10px 14px',
                  height: '40px',
                  boxSizing: 'border-box',
                }}
              >
                <CalendarIcon />
                <input
                  type="text"
                  value={expireDate}
                  onChange={(e) => setExpireDate(e.target.value)}
                  placeholder="dd/mm/aaaa"
                  className="typography-text-sm-regular"
                  style={{
                    flex: 1,
                    backgroundColor: 'transparent',
                    border: 'none',
                    color: expireDate ? '#fcfcfc' : '#9f9ea0',
                    outline: 'none',
                  }}
                />
              </div>
            </div>
          </div>

          {/* Status do cupom */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              backgroundColor: 'rgba(35, 26, 90, 0.4)',
              border: '1px solid #6a5acd',
              borderRadius: '8px',
              padding: '10px',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span className="typography-text-sm-medium text-[#fcfcfc]">Status do cupom</span>
              <span className="typography-text-xs-regular text-[#9f9ea0]">
                Cupom {isActive ? 'ativo e disponível para uso' : 'inativo'}
              </span>
            </div>
            <Toggle enabled={isActive} onChange={setIsActive} />
          </div>
        </div>

        {/* Footer - Fixed */}
        <div
          style={{
            padding: '15px 20px 20px 20px',
            flexShrink: 0,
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
            <span className="typography-text-md-semibold text-[#fcfcfc]">Salvar cupom</span>
          </button>
        </div>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

export default CouponModal;
