import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ServiceConfigMenu } from './ServiceConfigMenu';
import { ServiceGeneralInfo } from './ServiceGeneralInfo';
import { ServiceAudioResponse } from './ServiceAudioResponse';
import { ServiceWebchat } from './ServiceWebchat';
import iconClose from '../../assets/icons/close.svg';

export const ServiceConfigModal = ({ isOpen, onClose, initialTab = 'general' }) => {
  const [activeTab, setActiveTab] = useState(initialTab);

  // Resetar para aba inicial quando abrir
  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
    }
  }, [isOpen, initialTab]);

  // Fechar modal com ESC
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

  const handleSave = (data) => {
    console.log('Salvando configurações:', data);
    onClose();
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'general':
        return <ServiceGeneralInfo onSave={handleSave} />;
      case 'audio':
        return <ServiceAudioResponse onSave={handleSave} />;
      case 'webchat':
        return <ServiceWebchat onSave={handleSave} />;
      default:
        return null;
    }
  };

  const modalContent = (
    <div
      id="service-config-modal-overlay"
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
          maxHeight: '90vh',
          maxWidth: '90vw',
          overflow: 'hidden',
          fontFamily: '"Geist", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Menu Lateral */}
        <ServiceConfigMenu activeTab={activeTab} onTabChange={setActiveTab} />

        {/* Área de Conteúdo */}
        <div className="flex flex-col gap-[15px] min-w-[900px] max-w-[1130px] p-[30px] overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between w-full">
            <h2 className="typography-text-lg-semibold text-[#fcfcfc]">
              {activeTab === 'general' && 'Informações gerais'}
              {activeTab === 'audio' && 'Resposta em áudio'}
              {activeTab === 'webchat' && 'Webchat'}
            </h2>
            <button
              onClick={onClose}
              className="p-[4px] rounded-[6px] cursor-pointer hover:bg-[#26252a] transition-colors"
            >
              <img src={iconClose} alt="Fechar" className="w-[16px] h-[16px] opacity-60" />
            </button>
          </div>

          {/* Content com Scroll */}
          <div className="flex-1 overflow-y-auto overflow-x-hidden pr-[15px] max-h-[520px] custom-scrollbar">
            {renderTabContent()}
          </div>
        </div>
      </div>

      {/* Estilos para scrollbar customizada */}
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

  return createPortal(modalContent, document.body);
};

export default ServiceConfigModal;
