import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';

export const AffiliateModal = ({ isOpen, onClose, onSave, itemData, isEditing = false }) => {
  const [affiliateName, setAffiliateName] = useState('');
  const [affiliateEmail, setAffiliateEmail] = useState('');
  const [walletId, setWalletId] = useState('');

  // Populate form when editing
  useEffect(() => {
    if (isEditing && itemData) {
      setAffiliateName(itemData.name || '');
      setAffiliateEmail(itemData.email || '');
      setWalletId(itemData.walletId || '');
    } else {
      // Reset form for new affiliate
      setAffiliateName('');
      setAffiliateEmail('');
      setWalletId('');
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
    const affiliateData = {
      name: affiliateName,
      email: affiliateEmail,
      walletId,
    };
    if (onSave) {
      onSave(affiliateData);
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
            {isEditing ? 'Editar afiliado' : 'Cadastrar novo afiliado'}
          </h2>
          <p className="typography-text-sm-regular text-[#9f9ea0]" style={{ margin: 0 }}>
            {isEditing
              ? 'Edite os dados do afiliado.'
              : 'Cadastre novos afiliados e expanda sua rede de vendas.'}
          </p>
        </div>

        {/* Nome field */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label className="typography-text-sm-medium text-[#fcfcfc]">Nome</label>
          <input
            type="text"
            value={affiliateName}
            onChange={(e) => setAffiliateName(e.target.value)}
            placeholder="Nome do afiliado"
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

        {/* Email field */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label className="typography-text-sm-medium text-[#fcfcfc]">Email</label>
          <input
            type="email"
            value={affiliateEmail}
            onChange={(e) => setAffiliateEmail(e.target.value)}
            placeholder="Email do afiliado"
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

        {/* Wallet ID field */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label className="typography-text-sm-medium text-[#fcfcfc]">Wallet ID</label>
          <input
            type="text"
            value={walletId}
            onChange={(e) => setWalletId(e.target.value)}
            placeholder="Identificador único"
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
            Identificador único da carteira do afiliado para recebimento de remunerações.
          </p>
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
            <span className="typography-text-md-semibold text-[#fcfcfc]">Salvar afiliado</span>
          </button>
        </div>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

export default AffiliateModal;
