import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import iconClose from '../../assets/icons/close.svg';
import iconGear from '../../assets/icons/config.svg';
import iconDotsVertical from '../../assets/icons/dots-vertical.svg';
import iconWpp from '../../assets/icons/icon-wpp.svg';
import iconMeta from '../../assets/icons/meta.svg';
import iconArrowRight from '../../assets/icons/arrow-right.svg';

export const WhatsAppConnectionModal = ({ isOpen, onClose }) => {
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

  const steps = [
    {
      number: '01',
      text: 'Abra o WhatsApp no aparelho que deseja conectar.',
      hasIcons: false,
    },
    {
      number: '02',
      hasIcons: true,
      parts: [
        { text: 'Toque em ', bold: false },
        { text: 'Mais opções', bold: true },
        { icon: 'dots' },
        { text: 'no android ou em ', bold: false },
        { text: 'Configurações', bold: true },
        { icon: 'gear' },
        { text: 'no iphone.', bold: false },
      ],
    },
    {
      number: '03',
      hasIcons: false,
      parts: [
        { text: 'Toque em ', bold: false },
        { text: 'Dispositivos conectados', bold: true },
        { text: ' e, em seguida, em ', bold: false },
        { text: 'Conectar dispositivo', bold: true },
        { text: '.', bold: false },
      ],
    },
    {
      number: '04',
      text: 'Escaneie o QR code para confirmar',
      hasIcons: false,
    },
  ];

  const modalContent = (
    <div
      style={{
        position: 'fixed',
        top: '0px',
        left: '0px',
        width: '100vw',
        height: '100vh',
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 99999,
      }}
      onClick={handleBackdropClick}
    >
      {/* Modal Container */}
      <div
        className="bg-[#0e0d12] rounded-[30px] flex gap-[20px] pl-0 pt-0 pb-0 pr-[30px] relative overflow-hidden"
        style={{
          maxWidth: '95vw',
          maxHeight: '90vh',
          fontFamily: 'Geist, sans-serif'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-[30px] right-[30px] cursor-pointer hover:opacity-80 transition-opacity z-10"
        >
          <img src={iconClose} alt="Fechar" className="w-[16px] h-[16px] opacity-60" />
        </button>

        {/* Side Instructions */}
        <div className="bg-[rgba(38,37,42,0.4)] rounded-l-[30px] rounded-r-[8px] p-[30px] flex flex-col gap-[25px] w-[340px] self-stretch overflow-hidden">
          {/* Title */}
          <h2 className="text-[#fcfcfc] text-[16px] font-semibold leading-[24px]">
            Conectar WhatsApp
          </h2>

          {/* Steps */}
          <div className="flex flex-col">
            {steps.map((step, index) => (
              <div key={step.number} className="flex gap-[10px] items-start justify-center">
                {/* Step Number Column */}
                <div className="flex flex-col items-center self-stretch">
                  {/* Number Circle */}
                  <div className="w-[30px] h-[30px] rounded-full bg-[#3e3d41] flex items-center justify-center shrink-0">
                    <span className="text-[#fcfcfc] text-[12px] font-medium leading-[18px]">
                      {step.number}
                    </span>
                  </div>
                  {/* Vertical Line */}
                  {index < steps.length - 1 && (
                    <div className="w-[2px] flex-1 bg-[#565659] min-h-[58px]" />
                  )}
                </div>

                {/* Step Content */}
                <div className="flex-1 min-h-[88px]">
                  {step.text ? (
                    <p className="text-[#fcfcfc] text-[14px] font-normal leading-[20px]">
                      {step.text}
                    </p>
                  ) : step.parts ? (
                    <div className="flex flex-wrap gap-[5px] items-center">
                      {step.parts.map((part, partIndex) => {
                        if (part.icon === 'dots') {
                          return (
                            <div key={partIndex} className="w-[24px] h-[24px] rounded-full bg-[#0e0d12] flex items-center justify-center">
                              <img src={iconDotsVertical} alt="" className="w-[16px] h-[16px]" />
                            </div>
                          );
                        }
                        if (part.icon === 'gear') {
                          return (
                            <div key={partIndex} className="w-[24px] h-[24px] rounded-full bg-[#0e0d12] flex items-center justify-center">
                              <img src={iconGear} alt="" className="w-[16px] h-[16px] brightness-0 invert" />
                            </div>
                          );
                        }
                        return (
                          <span
                            key={partIndex}
                            className={`text-[#fcfcfc] text-[14px] leading-[20px] ${part.bold ? 'font-bold' : 'font-normal'}`}
                          >
                            {part.text}
                          </span>
                        );
                      })}
                    </div>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Main Content - QR Code Area */}
        <div
          className="flex-1 flex flex-col items-center justify-center gap-[15px] min-w-[450px] py-[30px] rounded-[8px]"
          style={{
            background: 'radial-gradient(80% 80% at 85% 95%, var(--color-primary-500) 0%, var(--color-neutral-900) 100%)'
          }}
        >
          {/* Scan Icon */}
          <div className="w-[30px] h-[30px] bg-[#26252a] border border-[#3e3d41] rounded-[4px] flex items-center justify-center">
            <img src={iconWpp} alt="" className="w-[20px] h-[20px]" />
          </div>

          {/* Title and Description */}
          <div className="flex flex-col gap-0 items-center">
            <h3 className="text-[#fcfcfc] text-[16px] font-semibold leading-[24px]">
              Conexão por QR code
            </h3>
            <p className="text-[#fcfcfc] text-[12px] font-normal leading-[18px]">
              Leia as instruções ao lado para conectar.
            </p>
          </div>

          {/* QR Code Placeholder */}
          <div className="w-[203px] h-[203px] bg-[#26252a] border border-[#3e3d41] rounded-[8px] flex items-center justify-center">
            {/* QR Code será gerado dinamicamente */}
            <div className="w-[180px] h-[180px] bg-white rounded-[4px] flex items-center justify-center">
              <span className="text-[#0e0d12] text-[12px] font-medium">QR Code</span>
            </div>
          </div>

          {/* Other Connection Options */}
          <div className="flex flex-col gap-[10px] items-center justify-center">
            {/* Divider */}
            <div className="flex gap-[2px] items-center justify-center">
              <div className="w-[38px] h-[1px] bg-[#6e6e71]" />
              <span className="text-[#fcfcfc] text-[10px] font-normal leading-[16px] text-center px-[5px]">
                Outras formas de conexão
              </span>
              <div className="w-[38px] h-[1px] bg-[#6e6e71]" />
            </div>

            {/* Buttons */}
            <div className="flex flex-col gap-[15px] items-center cursor-pointer">
              {/* Meta API Button */}
              <button className="flex items-center justify-center px-[20px] py-[12px] bg-[#26252a] border border-[#3e3d41] rounded-[8px] gap-[8px] cursor-pointer hover:bg-[#3e3d41] transition-colors">
                <span className="text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">
                  Conectar com API Oficial Meta
                </span>
                <img src={iconMeta} alt="" className="w-[20px] h-[20px]" />
              </button>

              {/* Code Connection Button */}
              <button className="flex items-center justify-center gap-[3px] cursor-pointer hover:opacity-80 transition-opacity">
                <span className="text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">
                  Conectar com código
                </span>
                <img src={iconArrowRight} alt="" className="w-[16px] h-[16px]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

export default WhatsAppConnectionModal;
