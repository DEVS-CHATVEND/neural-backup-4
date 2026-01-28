import { useState } from 'react';

export const ChatTranscriptionModal = ({ isOpen, onClose }) => {
  const [message, setMessage] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim()) {
      console.log('Message sent:', message);
      setMessage('');
    }
  };

  return (
    <div
      className="rounded-[20px] p-[15px] w-[363px] animate-fade-in"
      style={{
        border: '1px solid transparent',
        background: 'linear-gradient(#0e0d12, #0e0d12) padding-box, linear-gradient(165deg, var(--color-primary-500) 0%, var(--color-neutral-900) 100%) border-box',
      }}
    >
      <div className="flex flex-col gap-[6px] w-full">
        {/* Text Input Area */}
        <div className="bg-[#0e0d12] border border-[#3e3d41] rounded-[8px] px-[14px] py-[10px] min-h-[128px]">
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Digite sua mensagem..."
            className="w-full h-full min-h-[108px] bg-transparent text-[#fcfcfc] typography-text-sm-regular resize-none outline-none placeholder:text-[#9f9ea0]"
          />
        </div>

        {/* Hint Text */}
        <p className="text-[#9f9ea0] typography-text-sm-regular">
          Transcrição em tempo real
        </p>
      </div>
    </div>
  );
};

export default ChatTranscriptionModal;
