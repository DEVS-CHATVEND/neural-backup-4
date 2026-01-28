import { useState } from 'react';
import iconInfo from '../../assets/icons/info.svg';

const themeColors = [
  { id: 'purple', color: '#6a5acd' },
  { id: 'red', color: '#ef4444' },
  { id: 'yellow', color: '#facc15' },
  { id: 'green', color: '#4ade80' },
  { id: 'blue', color: '#3b82f6' },
];

const chatIcons = [
  { id: 'chat1', icon: 'chat-bubble' },
  { id: 'chat2', icon: 'message' },
  { id: 'chat3', icon: 'support' },
  { id: 'chat4', icon: 'headset' },
];

export const ServiceWebchat = ({ onSave }) => {
  const [initialMessage, setInitialMessage] = useState('');
  const [selectedColor, setSelectedColor] = useState('purple');
  const [selectedIcon, setSelectedIcon] = useState('chat1');
  const [widgetCode, setWidgetCode] = useState('<script src="https://widget.neuralbusiness.com/chat.js" data-id="YOUR_ID"></script>');

  const handleSave = () => {
    if (onSave) {
      onSave({
        initialMessage,
        selectedColor,
        selectedIcon,
        widgetCode,
      });
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(widgetCode);
  };

  // Ícone SVG para o chat
  const ChatIcon = () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M10 18.3333C14.6024 18.3333 18.3333 14.6024 18.3333 10C18.3333 5.39763 14.6024 1.66667 10 1.66667C5.39763 1.66667 1.66667 5.39763 1.66667 10C1.66667 11.3867 2.00833 12.6942 2.6125 13.8458L1.66667 18.3333L6.15417 17.3875C7.30583 17.9917 8.61333 18.3333 10 18.3333Z" stroke="#fcfcfc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );

  return (
    <div className="flex flex-col gap-[15px] w-full">
      {/* Configurações do Webchat */}
      <div className="bg-[#26252a] border border-[#3e3d41] rounded-[8px] overflow-hidden w-full">
        {/* Header */}
        <div className="border-b border-[#3e3d41] p-[10px]">
          <span className="text-[16px] font-semibold leading-[24px] text-[#fcfcfc]">
            Configurações do Webchat
          </span>
        </div>

        {/* Content */}
        <div className="bg-[#0e0d12] flex flex-col gap-[20px] p-[15px] pt-[10px]">
          {/* Campo: Mensagem inicial */}
          <div className="flex flex-col gap-[6px] w-full">
            <div className="flex items-center justify-between w-full">
              <label className="text-[14px] font-medium leading-[20px] text-[#fcfcfc] flex-1">
                Mensagem inicial do assistente
              </label>
              <button className="p-[2px] rounded-[6px] cursor-pointer hover:bg-[#26252a] transition-colors">
                <img src={iconInfo} alt="Info" className="w-[16px] h-[16px] opacity-60" />
              </button>
            </div>
            <textarea
              value={initialMessage}
              onChange={(e) => setInitialMessage(e.target.value)}
              placeholder="Insira aqui a primeira mensagem que o assistente irá enviar"
              className="bg-[#26252a] border border-[#3e3d41] rounded-[8px] px-[14px] py-[10px] min-h-[128px] w-full text-[14px] font-normal leading-[20px] text-[#fcfcfc] placeholder:text-[#9f9ea0] focus:outline-none focus:border-[#6a5acd] transition-colors resize-none"
            />
          </div>

          {/* Campo: Cor do tema */}
          <div className="flex flex-col gap-[6px]">
            <label className="text-[14px] font-medium leading-[20px] text-[#fcfcfc]">
              Cor do tema do Webchat
            </label>
            <div className="flex gap-[10px]">
              {themeColors.map((colorOption) => (
                <button
                  key={colorOption.id}
                  onClick={() => setSelectedColor(colorOption.id)}
                  className={`w-[32px] h-[32px] rounded-[8px] p-[5px] cursor-pointer transition-colors ${
                    selectedColor === colorOption.id
                      ? 'border border-[#3e3d41]'
                      : ''
                  }`}
                >
                  <div
                    className="w-full h-full rounded-full flex items-center justify-center"
                    style={{ backgroundColor: colorOption.color }}
                  >
                    {selectedColor === colorOption.id && (
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M11.6667 3.5L5.25 9.91667L2.33333 7" stroke="#fcfcfc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Campo: Ícone do chat */}
          <div className="flex flex-col gap-[6px]">
            <label className="text-[14px] font-medium leading-[20px] text-[#fcfcfc]">
              Ícone do chat
            </label>
            <div className="flex gap-[20px]">
              {chatIcons.map((iconOption) => (
                <button
                  key={iconOption.id}
                  onClick={() => setSelectedIcon(iconOption.id)}
                  className={`w-[48px] h-[48px] rounded-full flex items-center justify-center cursor-pointer transition-colors ${
                    selectedIcon === iconOption.id
                      ? 'bg-[#6a5acd]'
                      : 'bg-[#6a5acd]/50 hover:bg-[#6a5acd]/70'
                  }`}
                >
                  <ChatIcon />
                </button>
              ))}
            </div>
          </div>

          {/* Campo: Código do widget */}
          <div className="flex flex-col gap-[6px] w-full">
            <label className="text-[14px] font-medium leading-[20px] text-[#fcfcfc]">
              Copie o código widget abaixo e instale no HEAD do código do seu site
            </label>
            <div className="relative">
              <div className="bg-[#26252a] border border-[#3e3d41] rounded-[8px] p-[14px] h-[128px] w-full overflow-auto">
                <code className="text-[14px] font-normal leading-[20px] text-[#9f9ea0] font-mono">
                  {widgetCode}
                </code>
              </div>
              <button
                onClick={handleCopyCode}
                className="absolute top-[11px] right-[13px] p-[4px] rounded-[4px] hover:bg-[#3e3d41] transition-colors cursor-pointer"
                title="Copiar código"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <rect x="5" y="5" width="9" height="9" rx="1" stroke="#9f9ea0" strokeWidth="1.5"/>
                  <path d="M11 5V3C11 2.44772 10.5523 2 10 2H3C2.44772 2 2 2.44772 2 3V10C2 10.5523 2.44772 11 3 11H5" stroke="#9f9ea0" strokeWidth="1.5"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Botão Salvar */}
      <div className="flex justify-end">
        <button
          onClick={handleSave}
          className="bg-[#6a5acd] rounded-[8px] px-[18px] py-[10px] text-[16px] font-semibold leading-[24px] text-[#fcfcfc] hover:bg-[#7a6add] transition-colors cursor-pointer"
        >
          Salvar e gerar widget
        </button>
      </div>
    </div>
  );
};

export default ServiceWebchat;
