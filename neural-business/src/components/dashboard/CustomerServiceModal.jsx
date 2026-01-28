import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ServiceConfigModal } from './ServiceConfigModal';
import { NeuralChainModal } from './NeuralChainModal';
import { SimpleHeader } from './SimpleHeader';
import { ChatSimulation } from '../chat/ChatSimulation';
import { ChatTranscriptionModal } from './ChatTranscriptionModal';
import iconMultichat from '../../assets/icons/multichat.svg';
import iconVoice from '../../assets/icons/voice.svg';
import iconVoiceWave from '../../assets/icons/voice-wave.svg';
import iconCheckWhite from '../../assets/icons/check-white.svg';
import iconCloseWhite from '../../assets/icons/close-white.svg';
import iconMicAtv from '../../assets/icons/mic_atv.svg';
import iconMicMute from '../../assets/icons/mic-mute.svg';
import iconMicDesativ from '../../assets/icons/mic-desativ.svg';

// Mock data for workflows
const mockWorkflows = [
  {
    id: 1,
    title: 'Título do Fluxo de Trabalho',
    description: 'Descrição curta do fluxo de trabalho.',
    content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit Lorem ipsum dolor sit amet, consectetur adipiscing elit.Lorem ipsum dolor sit amet, consectetur adipiscing elit.Lorem ipsum dolor sit amet, consectetur adipiscing elit.Lorem ipsum dolor sit amet, consectetur adipiscing elit.Lorem ipsum dolor sit amet, consectetur adipiscing elit Lorem ipsum dolor sit amet, consectetur adipiscing elit.Lorem ipsum dolor sit amet, consectetur adipiscing elitLorem ipsum dolor sit amet, consectetur adipiscing elit.Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    createdAt: '15/07/2025 as 10:23',
    type: 'default'
  },
  {
    id: 2,
    title: 'Título do Fluxo de Trabalho',
    description: 'Descrição curta do fluxo de trabalho.',
    neuralChainContent: [
      { type: 'text', content: 'Sempre que um cliente demonstrar interesse no meu produto, efetue uma' },
      { type: 'badge', content: 'Transferência de Atendimento' },
      { type: 'text', content: 'para o consultor responsável.' },
      { type: 'text', content: 'Caso o cliente envie uma dúvida técnica,' },
      { type: 'badge', content: 'Encaminhe para o suporte especializado' },
      { type: 'text', content: 'e registre automaticamente o histórico da conversa.' },
      { type: 'text', content: 'Se o cliente permanecer inativo por mais de 24 horas,' },
      { type: 'badge', content: 'Dispare uma mensagem de follow-up' },
      { type: 'text', content: 'com uma sugestão personalizada.' },
    ],
    createdAt: '15/07/2025 as 10:23',
    type: 'neuralchain'
  },
  {
    id: 3,
    title: 'Título do Fluxo de Trabalho',
    description: 'Descrição curta do fluxo de trabalho.',
    neuralChainContent: [
      { type: 'text', content: 'Sempre que um cliente demonstrar interesse no meu produto, efetue uma' },
      { type: 'badge', content: 'Transferência de Atendimento' },
      { type: 'text', content: 'para o consultor responsável.' },
      { type: 'text', content: 'Caso o cliente envie uma dúvida técnica,' },
      { type: 'badge', content: 'Encaminhe para o suporte especializado' },
      { type: 'text', content: 'e registre automaticamente o histórico da conversa.' },
      { type: 'text', content: 'Se o cliente permanecer inativo por mais de 24 horas,' },
      { type: 'badge', content: 'Dispare uma mensagem de follow-up' },
      { type: 'text', content: 'com uma sugestão personalizada.' },
    ],
    createdAt: '15/07/2025 as 10:23',
    type: 'neuralchain'
  },
  {
    id: 4,
    title: 'Título do Fluxo de Trabalho',
    description: 'Descrição curta do fluxo de trabalho.',
    content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit Lorem ipsum dolor sit amet, consectetur adipiscing elit.Lorem ipsum dolor sit amet, consectetur adipiscing elit.Lorem ipsum dolor sit amet, consectetur adipiscing elit.Lorem ipsum dolor sit amet, consectetur adipiscing elit.Lorem ipsum dolor sit amet, consectetur adipiscing elit Lorem ipsum dolor sit amet, consectetur adipiscing elit.Lorem ipsum dolor sit amet, consectetur adipiscing elitLorem ipsum dolor sit amet, consectetur adipiscing elit.Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    createdAt: '15/07/2025 as 10:23',
    type: 'default'
  },
];

// NeuralChain Badge Component
const NeuralChainBadge = ({ text }) => (
  <span className="inline-flex items-center gap-[4px] bg-[rgba(25,65,133,0.2)] border border-[#194185] rounded-[6px] px-[8px] py-[4px]">
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <path d="M6 1V11M1 6H11" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
    <span className="typography-text-xs-medium text-[#fcfcfc]">{text}</span>
  </span>
);

// Function Badge Component (clickable badge for editor)
const FunctionBadge = ({ text, onClick }) => (
  <span
    onClick={onClick}
    className="inline-flex items-center gap-[4px] bg-[rgba(106,90,205,0.2)] border border-[#6a5acd] rounded-[6px] px-[8px] py-[4px] cursor-pointer hover:bg-[rgba(106,90,205,0.3)] transition-colors"
    contentEditable={false}
  >
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <path d="M6 1V11M1 6H11" stroke="#6a5acd" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
    <span className="typography-text-xs-medium text-[#fcfcfc]">{text}</span>
  </span>
);

// Warning Alert Component
const WarningAlert = () => (
  <div className="flex items-center gap-[10px] bg-[rgba(121,46,13,0.2)] border border-[#f79009] rounded-[8px] px-[15px] py-[10px] w-full max-w-full overflow-hidden box-border">
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="shrink-0">
      <path d="M10 7V10.5M10 13.5H10.0075M3.07183 16.25H16.9282C18.1448 16.25 18.9053 14.9283 18.2969 13.875L11.3687 2.125C10.7604 1.07167 9.23963 1.07167 8.63127 2.125L1.70313 13.875C1.09477 14.9283 1.85523 16.25 3.07183 16.25Z" stroke="#f79009" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
    <span className="typography-text-xs-medium text-[#fef0c7] flex-1">
      Alterações manuais podem causar inconsistências na execução do fluxo. Recomendamos manter o conteúdo gerado automaticamente.
    </span>
  </div>
);

// Workflow Card Component (Column View)
const WorkflowCard = ({ workflow, onDelete, onEdit }) => (
  <div
    className="p-[1px] rounded-[20px] transition-all duration-300 group/card"
    style={{
      background: 'linear-gradient(135deg, #0e0d12 0%, #4e4d51 100%)',
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.background = 'linear-gradient(135deg, #0e0d12 0%, var(--color-primary-500) 100%)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.background = 'linear-gradient(135deg, #0e0d12 0%, #4e4d51 100%)';
    }}
  >
  <div className="flex flex-col bg-[#0e0d12] rounded-[19px] pt-[30px] pb-[15px] px-[15px] min-h-[575px]">
    {/* Title Section */}
    <div className="flex flex-col mb-[15px]">
      <h3 className="typography-text-md-semibold text-[#fcfcfc]">{workflow.title}</h3>
      <p className="typography-text-sm-regular text-[#9f9ea0]">{workflow.description}</p>
    </div>

    {/* Content Section */}
    <div className="flex-1 flex flex-col gap-[10px] border border-[#3e3d41] rounded-[8px] p-[10px] overflow-y-auto">
      {workflow.type === 'default' ? (
        <>
          <p className="typography-text-sm-regular text-[#fcfcfc]">{workflow.content}</p>
          <p className="typography-text-xs-medium text-[#9f9ea0]">Data de criação: {workflow.createdAt}</p>
        </>
      ) : (
        <>
          <p className="typography-text-xs-medium text-[#9f9ea0]">Data de criação: {workflow.createdAt}</p>
          <div className="flex flex-wrap gap-[4px_5px] pb-[10px]">
            {workflow.neuralChainContent.map((item, index) => (
              item.type === 'text' ? (
                <span key={index} className="typography-text-md-regular text-[#fcfcfc]">{item.content}</span>
              ) : (
                <NeuralChainBadge key={index} text={item.content} />
              )
            ))}
          </div>
        </>
      )}
    </div>

    {/* Warning Alert for NeuralChain */}
    {workflow.type === 'neuralchain' && (
      <div className="mt-[15px]">
        <WarningAlert />
      </div>
    )}

    {/* Action Buttons */}
    <div className="flex gap-[15px] mt-[15px]">
      <button
        onClick={() => onDelete(workflow.id)}
        className="flex-1 flex items-center justify-center gap-[8px] bg-[rgba(122,39,26,0.2)] rounded-[8px] px-[14px] py-[8px] cursor-pointer hover:bg-[rgba(122,39,26,0.3)] transition-colors"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M2.5 5H17.5M6.66667 5V3.33333C6.66667 2.8731 6.66667 2.64298 6.75747 2.46489C6.83739 2.30856 6.97522 2.18289 7.14661 2.11083C7.34229 2.02873 7.59637 2.04214 8.10452 2.06895L11.8955 2.06895C12.4036 2.04214 12.6577 2.02873 12.8534 2.11083C13.0248 2.18289 13.1626 2.30856 13.2425 2.46489C13.3333 2.64298 13.3333 2.8731 13.3333 3.33333V5M8.33333 9.16667V14.1667M11.6667 9.16667V14.1667M4.16667 5H15.8333L15 16.6667C15 17.1269 14.7366 17.5 14.4142 17.5H5.58579C5.26339 17.5 5 17.1269 5 16.6667L4.16667 5Z" stroke="#f04438" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <span className="typography-text-sm-semibold text-[#f04438]">Deletar</span>
      </button>
      <button
        onClick={() => onEdit(workflow.id)}
        className="flex-1 flex items-center justify-center gap-[8px] bg-[#6a5acd] rounded-[8px] px-[14px] py-[8px] cursor-pointer hover:bg-[#7a6add] transition-colors"
      >
        <span className="typography-text-sm-semibold text-[#fcfcfc]">Editar</span>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M14.1667 2.5L17.5 5.83333M2.5 17.5L3.89333 12.5467C3.97639 12.2379 4.01792 12.0836 4.08398 11.9419C4.14259 11.816 4.21559 11.6979 4.30133 11.5898C4.39821 11.4678 4.51686 11.3622 4.75417 11.151L12.5 4.16667C12.9602 3.75 13.1903 3.54167 13.4519 3.46118C13.6823 3.39039 13.9289 3.39039 14.1593 3.46118C14.4209 3.54167 14.651 3.75 15.1111 4.16667L15.8333 4.83333C16.2935 5.25 16.5236 5.45833 16.6041 5.69878C16.6749 5.91018 16.6749 6.13649 16.6041 6.34789C16.5236 6.58833 16.2935 6.79667 15.8333 7.21333L8.08749 14.1977C7.87652 14.3901 7.77103 14.4862 7.64898 14.5596C7.54089 14.6246 7.42282 14.6746 7.29693 14.7082C7.15523 14.7463 7.00092 14.7542 6.69229 14.7699L2.5 17.5Z" stroke="#fcfcfc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
    </div>
  </div>
  </div>
);

// Workflow Row Component (List View)
const WorkflowRow = ({ workflow, isExpanded, onToggle, onDelete, onEdit }) => (
  <div
    className="p-[1px] rounded-[12px] transition-all duration-300"
    style={{
      background: 'linear-gradient(135deg, #0e0d12 0%, #4e4d51 100%)',
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.background = 'linear-gradient(135deg, #0e0d12 0%, var(--color-primary-500) 100%)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.background = 'linear-gradient(135deg, #0e0d12 0%, #4e4d51 100%)';
    }}
  >
  <div className="bg-[#0e0d12] rounded-[11px] overflow-hidden">
    {/* Row Header */}
    <div className="flex items-center gap-[12px] px-[15px] py-[12px]">
      <button
        onClick={onToggle}
        className="p-[4px] cursor-pointer hover:bg-[#26252a] rounded-[4px] transition-colors"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          className={`transform transition-transform ${isExpanded ? 'rotate-90' : ''}`}
        >
          <path d="M6 4L10 8L6 12" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
      <div className="flex-1">
        <h3 className="typography-text-sm-semibold text-[#fcfcfc]">Título do Fluxo de Atendimento</h3>
        <p className="typography-text-xs-regular text-[#9f9ea0]">{workflow.description}</p>
      </div>
      <div className="flex items-center gap-[8px]">
        <button
          onClick={() => onDelete(workflow.id)}
          className="p-[8px] rounded-[8px] cursor-pointer hover:bg-[rgba(122,39,26,0.2)] transition-colors"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M2.5 5H17.5M6.66667 5V3.33333C6.66667 2.8731 6.66667 2.64298 6.75747 2.46489C6.83739 2.30856 6.97522 2.18289 7.14661 2.11083C7.34229 2.02873 7.59637 2.04214 8.10452 2.06895L11.8955 2.06895C12.4036 2.04214 12.6577 2.02873 12.8534 2.11083C13.0248 2.18289 13.1626 2.30856 13.2425 2.46489C13.3333 2.64298 13.3333 2.8731 13.3333 3.33333V5M8.33333 9.16667V14.1667M11.6667 9.16667V14.1667M4.16667 5H15.8333L15 16.6667C15 17.1269 14.7366 17.5 14.4142 17.5H5.58579C5.26339 17.5 5 17.1269 5 16.6667L4.16667 5Z" stroke="#f04438" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <button
          onClick={() => onEdit(workflow.id)}
          className="flex items-center gap-[8px] bg-[#6a5acd] rounded-[8px] px-[14px] py-[8px] cursor-pointer hover:bg-[#7a6add] transition-colors"
        >
          <span className="typography-text-sm-semibold text-[#fcfcfc]">Editar</span>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M14.1667 2.5L17.5 5.83333M2.5 17.5L3.89333 12.5467C3.97639 12.2379 4.01792 12.0836 4.08398 11.9419C4.14259 11.816 4.21559 11.6979 4.30133 11.5898C4.39821 11.4678 4.51686 11.3622 4.75417 11.151L12.5 4.16667C12.9602 3.75 13.1903 3.54167 13.4519 3.46118C13.6823 3.39039 13.9289 3.39039 14.1593 3.46118C14.4209 3.54167 14.651 3.75 15.1111 4.16667L15.8333 4.83333C16.2935 5.25 16.5236 5.45833 16.6041 5.69878C16.6749 5.91018 16.6749 6.13649 16.6041 6.34789C16.5236 6.58833 16.2935 6.79667 15.8333 7.21333L8.08749 14.1977C7.87652 14.3901 7.77103 14.4862 7.64898 14.5596C7.54089 14.6246 7.42282 14.6746 7.29693 14.7082C7.15523 14.7463 7.00092 14.7542 6.69229 14.7699L2.5 17.5Z" stroke="#fcfcfc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </div>

    {/* Expandable Content */}
    {isExpanded && (
      <div className="px-[15px] pb-[15px] pt-0 border-t border-[#3e3d41]">
        <div className="pt-[15px]">
          {workflow.type === 'default' ? (
            <p className="typography-text-sm-regular text-[#fcfcfc]">{workflow.content}</p>
          ) : (
            <div className="flex flex-wrap gap-[4px_5px]">
              {workflow.neuralChainContent.map((item, index) => (
                item.type === 'text' ? (
                  <span key={index} className="typography-text-md-regular text-[#fcfcfc]">{item.content}</span>
                ) : (
                  <NeuralChainBadge key={index} text={item.content} />
                )
              ))}
            </div>
          )}
          <p className="typography-text-xs-medium text-[#9f9ea0] mt-[10px]">Data de criação: {workflow.createdAt}</p>
        </div>
      </div>
    )}
  </div>
  </div>
);

export const CustomerServiceModal = ({ isOpen, onClose }) => {
  const [viewMode, setViewMode] = useState('input'); // 'column' | 'row' | 'input'
  const [workflows] = useState(mockWorkflows);
  const [expandedRows, setExpandedRows] = useState({});
  const [content, setContent] = useState(`<h1>Sobre a ChatVend e a Plataforma</h1>

<h2>Empresa</h2>
<p>A ChatVend é uma empresa desenvolvedora de tecnologia.</p>

<h2>Plataforma</h2>
<p>Oferecemos uma plataforma unificada de soluções empresariais, com todas as tecnologias sendo de desenvolvimento próprio. Não somos um conglomerado de sistemas de terceiros.</p>

<h2>Soluções Disponíveis</h2>
<ul>
<li>Atendimento via WhatsApp (Multichat, permitindo vários colaboradores em um número)</li>
<li>Vendas e Gestão de Clientes (CRM)</li>
<li>Gestão de Leads e Prospecção</li>
<li>Gestão de Calendários, Demandas, Financeira e de Estoque</li>
<li>Secretária Remota</li>
<li>Campanhas de disparo para vendas e relacionamento</li>
<li>Marketing Digital</li>
</ul>

<h2>Objetivo Principal da Interação</h2>
<p>Seu objetivo principal é comercial. Você deve identificar o interesse do lead em um dos três perfis abaixo, com foco especial na oportunidade White Label.</p>

<p>1. Tornar-se um White Label (Foco Principal)</p>

<p><strong>Nota:</strong> Sempre que conforme o contexto histórico e/ou solicitação do lead for sobre White LAbel, execute a função de referência:</p>
`);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSaved, setIsSaved] = useState(true);
  const [autoSave, setAutoSave] = useState(true);
  const [isConfigModalOpen, setIsConfigModalOpen] = useState(false);
  const [configModalInitialTab, setConfigModalInitialTab] = useState('general');
  const [isNeuralChainModalOpen, setIsNeuralChainModalOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isVoiceExpanded, setIsVoiceExpanded] = useState(false);
  const [isMicMuted, setIsMicMuted] = useState(false);
  const [isVoiceThinking, setIsVoiceThinking] = useState(false);
  const [isVoiceChatOpen, setIsVoiceChatOpen] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  // Estilos do gradiente para o botão de voz
  const voiceGradientStyle = {
    background: 'linear-gradient(135deg, #2CD9FF 0%, rgba(135, 126, 255, 0.81) 33%, rgba(255, 255, 255, 0) 58%, rgba(122, 235, 255, 0.82) 74%, #FFD80E 100%)',
  };

  const voiceAnimatedGradientStyle = {
    background: 'linear-gradient(135deg, #2CD9FF 0%, rgba(135, 126, 255, 0.81) 33%, rgba(255, 255, 255, 0) 58%, rgba(122, 235, 255, 0.82) 74%, #FFD80E 100%)',
    backgroundSize: '400% 400%',
    animation: 'rgbRotate 8s linear infinite',
  };

  const handleVoiceConfirm = () => {
    setIsVoiceThinking(true);
    setTimeout(() => {
      setIsVoiceThinking(false);
      setIsVoiceExpanded(false);
    }, 3000);
  };

  const handleVoiceCancel = () => {
    setIsVoiceExpanded(false);
  };

  const toggleRowExpanded = (id) => {
    setExpandedRows(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleDeleteWorkflow = (id) => {
    console.log('Delete workflow:', id);
  };

  const handleEditWorkflow = (id) => {
    console.log('Edit workflow:', id);
  };

  // Animação de entrada
  useEffect(() => {
    if (isOpen) {
      setIsClosing(false);
      // Pequeno delay para garantir que o DOM está pronto
      requestAnimationFrame(() => {
        setIsAnimating(true);
      });
    }
  }, [isOpen]);

  // Função para fechar com animação
  const handleClose = () => {
    setIsClosing(true);
    setIsAnimating(false);
    // Espera a animação terminar antes de fechar
    setTimeout(() => {
      onClose();
      setIsClosing(false);
    }, 300);
  };

  // Fechar modal com ESC
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape' && !isConfigModalOpen && !isNeuralChainModalOpen) {
        handleClose();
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
  }, [isOpen, isConfigModalOpen, isNeuralChainModalOpen]);

  // Auto-save simulation
  useEffect(() => {
    if (autoSave && !isSaved) {
      const timer = setTimeout(() => {
        setIsSaved(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [content, autoSave, isSaved]);

  if (!isOpen) return null;

  const handleContentChange = (e) => {
    setContent(e.target.innerHTML);
    setIsSaved(false);
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  const execCommand = (command, value = null) => {
    document.execCommand(command, false, value);
  };

  const modalContent = (
    <div
      id="customer-service-modal-overlay"
      style={{
        position: 'fixed',
        top: '0px',
        left: '0px',
        right: '0px',
        bottom: '0px',
        backgroundColor: isAnimating ? 'rgba(0, 0, 0, 0.7)' : 'rgba(0, 0, 0, 0)',
        display: 'flex',
        flexDirection: 'column',
        zIndex: 99998,
        overflowX: 'hidden',
        transition: 'background-color 0.3s ease-out',
      }}
      onClick={handleBackdropClick}
    >
      {/* Simple Header - No topo da tela, fora do modal */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          transform: isAnimating ? 'translateY(0)' : 'translateY(-100%)',
          opacity: isAnimating ? 1 : 0,
          transition: 'transform 0.3s ease-out, opacity 0.3s ease-out',
        }}
      >
        <SimpleHeader
          email="email@gmail.com"
          connectionStatus="online"
        />
      </div>

      {/* Modal Container - Centralizado abaixo do header */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px',
        }}
      >
        <div
          style={{
            backgroundColor: '#0e0d12',
            borderRadius: '20px',
            display: 'flex',
            flexDirection: 'column',
            width: '95vw',
            maxWidth: '1400px',
            height: '100%',
            maxHeight: 'calc(100vh - 120px)',
            overflow: 'hidden',
            transform: isAnimating ? 'scale(1) translateY(0)' : 'scale(0.95) translateY(20px)',
            opacity: isAnimating ? 1 : 0,
            transition: 'transform 0.3s ease-out, opacity 0.3s ease-out',
            position: 'relative',
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header interno do modal */}
        <div className="flex items-center justify-between px-[20px] py-[12px]">
          {/* Left: Back button and title */}
          <div className="flex items-center gap-[16px]">
            <button
              onClick={handleClose}
              className="flex items-center gap-[8px] px-[12px] py-[6px] rounded-[8px] bg-[#26252a] hover:bg-[#3e3d41] transition-colors cursor-pointer"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="rotate-180">
                <path d="M6 12L10 8L6 4" stroke="#fcfcfc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span className="typography-text-sm-medium text-[#fcfcfc]">Voltar</span>
            </button>
            <h1 className="typography-text-lg-semibold text-[#fcfcfc]">Atendimento ao cliente</h1>
          </div>

          {/* Center: Search */}
          <div className="flex-1 max-w-[400px] mx-[20px]">
            <div
              className="relative rounded-[8px] transition-all duration-300"
              style={{
                background: 'linear-gradient(#0e0d12, #0e0d12) padding-box, radial-gradient(50% 50% at 50% 50%, #6a5acd 0%, #3e3d41 100%) border-box',
                border: '1px solid transparent',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'linear-gradient(#0e0d12, #0e0d12) padding-box, radial-gradient(100% 120% at 20% 20%, #6a5acd 0%, #3e3d41 100%) border-box';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'linear-gradient(#0e0d12, #0e0d12) padding-box, radial-gradient(50% 50% at 50% 50%, #6a5acd 0%, #3e3d41 100%) border-box';
              }}
            >
              <svg
                className="absolute left-[12px] top-1/2 -translate-y-1/2 w-[16px] h-[16px] text-[#9f9ea0]"
                viewBox="0 0 16 16"
                fill="none"
              >
                <path
                  d="M14 14L10 10M11.3333 6.66667C11.3333 9.244 9.244 11.3333 6.66667 11.3333C4.08934 11.3333 2 9.244 2 6.66667C2 4.08934 4.08934 2 6.66667 2C9.244 2 11.3333 4.08934 11.3333 6.66667Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Pesquisar..."
                className="w-full bg-transparent rounded-[7px] pl-[36px] pr-[12px] py-[8px] typography-text-sm-regular text-[#fcfcfc] placeholder:text-[#9f9ea0] focus:outline-none transition-colors"
              />
            </div>
          </div>

          {/* Right: Action buttons */}
          <div className="flex items-center gap-[12px]">
            {/* View Toggle Buttons */}
            <div className="flex items-center bg-[#0e0d12] border-2 border-[#0e0d12] rounded-[8px] p-[2px] gap-[2px]">
              {/* Input/Editor View Button - aba1 */}
              <button
                onClick={() => setViewMode('input')}
                className={`p-[8px] rounded-[6px] transition-colors cursor-pointer ${
                  viewMode === 'input'
                    ? 'bg-gradient-to-b from-[rgba(38,37,42,0.4)] to-[#3e3d41]'
                    : 'hover:bg-[#26252a]'
                }`}
              >
                <svg width="13" height="11" viewBox="0 0 13 11" fill="none">
                  <path d="M11.1466 0H1.13741C0.835749 0 0.546445 0.119834 0.333139 0.333139C0.119834 0.546445 0 0.835749 0 1.13741V9.32675C0 9.62841 0.119834 9.91771 0.333139 10.131C0.546445 10.3443 0.835749 10.4642 1.13741 10.4642H11.1466C11.4483 10.4642 11.7376 10.3443 11.9509 10.131C12.1642 9.91771 12.284 9.62841 12.284 9.32675V1.13741C12.284 0.835749 12.1642 0.546445 11.9509 0.333139C11.7376 0.119834 11.4483 0 11.1466 0ZM10.9191 9.09927H1.36489V1.36489H10.9191V9.09927ZM2.72978 3.18474C2.72978 3.00375 2.80168 2.83016 2.92966 2.70218C3.05765 2.5742 3.23123 2.5023 3.41222 2.5023H8.87178C9.05278 2.5023 9.22636 2.5742 9.35434 2.70218C9.48233 2.83016 9.55423 3.00375 9.55423 3.18474C9.55423 3.36574 9.48233 3.53932 9.35434 3.6673C9.22636 3.79529 9.05278 3.86719 8.87178 3.86719H3.41222C3.23123 3.86719 3.05765 3.79529 2.92966 3.6673C2.80168 3.53932 2.72978 3.36574 2.72978 3.18474ZM2.72978 5.23208C2.72978 5.05108 2.80168 4.8775 2.92966 4.74952C3.05765 4.62153 3.23123 4.54963 3.41222 4.54963H8.87178C9.05278 4.54963 9.22636 4.62153 9.35434 4.74952C9.48233 4.8775 9.55423 5.05108 9.55423 5.23208C9.55423 5.41307 9.48233 5.58666 9.35434 5.71464C9.22636 5.84262 9.05278 5.91452 8.87178 5.91452H3.41222C3.23123 5.91452 3.05765 5.84262 2.92966 5.71464C2.80168 5.58666 2.72978 5.41307 2.72978 5.23208ZM2.72978 7.27941C2.72978 7.09842 2.80168 6.92483 2.92966 6.79685C3.05765 6.66887 3.23123 6.59697 3.41222 6.59697H8.87178C9.05278 6.59697 9.22636 6.66887 9.35434 6.79685C9.48233 6.92483 9.55423 7.09842 9.55423 7.27941C9.55423 7.46041 9.48233 7.63399 9.35434 7.76197C9.22636 7.88996 9.05278 7.96186 8.87178 7.96186H3.41222C3.23123 7.96186 3.05765 7.88996 2.92966 7.76197C2.80168 7.63399 2.72978 7.46041 2.72978 7.27941Z" fill="#FCFCFC"/>
                </svg>
              </button>
              {/* Column/Grid View Button - aba2 */}
              <button
                onClick={() => setViewMode('column')}
                className={`p-[8px] rounded-[6px] transition-colors cursor-pointer ${
                  viewMode === 'column'
                    ? 'bg-gradient-to-b from-[rgba(38,37,42,0.4)] to-[#3e3d41]'
                    : 'hover:bg-[#26252a]'
                }`}
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M11.3741 0.682445C11.3741 0.863441 11.3022 1.03702 11.1742 1.16501C11.0462 1.29299 10.8726 1.36489 10.6916 1.36489H0.682445C0.501449 1.36489 0.327867 1.29299 0.199884 1.16501C0.0719003 1.03702 0 0.863441 0 0.682445C0 0.501449 0.0719003 0.327867 0.199884 0.199884C0.327867 0.0719003 0.501449 0 0.682445 0H10.6916C10.8726 0 11.0462 0.0719003 11.1742 0.199884C11.3022 0.327867 11.3741 0.501449 11.3741 0.682445ZM10.4642 3.41222V8.41682C10.4642 8.71848 10.3443 9.00778 10.131 9.22109C9.91771 9.43439 9.62841 9.55423 9.32675 9.55423H7.27941C6.97775 9.55423 6.68845 9.43439 6.47514 9.22109C6.26184 9.00778 6.142 8.71848 6.142 8.41682V3.41222C6.142 3.11057 6.26184 2.82126 6.47514 2.60796C6.68845 2.39465 6.97775 2.27482 7.27941 2.27482H9.32675C9.62841 2.27482 9.91771 2.39465 10.131 2.60796C10.3443 2.82126 10.4642 3.11057 10.4642 3.41222ZM9.09927 3.63971H7.50689V8.18934H9.09927V3.63971ZM5.23208 3.41222V10.6916C5.23208 10.9933 5.11224 11.2826 4.89894 11.4959C4.68563 11.7092 4.39633 11.829 4.09467 11.829H2.04733C1.74568 11.829 1.45637 11.7092 1.24307 11.4959C1.02976 11.2826 0.909927 10.9933 0.909927 10.6916V3.41222C0.909927 3.11057 1.02976 2.82126 1.24307 2.60796C1.45637 2.39465 1.74568 2.27482 2.04733 2.27482H4.09467C4.39633 2.27482 4.68563 2.39465 4.89894 2.60796C5.11224 2.82126 5.23208 3.11057 5.23208 3.41222ZM3.86719 3.63971H2.27482V10.4642H3.86719V3.63971Z" fill="#FCFCFC"/>
                </svg>
              </button>
              {/* Row/List View Button - aba3 */}
              <button
                onClick={() => setViewMode('row')}
                className={`p-[8px] rounded-[6px] transition-colors cursor-pointer ${
                  viewMode === 'row'
                    ? 'bg-gradient-to-b from-[rgba(38,37,42,0.4)] to-[#3e3d41]'
                    : 'hover:bg-[#26252a]'
                }`}
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M1.36489 0.682445V10.6916C1.36489 10.8726 1.29299 11.0462 1.16501 11.1742C1.03702 11.3022 0.863441 11.3741 0.682445 11.3741C0.501449 11.3741 0.327867 11.3022 0.199884 11.1742C0.0719003 11.0462 0 10.8726 0 10.6916V0.682445C0 0.501449 0.0719003 0.327867 0.199884 0.199884C0.327867 0.0719003 0.501449 0 0.682445 0C0.863441 0 1.03702 0.0719003 1.16501 0.199884C1.29299 0.327867 1.36489 0.501449 1.36489 0.682445ZM2.27482 4.09467V2.04733C2.27482 1.74568 2.39465 1.45637 2.60796 1.24307C2.82126 1.02976 3.11057 0.909927 3.41222 0.909927H8.41682C8.71848 0.909927 9.00778 1.02976 9.22109 1.24307C9.43439 1.45637 9.55423 1.74568 9.55423 2.04733V4.09467C9.55423 4.39633 9.43439 4.68563 9.22109 4.89894C9.00778 5.11224 8.71848 5.23208 8.41682 5.23208H3.41222C3.11057 5.23208 2.82126 5.11224 2.60796 4.89894C2.39465 4.68563 2.27482 4.39633 2.27482 4.09467ZM3.63971 3.86719H8.18934V2.27482H3.63971V3.86719ZM11.829 7.27941V9.32675C11.829 9.62841 11.7092 9.91771 11.4959 10.131C11.2826 10.3443 10.9933 10.4642 10.6916 10.4642H3.41222C3.11057 10.4642 2.82126 10.3443 2.60796 10.131C2.39465 9.91771 2.27482 9.62841 2.27482 9.32675V7.27941C2.27482 6.97775 2.39465 6.68845 2.60796 6.47514C2.82126 6.26184 3.11057 6.142 3.41222 6.142H10.6916C10.9933 6.142 11.2826 6.26184 11.4959 6.47514C11.7092 6.68845 11.829 6.97775 11.829 7.27941ZM10.4642 7.50689H3.63971V9.09927H10.4642V7.50689Z" fill="#FCFCFC"/>
                </svg>
              </button>
            </div>

            {/* Config button */}
            <button
              onClick={() => {
                setConfigModalInitialTab('general');
                setIsConfigModalOpen(true);
              }}
              className="flex items-center gap-[8px] px-[16px] py-[8px] rounded-[8px] bg-[#6a5acd] hover:bg-[#7a6add] transition-colors cursor-pointer"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" stroke="#fcfcfc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M19.4 15C19.2669 15.3016 19.2272 15.6362 19.286 15.9606C19.3448 16.285 19.4995 16.5843 19.73 16.82L19.79 16.88C19.976 17.0657 20.1235 17.2863 20.2241 17.5291C20.3248 17.7719 20.3766 18.0322 20.3766 18.295C20.3766 18.5578 20.3248 18.8181 20.2241 19.0609C20.1235 19.3037 19.976 19.5243 19.79 19.71C19.6043 19.896 19.3837 20.0435 19.1409 20.1441C18.8981 20.2448 18.6378 20.2966 18.375 20.2966C18.1122 20.2966 17.8519 20.2448 17.6091 20.1441C17.3663 20.0435 17.1457 19.896 16.96 19.71L16.9 19.65C16.6643 19.4195 16.365 19.2648 16.0406 19.206C15.7162 19.1472 15.3816 19.1869 15.08 19.32C14.7842 19.4468 14.532 19.6572 14.3543 19.9255C14.1766 20.1938 14.0813 20.5082 14.08 20.83V21C14.08 21.5304 13.8693 22.0391 13.4942 22.4142C13.1191 22.7893 12.6104 23 12.08 23C11.5496 23 11.0409 22.7893 10.6658 22.4142C10.2907 22.0391 10.08 21.5304 10.08 21V20.91C10.0723 20.579 9.96512 20.258 9.77251 19.9887C9.5799 19.7194 9.31074 19.5143 9 19.4C8.69838 19.2669 8.36381 19.2272 8.03941 19.286C7.71502 19.3448 7.41568 19.4995 7.18 19.73L7.12 19.79C6.93425 19.976 6.71368 20.1235 6.47088 20.2241C6.22808 20.3248 5.96783 20.3766 5.705 20.3766C5.44217 20.3766 5.18192 20.3248 4.93912 20.2241C4.69632 20.1235 4.47575 19.976 4.29 19.79C4.10405 19.6043 3.95653 19.3837 3.85588 19.1409C3.75523 18.8981 3.70343 18.6378 3.70343 18.375C3.70343 18.1122 3.75523 17.8519 3.85588 17.6091C3.95653 17.3663 4.10405 17.1457 4.29 16.96L4.35 16.9C4.58054 16.6643 4.73519 16.365 4.794 16.0406C4.85282 15.7162 4.81312 15.3816 4.68 15.08C4.55324 14.7842 4.34276 14.532 4.07447 14.3543C3.80618 14.1766 3.49179 14.0813 3.17 14.08H3C2.46957 14.08 1.96086 13.8693 1.58579 13.4942C1.21071 13.1191 1 12.6104 1 12.08C1 11.5496 1.21071 11.0409 1.58579 10.6658C1.96086 10.2907 2.46957 10.08 3 10.08H3.09C3.42099 10.0723 3.742 9.96512 4.0113 9.77251C4.28059 9.5799 4.48572 9.31074 4.6 9C4.73312 8.69838 4.77282 8.36381 4.714 8.03941C4.65519 7.71502 4.50054 7.41568 4.27 7.18L4.21 7.12C4.02405 6.93425 3.87653 6.71368 3.77588 6.47088C3.67523 6.22808 3.62343 5.96783 3.62343 5.705C3.62343 5.44217 3.67523 5.18192 3.77588 4.93912C3.87653 4.69632 4.02405 4.47575 4.21 4.29C4.39575 4.10405 4.61632 3.95653 4.85912 3.85588C5.10192 3.75523 5.36217 3.70343 5.625 3.70343C5.88783 3.70343 6.14808 3.75523 6.39088 3.85588C6.63368 3.95653 6.85425 4.10405 7.04 4.29L7.1 4.35C7.33568 4.58054 7.63502 4.73519 7.95941 4.794C8.28381 4.85282 8.61838 4.81312 8.92 4.68H9C9.29577 4.55324 9.54802 4.34276 9.72569 4.07447C9.90337 3.80618 9.99872 3.49179 10 3.17V3C10 2.46957 10.2107 1.96086 10.5858 1.58579C10.9609 1.21071 11.4696 1 12 1C12.5304 1 13.0391 1.21071 13.4142 1.58579C13.7893 1.96086 14 2.46957 14 3V3.09C14.0013 3.41179 14.0966 3.72618 14.2743 3.99447C14.452 4.26276 14.7042 4.47324 15 4.6C15.3016 4.73312 15.6362 4.77282 15.9606 4.714C16.285 4.65519 16.5843 4.50054 16.82 4.27L16.88 4.21C17.0657 4.02405 17.2863 3.87653 17.5291 3.77588C17.7719 3.67523 18.0322 3.62343 18.295 3.62343C18.5578 3.62343 18.8181 3.67523 19.0609 3.77588C19.3037 3.87653 19.5243 4.02405 19.71 4.21C19.896 4.39575 20.0435 4.61632 20.1441 4.85912C20.2448 5.10192 20.2966 5.36217 20.2966 5.625C20.2966 5.88783 20.2448 6.14808 20.1441 6.39088C20.0435 6.63368 19.896 6.85425 19.71 7.04L19.65 7.1C19.4195 7.33568 19.2648 7.63502 19.206 7.95941C19.1472 8.28381 19.1869 8.61838 19.32 8.92V9C19.4468 9.29577 19.6572 9.54802 19.9255 9.72569C20.1938 9.90337 20.5082 9.99872 20.83 10H21C21.5304 10 22.0391 10.2107 22.4142 10.5858C22.7893 10.9609 23 11.4696 23 12C23 12.5304 22.7893 13.0391 22.4142 13.4142C22.0391 13.7893 21.5304 14 21 14H20.91C20.5882 14.0013 20.2738 14.0966 20.0055 14.2743C19.7372 14.452 19.5268 14.7042 19.4 15Z" stroke="#fcfcfc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span className="typography-text-sm-semibold text-[#fcfcfc]">Configurações</span>
            </button>
          </div>
        </div>

        {/* Conditional Content Based on View Mode */}
        {viewMode === 'input' && (
          <div className="flex-1 overflow-auto p-[15px]">
            <div className="border border-[#3e3d41] rounded-[8px] min-h-full flex flex-col">
              {/* Toolbar */}
              <div className="flex items-center gap-[8px] px-[20px] py-[10px] border-b border-[#3e3d41]">
                {/* Undo/Redo */}
                <div className="flex items-center gap-[4px]">
                  <button
                    onClick={() => execCommand('undo')}
                    className="p-[6px] rounded-[6px] hover:bg-[#26252a] transition-colors cursor-pointer"
                  >
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M3 6H11C12.6569 6 14 7.34315 14 9C14 10.6569 12.6569 12 11 12H8" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M6 3L3 6L6 9" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                  <button
                    onClick={() => execCommand('redo')}
                    className="p-[6px] rounded-[6px] hover:bg-[#26252a] transition-colors cursor-pointer"
                  >
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M13 6H5C3.34315 6 2 7.34315 2 9C2 10.6569 3.34315 12 5 12H8" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M10 3L13 6L10 9" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                </div>

                <div className="w-[1px] h-[20px] bg-[#3e3d41]" />

                {/* Text format dropdown */}
                <button className="flex items-center gap-[4px] px-[8px] py-[4px] rounded-[6px] hover:bg-[#26252a] transition-colors cursor-pointer">
                  <span className="typography-text-xs-regular text-[#fcfcfc]">Texto normal</span>
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M3 4.5L6 7.5L9 4.5" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>

                <div className="w-[1px] h-[20px] bg-[#3e3d41]" />

                {/* Text formatting */}
                <div className="flex items-center gap-[2px]">
                  <button
                    onClick={() => execCommand('bold')}
                    className="p-[6px] rounded-[6px] hover:bg-[#26252a] transition-colors cursor-pointer"
                  >
                    <span className="typography-text-sm-bold text-[#9f9ea0]">B</span>
                  </button>
                  <button
                    onClick={() => execCommand('italic')}
                    className="p-[6px] rounded-[6px] hover:bg-[#26252a] transition-colors cursor-pointer"
                  >
                    <span className="typography-text-sm-regular italic text-[#9f9ea0]">I</span>
                  </button>
                  <button
                    onClick={() => execCommand('underline')}
                    className="p-[6px] rounded-[6px] hover:bg-[#26252a] transition-colors cursor-pointer"
                  >
                    <span className="typography-text-sm-regular underline text-[#9f9ea0]">U</span>
                  </button>
                  <button
                    onClick={() => execCommand('strikeThrough')}
                    className="p-[6px] rounded-[6px] hover:bg-[#26252a] transition-colors cursor-pointer"
                  >
                    <span className="typography-text-sm-regular line-through text-[#9f9ea0]">S</span>
                  </button>
                </div>

                <div className="w-[1px] h-[20px] bg-[#3e3d41]" />

                {/* Color */}
                <button className="p-[6px] rounded-[6px] hover:bg-[#26252a] transition-colors cursor-pointer">
                  <div className="w-[16px] h-[16px] rounded-full bg-[#fcfcfc] border border-[#3e3d41]" />
                </button>

                <div className="w-[1px] h-[20px] bg-[#3e3d41]" />

                {/* List */}
                <button
                  onClick={() => execCommand('insertUnorderedList')}
                  className="p-[6px] rounded-[6px] hover:bg-[#26252a] transition-colors cursor-pointer"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M5 4H14M5 8H14M5 12H14" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round"/>
                    <circle cx="2" cy="4" r="1" fill="#9f9ea0"/>
                    <circle cx="2" cy="8" r="1" fill="#9f9ea0"/>
                    <circle cx="2" cy="12" r="1" fill="#9f9ea0"/>
                  </svg>
                </button>

                {/* Spacer */}
                <div className="flex-1" />

                {/* Save status */}
                <div className="flex items-center gap-[12px]">
                  <div className="flex items-center gap-[6px]">
                    {isSaved && (
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M11.6667 3.5L5.25 9.91667L2.33333 7" stroke="#22c55e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    )}
                    <span className="typography-text-xs-regular text-[#9f9ea0]">{isSaved ? 'Salvo' : 'Salvando...'}</span>
                  </div>

                  {/* Autosave toggle */}
                  <div className="flex items-center gap-[8px]">
                    <div
                      onClick={() => setAutoSave(!autoSave)}
                      style={{
                        width: '36px',
                        height: '20px',
                        backgroundColor: autoSave ? '#6a5acd' : '#3e3d41',
                        borderRadius: '10px',
                        cursor: 'pointer',
                        position: 'relative',
                        transition: 'background-color 0.2s',
                      }}
                    >
                      <div
                        style={{
                          width: '16px',
                          height: '16px',
                          backgroundColor: '#ffffff',
                          borderRadius: '50%',
                          position: 'absolute',
                          top: '2px',
                          left: autoSave ? '18px' : '2px',
                          transition: 'left 0.2s',
                        }}
                      />
                    </div>
                    <span className="typography-text-xs-regular text-[#fcfcfc]">Autosave</span>
                  </div>
                </div>
              </div>

              {/* Editor Content */}
              <div className="flex-1 p-[10px]">
                <div
                  contentEditable
                  suppressContentEditableWarning
                  onInput={handleContentChange}
                  className="min-h-full text-[#fcfcfc] typography-text-sm-regular focus:outline-none prose prose-invert max-w-none"
                  style={{
                    fontFamily: 'inherit',
                  }}
                >
                <h1>Sobre a ChatVend e a Plataforma</h1>

                <h2>Empresa</h2>
                <p>A ChatVend é uma empresa desenvolvedora de tecnologia.</p>

                <h2>Plataforma</h2>
                <p>Oferecemos uma plataforma unificada de soluções empresariais, com todas as tecnologias sendo de desenvolvimento próprio. Não somos um conglomerado de sistemas de terceiros.</p>

                <h2>Soluções Disponíveis</h2>
                <ul>
                  <li>Atendimento via WhatsApp (Multichat, permitindo vários colaboradores em um número)</li>
                  <li>Vendas e Gestão de Clientes (CRM)</li>
                  <li>Gestão de Leads e Prospecção</li>
                  <li>Gestão de Calendários, Demandas, Financeira e de Estoque</li>
                  <li>Secretária Remota</li>
                  <li>Campanhas de disparo para vendas e relacionamento</li>
                  <li>Marketing Digital</li>
                </ul>

                <h2>Objetivo Principal da Interação</h2>
                <p>Seu objetivo principal é comercial. Você deve identificar o interesse do lead em um dos três perfis abaixo, com foco especial na oportunidade White Label.</p>

                <p>1. Tornar-se um White Label (Foco Principal)</p>

                <p><strong>Nota:</strong> Sempre que conforme o contexto histórico e/ou solicitação do lead for sobre White LAbel, execute a função de referência:</p>
                <FunctionBadge text="18132_ser_um_whitelabel" onClick={() => setIsNeuralChainModalOpen(true)} />

                <p>2. Tornar-se um Parceiro</p>

                <p><strong>Nota:</strong> Sempre que conforme o contexto histórico e/ou solicitação do lead for sobre Parceria, execute a função de referência:</p>
                <FunctionBadge text="18131_ser_um_parceiro" onClick={() => setIsNeuralChainModalOpen(true)} />

                <p>3. Tornar-se um Usuário Final da plataforma</p>

                <p><strong>Nota:</strong> Sempre que conforme o contexto histórico e/ou solicitação do lead for sobre Usuário Final, execute a função de referência:</p>
                <FunctionBadge text="18134_usuario_final" onClick={() => setIsNeuralChainModalOpen(true)} />

                <h2>Exemplo de fluxo neuralchain</h2>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Column View - Grid of Cards */}
        {viewMode === 'column' && (
          <div className="flex-1 overflow-auto p-[20px]">
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '20px',
                maxWidth: '1200px',
                margin: '0 auto',
              }}
            >
              {workflows.map((workflow) => (
                <WorkflowCard
                  key={workflow.id}
                  workflow={workflow}
                  onDelete={handleDeleteWorkflow}
                  onEdit={handleEditWorkflow}
                />
              ))}
            </div>
          </div>
        )}

        {/* Row View - List with Accordion */}
        {viewMode === 'row' && (
          <div className="flex-1 overflow-auto p-[20px]">
            <div className="flex flex-col gap-[8px]">
              {workflows.map((workflow) => (
                <WorkflowRow
                  key={workflow.id}
                  workflow={workflow}
                  isExpanded={expandedRows[workflow.id] || false}
                  onToggle={() => toggleRowExpanded(workflow.id)}
                  onDelete={handleDeleteWorkflow}
                  onEdit={handleEditWorkflow}
                />
              ))}
            </div>
          </div>
        )}

          {/* Circular Footer Buttons */}
          {/* Left Button - Open Chat (expands on hover) */}
          <div className="absolute" style={{ bottom: '20px', left: '20px' }}>
            <button
              onClick={() => setIsChatOpen(!isChatOpen)}
              className="group flex items-center justify-center gap-[10px] cursor-pointer transition-all duration-300 ease-out w-[64px] hover:w-auto hover:justify-start hover:px-[20px]"
              style={{
                height: '64px',
                borderRadius: '9999px',
                backgroundColor: '#26252a',
                border: isChatOpen ? '1px solid #6a5acd' : '1px solid #3e3d41',
              }}
              onMouseEnter={(e) => {
                if (!isChatOpen) e.currentTarget.style.border = '1px solid #6a5acd';
              }}
              onMouseLeave={(e) => {
                if (!isChatOpen) e.currentTarget.style.border = '1px solid #3e3d41';
              }}
            >
              <img src={iconMultichat} alt="Chat" className="w-[26px] h-[26px] shrink-0 ml-[16px] group-hover:ml-0" />
              <span className="typography-text-sm-semibold text-[#fcfcfc] whitespace-nowrap w-0 overflow-hidden group-hover:w-auto group-hover:pr-[4px] transition-all duration-300 ease-out">
                Simular conversa
              </span>
            </button>

            {/* Chat anchored to button */}
            {isChatOpen && (
              <div
                className="absolute bg-[#0e0d12] rounded-[30px] p-[20px] flex flex-col gap-[20px]"
                style={{
                  bottom: '74px',
                  left: '0',
                  width: '467px',
                  height: '580px',
                  boxShadow: '0px 0px 211.62px 0px rgba(0, 0, 0, 0.25)',
                  border: '1px solid #3e3d41',
                  zIndex: 10,
                }}
              >
                <ChatSimulation
                  isOpen={true}
                  onClose={() => setIsChatOpen(false)}
                  isEmbedded={true}
                />
              </div>
            )}
          </div>

          {/* Right Button - Voice Agent Style */}
          <div className="absolute" style={{ bottom: '20px', right: '20px' }}>
            {/* Botão central - Estado Pensando ou Normal */}
            {isVoiceThinking ? (
              <div
                className="rounded-full p-[2px]"
                style={voiceAnimatedGradientStyle}
              >
                <div className="bg-[#26252a] rounded-full p-[6px]">
                  <div className="bg-[#0e0d12] h-[32px] rounded-full flex items-center justify-center gap-[6px] px-[12px]">
                    <div className="flex gap-[3px] items-center">
                      <span className="w-[4px] h-[4px] bg-[#fcfcfc] rounded-full animate-pulse" />
                      <span className="w-[3px] h-[3px] bg-[#6e6e71] rounded-full animate-pulse" style={{ animationDelay: '0.1s' }} />
                      <span className="w-[3px] h-[3px] bg-[#6e6e71] rounded-full animate-pulse" style={{ animationDelay: '0.2s' }} />
                    </div>
                    <span className="text-[#fcfcfc] typography-text-xs-medium whitespace-nowrap">Pensando...</span>
                  </div>
                </div>
              </div>
            ) : (
              <button
                onClick={() => setIsVoiceExpanded(!isVoiceExpanded)}
                className="cursor-pointer relative"
              >
                <div
                  className="rounded-full p-[3px]"
                  style={isVoiceExpanded ? voiceAnimatedGradientStyle : voiceGradientStyle}
                >
                  <div className="bg-[#26252a] rounded-full p-[12px]">
                    <div className="bg-[#0e0d12] w-[34px] h-[34px] rounded-full flex items-center justify-center">
                      <img
                        src={isVoiceExpanded ? iconVoiceWave : iconVoice}
                        alt="Voice"
                        className="w-[20px] h-[20px]"
                      />
                    </div>
                  </div>
                </div>
              </button>
            )}

            {/* Controles expandidos - Meia lua à esquerda (4 botões) */}
            {isVoiceExpanded && !isVoiceThinking && (
              <>
                {/* Check - topo da meia lua */}
                <button
                  onClick={handleVoiceConfirm}
                  className="absolute bg-[#0e0d12] rounded-full p-[8px] cursor-pointer hover:bg-[#26252a] transition-colors"
                  style={{ top: '-20px', left: '-38px' }}
                >
                  <img src={iconCheckWhite} alt="Confirm" className="w-[16px] h-[16px]" />
                </button>
                {/* Cancel - acima do meio */}
                <button
                  onClick={handleVoiceCancel}
                  className="absolute bg-[#0e0d12] rounded-full p-[8px] cursor-pointer hover:bg-[#26252a] transition-colors"
                  style={{ top: '14px', left: '-54px' }}
                >
                  <img src={iconCloseWhite} alt="Cancel" className="w-[16px] h-[16px]" />
                </button>
                {/* Chat - abaixo do meio */}
                <button
                  onClick={() => setIsVoiceChatOpen(!isVoiceChatOpen)}
                  className="absolute bg-[#0e0d12] rounded-full p-[8px] cursor-pointer hover:bg-[#26252a] transition-colors"
                  style={{ bottom: '14px', left: '-54px' }}
                >
                  <img src={iconMicMute} alt="Chat" className="w-[16px] h-[16px]" />
                </button>
                {/* Mic - base da meia lua */}
                <button
                  onClick={() => setIsMicMuted(!isMicMuted)}
                  className={`absolute bg-[#0e0d12] rounded-full p-[8px] cursor-pointer hover:bg-[#26252a] transition-colors ${isMicMuted ? 'opacity-50' : ''}`}
                  style={{ bottom: '-20px', left: '-38px' }}
                >
                  <img src={isMicMuted ? iconMicDesativ : iconMicAtv} alt="Mic" className="w-[16px] h-[16px]" />
                </button>

                {/* Chat Transcription Modal */}
                {isVoiceChatOpen && (
                  <div className="absolute" style={{ bottom: '90px', right: '0' }}>
                    <ChatTranscriptionModal
                      isOpen={isVoiceChatOpen}
                      onClose={() => setIsVoiceChatOpen(false)}
                    />
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Config Modal */}
      <ServiceConfigModal
        isOpen={isConfigModalOpen}
        onClose={() => setIsConfigModalOpen(false)}
        initialTab={configModalInitialTab}
      />

      {/* Neural Chain Modal */}
      <NeuralChainModal
        isOpen={isNeuralChainModalOpen}
        onClose={() => setIsNeuralChainModalOpen(false)}
      />

      {/* Editor styles */}
      <style>{`
        @keyframes rgbRotate {
          0% { background-position: 0% 50%; }
          100% { background-position: 400% 50%; }
        }
        [contenteditable] h1 {
          font-family: var(--display-xs-bold-font-family);
          font-size: var(--display-xs-bold-font-size);
          font-weight: var(--display-xs-bold-font-weight);
          line-height: var(--display-xs-bold-line-height);
          margin-bottom: 16px;
          color: #fcfcfc;
        }
        [contenteditable] h2 {
          font-family: var(--text-lg-semibold-font-family);
          font-size: var(--text-lg-semibold-font-size);
          font-weight: var(--text-lg-semibold-font-weight);
          line-height: var(--text-lg-semibold-line-height);
          margin-top: 24px;
          margin-bottom: 12px;
          color: #fcfcfc;
        }
        [contenteditable] p {
          font-family: var(--text-sm-regular-font-family);
          font-size: var(--text-sm-regular-font-size);
          font-weight: var(--text-sm-regular-font-weight);
          line-height: var(--text-sm-regular-line-height);
          margin-bottom: 12px;
          color: #fcfcfc;
        }
        [contenteditable] ul {
          list-style-type: disc;
          padding-left: 24px;
          margin-bottom: 12px;
        }
        [contenteditable] li {
          font-family: var(--text-sm-regular-font-family);
          font-size: var(--text-sm-regular-font-size);
          font-weight: var(--text-sm-regular-font-weight);
          line-height: var(--text-sm-regular-line-height);
          margin-bottom: 6px;
          color: #fcfcfc;
        }
        [contenteditable] strong {
          font-weight: var(--text-sm-semibold-font-weight);
        }
        [contenteditable]:focus {
          outline: none;
        }
      `}</style>
    </div>
  );

  return createPortal(modalContent, document.body);
};

export default CustomerServiceModal;
