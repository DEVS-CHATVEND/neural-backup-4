import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { PaymentStepIndicator } from './PaymentStepIndicator';
import { PaymentStep1 } from './PaymentStep1';
import { PaymentStep2 } from './PaymentStep2';
import { PaymentStep3 } from './PaymentStep3';
import { PaymentSuccessModal } from './PaymentSuccessModal';
import iconClose from '../../assets/icons/close.svg';
import iconArrowRight from '../../assets/icons/arrow-right.svg';

export const PaymentModal = ({ isOpen, onClose, onComplete, agentName = 'Safira', intelligenceLevel = 1, agentGender = 'female' }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isYearly, setIsYearly] = useState(false);
  const [selectedFeatures, setSelectedFeatures] = useState(['agent', 'atendimento', 'whatsapp', 'agendas']);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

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

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    } else {
      // Show success modal
      setShowSuccessModal(true);
    }
  };

  const handleSuccessClose = () => {
    setShowSuccessModal(false);
    if (onComplete) {
      onComplete({ isYearly, selectedFeatures });
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleCancel = () => {
    onClose();
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <PaymentStep1
            isYearly={isYearly}
            onToggleYearly={() => setIsYearly(!isYearly)}
            selectedFeatures={selectedFeatures}
            onFeaturesChange={setSelectedFeatures}
            intelligenceLevel={intelligenceLevel}
            agentName={agentName}
            agentGender={agentGender}
          />
        );
      case 2:
        return (
          <PaymentStep2
            isYearly={isYearly}
            onToggleYearly={() => setIsYearly(!isYearly)}
            selectedFeatures={selectedFeatures}
            intelligenceLevel={intelligenceLevel}
            agentName={agentName}
          />
        );
      case 3:
        return <PaymentStep3 />;
      default:
        return null;
    }
  };

  const modalContent = (
    <div
      id="payment-modal-overlay"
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
        style={{
          backgroundColor: '#0e0d12',
          borderRadius: '30px',
          display: 'flex',
          width: '85vw',
          height: '95vh',
          overflow: 'hidden',
          fontFamily: '"Geist", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sidebar - Step Indicator */}
        <PaymentStepIndicator currentStep={currentStep} />

        {/* Main Content Area */}
        <div className="flex flex-col flex-1 min-w-0">
          {/* Header */}
          <div className="flex items-center justify-between px-[30px] pt-[30px] pb-[20px]">
            <h2 className="typography-display-xs-semibold text-[#fcfcfc]">
              Gerencie sua assinatura
            </h2>
            <button
              onClick={onClose}
              className="p-[4px] rounded-[6px] cursor-pointer hover:bg-[#26252a] transition-colors"
            >
              <img src={iconClose} alt="Fechar" className="w-[16px] h-[16px] opacity-60" />
            </button>
          </div>

          {/* Content with Scroll */}
          <div className="flex-1 overflow-y-auto overflow-x-hidden px-[60px] pb-[20px] custom-scrollbar">
            {renderStepContent()}
          </div>

          {/* Footer */}
          <div className="bg-[#0e0d12] border-t border-[#3e3d41] px-[20px] py-[20px] flex items-center justify-between">
            <span className="typography-text-sm-regular text-[#9f9ea0]">
              Etapa {currentStep} de 3
            </span>
            <div className="flex gap-[15px] items-center">
              <button
                onClick={handleCancel}
                className="bg-[#0e0d12] border border-[#3e3d41] rounded-[8px] px-[16px] py-[10px] cursor-pointer hover:border-[#6a5acd] transition-colors"
              >
                <span className="typography-text-sm-semibold text-[#fcfcfc]">Cancelar</span>
              </button>
              {currentStep > 1 && (
                <button
                  onClick={handleBack}
                  className="bg-[#0e0d12] border border-[#3e3d41] rounded-[8px] px-[16px] py-[10px] flex items-center gap-[8px] cursor-pointer hover:border-[#6a5acd] transition-colors"
                >
                  <img src={iconArrowRight} alt="" className="w-[20px] h-[20px] rotate-180" />
                  <span className="typography-text-sm-semibold text-[#fcfcfc]">Voltar</span>
                </button>
              )}
              <button
                onClick={handleNext}
                className="bg-[#6a5acd] rounded-[8px] px-[16px] py-[10px] flex items-center gap-[8px] cursor-pointer hover:bg-[#7a6add] transition-colors"
              >
                <span className="typography-text-sm-semibold text-[#fcfcfc]">
                  {currentStep === 3 ? 'Finalizar compra' : 'Próxima etapa'}
                </span>
                {currentStep < 3 && (
                  <img src={iconArrowRight} alt="" className="w-[20px] h-[20px]" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Scrollbar Styles */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #3e3d41;
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #6a5acd;
        }
      `}</style>
    </div>
  );

  return (
    <>
      {createPortal(modalContent, document.body)}
      <PaymentSuccessModal isOpen={showSuccessModal} onClose={handleSuccessClose} />
    </>
  );
};

export default PaymentModal;
