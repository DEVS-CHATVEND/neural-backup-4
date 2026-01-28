import iconWhatsapp from '../../assets/icons/wpp.png';

export const DisconnectWhatsAppModal = ({ isOpen, onClose, onDisconnect }) => {
  if (!isOpen) return null;

  const handleDisconnect = () => {
    onDisconnect?.();
    onClose();
  };

  return (
    <div
      data-disconnect-modal="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 99999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        backdropFilter: 'blur(4px)',
        fontFamily: 'Geist, sans-serif',
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: 'linear-gradient(165deg, var(--color-success-500, #12b76a) 0%, var(--color-neutral-900, #0e0d12) 100%)',
          borderRadius: '20px',
          padding: '1px',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            backgroundColor: '#0e0d12',
            borderRadius: '19px',
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '15px',
            alignItems: 'center',
            justifyContent: 'center',
            width: '300px',
          }}
        >
        {/* WhatsApp Icon */}
        <div style={{ width: '32px', height: '32px', borderRadius: '7px', overflow: 'hidden' }}>
          <img src={iconWhatsapp} alt="WhatsApp" style={{ width: '100%', height: '100%' }} />
        </div>

        {/* Text Content */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', width: '100%' }}>
          <span style={{ color: '#fcfcfc', fontSize: '16px', fontWeight: 600, lineHeight: '24px', fontFamily: 'Geist, sans-serif' }}>
            Desconectar WhatsApp
          </span>
          <span style={{ color: '#9f9ea0', fontSize: '14px', lineHeight: '20px', fontFamily: 'Geist, sans-serif' }}>
            Tem certeza que deseja desconectar o seu número?
          </span>
        </div>

        {/* Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
          <button
            onClick={onClose}
            style={{
              padding: '8px 14px',
              backgroundColor: '#0e0d12',
              borderRadius: '8px',
              cursor: 'pointer',
              border: '1px solid #3e3d41',
              color: '#fcfcfc',
              fontSize: '14px',
              fontWeight: 600,
              fontFamily: 'Geist, sans-serif',
            }}
          >
            Cancelar
          </button>
          <button
            onClick={handleDisconnect}
            style={{
              padding: '8px 14px',
              backgroundColor: 'rgba(122, 39, 26, 0.2)',
              borderRadius: '8px',
              cursor: 'pointer',
              border: 'none',
              color: '#f04438',
              fontSize: '14px',
              fontWeight: 600,
              fontFamily: 'Geist, sans-serif',
            }}
          >
            Desconectar
          </button>
        </div>
        </div>
      </div>
    </div>
  );
};

export default DisconnectWhatsAppModal;
