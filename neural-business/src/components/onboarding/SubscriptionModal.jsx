import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { SubscriptionMenu } from './SubscriptionMenu';
import { SubscriptionContent } from './SubscriptionContent';
import { ManagementContent } from './ManagementContent';
import { DashboardContent } from './DashboardContent';
import { PixelsTagsContent } from './PixelsTagsContent';
import { WebConfigContent } from './WebConfigContent';
import { MyAgentContent } from './MyAgentContent';
import { IntelligencesContent } from './IntelligencesContent';
import { CreditsContent } from './CreditsContent';
import { PriceTableContent } from './PriceTableContent';
import { MyAccountContent } from './MyAccountContent';
import { UsersContent } from './UsersContent';
import { BillingContent } from './BillingContent';
import { ApiKeyContent } from './ApiKeyContent';
import iconClose from '../../assets/icons/close.svg';

export const SubscriptionModal = ({ isOpen, onClose, initialTab = 'subscription', gender = 'Feminino' }) => {
  const [activeTab, setActiveTab] = useState(initialTab);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
    }
  }, [isOpen, initialTab]);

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

  const getTabTitle = () => {
    const titles = {
      'subscription': 'Minha assinatura',
      'management': 'Gerenciamento',
      'dashboard': 'Dashboard',
      'pixels-tags': 'Pixels e Tags',
      'web-config': 'Configurações Web',
      'my-agent': 'Meu agente',
      'intelligences': 'Inteligências',
      'price-table': 'Tabela de preços',
      'my-account': 'Minha conta',
      'users': 'Usuários',
      'billing': 'Faturamento',
      'credits': 'Créditos avulsos',
      'google-calendar': 'Google Calendário',
      'api-key': 'API Key',
    };
    return titles[activeTab] || 'Configurações';
  };

  const getTabDescription = () => {
    const descriptions = {
      'subscription': 'Veja detalhes sobre a sua assinatura.',
      'management': 'Gerencie as configurações do workspace.',
      'dashboard': 'Visualize o painel de controle.',
      'pixels-tags': 'Configure pixels e tags de rastreamento.',
      'web-config': 'Configure as opções web.',
      'my-agent': 'Configure o seu agente.',
      'intelligences': 'Gerencie as inteligências disponíveis.',
      'price-table': 'Veja a tabela de preços.',
      'my-account': 'Gerencie sua conta.',
      'users': 'Gerencie os usuários.',
      'billing': 'Veja o faturamento.',
      'credits': 'Gerencie créditos avulsos.',
      'google-calendar': 'Configure a integração com Google Calendário.',
      'api-key': 'Gerencie suas chaves de API.',
    };
    return descriptions[activeTab] || '';
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'subscription':
        return <SubscriptionContent onClose={onClose} />;
      case 'management':
        return <ManagementContent />;
      case 'dashboard':
        return <DashboardContent />;
      case 'pixels-tags':
        return <PixelsTagsContent />;
      case 'web-config':
        return <WebConfigContent />;
      case 'my-agent':
        return <MyAgentContent />;
      case 'intelligences':
        return <IntelligencesContent gender={gender} />;
      case 'price-table':
        return <PriceTableContent />;
      case 'my-account':
        return <MyAccountContent />;
      case 'users':
        return <UsersContent />;
      case 'billing':
        return <BillingContent />;
      case 'credits':
        return <CreditsContent />;
      case 'api-key':
        return <ApiKeyContent />;
      default:
        return (
          <div className="flex items-center justify-center h-[300px]">
            <p className="text-[#9f9ea0] text-[14px]">
              Conteúdo de "{getTabTitle()}" em desenvolvimento...
            </p>
          </div>
        );
    }
  };

  const modalContent = (
    <div
      id="subscription-modal-overlay"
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
          maxWidth: '95vw',
          overflow: 'hidden',
          fontFamily: "'Geist', sans-serif",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Menu Lateral */}
        <SubscriptionMenu activeTab={activeTab} onTabChange={setActiveTab} />

        {/* Área de Conteúdo */}
        <div className="flex flex-col gap-[15px] w-[975px] p-[30px] overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between w-full">
            <div>
              <h2 className="text-[18px] font-semibold leading-none text-[#fcfcfc] m-0">
                {getTabTitle()}
              </h2>
              <p className="text-[14px] font-normal leading-none text-[#9f9ea0] m-0 mt-[-2px]">
                {getTabDescription()}
              </p>
            </div>
            <button
              onClick={onClose}
              className="cursor-pointer transition-opacity opacity-60 hover:opacity-100 bg-transparent border-none p-0"
            >
              <img src={iconClose} alt="Fechar" className="w-[16px] h-[16px]" />
            </button>
          </div>

          {/* Content com Scroll */}
          <div className="flex-1 overflow-y-auto overflow-x-hidden pr-[15px] h-[688px] custom-scrollbar">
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

export default SubscriptionModal;
