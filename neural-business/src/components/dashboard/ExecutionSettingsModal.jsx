import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { DeleteTransferModal } from './DeleteTransferModal';

// Tooltip icon
const TooltipIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M8 14.6667C11.6819 14.6667 14.6667 11.6819 14.6667 8C14.6667 4.3181 11.6819 1.33333 8 1.33333C4.3181 1.33333 1.33333 4.3181 1.33333 8C1.33333 11.6819 4.3181 14.6667 8 14.6667Z" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M8 10.6667V8" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M8 5.33333H8.00667" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Chevron Down icon
const ChevronDownIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M5 7.5L10 12.5L15 7.5" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Ghost icon for empty state
const GhostIcon = () => (
  <svg width="31" height="31" viewBox="0 0 31 31" fill="none">
    <path d="M15.5 2.58333C8.37125 2.58333 2.58333 8.37125 2.58333 15.5V27.125C2.58333 27.4675 2.71944 27.7959 2.96168 28.0383C3.20391 28.2806 3.53245 28.4167 3.875 28.4167C4.21755 28.4167 4.54609 28.2806 4.78832 28.0383C5.03056 27.7959 5.16667 27.4675 5.16667 27.125V25.8333C5.16667 25.4908 5.30278 25.1622 5.54501 24.92C5.78725 24.6778 6.11579 24.5417 6.45833 24.5417C6.80088 24.5417 7.12942 24.6778 7.37166 24.92C7.61389 25.1622 7.75 25.4908 7.75 25.8333V27.125C7.75 27.4675 7.88611 27.7959 8.12834 28.0383C8.37058 28.2806 8.69912 28.4167 9.04167 28.4167C9.38421 28.4167 9.71275 28.2806 9.95499 28.0383C10.1972 27.7959 10.3333 27.4675 10.3333 27.125V25.8333C10.3333 25.4908 10.4694 25.1622 10.7117 24.92C10.9539 24.6778 11.2825 24.5417 11.625 24.5417C11.9675 24.5417 12.2961 24.6778 12.5383 24.92C12.7806 25.1622 12.9167 25.4908 12.9167 25.8333V27.125C12.9167 27.4675 13.0528 27.7959 13.295 28.0383C13.5372 28.2806 13.8658 28.4167 14.2083 28.4167C14.5509 28.4167 14.8794 28.2806 15.1217 28.0383C15.3639 27.7959 15.5 27.4675 15.5 27.125V25.8333C15.5 25.4908 15.6361 25.1622 15.8783 24.92C16.1206 24.6778 16.4491 24.5417 16.7917 24.5417C17.1342 24.5417 17.4628 24.6778 17.705 24.92C17.9472 25.1622 18.0833 25.4908 18.0833 25.8333V27.125C18.0833 27.4675 18.2194 27.7959 18.4617 28.0383C18.7039 28.2806 19.0325 28.4167 19.375 28.4167C19.7175 28.4167 20.0461 28.2806 20.2883 28.0383C20.5306 27.7959 20.6667 27.4675 20.6667 27.125V25.8333C20.6667 25.4908 20.8028 25.1622 21.045 24.92C21.2872 24.6778 21.6158 24.5417 21.9583 24.5417C22.3009 24.5417 22.6294 24.6778 22.8717 24.92C23.1139 25.1622 23.25 25.4908 23.25 25.8333V27.125C23.25 27.4675 23.3861 27.7959 23.6283 28.0383C23.8706 28.2806 24.1991 28.4167 24.5417 28.4167C24.8842 28.4167 25.2128 28.2806 25.455 28.0383C25.6972 27.7959 25.8333 27.4675 25.8333 27.125V25.8333C25.8333 25.4908 25.9694 25.1622 26.2117 24.92C26.4539 24.6778 26.7825 24.5417 27.125 24.5417C27.4675 24.5417 27.7961 24.6778 28.0383 24.92C28.2806 25.1622 28.4167 25.4908 28.4167 25.8333V27.125C28.4167 27.4675 28.5528 27.7959 28.795 28.0383C29.0372 28.2806 29.3658 28.4167 29.7083 28.4167" stroke="#9f9ea0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M10.3333 12.9167H10.3462" stroke="#9f9ea0" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M20.6667 12.9167H20.6796" stroke="#9f9ea0" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Edit icon
const EditIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M14.1667 2.49998C14.3856 2.28111 14.6454 2.10749 14.9314 1.98903C15.2173 1.87057 15.5238 1.80963 15.8334 1.80963C16.143 1.80963 16.4495 1.87057 16.7354 1.98903C17.0214 2.10749 17.2812 2.28111 17.5001 2.49998C17.719 2.71886 17.8926 2.97869 18.011 3.26463C18.1295 3.55057 18.1904 3.85703 18.1904 4.16665C18.1904 4.47626 18.1295 4.78272 18.011 5.06866C17.8926 5.3546 17.719 5.61443 17.5001 5.83331L6.25008 17.0833L1.66675 18.3333L2.91675 13.75L14.1667 2.49998Z" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Trash icon
const TrashIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M2.5 5H4.16667M4.16667 5H17.5M4.16667 5V16.6667C4.16667 17.1087 4.34226 17.5326 4.65482 17.8452C4.96738 18.1577 5.39131 18.3333 5.83333 18.3333H14.1667C14.6087 18.3333 15.0326 18.1577 15.3452 17.8452C15.6577 17.5326 15.8333 17.1087 15.8333 16.6667V5H4.16667ZM6.66667 5V3.33333C6.66667 2.89131 6.84226 2.46738 7.15482 2.15482C7.46738 1.84226 7.89131 1.66667 8.33333 1.66667H11.6667C12.1087 1.66667 12.5326 1.84226 12.8452 2.15482C13.1577 2.46738 13.3333 2.89131 13.3333 3.33333V5" stroke="#f04438" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Plus icon
const PlusIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M10 4.16667V15.8333" stroke="#fcfcfc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M4.16667 10H15.8333" stroke="#fcfcfc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Search icon
const SearchIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M9.16667 15.8333C12.8486 15.8333 15.8333 12.8486 15.8333 9.16667C15.8333 5.48477 12.8486 2.5 9.16667 2.5C5.48477 2.5 2.5 5.48477 2.5 9.16667C2.5 12.8486 5.48477 15.8333 9.16667 15.8333Z" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M17.5 17.5L13.875 13.875" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Tag icon
const TagIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M12.25 8.16667L8.16667 12.25C8.01168 12.4052 7.82792 12.5283 7.62572 12.6124C7.42353 12.6964 7.20699 12.7395 6.98833 12.7395C6.76968 12.7395 6.55314 12.6964 6.35095 12.6124C6.14875 12.5283 5.96499 12.4052 5.81 12.25L0.875 7.29167V0.875H7.29167L12.25 5.81C12.5609 6.12311 12.7361 6.54584 12.7361 6.98583C12.7361 7.42583 12.5609 7.84856 12.25 8.16167V8.16667Z" stroke="#9f9ea0" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M3.79167 3.79167H3.79875" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Close icon for tags
const CloseTagIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M10.5 3.5L3.5 10.5M3.5 3.5L10.5 10.5" stroke="#9f9ea0" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Tag component
const Tag = ({ label, onRemove }) => (
  <div style={{
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
    backgroundColor: '#3e3d41',
    border: '1px solid #565659',
    borderRadius: '999px',
    padding: '3px 6px',
  }}>
    <TagIcon />
    <span className="typography-text-xs-medium text-[#e7e7e7]">{label}</span>
    <button
      type="button"
      onClick={onRemove}
      style={{
        background: 'none',
        border: 'none',
        padding: 0,
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <CloseTagIcon />
    </button>
  </div>
);

// Phone Input Component
const PhoneInput = ({ value, onChange, readOnly = false, placeholder = "+55 12 12345 6789" }) => (
  <div style={{
    display: 'flex',
    alignItems: 'center',
    backgroundColor: '#26252a',
    border: '1px solid #3e3d41',
    borderRadius: '8px',
    height: '40px',
    overflow: 'hidden',
    flex: 1,
  }}>
    {/* Country dropdown */}
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '4px',
      padding: '10px 12px',
      cursor: readOnly ? 'default' : 'pointer',
      borderRight: '1px solid #3e3d41',
    }}>
      <span className="typography-text-md-regular text-[#e7e7e7]">BR</span>
      {!readOnly && <ChevronDownIcon />}
    </div>
    {/* Phone input */}
    <input
      type="text"
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      placeholder={placeholder}
      readOnly={readOnly}
      className="typography-text-sm-regular"
      style={{
        flex: 1,
        backgroundColor: 'transparent',
        border: 'none',
        outline: 'none',
        color: readOnly ? '#fcfcfc' : '#9f9ea0',
        padding: '10px 14px',
      }}
    />
  </div>
);

// Transfer Row Component (for list view)
const TransferRow = ({ transfer, onEdit, onDelete }) => (
  <div style={{
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    padding: '10px',
    borderRadius: '6px',
    backgroundColor: 'rgba(38, 37, 42, 0.4)',
  }}>
    <PhoneInput value={transfer.phone} readOnly />
    <button
      type="button"
      onClick={() => onEdit(transfer)}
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
      onClick={() => onDelete(transfer)}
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

// Empty State Component
const EmptyState = () => (
  <div style={{
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px 8px',
    backgroundColor: '#0e0d12',
    borderRadius: '8px',
    gap: '10px',
  }}>
    {/* Ghost icon container */}
    <div style={{
      backgroundColor: '#26252a',
      border: '1px solid #3e3d41',
      borderRadius: '8px',
      padding: '12px',
      width: '55px',
      height: '55px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      <GhostIcon />
    </div>
    <p className="typography-text-md-medium text-[#fcfcfc]" style={{ margin: 0 }}>
      Nenhuma transferência criada
    </p>
    <p className="typography-text-sm-regular text-[#9f9ea0]" style={{ margin: 0, textAlign: 'center', maxWidth: '300px' }}>
      Crie transferências de atendimento para que uma conversa seja direcionada para um número específico.
    </p>
  </div>
);

// Transfer Form Component
const TransferForm = ({ transfer, onSave, onCancel }) => {
  const [phone, setPhone] = useState(transfer?.phone || '');
  const [message, setMessage] = useState(transfer?.message || '');

  const handleSave = () => {
    onSave({
      id: transfer?.id || Date.now(),
      phone,
      message,
    });
  };

  return (
    <div style={{
      border: '1px solid #3e3d41',
      borderRadius: '8px',
      overflow: 'hidden',
    }}>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '15px',
        padding: '10px',
        backgroundColor: '#0e0d12',
        borderRadius: '6px',
      }}>
        {/* Phone Input */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label className="typography-text-sm-medium text-[#fcfcfc]">Telefone de destino</label>
          <PhoneInput value={phone} onChange={setPhone} />
          <p className="typography-text-sm-regular text-[#9f9ea0]" style={{ margin: 0 }}>
            Digite o whatsapp que receberá a transferência de atendimento. Lembre-se de que todo número de celular deve conter o dígito 9.
          </p>
        </div>

        {/* Message Textarea */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <label className="typography-text-sm-medium text-[#fcfcfc]">Mensagem de Transferência</label>
            <TooltipIcon />
          </div>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Ex: Olá, aqui é o Assistente Virtual. Estou te transferindo o cliente #name_contact#, o telefone dele é #phone_contact#. Ele está entrando em contato hoje #date# #time#!"
            className="typography-text-sm-regular"
            style={{
              width: '100%',
              backgroundColor: '#26252a',
              border: '1px solid #3e3d41',
              borderRadius: '8px',
              padding: '10px 14px',
              color: '#9f9ea0',
              outline: 'none',
              resize: 'none',
              minHeight: '128px',
              boxSizing: 'border-box',
            }}
          />
        </div>

        {/* Buttons */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '15px' }}>
          <button
            type="button"
            onClick={onCancel}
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
            <span className="typography-text-md-semibold text-[#fcfcfc]">Salvar transferência</span>
          </button>
        </div>
      </div>
    </div>
  );
};

// File Uploader Component
const FileUploader = ({ onFilesChange }) => (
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
    <DocumentIcon />
    <p className="typography-text-md-medium text-[#fcfcfc]" style={{ margin: 0 }}>
      Upload de arquivos
    </p>
    <p className="typography-text-sm-regular text-[#6e6e71]" style={{ margin: 0 }}>
      JPEG, PNG, PDF, e MP4 máximo 50MB
    </p>
  </div>
);

// Message Row Component (for template message list view)
const MessageRow = ({ message, onEdit, onDelete }) => (
  <div style={{
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    padding: '10px',
    borderRadius: '6px',
    backgroundColor: 'rgba(38, 37, 42, 0.4)',
  }}>
    <div style={{
      flex: 1,
      backgroundColor: '#26252a',
      border: '1px solid #3e3d41',
      borderRadius: '8px',
      padding: '10px 14px',
    }}>
      <span className="typography-text-sm-regular text-[#fcfcfc]">
        {message.name || 'Nome da mensagem modelo criada'}
      </span>
    </div>
    <button
      type="button"
      onClick={() => onEdit(message)}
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
      onClick={() => onDelete(message)}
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

// Message Empty State Component
const MessageEmptyState = () => (
  <div style={{
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px 8px',
    backgroundColor: '#0e0d12',
    borderRadius: '8px',
    gap: '10px',
  }}>
    {/* Ghost icon container */}
    <div style={{
      backgroundColor: '#26252a',
      border: '1px solid #3e3d41',
      borderRadius: '8px',
      padding: '12px',
      width: '55px',
      height: '55px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      <GhostIcon />
    </div>
    <p className="typography-text-md-medium text-[#fcfcfc]" style={{ margin: 0 }}>
      Nenhuma mensagem criada
    </p>
    <p className="typography-text-sm-regular text-[#9f9ea0]" style={{ margin: 0, textAlign: 'center', maxWidth: '350px' }}>
      Crie mensagens para que o assistente siga responda a partir de um modelo pré-definido.
    </p>
  </div>
);

// Message Form Component (for create/edit template message)
const MessageForm = ({ message, onSave, onCancel }) => {
  const [content, setContent] = useState(message?.content || '');
  const [files, setFiles] = useState(message?.files || []);

  const handleSave = () => {
    onSave({
      id: message?.id || Date.now(),
      name: content.substring(0, 50) + (content.length > 50 ? '...' : ''),
      content,
      files,
    });
  };

  return (
    <div style={{
      border: '1px solid #3e3d41',
      borderRadius: '8px',
      overflow: 'hidden',
    }}>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '15px',
        padding: '10px',
        backgroundColor: '#0e0d12',
        borderRadius: '6px',
      }}>
        {/* Conteúdo da mensagem */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <label className="typography-text-sm-medium text-[#fcfcfc]">Conteúdo da mensagem</label>
            <TooltipIcon />
          </div>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Ex: Olá! Espero que você esteja tendo um ótimo dia. Gostaria de saber se há algo em que eu possa ajudar ou esclarecer para você. Estou à disposição!"
            className="typography-text-sm-regular"
            style={{
              width: '100%',
              backgroundColor: '#26252a',
              border: '1px solid #3e3d41',
              borderRadius: '8px',
              padding: '10px 14px',
              color: content ? '#fcfcfc' : '#9f9ea0',
              outline: 'none',
              resize: 'none',
              minHeight: '128px',
              boxSizing: 'border-box',
            }}
          />
        </div>

        {/* Arquivos anexados */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <label className="typography-text-sm-medium text-[#fcfcfc]">Arquivos anexados (Opcional)</label>
            <TooltipIcon />
          </div>
          <FileUploader onFilesChange={setFiles} />
        </div>

        {/* Buttons */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '15px' }}>
          <button
            type="button"
            onClick={onCancel}
            style={{
              padding: '8px 14px',
              borderRadius: '8px',
              backgroundColor: '#0e0d12',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            <span className="typography-text-sm-semibold text-[#fcfcfc]">Cancelar</span>
          </button>
          <button
            type="button"
            onClick={handleSave}
            style={{
              padding: '8px 14px',
              borderRadius: '8px',
              backgroundColor: '#6a5acd',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            <span className="typography-text-sm-semibold text-[#fcfcfc]">Salvar mensagem</span>
          </button>
        </div>
      </div>
    </div>
  );
};

// More icon (3 vertical dots)
const MoreIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M8 8.66667C8.36819 8.66667 8.66667 8.36819 8.66667 8C8.66667 7.63181 8.36819 7.33333 8 7.33333C7.63181 7.33333 7.33333 7.63181 7.33333 8C7.33333 8.36819 7.63181 8.66667 8 8.66667Z" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M8 4C8.36819 4 8.66667 3.70152 8.66667 3.33333C8.66667 2.96514 8.36819 2.66667 8 2.66667C7.63181 2.66667 7.33333 2.96514 7.33333 3.33333C7.33333 3.70152 7.63181 4 8 4Z" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M8 13.3333C8.36819 13.3333 8.66667 13.0349 8.66667 12.6667C8.66667 12.2985 8.36819 12 8 12C7.63181 12 7.33333 12.2985 7.33333 12.6667C7.33333 13.0349 7.63181 13.3333 8 13.3333Z" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Copy icon
const CopyIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M16.6667 7.5H9.16667C8.24619 7.5 7.5 8.24619 7.5 9.16667V16.6667C7.5 17.5871 8.24619 18.3333 9.16667 18.3333H16.6667C17.5871 18.3333 18.3333 17.5871 18.3333 16.6667V9.16667C18.3333 8.24619 17.5871 7.5 16.6667 7.5Z" stroke="#fcfcfc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M4.16667 12.5H3.33333C2.89131 12.5 2.46738 12.3244 2.15482 12.0118C1.84226 11.6993 1.66667 11.2754 1.66667 10.8333V3.33333C1.66667 2.89131 1.84226 2.46738 2.15482 2.15482C2.46738 1.84226 2.89131 1.66667 3.33333 1.66667H10.8333C11.2754 1.66667 11.6993 1.84226 12.0118 2.15482C12.3244 2.46738 12.5 2.89131 12.5 3.33333V4.16667" stroke="#fcfcfc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Code bracket icon
const CodeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M13.3333 15L18.3333 10L13.3333 5" stroke="#fcfcfc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M6.66667 5L1.66667 10L6.66667 15" stroke="#fcfcfc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// HTTP Methods
const HTTP_METHODS = [
  { id: 'GET', label: 'GET' },
  { id: 'POST', label: 'POST' },
  { id: 'PUT', label: 'PUT' },
  { id: 'DELETE', label: 'DELETE' },
  { id: 'PATCH', label: 'PATCH' },
];

// Available headers for API requests
const AVAILABLE_HEADERS = [
  { id: 1, label: 'Content-Type' },
  { id: 2, label: 'Authorization' },
  { id: 3, label: 'Accept' },
  { id: 4, label: 'X-API-Key' },
  { id: 5, label: 'X-Custom-Header' },
];

// Header Tag component
const HeaderTag = ({ label, onRemove }) => (
  <div style={{
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
    backgroundColor: '#3e3d41',
    border: '1px solid #565659',
    borderRadius: '999px',
    padding: '3px 6px',
  }}>
    <TagIcon />
    <span className="typography-text-xs-medium text-[#e7e7e7]">{label}</span>
    <button
      type="button"
      onClick={onRemove}
      style={{
        background: 'none',
        border: 'none',
        padding: 0,
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <CloseTagIcon />
    </button>
  </div>
);

// Code Editor component for API body
const CodeEditor = ({ value, onChange }) => {
  const lines = value ? value.split('\n') : ['{}'];
  const lineCount = Math.max(lines.length, 8);

  return (
    <div style={{
      backgroundColor: '#26252a',
      borderRadius: '8px',
      padding: '24px',
      display: 'flex',
      gap: '32px',
    }}>
      {/* Line numbers */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        width: '20px',
        fontFamily: "'Geist', monospace",
        fontSize: '12px',
        lineHeight: '18px',
        userSelect: 'none',
      }}>
        {[...Array(lineCount)].map((_, i) => (
          <span
            key={i}
            style={{
              color: i === 0 ? '#fcfcfc' : '#9f9ea0',
              fontWeight: 'bold',
              marginBottom: '12px',
            }}
          >
            {i + 1}
          </span>
        ))}
      </div>
      {/* Code content */}
      <textarea
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder="{}"
        style={{
          flex: 1,
          backgroundColor: 'transparent',
          border: 'none',
          outline: 'none',
          color: '#f79009',
          fontFamily: "'Roboto Mono', monospace",
          fontSize: '16px',
          lineHeight: '18px',
          resize: 'none',
          minHeight: `${lineCount * 30}px`,
        }}
      />
    </div>
  );
};

// Warning Icon for alerts
const WarningIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M10 7V10.5M10 13.5H10.0075M3.07183 16.25H16.9282C18.1448 16.25 18.9053 14.9283 18.2969 13.875L11.3687 2.125C10.7604 1.07167 9.23963 1.07167 8.63127 2.125L1.70313 13.875C1.09477 14.9283 1.85523 16.25 3.07183 16.25Z" stroke="#f79009" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Warning Alert component
const WarningAlert = ({ message }) => (
  <div style={{
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    backgroundColor: 'rgba(121, 46, 13, 0.2)',
    border: '1px solid #f79009',
    borderRadius: '8px',
    padding: '10px 15px',
    width: '100%',
    boxSizing: 'border-box',
  }}>
    <WarningIcon />
    <span className="typography-text-sm-medium" style={{ color: '#fef0c7', flex: 1 }}>
      {message}
    </span>
  </div>
);

// Spreadsheet icon for Google Sheets
const SpreadsheetIcon = () => (
  <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
    <path d="M23.5 3.5H6.5C4.84315 3.5 3.5 4.84315 3.5 6.5V23.5C3.5 25.1569 4.84315 26.5 6.5 26.5H23.5C25.1569 26.5 26.5 25.1569 26.5 23.5V6.5C26.5 4.84315 25.1569 3.5 23.5 3.5Z" stroke="#9f9ea0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M3.5 11.5H26.5" stroke="#9f9ea0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M3.5 18.5H26.5" stroke="#9f9ea0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M11.5 26.5V11.5" stroke="#9f9ea0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Document icon for file uploader
const DocumentIcon = () => (
  <svg width="39" height="32" viewBox="0 0 39 32" fill="none">
    <path d="M8.5 4H22.5L30.5 12V28C30.5 28.5304 30.2893 29.0391 29.9142 29.4142C29.5391 29.7893 29.0304 30 28.5 30H8.5C7.96957 30 7.46086 29.7893 7.08579 29.4142C6.71071 29.0391 6.5 28.5304 6.5 28V6C6.5 5.46957 6.71071 4.96086 7.08579 4.58579C7.46086 4.21071 7.96957 4 8.5 4Z" stroke="#9f9ea0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M22.5 4V12H30.5" stroke="#9f9ea0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12.5 17H24.5" stroke="#9f9ea0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12.5 22H24.5" stroke="#9f9ea0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Sheet usage types
const SHEET_USAGE_TYPES = [
  { id: 'get_rows', label: 'Obter linhas' },
  { id: 'insert_rows', label: 'Inserir linhas' },
  { id: 'update_rows', label: 'Atualizar linhas' },
  { id: 'delete_rows', label: 'Deletar linhas' },
];

// Document usage types for Google Docs
const DOC_USAGE_TYPES = [
  { id: 'read', label: 'Leitura' },
  { id: 'write', label: 'Escrita' },
  { id: 'append', label: 'Anexar' },
];

// Queue execution types
const QUEUE_EXECUTION_TYPES = [
  { id: 'assign_contact', label: 'Atribuição de contato' },
];

// Neural Chain types
const NEURAL_CHAIN_TYPES = [
  { id: 'transfer', label: 'Transferência de atendimento' },
  { id: 'tag', label: 'Atribuição de tag ao contato' },
  { id: 'api', label: 'Ação externa (Requisição API)' },
  { id: 'pause', label: 'Pausar automação com contato' },
  { id: 'decisor', label: 'Consultar decisor' },
  { id: 'sheets', label: 'Google Sheets' },
  { id: 'docs', label: 'Google Docs' },
  { id: 'assignUser', label: 'Atribuição de contato a usuário' },
  { id: 'queue', label: 'Fila de atendimento' },
  { id: 'templateMessage', label: 'Mensagem modelo' },
];

export const ExecutionSettingsModal = ({ isOpen, onClose }) => {
  const [neuralChainType, setNeuralChainType] = useState('transfer'); // 'transfer' | 'tag'
  const [isTypeDropdownOpen, setIsTypeDropdownOpen] = useState(false);
  const [view, setView] = useState('list'); // 'list' | 'create' | 'edit'
  const [transfers, setTransfers] = useState([]);
  const [editingTransfer, setEditingTransfer] = useState(null);
  const [deletingTransfer, setDeletingTransfer] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  // Tag assignment states
  const [selectedTags, setSelectedTags] = useState([]);
  const [isTagDropdownOpen, setIsTagDropdownOpen] = useState(false);
  // API request states
  const [apiUrl, setApiUrl] = useState('');
  const [httpMethod, setHttpMethod] = useState('');
  const [isHttpMethodDropdownOpen, setIsHttpMethodDropdownOpen] = useState(false);
  const [selectedHeaders, setSelectedHeaders] = useState([]);
  const [isHeadersDropdownOpen, setIsHeadersDropdownOpen] = useState(false);
  const [apiBody, setApiBody] = useState('{}');
  const [returnPath, setReturnPath] = useState('');
  const [secondLevelInstruction, setSecondLevelInstruction] = useState('');
  // Decision maker (decisor) states
  const [decisionMakerPhone, setDecisionMakerPhone] = useState('');
  const [decisionMakerMessage, setDecisionMakerMessage] = useState('');
  const [decisionMakerTimeLimit, setDecisionMakerTimeLimit] = useState('');
  // Google Sheets states
  const [sheetId, setSheetId] = useState('');
  const [sheetTab, setSheetTab] = useState('');
  const [sheetUsageType, setSheetUsageType] = useState('');
  const [isSheetUsageDropdownOpen, setIsSheetUsageDropdownOpen] = useState(false);
  const [sheetMappings, setSheetMappings] = useState([]);
  const [sheetInstruction, setSheetInstruction] = useState('');
  // Google Docs states
  const [docId, setDocId] = useState('');
  const [docUsageType, setDocUsageType] = useState('');
  const [isDocUsageDropdownOpen, setIsDocUsageDropdownOpen] = useState(false);
  const [docInstruction, setDocInstruction] = useState('');
  // User assignment states
  const [selectedUser, setSelectedUser] = useState('');
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  // Queue states
  const [selectedQueues, setSelectedQueues] = useState([]);
  const [isQueueDropdownOpen, setIsQueueDropdownOpen] = useState(false);
  const [queueExecutionType, setQueueExecutionType] = useState('');
  const [isQueueExecutionDropdownOpen, setIsQueueExecutionDropdownOpen] = useState(false);
  // Template Message states
  const [templateMessages, setTemplateMessages] = useState([]);
  const [editingMessage, setEditingMessage] = useState(null);
  const [deletingMessage, setDeletingMessage] = useState(null);
  const [isDeleteMessageModalOpen, setIsDeleteMessageModalOpen] = useState(false);
  const [messageView, setMessageView] = useState('list'); // 'list' | 'create' | 'edit'
  const [messageContent, setMessageContent] = useState('');
  const [messageFiles, setMessageFiles] = useState([]);

  // Mock available tags
  const availableTags = [
    { id: 1, label: 'Lead Quente' },
    { id: 2, label: 'Cliente VIP' },
    { id: 3, label: 'Suporte' },
    { id: 4, label: 'Vendas' },
    { id: 5, label: 'Parceiro' },
  ];

  // Mock available users
  const availableUsers = [
    { id: 1, label: 'João Silva' },
    { id: 2, label: 'Maria Santos' },
    { id: 3, label: 'Pedro Oliveira' },
    { id: 4, label: 'Ana Costa' },
    { id: 5, label: 'Carlos Ferreira' },
  ];

  // Mock available queues
  const availableQueues = [
    { id: 1, label: 'Suporte Técnico' },
    { id: 2, label: 'Vendas' },
    { id: 3, label: 'Financeiro' },
    { id: 4, label: 'Atendimento Geral' },
    { id: 5, label: 'Pós-Vendas' },
  ];

  // Close modal with ESC
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape' && !isDeleteModalOpen && !isDeleteMessageModalOpen) {
        if (view === 'create' || view === 'edit') {
          setView('list');
          setEditingTransfer(null);
        } else if (messageView === 'create' || messageView === 'edit') {
          setMessageView('list');
          setEditingMessage(null);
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
  }, [isOpen, onClose, view, isDeleteModalOpen, messageView, isDeleteMessageModalOpen]);

  // Reset view when modal opens
  useEffect(() => {
    if (isOpen) {
      setView('list');
      setEditingTransfer(null);
      setMessageView('list');
      setEditingMessage(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleNewTransfer = () => {
    setEditingTransfer(null);
    setView('create');
  };

  const handleEditTransfer = (transfer) => {
    setEditingTransfer(transfer);
    setView('edit');
  };

  const handleDeleteTransfer = (transfer) => {
    setDeletingTransfer(transfer);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    setTransfers(transfers.filter(t => t.id !== deletingTransfer.id));
    setIsDeleteModalOpen(false);
    setDeletingTransfer(null);
  };

  const handleSaveTransfer = (transfer) => {
    if (view === 'edit') {
      setTransfers(transfers.map(t => t.id === transfer.id ? transfer : t));
    } else {
      setTransfers([...transfers, transfer]);
    }
    setView('list');
    setEditingTransfer(null);
  };

  const handleCancelForm = () => {
    setView('list');
    setEditingTransfer(null);
  };

  // Template Message handlers
  const handleNewMessage = () => {
    setEditingMessage(null);
    setMessageView('create');
  };

  const handleEditMessage = (message) => {
    setEditingMessage(message);
    setMessageView('edit');
  };

  const handleDeleteMessage = (message) => {
    setDeletingMessage(message);
    setIsDeleteMessageModalOpen(true);
  };

  const confirmDeleteMessage = () => {
    setTemplateMessages(templateMessages.filter(m => m.id !== deletingMessage.id));
    setIsDeleteMessageModalOpen(false);
    setDeletingMessage(null);
  };

  const handleSaveMessage = (message) => {
    if (messageView === 'edit') {
      setTemplateMessages(templateMessages.map(m => m.id === message.id ? message : m));
    } else {
      setTemplateMessages([...templateMessages, message]);
    }
    setMessageView('list');
    setEditingMessage(null);
  };

  const handleCancelMessageForm = () => {
    setMessageView('list');
    setEditingMessage(null);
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
      {/* Custom scrollbar styles */}
      <style>{`
        .execution-modal-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .execution-modal-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .execution-modal-scrollbar::-webkit-scrollbar-thumb {
          background-color: #3e3d41;
          border-radius: 3px;
        }
        .execution-modal-scrollbar::-webkit-scrollbar-thumb:hover {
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
        {/* Header */}
        <div style={{ padding: '20px 20px 15px 20px', flexShrink: 0 }}>
          <h2 className="typography-text-xl-semibold text-[#fcfcfc]" style={{ margin: 0 }}>
            Configurações de execução
          </h2>
          <p className="typography-text-sm-regular text-[#9f9ea0]" style={{ margin: 0 }}>
            Configure o tipo de ação que o seu assistente irá realizar.
          </p>
        </div>

        {/* Scrollable Content */}
        <div
          className="execution-modal-scrollbar"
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
          {/* Dropdown: Tipo do Neural Chain */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '100%', position: 'relative' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label className="typography-text-sm-medium text-[#fcfcfc]">Tipo do Neural Chain</label>
              <TooltipIcon />
            </div>
            <div
              onClick={() => setIsTypeDropdownOpen(!isTypeDropdownOpen)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                backgroundColor: '#26252a',
                border: '1px solid #3e3d41',
                borderRadius: '8px',
                padding: '10px 14px',
                height: '40px',
                cursor: 'pointer',
                boxSizing: 'border-box',
              }}
            >
              <span className="typography-text-sm-regular text-[#fcfcfc]">
                {NEURAL_CHAIN_TYPES.find(t => t.id === neuralChainType)?.label}
              </span>
              <ChevronDownIcon />
            </div>
            {/* Dropdown menu */}
            {isTypeDropdownOpen && (
              <div style={{
                position: 'absolute',
                top: '100%',
                left: 0,
                right: 0,
                backgroundColor: '#26252a',
                border: '1px solid #3e3d41',
                borderRadius: '8px',
                marginTop: '4px',
                zIndex: 100,
                overflow: 'hidden',
              }}>
                {NEURAL_CHAIN_TYPES.map((type) => (
                  <div
                    key={type.id}
                    onClick={() => {
                      setNeuralChainType(type.id);
                      setIsTypeDropdownOpen(false);
                      setView('list');
                    }}
                    style={{
                      padding: '10px 14px',
                      cursor: 'pointer',
                      backgroundColor: neuralChainType === type.id ? 'rgba(106, 90, 205, 0.2)' : 'transparent',
                    }}
                    onMouseEnter={(e) => {
                      if (neuralChainType !== type.id) {
                        e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = neuralChainType === type.id ? 'rgba(106, 90, 205, 0.2)' : 'transparent';
                    }}
                  >
                    <span className="typography-text-sm-regular text-[#fcfcfc]">{type.label}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Transfer Type Content */}
          {neuralChainType === 'transfer' && (
            <>
              {/* Transfers header row - only show in list view */}
              {view === 'list' && (
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}>
                  <span className="typography-text-sm-medium text-[#fcfcfc]">
                    Transferências criadas ({transfers.length})
                  </span>
                  <button
                    type="button"
                    onClick={handleNewTransfer}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '8px 14px',
                      borderRadius: '8px',
                      backgroundColor: '#6a5acd',
                      border: 'none',
                      cursor: 'pointer',
                    }}
                  >
                    <PlusIcon />
                    <span className="typography-text-sm-semibold text-[#fcfcfc]">Nova transferência</span>
                  </button>
                </div>
              )}

              {/* Content based on view */}
              {view === 'list' && transfers.length === 0 && <EmptyState />}

              {view === 'list' && transfers.length > 0 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {transfers.map((transfer) => (
                    <TransferRow
                      key={transfer.id}
                      transfer={transfer}
                      onEdit={handleEditTransfer}
                      onDelete={handleDeleteTransfer}
                    />
                  ))}
                </div>
              )}

              {(view === 'create' || view === 'edit') && (
                <TransferForm
                  transfer={editingTransfer}
                  onSave={handleSaveTransfer}
                  onCancel={handleCancelForm}
                />
              )}
            </>
          )}

          {/* Tag Assignment Type Content */}
          {neuralChainType === 'tag' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '100%', position: 'relative' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label className="typography-text-sm-medium text-[#fcfcfc]">Selecionar tags</label>
                <TooltipIcon />
              </div>
              <div
                onClick={() => setIsTagDropdownOpen(!isTagDropdownOpen)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  backgroundColor: '#26252a',
                  border: '1px solid #3e3d41',
                  borderRadius: '8px',
                  padding: '10px 14px',
                  minHeight: '40px',
                  cursor: 'pointer',
                  boxSizing: 'border-box',
                }}
              >
                <SearchIcon />
                <div style={{ display: 'flex', flex: 1, gap: '5px', flexWrap: 'wrap' }}>
                  {selectedTags.length === 0 ? (
                    <span className="typography-text-sm-regular text-[#9f9ea0]">Selecione as tags...</span>
                  ) : (
                    selectedTags.map((tag) => (
                      <Tag
                        key={tag.id}
                        label={tag.label}
                        onRemove={(e) => {
                          e.stopPropagation();
                          setSelectedTags(selectedTags.filter(t => t.id !== tag.id));
                        }}
                      />
                    ))
                  )}
                </div>
                <ChevronDownIcon />
              </div>
              {/* Tag dropdown menu */}
              {isTagDropdownOpen && (
                <div style={{
                  position: 'absolute',
                  top: '100%',
                  left: 0,
                  right: 0,
                  backgroundColor: '#26252a',
                  border: '1px solid #3e3d41',
                  borderRadius: '8px',
                  marginTop: '4px',
                  zIndex: 10,
                  overflow: 'hidden',
                  maxHeight: '200px',
                  overflowY: 'auto',
                }}>
                  {availableTags.map((tag) => {
                    const isSelected = selectedTags.some(t => t.id === tag.id);
                    return (
                      <div
                        key={tag.id}
                        onClick={() => {
                          if (isSelected) {
                            setSelectedTags(selectedTags.filter(t => t.id !== tag.id));
                          } else {
                            setSelectedTags([...selectedTags, tag]);
                          }
                        }}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          padding: '10px 14px',
                          cursor: 'pointer',
                          backgroundColor: isSelected ? 'rgba(106, 90, 205, 0.2)' : 'transparent',
                        }}
                        onMouseEnter={(e) => {
                          if (!isSelected) {
                            e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
                          }
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = isSelected ? 'rgba(106, 90, 205, 0.2)' : 'transparent';
                        }}
                      >
                        <div style={{
                          width: '16px',
                          height: '16px',
                          borderRadius: '4px',
                          border: isSelected ? '1px solid #6a5acd' : '1px solid #565659',
                          backgroundColor: isSelected ? '#6a5acd' : 'transparent',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}>
                          {isSelected && (
                            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                              <path d="M8.33333 2.5L3.75 7.08333L1.66667 5" stroke="#fcfcfc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          )}
                        </div>
                        <TagIcon />
                        <span className="typography-text-sm-regular text-[#fcfcfc]">{tag.label}</span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* API Request Type Content */}
          {neuralChainType === 'api' && (
            <>
              {/* URL and HTTP Method row */}
              <div style={{ display: 'flex', gap: '15px', width: '100%' }}>
                {/* URL da requisição */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flex: '1.5' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <label className="typography-text-sm-medium text-[#fcfcfc]">Url da requisição</label>
                    <TooltipIcon />
                  </div>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    backgroundColor: '#26252a',
                    border: '1px solid #3e3d41',
                    borderRadius: '8px',
                    height: '40px',
                    padding: '10px 14px',
                    boxSizing: 'border-box',
                  }}>
                    <input
                      type="text"
                      value={apiUrl}
                      onChange={(e) => setApiUrl(e.target.value)}
                      placeholder="URL da requisição API que deseja executar."
                      className="typography-text-sm-regular"
                      style={{
                        flex: 1,
                        backgroundColor: 'transparent',
                        border: 'none',
                        outline: 'none',
                        color: apiUrl ? '#fcfcfc' : '#9f9ea0',
                      }}
                    />
                  </div>
                </div>

                {/* Verbo da requisição */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flex: 1, position: 'relative' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <label className="typography-text-sm-medium text-[#fcfcfc]">Verbo da requisição</label>
                    <TooltipIcon />
                  </div>
                  <div
                    onClick={() => setIsHttpMethodDropdownOpen(!isHttpMethodDropdownOpen)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      backgroundColor: '#26252a',
                      border: '1px solid #3e3d41',
                      borderRadius: '8px',
                      height: '40px',
                      padding: '10px 14px',
                      boxSizing: 'border-box',
                      cursor: 'pointer',
                    }}
                  >
                    <span className="typography-text-sm-regular" style={{ color: httpMethod ? '#fcfcfc' : '#9f9ea0' }}>
                      {httpMethod || 'Selecione'}
                    </span>
                    <ChevronDownIcon />
                  </div>
                  {/* HTTP Method dropdown */}
                  {isHttpMethodDropdownOpen && (
                    <div style={{
                      position: 'absolute',
                      top: '100%',
                      left: 0,
                      right: 0,
                      backgroundColor: '#26252a',
                      border: '1px solid #3e3d41',
                      borderRadius: '8px',
                      marginTop: '4px',
                      zIndex: 10,
                      overflow: 'hidden',
                    }}>
                      {HTTP_METHODS.map((method) => (
                        <div
                          key={method.id}
                          onClick={() => {
                            setHttpMethod(method.id);
                            setIsHttpMethodDropdownOpen(false);
                          }}
                          style={{
                            padding: '10px 14px',
                            cursor: 'pointer',
                            backgroundColor: httpMethod === method.id ? 'rgba(106, 90, 205, 0.2)' : 'transparent',
                          }}
                          onMouseEnter={(e) => {
                            if (httpMethod !== method.id) {
                              e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
                            }
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = httpMethod === method.id ? 'rgba(106, 90, 205, 0.2)' : 'transparent';
                          }}
                        >
                          <span className="typography-text-sm-regular text-[#fcfcfc]">{method.label}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Headers da requisição */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '100%', position: 'relative' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label className="typography-text-sm-medium text-[#fcfcfc]">Headers da requisição</label>
                  <TooltipIcon />
                </div>
                <div
                  onClick={() => setIsHeadersDropdownOpen(!isHeadersDropdownOpen)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    backgroundColor: '#26252a',
                    border: '1px solid #3e3d41',
                    borderRadius: '8px',
                    padding: '10px 14px',
                    minHeight: '40px',
                    cursor: 'pointer',
                    boxSizing: 'border-box',
                  }}
                >
                  <SearchIcon />
                  <div style={{ display: 'flex', flex: 1, gap: '5px', flexWrap: 'wrap' }}>
                    {selectedHeaders.length === 0 ? (
                      <span className="typography-text-sm-regular text-[#9f9ea0]">Selecione os headers...</span>
                    ) : (
                      selectedHeaders.map((header) => (
                        <HeaderTag
                          key={header.id}
                          label={header.label}
                          onRemove={(e) => {
                            e.stopPropagation();
                            setSelectedHeaders(selectedHeaders.filter(h => h.id !== header.id));
                          }}
                        />
                      ))
                    )}
                  </div>
                  <ChevronDownIcon />
                </div>
                {/* Headers dropdown */}
                {isHeadersDropdownOpen && (
                  <div style={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    right: 0,
                    backgroundColor: '#26252a',
                    border: '1px solid #3e3d41',
                    borderRadius: '8px',
                    marginTop: '4px',
                    zIndex: 10,
                    overflow: 'hidden',
                    maxHeight: '200px',
                    overflowY: 'auto',
                  }}>
                    {AVAILABLE_HEADERS.map((header) => {
                      const isSelected = selectedHeaders.some(h => h.id === header.id);
                      return (
                        <div
                          key={header.id}
                          onClick={() => {
                            if (isSelected) {
                              setSelectedHeaders(selectedHeaders.filter(h => h.id !== header.id));
                            } else {
                              setSelectedHeaders([...selectedHeaders, header]);
                            }
                          }}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            padding: '10px 14px',
                            cursor: 'pointer',
                            backgroundColor: isSelected ? 'rgba(106, 90, 205, 0.2)' : 'transparent',
                          }}
                          onMouseEnter={(e) => {
                            if (!isSelected) {
                              e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
                            }
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = isSelected ? 'rgba(106, 90, 205, 0.2)' : 'transparent';
                          }}
                        >
                          <div style={{
                            width: '16px',
                            height: '16px',
                            borderRadius: '4px',
                            border: isSelected ? '1px solid #6a5acd' : '1px solid #565659',
                            backgroundColor: isSelected ? '#6a5acd' : 'transparent',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}>
                            {isSelected && (
                              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                                <path d="M8.33333 2.5L3.75 7.08333L1.66667 5" stroke="#fcfcfc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                              </svg>
                            )}
                          </div>
                          <TagIcon />
                          <span className="typography-text-sm-regular text-[#fcfcfc]">{header.label}</span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Body da requisição */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '100%' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ display: 'flex', flex: 1, gap: '6px', alignItems: 'center' }}>
                    <label className="typography-text-sm-medium text-[#fcfcfc]">Body da requisição</label>
                    <TooltipIcon />
                  </div>
                  <MoreIcon />
                </div>
                <CodeEditor value={apiBody} onChange={setApiBody} />
                {/* Action buttons */}
                <div style={{ display: 'flex', gap: '6px' }}>
                  <button
                    type="button"
                    style={{
                      backgroundColor: '#6a5acd',
                      border: 'none',
                      borderRadius: '8px',
                      padding: '8px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <CodeIcon />
                  </button>
                  <button
                    type="button"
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
                    <CopyIcon />
                  </button>
                </div>
              </div>

              {/* Path do retorno */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '100%' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label className="typography-text-sm-medium text-[#fcfcfc]">Path do retorno</label>
                  <TooltipIcon />
                </div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  backgroundColor: '#26252a',
                  border: '1px solid #3e3d41',
                  borderRadius: '8px',
                  height: '40px',
                  padding: '10px 14px',
                  boxSizing: 'border-box',
                }}>
                  <input
                    type="text"
                    value={returnPath}
                    onChange={(e) => setReturnPath(e.target.value)}
                    placeholder="Digite o Path do retorno"
                    className="typography-text-sm-regular"
                    style={{
                      flex: 1,
                      backgroundColor: 'transparent',
                      border: 'none',
                      outline: 'none',
                      color: returnPath ? '#fcfcfc' : '#9f9ea0',
                    }}
                  />
                </div>
              </div>

              {/* Instrução de segundo nível */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '100%' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label className="typography-text-sm-medium text-[#fcfcfc]">Instrução de segundo nível</label>
                  <TooltipIcon />
                </div>
                <textarea
                  value={secondLevelInstruction}
                  onChange={(e) => setSecondLevelInstruction(e.target.value)}
                  placeholder="Mensagem de instrução que o assistente receberá após a execução da requisição para elaborar a resposta. A variável #external_return# será substituida pelo retorno obtido na requisição."
                  className="typography-text-sm-regular"
                  style={{
                    width: '100%',
                    backgroundColor: '#26252a',
                    border: '1px solid #3e3d41',
                    borderRadius: '8px',
                    padding: '10px 14px',
                    color: secondLevelInstruction ? '#fcfcfc' : '#9f9ea0',
                    outline: 'none',
                    resize: 'none',
                    minHeight: '128px',
                    boxSizing: 'border-box',
                  }}
                />
              </div>
            </>
          )}

          {/* Pause Automation Type Content */}
          {neuralChainType === 'pause' && (
            <WarningAlert message="Essa ação irá pausar a automação com o contato que está conversando com o assistente após a resposta." />
          )}

          {/* Decision Maker (Consultar decisor) Type Content */}
          {neuralChainType === 'decisor' && (
            <>
              {/* Telefone do decisor */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '100%' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label className="typography-text-sm-medium text-[#fcfcfc]">Telefone do decisor</label>
                  <TooltipIcon />
                </div>
                <PhoneInput
                  value={decisionMakerPhone}
                  onChange={setDecisionMakerPhone}
                  placeholder="+55 12 12345 6789"
                />
                <p className="typography-text-sm-regular text-[#9f9ea0]" style={{ margin: 0 }}>
                  Digite o whatsapp que irá receber solicitações de decisão. Lembre-se de que todo número de celular deve conter o dígito 9.
                </p>
              </div>

              {/* Mensagem para o decisor */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '100%' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label className="typography-text-sm-medium text-[#fcfcfc]">Mensagem para o decisor</label>
                  <TooltipIcon />
                </div>
                <textarea
                  value={decisionMakerMessage}
                  onChange={(e) => setDecisionMakerMessage(e.target.value)}
                  placeholder="Ex: Olá decisor, aqui é o assistente virtual. Preciso que você avalie o caso desse cliente, ele está pedindo um desconto.

#resumo_conversa#"
                  className="typography-text-sm-regular"
                  style={{
                    width: '100%',
                    backgroundColor: '#26252a',
                    border: '1px solid #3e3d41',
                    borderRadius: '8px',
                    padding: '10px 14px',
                    color: decisionMakerMessage ? '#fcfcfc' : '#9f9ea0',
                    outline: 'none',
                    resize: 'none',
                    minHeight: '128px',
                    boxSizing: 'border-box',
                  }}
                />
              </div>

              {/* Tempo limite para retorno do decisor */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '100%' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label className="typography-text-sm-medium text-[#fcfcfc]">Tempo limite para retorno do decisor</label>
                  <TooltipIcon />
                </div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  backgroundColor: '#26252a',
                  border: '1px solid #3e3d41',
                  borderRadius: '8px',
                  height: '40px',
                  overflow: 'hidden',
                }}>
                  <input
                    type="number"
                    value={decisionMakerTimeLimit}
                    onChange={(e) => setDecisionMakerTimeLimit(e.target.value)}
                    placeholder="0"
                    className="typography-text-sm-regular"
                    style={{
                      flex: 1,
                      backgroundColor: 'transparent',
                      border: 'none',
                      outline: 'none',
                      color: decisionMakerTimeLimit ? '#fcfcfc' : '#9f9ea0',
                      padding: '10px 14px',
                    }}
                  />
                  <span
                    className="typography-text-sm-regular"
                    style={{
                      color: '#9f9ea0',
                      padding: '10px 14px',
                      borderLeft: '1px solid #3e3d41',
                      backgroundColor: 'rgba(38, 37, 42, 0.5)',
                    }}
                  >
                    min
                  </span>
                </div>
              </div>
            </>
          )}

          {/* Google Sheets Type Content */}
          {neuralChainType === 'sheets' && (
            <>
              {/* ID da planilha */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '100%' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label className="typography-text-sm-medium text-[#fcfcfc]">ID da planilha</label>
                  <TooltipIcon />
                </div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  backgroundColor: '#26252a',
                  border: '1px solid #3e3d41',
                  borderRadius: '8px',
                  height: '40px',
                  padding: '10px 14px',
                  boxSizing: 'border-box',
                }}>
                  <input
                    type="text"
                    value={sheetId}
                    onChange={(e) => setSheetId(e.target.value)}
                    placeholder="Digite o ID da planilha"
                    className="typography-text-sm-regular"
                    style={{
                      flex: 1,
                      backgroundColor: 'transparent',
                      border: 'none',
                      outline: 'none',
                      color: sheetId ? '#fcfcfc' : '#9f9ea0',
                    }}
                  />
                </div>
              </div>

              {/* Guia da Planilha */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '100%' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label className="typography-text-sm-medium text-[#fcfcfc]">Guia da Planilha</label>
                  <TooltipIcon />
                </div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  backgroundColor: '#26252a',
                  border: '1px solid #3e3d41',
                  borderRadius: '8px',
                  height: '40px',
                  padding: '10px 14px',
                  boxSizing: 'border-box',
                }}>
                  <input
                    type="text"
                    value={sheetTab}
                    onChange={(e) => setSheetTab(e.target.value)}
                    placeholder="Digite o nome da guia"
                    className="typography-text-sm-regular"
                    style={{
                      flex: 1,
                      backgroundColor: 'transparent',
                      border: 'none',
                      outline: 'none',
                      color: sheetTab ? '#fcfcfc' : '#9f9ea0',
                    }}
                  />
                </div>
              </div>

              {/* Tipo de utilização da planilha */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '100%', position: 'relative' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label className="typography-text-sm-medium text-[#fcfcfc]">Tipo de utilização da planilha</label>
                  <TooltipIcon />
                </div>
                <div
                  onClick={() => setIsSheetUsageDropdownOpen(!isSheetUsageDropdownOpen)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    backgroundColor: '#26252a',
                    border: '1px solid #3e3d41',
                    borderRadius: '8px',
                    height: '40px',
                    padding: '10px 14px',
                    boxSizing: 'border-box',
                    cursor: 'pointer',
                  }}
                >
                  <span className="typography-text-sm-regular" style={{ color: sheetUsageType ? '#fcfcfc' : '#9f9ea0' }}>
                    {SHEET_USAGE_TYPES.find(t => t.id === sheetUsageType)?.label || 'Selecione'}
                  </span>
                  <ChevronDownIcon />
                </div>
                {/* Sheet usage dropdown */}
                {isSheetUsageDropdownOpen && (
                  <div style={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    right: 0,
                    backgroundColor: '#26252a',
                    border: '1px solid #3e3d41',
                    borderRadius: '8px',
                    marginTop: '4px',
                    zIndex: 100,
                    overflow: 'hidden',
                  }}>
                    {SHEET_USAGE_TYPES.map((type) => (
                      <div
                        key={type.id}
                        onClick={() => {
                          setSheetUsageType(type.id);
                          setIsSheetUsageDropdownOpen(false);
                        }}
                        style={{
                          padding: '10px 14px',
                          cursor: 'pointer',
                          backgroundColor: sheetUsageType === type.id ? 'rgba(106, 90, 205, 0.2)' : 'transparent',
                        }}
                        onMouseEnter={(e) => {
                          if (sheetUsageType !== type.id) {
                            e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
                          }
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = sheetUsageType === type.id ? 'rgba(106, 90, 205, 0.2)' : 'transparent';
                        }}
                      >
                        <span className="typography-text-sm-regular text-[#fcfcfc]">{type.label}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Mapeamentos criados */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', width: '100%' }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}>
                  <span className="typography-text-xs-medium text-[#fcfcfc]">
                    Mapeamentos criados <span style={{ color: '#9f9ea0' }}>({sheetMappings.length})</span>
                  </span>
                  <button
                    type="button"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '8px 14px',
                      borderRadius: '8px',
                      backgroundColor: '#6a5acd',
                      border: 'none',
                      cursor: 'pointer',
                    }}
                  >
                    <PlusIcon />
                    <span className="typography-text-sm-semibold text-[#fcfcfc]">Novo mapeamento</span>
                  </button>
                </div>

                {/* Empty state for mappings */}
                {sheetMappings.length === 0 && (
                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '20px 8px',
                    backgroundColor: '#0e0d12',
                    borderRadius: '8px',
                    gap: '10px',
                  }}>
                    {/* Spreadsheet icon container */}
                    <div style={{
                      backgroundColor: '#26252a',
                      border: '1px solid #3e3d41',
                      borderRadius: '8px',
                      padding: '12px',
                      width: '55px',
                      height: '55px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                      <SpreadsheetIcon />
                    </div>
                    <p className="typography-text-md-medium text-[#fcfcfc]" style={{ margin: 0 }}>
                      Nenhum mapeamento criado
                    </p>
                    <p className="typography-text-sm-regular text-[#9f9ea0]" style={{ margin: 0, textAlign: 'center', maxWidth: '400px' }}>
                      Faça um mapeamento de coluna caso a sua planilha possuir mais de 20.000 caracteres
                    </p>
                  </div>
                )}
              </div>

              {/* Instrução de segundo nível */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '100%' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label className="typography-text-sm-medium text-[#fcfcfc]">Instrução de segundo nível</label>
                  <TooltipIcon />
                </div>
                <textarea
                  value={sheetInstruction}
                  onChange={(e) => setSheetInstruction(e.target.value)}
                  placeholder="Mensagem de instrução que o assistente receberá após a ação na planilha para elaborar a resposta. A variável #external_return# será substituída pelo retorno obtido quando o tipo de utilização for obtenção de linhas. Quando a ação for inserir linhas, o retorno será os dados da linha inserida."
                  className="typography-text-sm-regular"
                  style={{
                    width: '100%',
                    backgroundColor: '#26252a',
                    border: '1px solid #3e3d41',
                    borderRadius: '8px',
                    padding: '10px 14px',
                    color: sheetInstruction ? '#fcfcfc' : '#9f9ea0',
                    outline: 'none',
                    resize: 'none',
                    minHeight: '128px',
                    boxSizing: 'border-box',
                  }}
                />
              </div>
            </>
          )}

          {/* Google Docs Type Content */}
          {neuralChainType === 'docs' && (
            <>
              {/* ID do documento */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '100%' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label className="typography-text-sm-medium text-[#fcfcfc]">ID do documento</label>
                  <TooltipIcon />
                </div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  backgroundColor: '#26252a',
                  border: '1px solid #3e3d41',
                  borderRadius: '8px',
                  height: '40px',
                  padding: '10px 14px',
                  boxSizing: 'border-box',
                }}>
                  <input
                    type="text"
                    value={docId}
                    onChange={(e) => setDocId(e.target.value)}
                    placeholder="Digite o ID do documento"
                    className="typography-text-sm-regular"
                    style={{
                      flex: 1,
                      backgroundColor: 'transparent',
                      border: 'none',
                      outline: 'none',
                      color: docId ? '#fcfcfc' : '#9f9ea0',
                    }}
                  />
                </div>
              </div>

              {/* Tipo de utilização do documento */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '100%', position: 'relative' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label className="typography-text-sm-medium text-[#fcfcfc]">Tipo de utilização do documento</label>
                  <TooltipIcon />
                </div>
                <div
                  onClick={() => setIsDocUsageDropdownOpen(!isDocUsageDropdownOpen)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    backgroundColor: '#26252a',
                    border: '1px solid #3e3d41',
                    borderRadius: '8px',
                    height: '40px',
                    padding: '10px 14px',
                    boxSizing: 'border-box',
                    cursor: 'pointer',
                  }}
                >
                  <span className="typography-text-sm-regular" style={{ color: docUsageType ? '#fcfcfc' : '#9f9ea0' }}>
                    {DOC_USAGE_TYPES.find(t => t.id === docUsageType)?.label || 'Selecione'}
                  </span>
                  <ChevronDownIcon />
                </div>
                {/* Doc usage dropdown */}
                {isDocUsageDropdownOpen && (
                  <div style={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    right: 0,
                    backgroundColor: '#26252a',
                    border: '1px solid #3e3d41',
                    borderRadius: '8px',
                    marginTop: '4px',
                    zIndex: 100,
                    overflow: 'hidden',
                  }}>
                    {DOC_USAGE_TYPES.map((type) => (
                      <div
                        key={type.id}
                        onClick={() => {
                          setDocUsageType(type.id);
                          setIsDocUsageDropdownOpen(false);
                        }}
                        style={{
                          padding: '10px 14px',
                          cursor: 'pointer',
                          backgroundColor: docUsageType === type.id ? 'rgba(106, 90, 205, 0.2)' : 'transparent',
                        }}
                        onMouseEnter={(e) => {
                          if (docUsageType !== type.id) {
                            e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
                          }
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = docUsageType === type.id ? 'rgba(106, 90, 205, 0.2)' : 'transparent';
                        }}
                      >
                        <span className="typography-text-sm-regular text-[#fcfcfc]">{type.label}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Instrução de segundo nível */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '100%' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label className="typography-text-sm-medium text-[#fcfcfc]">Instrução de segundo nível</label>
                  <TooltipIcon />
                </div>
                <textarea
                  value={docInstruction}
                  onChange={(e) => setDocInstruction(e.target.value)}
                  placeholder="Mensagem de instrução que o assistente receberá após a ação feita no documento para elaborar a resposta. A variável #external_return# será substituída pelo conteúdo do documento."
                  className="typography-text-sm-regular"
                  style={{
                    width: '100%',
                    backgroundColor: '#26252a',
                    border: '1px solid #3e3d41',
                    borderRadius: '8px',
                    padding: '10px 14px',
                    color: docInstruction ? '#fcfcfc' : '#9f9ea0',
                    outline: 'none',
                    resize: 'none',
                    minHeight: '128px',
                    boxSizing: 'border-box',
                  }}
                />
              </div>
            </>
          )}

          {/* User Assignment Type Content */}
          {neuralChainType === 'assignUser' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '100%', position: 'relative' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label className="typography-text-sm-medium text-[#fcfcfc]">Usuário que receberá atribuição</label>
                <TooltipIcon />
              </div>
              <div
                onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  backgroundColor: '#26252a',
                  border: '1px solid #3e3d41',
                  borderRadius: '8px',
                  height: '40px',
                  padding: '10px 14px',
                  boxSizing: 'border-box',
                  cursor: 'pointer',
                }}
              >
                <span className="typography-text-sm-regular" style={{ color: selectedUser ? '#fcfcfc' : '#9f9ea0' }}>
                  {availableUsers.find(u => u.id === selectedUser)?.label || 'Selecione um usuário'}
                </span>
                <ChevronDownIcon />
              </div>
              {/* User dropdown */}
              {isUserDropdownOpen && (
                <div style={{
                  position: 'absolute',
                  top: '100%',
                  left: 0,
                  right: 0,
                  backgroundColor: '#26252a',
                  border: '1px solid #3e3d41',
                  borderRadius: '8px',
                  marginTop: '4px',
                  zIndex: 100,
                  overflow: 'hidden',
                  maxHeight: '200px',
                  overflowY: 'auto',
                }}>
                  {availableUsers.map((user) => (
                    <div
                      key={user.id}
                      onClick={() => {
                        setSelectedUser(user.id);
                        setIsUserDropdownOpen(false);
                      }}
                      style={{
                        padding: '10px 14px',
                        cursor: 'pointer',
                        backgroundColor: selectedUser === user.id ? 'rgba(106, 90, 205, 0.2)' : 'transparent',
                      }}
                      onMouseEnter={(e) => {
                        if (selectedUser !== user.id) {
                          e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
                        }
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = selectedUser === user.id ? 'rgba(106, 90, 205, 0.2)' : 'transparent';
                      }}
                    >
                      <span className="typography-text-sm-regular text-[#fcfcfc]">{user.label}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Queue Type Content */}
          {neuralChainType === 'queue' && (
            <>
              {/* Fila de atendimento */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '100%', position: 'relative' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label className="typography-text-sm-medium text-[#fcfcfc]">Fila de atendimento</label>
                  <TooltipIcon />
                </div>
                <div
                  onClick={() => setIsQueueDropdownOpen(!isQueueDropdownOpen)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    backgroundColor: '#26252a',
                    border: '1px solid #3e3d41',
                    borderRadius: '8px',
                    padding: '10px 14px',
                    minHeight: '40px',
                    cursor: 'pointer',
                    boxSizing: 'border-box',
                  }}
                >
                  <SearchIcon />
                  <div style={{ display: 'flex', flex: 1, gap: '5px', flexWrap: 'wrap' }}>
                    {selectedQueues.length === 0 ? (
                      <span className="typography-text-sm-regular text-[#9f9ea0]">Selecione as filas...</span>
                    ) : (
                      selectedQueues.map((queue) => (
                        <Tag
                          key={queue.id}
                          label={queue.label}
                          onRemove={(e) => {
                            e.stopPropagation();
                            setSelectedQueues(selectedQueues.filter(q => q.id !== queue.id));
                          }}
                        />
                      ))
                    )}
                  </div>
                  <ChevronDownIcon />
                </div>
                {/* Queue dropdown menu */}
                {isQueueDropdownOpen && (
                  <div style={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    right: 0,
                    backgroundColor: '#26252a',
                    border: '1px solid #3e3d41',
                    borderRadius: '8px',
                    marginTop: '4px',
                    zIndex: 100,
                    overflow: 'hidden',
                    maxHeight: '200px',
                    overflowY: 'auto',
                  }}>
                    {availableQueues.map((queue) => {
                      const isSelected = selectedQueues.some(q => q.id === queue.id);
                      return (
                        <div
                          key={queue.id}
                          onClick={() => {
                            if (isSelected) {
                              setSelectedQueues(selectedQueues.filter(q => q.id !== queue.id));
                            } else {
                              setSelectedQueues([...selectedQueues, queue]);
                            }
                          }}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            padding: '10px 14px',
                            cursor: 'pointer',
                            backgroundColor: isSelected ? 'rgba(106, 90, 205, 0.2)' : 'transparent',
                          }}
                          onMouseEnter={(e) => {
                            if (!isSelected) {
                              e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
                            }
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = isSelected ? 'rgba(106, 90, 205, 0.2)' : 'transparent';
                          }}
                        >
                          <div style={{
                            width: '16px',
                            height: '16px',
                            borderRadius: '4px',
                            border: isSelected ? '1px solid #6a5acd' : '1px solid #565659',
                            backgroundColor: isSelected ? '#6a5acd' : 'transparent',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}>
                            {isSelected && (
                              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                                <path d="M8.33333 2.5L3.75 7.08333L1.66667 5" stroke="#fcfcfc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                              </svg>
                            )}
                          </div>
                          <TagIcon />
                          <span className="typography-text-sm-regular text-[#fcfcfc]">{queue.label}</span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Tipo de execução */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '100%', position: 'relative' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label className="typography-text-sm-medium text-[#fcfcfc]">Tipo de execução</label>
                  <TooltipIcon />
                </div>
                <div
                  onClick={() => setIsQueueExecutionDropdownOpen(!isQueueExecutionDropdownOpen)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    backgroundColor: '#26252a',
                    border: '1px solid #3e3d41',
                    borderRadius: '8px',
                    height: '40px',
                    padding: '10px 14px',
                    boxSizing: 'border-box',
                    cursor: 'pointer',
                  }}
                >
                  <span className="typography-text-sm-regular" style={{ color: queueExecutionType ? '#fcfcfc' : '#9f9ea0' }}>
                    {QUEUE_EXECUTION_TYPES.find(t => t.id === queueExecutionType)?.label || 'Selecione'}
                  </span>
                  <ChevronDownIcon />
                </div>
                {/* Queue execution type dropdown */}
                {isQueueExecutionDropdownOpen && (
                  <div style={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    right: 0,
                    backgroundColor: '#26252a',
                    border: '1px solid #3e3d41',
                    borderRadius: '8px',
                    marginTop: '4px',
                    zIndex: 100,
                    overflow: 'hidden',
                  }}>
                    {QUEUE_EXECUTION_TYPES.map((type) => (
                      <div
                        key={type.id}
                        onClick={() => {
                          setQueueExecutionType(type.id);
                          setIsQueueExecutionDropdownOpen(false);
                        }}
                        style={{
                          padding: '10px 14px',
                          cursor: 'pointer',
                          backgroundColor: queueExecutionType === type.id ? 'rgba(106, 90, 205, 0.2)' : 'transparent',
                        }}
                        onMouseEnter={(e) => {
                          if (queueExecutionType !== type.id) {
                            e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
                          }
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = queueExecutionType === type.id ? 'rgba(106, 90, 205, 0.2)' : 'transparent';
                        }}
                      >
                        <span className="typography-text-sm-regular text-[#fcfcfc]">{type.label}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}

          {/* Template Message Type Content */}
          {neuralChainType === 'templateMessage' && (
            <>
              {/* Messages header row - only show in list view */}
              {messageView === 'list' && (
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}>
                  <span className="typography-text-sm-medium text-[#fcfcfc]">
                    Mensagens criadas ({templateMessages.length})
                  </span>
                  <button
                    type="button"
                    onClick={handleNewMessage}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '8px 14px',
                      borderRadius: '8px',
                      backgroundColor: '#6a5acd',
                      border: 'none',
                      cursor: 'pointer',
                    }}
                  >
                    <PlusIcon />
                    <span className="typography-text-sm-semibold text-[#fcfcfc]">Nova mensagem</span>
                  </button>
                </div>
              )}

              {/* Content based on view */}
              {messageView === 'list' && templateMessages.length === 0 && <MessageEmptyState />}

              {messageView === 'list' && templateMessages.length > 0 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {templateMessages.map((message) => (
                    <MessageRow
                      key={message.id}
                      message={message}
                      onEdit={handleEditMessage}
                      onDelete={handleDeleteMessage}
                    />
                  ))}
                </div>
              )}

              {(messageView === 'create' || messageView === 'edit') && (
                <MessageForm
                  message={editingMessage}
                  onSave={handleSaveMessage}
                  onCancel={handleCancelMessageForm}
                />
              )}
            </>
          )}
        </div>

        {/* Footer - hide when in template message create/edit mode */}
        {!(neuralChainType === 'templateMessage' && (messageView === 'create' || messageView === 'edit')) && (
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
              <span className="typography-text-md-semibold text-[#fcfcfc]">Salvar configurações</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {createPortal(modalContent, document.body)}
      <DeleteTransferModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setDeletingTransfer(null);
        }}
        onConfirm={confirmDelete}
      />
      <DeleteTransferModal
        isOpen={isDeleteMessageModalOpen}
        onClose={() => {
          setIsDeleteMessageModalOpen(false);
          setDeletingMessage(null);
        }}
        onConfirm={confirmDeleteMessage}
      />
    </>
  );
};

export default ExecutionSettingsModal;
