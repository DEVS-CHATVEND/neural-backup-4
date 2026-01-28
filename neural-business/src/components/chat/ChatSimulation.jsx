import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import EmojiPicker from 'emoji-picker-react';

// Close icon SVG
const CloseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 4L4 12M4 4L12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Chat bubbles icon with sparkle
const ChatBubblesIcon = () => (
  <svg width="78" height="78" viewBox="0 0 78 78" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M28 58C40.1503 58 50 48.1503 50 36C50 23.8497 40.1503 14 28 14C15.8497 14 6 23.8497 6 36C6 40.5 7.3 44.7 9.5 48.2L6 58L15.8 54.5C19.3 56.7 23.5 58 28 58Z" stroke="#FCFCFC" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M50 20C57.732 20 64 26.268 64 34C64 37.5 62.9 40.7 61 43.3L64 50L57.2 47.5C54.6 49.1 51.4 50 48 50" stroke="#FCFCFC" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M38 6L40 10L44 12L40 14L38 18L36 14L32 12L36 10L38 6Z" fill="#9281FF"/>
  </svg>
);

// Emoji icon
const EmojiIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="10" cy="10" r="8" stroke="#FCFCFC" strokeWidth="1.5"/>
    <path d="M7 12C7.5 13 8.5 14 10 14C11.5 14 12.5 13 13 12" stroke="#FCFCFC" strokeWidth="1.5" strokeLinecap="round"/>
    <circle cx="7" cy="8" r="1" fill="#FCFCFC"/>
    <circle cx="13" cy="8" r="1" fill="#FCFCFC"/>
  </svg>
);

// Attachment icon
const AttachmentIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M17.5 9.58333L10.1667 16.9167C8.83333 18.25 6.66667 18.25 5.33333 16.9167C4 15.5833 4 13.4167 5.33333 12.0833L12.6667 4.75C13.5 3.91667 14.8333 3.91667 15.6667 4.75C16.5 5.58333 16.5 6.91667 15.6667 7.75L8.75 14.6667C8.33333 15.0833 7.66667 15.0833 7.25 14.6667C6.83333 14.25 6.83333 13.5833 7.25 13.1667L13.3333 7.08333" stroke="#FCFCFC" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Image/Photo icon for attachment menu
const ImageIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="3" width="16" height="14" rx="2" stroke="#FCFCFC" strokeWidth="1.5"/>
    <circle cx="6.5" cy="7.5" r="1.5" fill="#FCFCFC"/>
    <path d="M2 13L6 9L10 13L14 9L18 13" stroke="#FCFCFC" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Document icon for attachment menu
const DocumentIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M11 2H5C4.46957 2 3.96086 2.21071 3.58579 2.58579C3.21071 2.96086 3 3.46957 3 4V16C3 16.5304 3.21071 17.0391 3.58579 17.4142C3.96086 17.7893 4.46957 18 5 18H15C15.5304 18 16.0391 17.7893 16.4142 17.4142C16.7893 17.0391 17 16.5304 17 16V8L11 2Z" stroke="#FCFCFC" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M11 2V8H17" stroke="#FCFCFC" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Microphone icon
const MicrophoneIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="7" y="2" width="6" height="10" rx="3" stroke="#FCFCFC" strokeWidth="1.5"/>
    <path d="M4 10C4 13.3137 6.68629 16 10 16C13.3137 16 16 13.3137 16 10" stroke="#FCFCFC" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M10 16V19" stroke="#FCFCFC" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

// Send icon
const SendIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M18.3333 1.66667L9.16667 10.8333M18.3333 1.66667L12.5 18.3333L9.16667 10.8333M18.3333 1.66667L1.66667 7.5L9.16667 10.8333" stroke="#FCFCFC" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Cancel icon (X) for recording
const CancelRecordingIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M15 5L5 15M5 5L15 15" stroke="#FCFCFC" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Check icon for recording confirm
const CheckRecordingIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M16.6667 5L7.5 14.1667L3.33333 10" stroke="#FCFCFC" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const ChatSimulation = ({ isOpen, onClose, isEmbedded = false }) => {
  const [message, setMessage] = useState('');
  const [isInputHovered, setIsInputHovered] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showAttachmentMenu, setShowAttachmentMenu] = useState(false);
  const [isRecording, setIsRecording] = useState(false);

  const handleEmojiClick = (emojiData) => {
    setMessage(prev => prev + emojiData.emoji);
    setShowEmojiPicker(false);
  };

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen && !isEmbedded) {
      document.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEsc);
      if (!isEmbedded) {
        document.body.style.overflow = 'unset';
      }
    };
  }, [isOpen, onClose, isEmbedded]);

  if (!isOpen) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleSendMessage = () => {
    if (message.trim()) {
      console.log('Message sent:', message);
      setMessage('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // Chat content (used in both embedded and modal mode)
  const chatContent = (
    <>
      {/* Header */}
      <div className="flex items-center justify-between h-[34px]">
        <span className="text-[#e7e7e7] typography-text-sm-medium">
          Chat
        </span>
        <button
          onClick={onClose}
          className="cursor-pointer text-[#9f9ea0] hover:text-[#fcfcfc] transition-colors"
        >
          <CloseIcon />
        </button>
      </div>

      {/* Empty state - center content */}
      <div className="flex-1 flex flex-col items-center justify-center gap-[10px]">
        {/* Chat icon */}
        <div className="w-[78px] h-[78px] flex items-center justify-center">
          <ChatBubblesIcon />
        </div>

        {/* Text content */}
        <div className="flex flex-col items-center text-center w-full">
          <p className="text-[#fcfcfc] typography-text-md-medium">
            Envie uma mensagem para{' '}
            <span
              className="bg-clip-text"
              style={{
                background: 'linear-gradient(90deg, #d3ccff 0%, #806fec 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}
            >
              acionar o seu agente
            </span>
          </p>
          <p className="text-[#9f9ea0] typography-text-xs-regular">
            Simule uma conversa com o agente e veja como ele se comportaria com um cliente.
          </p>
        </div>
      </div>

      {/* Input area */}
      <div
        className="rounded-[30px] px-[20px] py-[15px] flex items-center"
        style={{
          borderStyle: 'solid',
          borderWidth: '6px 1px 1px 1px',
          borderColor: 'transparent',
          background: isInputHovered || isRecording
            ? 'linear-gradient(#0e0d12, #0e0d12) padding-box, radial-gradient(100% 100% at 50% 53%, #000000 0%, var(--color-primary-600) 53%, var(--color-primary-500) 100%) border-box'
            : 'linear-gradient(#0e0d12, #0e0d12) padding-box, radial-gradient(100% 200% at 50% 0%, var(--color-primary-600) 0%, #000000 15%, var(--color-primary-500) 100%) border-box',
          transitionDuration: '300ms',
          transitionTimingFunction: 'ease-out',
        }}
        onMouseEnter={() => setIsInputHovered(true)}
        onMouseLeave={() => setIsInputHovered(false)}
      >
        {isRecording ? (
          /* Recording mode UI */
          <div className="flex items-center justify-between w-full">
            <span className="text-[#fcfcfc] typography-text-sm-regular">Gravando...</span>
            <div className="flex items-center gap-[10px]">
              <button
                onClick={() => setIsRecording(false)}
                className="w-[36px] h-[36px] rounded-full bg-[#0e0d12] flex items-center justify-center cursor-pointer hover:bg-[#1a1a1f] transition-colors"
              >
                <CancelRecordingIcon />
              </button>
              <button className="w-[36px] h-[36px] rounded-full bg-[#0e0d12] flex items-center justify-center cursor-pointer">
                <MicrophoneIcon />
              </button>
              <button
                onClick={() => setIsRecording(false)}
                className="w-[36px] h-[36px] rounded-full bg-[#0e0d12] flex items-center justify-center cursor-pointer hover:bg-[#1a1a1f] transition-colors"
              >
                <CheckRecordingIcon />
              </button>
            </div>
          </div>
        ) : (
          /* Normal input UI */
          <div className="flex flex-col gap-[22px] w-full">
            {/* Input field */}
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Escreva uma mensagem..."
              className="bg-transparent text-[#fcfcfc] typography-text-sm-regular placeholder-[#868688] outline-none w-full"
            />

            {/* Action buttons */}
            <div className="flex items-center justify-between h-[36px]">
              {/* Left actions */}
              <div className="flex items-center gap-[9px] relative">
                <button
                  onClick={() => {
                    setShowEmojiPicker(!showEmojiPicker);
                    setShowAttachmentMenu(false);
                  }}
                  className="w-[36px] h-[36px] rounded-full bg-[#0e0d12] flex items-center justify-center cursor-pointer hover:bg-[#1a1a1f] transition-colors"
                >
                  <EmojiIcon />
                </button>
                {showEmojiPicker && (
                  <div className="absolute bottom-[50px] left-0 z-10">
                    <EmojiPicker
                      onEmojiClick={handleEmojiClick}
                      theme="dark"
                      width={350}
                      height={400}
                    />
                  </div>
                )}
                <div className="relative">
                  <button
                    onClick={() => {
                      setShowAttachmentMenu(!showAttachmentMenu);
                      setShowEmojiPicker(false);
                    }}
                    className="w-[36px] h-[36px] rounded-full bg-[#0e0d12] flex items-center justify-center cursor-pointer hover:bg-[#1a1a1f] transition-colors"
                  >
                    <AttachmentIcon />
                  </button>
                  {showAttachmentMenu && (
                    <div className="absolute bottom-[50px] left-0 z-10 bg-[#565659] rounded-[12px] p-[8px] flex flex-col gap-[4px] border border-[#3e3d41] min-w-[160px]">
                      <button
                        onClick={() => setShowAttachmentMenu(false)}
                        className="flex items-center gap-[10px] px-[12px] py-[8px] hover:bg-[#26252a] rounded-[8px] cursor-pointer transition-colors"
                      >
                        <ImageIcon />
                        <span className="text-[#fcfcfc] typography-text-sm-regular whitespace-nowrap">Fotos e vídeos</span>
                      </button>
                      <button
                        onClick={() => setShowAttachmentMenu(false)}
                        className="flex items-center gap-[10px] px-[12px] py-[8px] hover:bg-[#26252a] rounded-[8px] cursor-pointer transition-colors"
                      >
                        <DocumentIcon />
                        <span className="text-[#fcfcfc] typography-text-sm-regular">Documento</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Right actions */}
              <div className="flex items-center gap-[10px]">
                <button
                  onClick={() => setIsRecording(true)}
                  className="w-[36px] h-[36px] rounded-full bg-[#0e0d12] flex items-center justify-center cursor-pointer hover:bg-[#1a1a1f] transition-colors"
                >
                  <MicrophoneIcon />
                </button>
                <button
                  onClick={handleSendMessage}
                  className="w-[36px] h-[36px] rounded-full bg-[#6a5acd] flex items-center justify-center cursor-pointer hover:bg-[#5a4abd] transition-colors"
                >
                  <SendIcon />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );

  // Embedded mode - just return the content
  if (isEmbedded) {
    return chatContent;
  }

  // Modal mode - wrap in backdrop and portal
  const modalContent = (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 100001,
      }}
      onClick={handleBackdropClick}
    >
      {/* Chat container */}
      <div
        className="bg-[#0e0d12] rounded-[30px] p-[20px] flex flex-col gap-[20px]"
        style={{
          width: '467px',
          height: '580px',
          maxWidth: '90vw',
          maxHeight: '90vh',
          boxShadow: '0px 0px 211.62px 0px rgba(0, 0, 0, 0.25)',
          border: '1px solid #0e0d12'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {chatContent}
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

export default ChatSimulation;
