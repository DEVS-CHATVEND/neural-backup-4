import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

// Calendar icon
const CalendarIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M6.66667 1.66667V4.16667M13.3333 1.66667V4.16667M2.91667 7.57501H17.0833M17.5 7.08334V14.1667C17.5 16.6667 16.25 18.3333 13.3333 18.3333H6.66667C3.75 18.3333 2.5 16.6667 2.5 14.1667V7.08334C2.5 4.58334 3.75 2.91667 6.66667 2.91667H13.3333C16.25 2.91667 17.5 4.58334 17.5 7.08334Z" stroke="#9f9ea0" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M13.0791 11.4167H13.0866M13.0791 13.9167H13.0866M9.99579 11.4167H10.0033M9.99579 13.9167H10.0033M6.91162 11.4167H6.91912M6.91162 13.9167H6.91912" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Chevron down icon for dropdowns
const ChevronDownIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M4 6L8 10L12 6" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// File upload icon
const FileUploadIcon = () => (
  <svg width="39" height="32" viewBox="0 0 39 32" fill="none">
    <path d="M12.5 22L19.5 15L26.5 22" stroke="#6a5acd" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M19.5 15V31" stroke="#6a5acd" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M33.2901 27.29C34.8619 26.4565 36.1151 25.1413 36.8712 23.5305C37.6273 21.9197 37.8466 20.1007 37.4974 18.3509C37.1482 16.6011 36.2491 15.0143 34.9324 13.8183C33.6157 12.6222 31.9521 11.8794 30.1801 11.7C29.6419 9.30395 28.3471 7.14383 26.4911 5.54295C24.635 3.94208 22.3189 3.0829 19.9301 3.10008C17.5413 3.11727 15.2364 4.00959 13.4013 5.63759C11.5662 7.26559 10.3006 9.44488 9.79008 11.85C7.83124 12.0972 6.00921 12.9731 4.57986 14.3576C3.15051 15.7421 2.18795 17.5651 1.83162 19.5548C1.47528 21.5446 1.74319 23.5977 2.5976 25.4343C3.452 27.2709 4.8497 28.7987 6.59008 29.8" stroke="#6a5acd" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12.5 22L19.5 15L26.5 22" stroke="#6a5acd" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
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
          height: '40px',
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

export const NewCampaignModal = ({ isOpen, onClose, onSave }) => {
  const [campaignName, setCampaignName] = useState('');
  const [sendDate, setSendDate] = useState('');
  const [sendTime, setSendTime] = useState('');
  const [message, setMessage] = useState('');
  const [fileCaption, setFileCaption] = useState('');
  const [delay, setDelay] = useState('0');
  const [sendTo, setSendTo] = useState('');

  const sendToOptions = [
    { value: 'all', label: 'Todos os clientes' },
    { value: 'active', label: 'Clientes ativos' },
    { value: 'inactive', label: 'Clientes inativos' },
    { value: 'pending', label: 'Clientes pendentes' },
  ];

  // Reset form when modal opens
  useEffect(() => {
    if (isOpen) {
      setCampaignName('');
      setSendDate('');
      setSendTime('');
      setMessage('');
      setFileCaption('');
      setDelay('0');
      setSendTo('');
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

  const handleSave = () => {
    const campaignData = {
      campaignName,
      sendDate,
      sendTime,
      message,
      fileCaption,
      delay,
      sendTo,
    };
    if (onSave) {
      onSave(campaignData);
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
      {/* Modal Container */}
      <div
        style={{
          backgroundColor: '#0e0d12',
          borderRadius: '20px',
          border: '1px solid #0e0d12',
          width: 'calc(100% - 40px)',
          maxWidth: '620px',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          padding: '20px',
          gap: '15px',
          maxHeight: '90vh',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <h2 className="typography-text-xl-semibold text-[#fcfcfc]" style={{ margin: 0 }}>
            Nova campanha
          </h2>
          <p className="typography-text-sm-regular text-[#9f9ea0]" style={{ margin: 0 }}>
            Crie campanhas para alcançar os seus clientes.
          </p>
        </div>

        {/* Scrollable Content */}
        <div
          className="custom-scrollbar"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '15px',
            overflowY: 'auto',
            maxHeight: '517px',
            paddingRight: '5px',
          }}
        >
          {/* Nome da campanha */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label className="typography-text-sm-medium text-[#fcfcfc]">Nome da campanha</label>
            <input
              type="text"
              value={campaignName}
              onChange={(e) => setCampaignName(e.target.value)}
              placeholder="Ex: Promoção de aniversário!"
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
                height: '40px',
              }}
            />
          </div>

          {/* Data de envio + Horário de envio */}
          <div style={{ display: 'flex', gap: '15px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 }}>
              <label className="typography-text-sm-medium text-[#fcfcfc]">Data de envio</label>
              <div
                style={{
                  width: '100%',
                  backgroundColor: '#26252a',
                  border: '1px solid #3e3d41',
                  borderRadius: '8px',
                  padding: '10px 14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  boxSizing: 'border-box',
                  height: '40px',
                }}
              >
                <CalendarIcon />
                <input
                  type="text"
                  value={sendDate}
                  onChange={(e) => setSendDate(e.target.value)}
                  placeholder="dd/mm/aaaa"
                  className="typography-text-sm-regular"
                  style={{
                    flex: 1,
                    backgroundColor: 'transparent',
                    border: 'none',
                    outline: 'none',
                    color: '#fcfcfc',
                  }}
                />
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '161px' }}>
              <label className="typography-text-sm-medium text-[#fcfcfc]">Horário de envio</label>
              <input
                type="text"
                value={sendTime}
                onChange={(e) => setSendTime(e.target.value)}
                placeholder="HH:MM"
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
                  height: '40px',
                }}
              />
            </div>
          </div>

          {/* Mensagem de texto */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label className="typography-text-sm-medium text-[#fcfcfc]">Mensagem de texto</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Escreva aqui a mensagem da sua campanha..."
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
                minHeight: '128px',
                resize: 'vertical',
              }}
            />
          </div>

          {/* Upload de arquivos section */}
          <div
            style={{
              border: '1px solid #3e3d41',
              borderRadius: '8px',
              padding: '10px',
              display: 'flex',
              flexDirection: 'column',
              gap: '15px',
            }}
          >
            <label className="typography-text-sm-medium text-[#fcfcfc]">Upload de arquivos (Opcional)</label>

            {/* File drop zone */}
            <div
              style={{
                backgroundColor: '#0e0d12',
                border: '1px dashed #6e6e71',
                borderRadius: '16px',
                padding: '20px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                cursor: 'pointer',
              }}
            >
              <FileUploadIcon />
              <div style={{ textAlign: 'center' }}>
                <p className="typography-text-md-medium text-[#fcfcfc]" style={{ margin: 0 }}>
                  Upload de arquivos
                </p>
                <p className="typography-text-sm-regular text-[#6e6e71]" style={{ margin: 0 }}>
                  JPEG, PNG, PDF, e MP4 máximo 50MB
                </p>
              </div>
            </div>

            {/* Legenda do arquivo */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label className="typography-text-sm-medium text-[#fcfcfc]">Legenda do arquivo</label>
              <textarea
                value={fileCaption}
                onChange={(e) => setFileCaption(e.target.value)}
                placeholder="Escreva aqui a legenda da sua mídia..."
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
                  minHeight: '128px',
                  resize: 'vertical',
                }}
              />
            </div>
          </div>

          {/* Delay da campanha */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label className="typography-text-sm-medium text-[#fcfcfc]">Delay da campanha</label>
            <div
              style={{
                display: 'flex',
                backgroundColor: '#26252a',
                border: '1px solid #3e3d41',
                borderRadius: '8px',
                overflow: 'hidden',
                height: '40px',
              }}
            >
              <input
                type="text"
                value={delay}
                onChange={(e) => setDelay(e.target.value)}
                placeholder="0"
                className="typography-text-sm-regular"
                style={{
                  flex: 1,
                  backgroundColor: 'transparent',
                  border: 'none',
                  outline: 'none',
                  padding: '10px 14px',
                  color: '#fcfcfc',
                }}
              />
              <div
                style={{
                  padding: '10px 12px',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <span className="typography-text-md-regular text-[#e7e7e7]">segundos</span>
              </div>
            </div>
          </div>

          {/* Enviar para */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label className="typography-text-sm-medium text-[#fcfcfc]">Enviar para</label>
            <Dropdown
              value={sendTo}
              onChange={setSendTo}
              options={sendToOptions}
              placeholder="Selecione"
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
            <span className="typography-text-md-semibold text-[#fcfcfc]">Salvar campanha</span>
          </button>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

export default NewCampaignModal;
