import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';

// Simple Toggle component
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

// Tooltip icon
const TooltipIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M8 14.6667C11.6819 14.6667 14.6667 11.6819 14.6667 8C14.6667 4.3181 11.6819 1.33333 8 1.33333C4.3181 1.33333 1.33333 4.3181 1.33333 8C1.33333 11.6819 4.3181 14.6667 8 14.6667Z" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M8 10.6667V8" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M8 5.33333H8.00667" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Toggle row component
const ToggleRow = ({ title, description, enabled, onChange, highlight = false }) => (
  <div
    style={{
      display: 'flex',
      gap: '12px',
      alignItems: 'flex-start',
      padding: '10px',
      borderRadius: '8px',
      width: '100%',
      backgroundColor: highlight ? 'rgba(35, 26, 90, 0.4)' : '#0e0d12',
      border: highlight ? '1px solid #6a5acd' : '1px solid #3e3d41',
      boxSizing: 'border-box',
    }}
  >
    <Toggle enabled={enabled} onChange={onChange} />
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
      <p className="typography-text-sm-medium text-[#fcfcfc]" style={{ margin: 0, wordWrap: 'break-word' }}>{title}</p>
      <p className="typography-text-xs-regular text-[#b7b6b8]" style={{ margin: 0, wordWrap: 'break-word' }}>{description}</p>
    </div>
  </div>
);

// Status row component
const StatusRow = ({ enabled, onChange }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '10px',
      borderRadius: '8px',
      width: '100%',
      backgroundColor: 'rgba(35, 26, 90, 0.4)',
      border: '1px solid #6a5acd',
      boxSizing: 'border-box',
    }}
  >
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <p className="typography-text-sm-medium text-[#fcfcfc]" style={{ margin: 0 }}>Status do Neural Chain</p>
      <p className="typography-text-xs-regular text-[#9f9ea0]" style={{ margin: 0 }}>
        Neural Chain {enabled ? 'ativo e disponível para uso' : 'desativado'}
      </p>
    </div>
    <Toggle enabled={enabled} onChange={onChange} />
  </div>
);

export const ActivationSettingsModal = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [executeOnFirstResponse, setExecuteOnFirstResponse] = useState(false);
  const [neuralChainAuxiliar, setNeuralChainAuxiliar] = useState(false);
  const [alwaysEvaluate, setAlwaysEvaluate] = useState(false);
  const [isActive, setIsActive] = useState(true);

  // Close modal with ESC
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEsc);
    }

    return () => {
      document.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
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
        zIndex: 100000,
      }}
      onClick={handleBackdropClick}
    >
      {/* Custom scrollbar styles for webkit browsers */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: #3e3d41;
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background-color: #565659;
        }
      `}</style>
      {/* Modal Container */}
      <div
        style={{
          backgroundColor: '#0e0d12',
          borderRadius: '20px',
          border: '1px solid #0e0d12',
          width: 'calc(100% - 40px)',
          maxWidth: '700px',
          maxHeight: '85vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header - Fixed */}
        <div style={{ padding: '20px 20px 15px 20px', flexShrink: 0 }}>
          <h2 className="typography-text-xl-semibold text-[#fcfcfc]" style={{ margin: 0 }}>Configurações de ativação</h2>
          <p className="typography-text-sm-regular text-[#9f9ea0]" style={{ margin: 0 }}>
            Crie filas de atendimento para transferência de conversas.
          </p>
        </div>

        {/* Scrollable Content */}
        <div
          className="custom-scrollbar"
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
          {/* Nome do Neural Chain */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label className="typography-text-sm-medium text-[#fcfcfc]">Nome do Neural Chain</label>
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex: Inserir lead no CRM"
                className="typography-text-sm-regular"
                style={{
                  width: '100%',
                  backgroundColor: '#26252a',
                  border: '1px solid #3e3d41',
                  borderRadius: '8px',
                  padding: '10px 40px 10px 14px',
                  color: '#fcfcfc',
                  outline: 'none',
                  boxSizing: 'border-box',
                }}
              />
              <button
                type="button"
                style={{
                  position: 'absolute',
                  right: '11px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  padding: '2px',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                <TooltipIcon />
              </button>
            </div>
            <p className="typography-text-sm-regular text-[#9f9ea0]" style={{ margin: 0 }}>
              Escolha um nome curto, que remeta a ação que esse Neural Chain executa.
            </p>
          </div>

          {/* Toggle: Executar na primeira resposta */}
          <ToggleRow
            title="Executar somente e obrigatoriamente na primeira resposta do assistente ao cliente?"
            description="Deixar essa chave ativada irá forçar a execução desse neuralchain na primeira mensagem de um contato."
            enabled={executeOnFirstResponse}
            onChange={setExecuteOnFirstResponse}
          />

          {/* Toggle: Neural Chain Auxiliar */}
          <ToggleRow
            title="Neural Chain Auxiliar: Será executado no momento em que um dos neuralChains escolhidos no campo abaixo for executado."
            description="Deixando essa chave ativa, será utilizado o Neural chain Auxiliar, uma funcionalidade que permite à IA executar um ou mais Neural Chains específicos em um momento definido, sem a necessidade de intervenção do usuário"
            enabled={neuralChainAuxiliar}
            onChange={setNeuralChainAuxiliar}
          />

          {/* Descrição do Neural Chain */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label className="typography-text-sm-medium text-[#fcfcfc]">Descrição do Neural Chain</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Ex: Execute essa função para transferir o atendimento do cliente para o atendente João quando o cliente pedir para falar com o setor financeiro."
              className="typography-text-sm-regular"
              style={{
                width: '100%',
                backgroundColor: '#26252a',
                border: '1px solid #3e3d41',
                borderRadius: '8px',
                padding: '10px 14px',
                color: '#fcfcfc',
                outline: 'none',
                resize: 'none',
                minHeight: '100px',
                boxSizing: 'border-box',
              }}
            />
            <p className="typography-text-sm-regular text-[#9f9ea0]" style={{ margin: 0 }}>
              Dê uma instrução direta para o assistente, explicando o que o Neural Chain faz e em qual condição ele deve ser executado.
            </p>
          </div>

          {/* Toggle: Sempre avaliar */}
          <ToggleRow
            title="Seu assistente sempre avaliará usar esse Neural Chain."
            description="Limite de 3 Neural Chains fixados por assistente. Um número maior que esse pode gerar alucinações do assistente!"
            enabled={alwaysEvaluate}
            onChange={setAlwaysEvaluate}
          />

          {/* Status do Neural Chain */}
          <StatusRow enabled={isActive} onChange={setIsActive} />
        </div>

        {/* Footer - Fixed */}
        <div style={{
          padding: '15px 20px 20px 20px',
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          gap: '15px',
        }}>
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
            onClick={onClose}
            style={{
              padding: '10px 18px',
              borderRadius: '8px',
              backgroundColor: '#6a5acd',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            <span className="typography-text-md-semibold text-[#fcfcfc]">Salvar fila</span>
          </button>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

export default ActivationSettingsModal;
