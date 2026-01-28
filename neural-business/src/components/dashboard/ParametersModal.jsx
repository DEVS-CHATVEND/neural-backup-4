import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { DeleteParameterModal } from './DeleteParameterModal';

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

// Search Icon
const SearchIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M9.16667 15.8333C12.8486 15.8333 15.8333 12.8486 15.8333 9.16667C15.8333 5.48477 12.8486 2.5 9.16667 2.5C5.48477 2.5 2.5 5.48477 2.5 9.16667C2.5 12.8486 5.48477 15.8333 9.16667 15.8333Z" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M17.5 17.5L13.875 13.875" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Chevron Down Icon
const ChevronDownIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M4 6L8 10L12 6" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Edit Icon
const EditIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M14.1667 2.5C14.3856 2.28113 14.6454 2.10752 14.9314 1.98906C15.2173 1.87061 15.5238 1.80965 15.8333 1.80965C16.1429 1.80965 16.4493 1.87061 16.7353 1.98906C17.0213 2.10752 17.2811 2.28113 17.5 2.5C17.7189 2.71887 17.8925 2.97871 18.0109 3.26468C18.1294 3.55064 18.1904 3.85714 18.1904 4.16667C18.1904 4.47619 18.1294 4.78269 18.0109 5.06866C17.8925 5.35462 17.7189 5.61446 17.5 5.83333L6.25 17.0833L1.66667 18.3333L2.91667 13.75L14.1667 2.5Z" stroke="#fcfcfc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Trash Icon
const TrashIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M2.5 5H4.16667M4.16667 5H17.5M4.16667 5V16.6667C4.16667 17.1087 4.34226 17.5326 4.65482 17.8452C4.96738 18.1577 5.39131 18.3333 5.83333 18.3333H14.1667C14.6087 18.3333 15.0326 18.1577 15.3452 17.8452C15.6577 17.5326 15.8333 17.1087 15.8333 16.6667V5H4.16667ZM6.66667 5V3.33333C6.66667 2.89131 6.84226 2.46738 7.15482 2.15482C7.46738 1.84226 7.89131 1.66667 8.33333 1.66667H11.6667C12.1087 1.66667 12.5326 1.84226 12.8452 2.15482C13.1577 2.46738 13.3333 2.89131 13.3333 3.33333V5" stroke="#f04438" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Plus Icon
const PlusIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M10 4.16667V15.8333M4.16667 10H15.8333" stroke="#fcfcfc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Close Icon (X)
const CloseIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M10.5 3.5L3.5 10.5M3.5 3.5L10.5 10.5" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Tag component
const Tag = ({ text, onRemove }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: '5px',
      backgroundColor: '#3e3d41',
      border: '1px solid #565659',
      borderRadius: '999px',
      padding: '3px 6px',
    }}
  >
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M11.6667 7.58333V3.5C11.6667 2.85567 11.4104 2.23778 10.9541 1.78144C10.4978 1.32511 9.87989 1.06876 9.23556 1.06876H3.5C2.85567 1.06876 2.23778 1.32511 1.78144 1.78144C1.32511 2.23778 1.06876 2.85567 1.06876 3.5V9.23556C1.06876 9.87989 1.32511 10.4978 1.78144 10.9541C2.23778 11.4104 2.85567 11.6667 3.5 11.6667H7.58333" stroke="#9f9ea0" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
    <span className="typography-text-xs-medium text-[#e7e7e7]">{text}</span>
    <button
      type="button"
      onClick={onRemove}
      style={{
        background: 'transparent',
        border: 'none',
        cursor: 'pointer',
        padding: 0,
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <CloseIcon />
    </button>
  </div>
);

// Parameter Row component
const ParameterRow = ({ name, onEdit, onDelete }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: '15px',
      padding: '10px',
      borderRadius: '6px',
      backgroundColor: 'rgba(38, 37, 42, 0.4)',
      width: '100%',
      boxSizing: 'border-box',
    }}
  >
    <p className="typography-text-md-medium text-[#fcfcfc]" style={{ margin: 0, flex: 1 }}>
      {name}
    </p>
    <button
      type="button"
      onClick={onEdit}
      style={{
        backgroundColor: '#26252a',
        border: '1px solid #3e3d41',
        borderRadius: '8px',
        padding: '8px',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <EditIcon />
    </button>
    <button
      type="button"
      onClick={onDelete}
      style={{
        backgroundColor: 'rgba(122, 39, 26, 0.2)',
        border: 'none',
        borderRadius: '8px',
        padding: '8px',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <TrashIcon />
    </button>
  </div>
);

// Toggle Row component
const ToggleRow = ({ children, enabled, onChange }) => (
  <div
    style={{
      display: 'flex',
      gap: '8px',
      alignItems: 'flex-start',
      padding: '10px',
      borderRadius: '8px',
      width: '100%',
      border: '1px solid #3e3d41',
      boxSizing: 'border-box',
    }}
  >
    <Toggle enabled={enabled} onChange={onChange} />
    <div style={{ flex: 1 }}>{children}</div>
  </div>
);

export const ParametersModal = ({ isOpen, onClose }) => {
  const [parameterName, setParameterName] = useState('');
  const [parameterDescription, setParameterDescription] = useState('');
  const [assistantCanUse, setAssistantCanUse] = useState(false);
  const [limitToOptions, setLimitToOptions] = useState(false);
  const [parameters, setParameters] = useState([
    { id: 1, name: 'Nome do parâmetro criado' },
  ]);
  const [editingParameter, setEditingParameter] = useState(null);
  const [deletingParameter, setDeletingParameter] = useState(null);
  const [tags, setTags] = useState(['Label', 'Label']);

  // Close modal with ESC
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape' && !deletingParameter) {
        if (editingParameter) {
          setEditingParameter(null);
        } else {
          onClose();
        }
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEsc);
    }

    return () => {
      document.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen, onClose, editingParameter, deletingParameter]);

  if (!isOpen) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleAddParameter = () => {
    if (parameterName.trim()) {
      const newParameter = {
        id: Date.now(),
        name: parameterName,
        description: parameterDescription,
        assistantCanUse,
        limitToOptions,
      };
      setParameters([...parameters, newParameter]);
      setParameterName('');
      setParameterDescription('');
      setAssistantCanUse(false);
      setLimitToOptions(false);
    }
  };

  const handleEditParameter = (param) => {
    setEditingParameter(param);
    setParameterName(param.name);
    setParameterDescription(param.description || '');
    setAssistantCanUse(param.assistantCanUse || false);
    setLimitToOptions(param.limitToOptions || false);
  };

  const handleSaveEdit = () => {
    if (editingParameter && parameterName.trim()) {
      setParameters(parameters.map(p =>
        p.id === editingParameter.id
          ? { ...p, name: parameterName, description: parameterDescription, assistantCanUse, limitToOptions }
          : p
      ));
      setEditingParameter(null);
      setParameterName('');
      setParameterDescription('');
      setAssistantCanUse(false);
      setLimitToOptions(false);
    }
  };

  const handleDeleteParameter = () => {
    if (deletingParameter) {
      setParameters(parameters.filter(p => p.id !== deletingParameter.id));
      setDeletingParameter(null);
    }
  };

  const handleRemoveTag = (index) => {
    setTags(tags.filter((_, i) => i !== index));
  };

  const isEditing = editingParameter !== null;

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
        .parameters-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .parameters-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .parameters-scrollbar::-webkit-scrollbar-thumb {
          background-color: #3e3d41;
          border-radius: 3px;
        }
        .parameters-scrollbar::-webkit-scrollbar-thumb:hover {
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
          maxWidth: '826px',
          maxHeight: '85vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header - Fixed */}
        <div style={{ padding: '20px 20px 15px 20px', flexShrink: 0 }}>
          <h2 className="typography-text-xl-semibold text-[#fcfcfc]" style={{ margin: 0 }}>Parâmetros</h2>
          <p className="typography-text-sm-regular text-[#9f9ea0]" style={{ margin: 0 }}>
            Crie dados que você deseja utilizar na execução do Neural Chain.
          </p>
        </div>

        {/* Scrollable Content */}
        <div
          className="parameters-scrollbar"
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
          {/* Nome do parâmetro */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label className="typography-text-sm-medium text-[#fcfcfc]">Nome do parâmetro</label>
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                value={parameterName}
                onChange={(e) => setParameterName(e.target.value)}
                placeholder="Nome do parâmetro"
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
              Utilize um nome curto e direto, que represente do que se trata o parâmetro.
            </p>
          </div>

          {/* Toggle: Assistente pode usar */}
          <ToggleRow enabled={assistantCanUse} onChange={setAssistantCanUse}>
            <p className="typography-text-sm-medium text-[#fcfcfc]" style={{ margin: 0 }}>
              Quando <strong>ativado</strong>, o assistente poderá usar este Neural Chain sem pedir essa informação ao cliente.
              <br />
              Quando <strong>desativado</strong>, ele só usará após coletar essa informação na conversa.
            </p>
          </ToggleRow>

          {/* Descrição do parâmetro */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <label className="typography-text-sm-medium text-[#fcfcfc]">Descrição do parâmetro</label>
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
            <textarea
              value={parameterDescription}
              onChange={(e) => setParameterDescription(e.target.value)}
              placeholder="Forneça uma descrição concisa explicando a finalidade do parâmetro criado..."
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
                minHeight: '128px',
                boxSizing: 'border-box',
              }}
            />
          </div>

          {/* Tipo de parâmetro (Dropdown) */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <label className="typography-text-sm-medium text-[#fcfcfc]">Tipo de parâmetro</label>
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
                gap: '8px',
                alignItems: 'center',
                backgroundColor: '#26252a',
                border: '1px solid #3e3d41',
                borderRadius: '8px',
                padding: '10px 14px',
                height: '40px',
                boxSizing: 'border-box',
              }}
            >
              <SearchIcon />
              <div style={{ display: 'flex', gap: '5px', flex: 1 }}>
                {tags.map((tag, index) => (
                  <Tag key={index} text={tag} onRemove={() => handleRemoveTag(index)} />
                ))}
              </div>
              <ChevronDownIcon />
            </div>
          </div>

          {/* Toggle: Limitar opções */}
          <ToggleRow enabled={limitToOptions} onChange={setLimitToOptions}>
            <p className="typography-text-sm-medium text-[#fcfcfc]" style={{ margin: 0 }}>
              Limitar assistente a uma lista de opções.
            </p>
          </ToggleRow>

          {/* Lista de parâmetros existentes (apenas no modo default) */}
          {!isEditing && parameters.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {parameters.map((param) => (
                <ParameterRow
                  key={param.id}
                  name={param.name}
                  onEdit={() => handleEditParameter(param)}
                  onDelete={() => setDeletingParameter(param)}
                />
              ))}
            </div>
          )}

          {/* Botão Novo parâmetro (apenas no modo default) */}
          {!isEditing && (
            <button
              type="button"
              onClick={handleAddParameter}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                backgroundColor: '#6a5acd',
                border: 'none',
                borderRadius: '8px',
                padding: '8px 14px',
                cursor: 'pointer',
                width: 'fit-content',
              }}
            >
              <PlusIcon />
              <span className="typography-text-sm-semibold text-[#fcfcfc]">Novo parâmetro</span>
            </button>
          )}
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
            onClick={() => {
              if (isEditing) {
                setEditingParameter(null);
                setParameterName('');
                setParameterDescription('');
                setAssistantCanUse(false);
                setLimitToOptions(false);
              } else {
                onClose();
              }
            }}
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
            onClick={isEditing ? handleSaveEdit : onClose}
            style={{
              padding: '10px 18px',
              borderRadius: '8px',
              backgroundColor: '#6a5acd',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            <span className="typography-text-md-semibold text-[#fcfcfc]">Salvar parâmetro</span>
          </button>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <DeleteParameterModal
        isOpen={deletingParameter !== null}
        onClose={() => setDeletingParameter(null)}
        onConfirm={handleDeleteParameter}
        parameterName={deletingParameter?.name}
      />
    </div>
  );

  return createPortal(modalContent, document.body);
};

export default ParametersModal;
