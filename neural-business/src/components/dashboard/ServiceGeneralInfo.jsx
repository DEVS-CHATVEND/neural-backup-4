import { useState } from 'react';
import iconChevronDown from '../../assets/icons/chevron-down.svg';
import iconInfo from '../../assets/icons/info.svg';

const languageOptions = [
  { value: 'pt', label: '(pt) Português' },
  { value: 'en', label: '(en) English' },
  { value: 'es', label: '(es) Español' },
];

const delayOptions = [
  { value: '0', label: 'Instantâneo (0s)' },
  { value: '1', label: '1 segundo' },
  { value: '2', label: '2 segundos' },
  { value: '3', label: '3 segundos' },
  { value: '5', label: '5 segundos' },
];

export const ServiceGeneralInfo = ({ onSave }) => {
  const [assistantName, setAssistantName] = useState('');
  const [assistantFunction, setAssistantFunction] = useState('');
  const [language, setLanguage] = useState('pt');
  const [pauseShortcut, setPauseShortcut] = useState('');
  const [resumeShortcut, setResumeShortcut] = useState('');
  const [responseDelay, setResponseDelay] = useState('0');

  const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false);
  const [isDelayDropdownOpen, setIsDelayDropdownOpen] = useState(false);

  const handleSave = () => {
    if (onSave) {
      onSave({
        assistantName,
        assistantFunction,
        language,
        pauseShortcut,
        resumeShortcut,
        responseDelay,
      });
    }
  };

  return (
    <div className="flex flex-col gap-[15px] w-full">
      {/* Configurações de identidade */}
      <div className="bg-[#26252a] border border-[#3e3d41] rounded-[8px] overflow-hidden w-full">
        {/* Header */}
        <div className="border-b border-[#3e3d41] p-[10px]">
          <span className="text-[16px] font-semibold leading-[24px] text-[#fcfcfc]">
            Configurações de identidade
          </span>
        </div>

        {/* Content */}
        <div className="bg-[#0e0d12] flex flex-col gap-[20px] p-[15px] pt-[10px]">
          {/* Campo: Nome do assistente */}
          <div className="flex flex-col gap-[6px] w-full">
            <label className="text-[14px] font-medium leading-[20px] text-[#fcfcfc]">
              Como o(a) assistente deve se apresentar para o cliente?
            </label>
            <input
              type="text"
              value={assistantName}
              onChange={(e) => setAssistantName(e.target.value)}
              placeholder="Ex: Olá, eu sou [Nome do Assistente]"
              className="bg-[#26252a] border border-[#3e3d41] rounded-[8px] px-[14px] py-[10px] h-[40px] w-full text-[14px] font-normal leading-[20px] text-[#fcfcfc] placeholder:text-[#9f9ea0] focus:outline-none focus:border-[#6a5acd] transition-colors"
            />
            <span className="text-[14px] font-normal leading-[20px] text-[#9f9ea0]">
              Este é o nome que seus clientes verão. Pode ser diferente do nome do Agente.
            </span>
          </div>

          {/* Campo: Função do assistente */}
          <div className="flex flex-col gap-[6px] w-full">
            <div className="flex items-center justify-between w-full">
              <label className="text-[14px] font-medium leading-[20px] text-[#fcfcfc] flex-1">
                Qual é a função do assistente?
              </label>
              <button className="p-[2px] rounded-[6px] cursor-pointer hover:bg-[#26252a] transition-colors">
                <img src={iconInfo} alt="Info" className="w-[16px] h-[16px] opacity-60" />
              </button>
            </div>
            <textarea
              value={assistantFunction}
              onChange={(e) => setAssistantFunction(e.target.value)}
              placeholder="Ex: Sou responsável por agendar consultas, tirar dúvidas sobre o nosso serviço e fornecer suporte inicial aos nossos clientes."
              className="bg-[#26252a] border border-[#3e3d41] rounded-[8px] px-[14px] py-[10px] min-h-[128px] w-full text-[14px] font-normal leading-[20px] text-[#fcfcfc] placeholder:text-[#9f9ea0] focus:outline-none focus:border-[#6a5acd] transition-colors resize-none"
            />
            <span className="text-[14px] font-normal leading-[20px] text-[#9f9ea0]">
              Descreva qual é o papel e responsabilidade do assistente na sua empresa.
            </span>
          </div>

          {/* Campo: Idioma */}
          <div className="flex flex-col gap-[6px] w-full">
            <div className="flex items-center justify-between w-full">
              <label className="text-[14px] font-medium leading-[20px] text-[#fcfcfc] flex-1">
                Qual é o idioma do assistente?
              </label>
              <button className="p-[2px] rounded-[6px] cursor-pointer hover:bg-[#26252a] transition-colors">
                <img src={iconInfo} alt="Info" className="w-[16px] h-[16px] opacity-60" />
              </button>
            </div>
            <div className="relative">
              <button
                onClick={() => setIsLanguageDropdownOpen(!isLanguageDropdownOpen)}
                className="bg-[#26252a] border border-[#3e3d41] rounded-[8px] px-[14px] py-[10px] h-[40px] w-full flex items-center justify-between gap-[8px] hover:border-[#6a5acd] transition-colors cursor-pointer"
              >
                <span className="text-[14px] font-normal leading-[20px] text-[#fcfcfc]">
                  {languageOptions.find(opt => opt.value === language)?.label}
                </span>
                <img
                  src={iconChevronDown}
                  alt=""
                  className={`w-[16px] h-[16px] opacity-60 transition-transform ${isLanguageDropdownOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {isLanguageDropdownOpen && (
                <div className="absolute top-full mt-[4px] w-full bg-[#26252a] border border-[#3e3d41] rounded-[8px] overflow-hidden z-10">
                  {languageOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => {
                        setLanguage(option.value);
                        setIsLanguageDropdownOpen(false);
                      }}
                      className="w-full px-[14px] py-[10px] text-left text-[14px] font-normal leading-[20px] text-[#fcfcfc] hover:bg-[#3e3d41] transition-colors cursor-pointer"
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <span className="text-[14px] font-normal leading-[20px] text-[#9f9ea0]">
              Selecione o idioma principal de comunicação do assistente.
            </span>
          </div>
        </div>
      </div>

      {/* Configurações de controle */}
      <div className="bg-[#26252a] border border-[#3e3d41] rounded-[8px] overflow-hidden w-full">
        {/* Header */}
        <div className="border-b border-[#3e3d41] p-[10px]">
          <span className="text-[16px] font-semibold leading-[24px] text-[#fcfcfc]">
            Configurações de controle
          </span>
        </div>

        {/* Content */}
        <div className="bg-[#0e0d12] flex flex-col gap-[20px] p-[15px] pt-[10px]">
          {/* Campo: Atalho para pausar */}
          <div className="flex flex-col gap-[6px] w-full">
            <label className="text-[14px] font-medium leading-[20px] text-[#fcfcfc]">
              Atalho para pausar a automação em uma conversa
            </label>
            <input
              type="text"
              value={pauseShortcut}
              onChange={(e) => setPauseShortcut(e.target.value)}
              placeholder="Ex: #pausar, /stop"
              className="bg-[#26252a] border border-[#3e3d41] rounded-[8px] px-[14px] py-[10px] h-[40px] w-full text-[14px] font-normal leading-[20px] text-[#fcfcfc] placeholder:text-[#9f9ea0] focus:outline-none focus:border-[#6a5acd] transition-colors"
            />
            <span className="text-[14px] font-normal leading-[20px] text-[#9f9ea0]">
              Digite uma palavra-chave para pausar o assistente.
            </span>
          </div>

          {/* Campo: Atalho para retomar */}
          <div className="flex flex-col gap-[6px] w-full">
            <label className="text-[14px] font-medium leading-[20px] text-[#fcfcfc]">
              Atalho para retomar a automação em uma conversa
            </label>
            <input
              type="text"
              value={resumeShortcut}
              onChange={(e) => setResumeShortcut(e.target.value)}
              placeholder="Ex: #continuar, /start"
              className="bg-[#26252a] border border-[#3e3d41] rounded-[8px] px-[14px] py-[10px] h-[40px] w-full text-[14px] font-normal leading-[20px] text-[#fcfcfc] placeholder:text-[#9f9ea0] focus:outline-none focus:border-[#6a5acd] transition-colors"
            />
            <span className="text-[14px] font-normal leading-[20px] text-[#9f9ea0]">
              Digite uma palavra-chave para retomar o assistente.
            </span>
          </div>

          {/* Campo: Tempo de resposta */}
          <div className="flex flex-col gap-[6px] w-full">
            <label className="text-[14px] font-medium leading-[20px] text-[#fcfcfc]">
              Quanto tempo devo aguardar para responder?
            </label>
            <div className="relative">
              <button
                onClick={() => setIsDelayDropdownOpen(!isDelayDropdownOpen)}
                className="bg-[#26252a] border border-[#3e3d41] rounded-[8px] px-[14px] py-[10px] h-[40px] w-full flex items-center justify-between gap-[8px] hover:border-[#6a5acd] transition-colors cursor-pointer"
              >
                <span className="text-[16px] font-normal leading-[24px] text-[#fcfcfc]">
                  {delayOptions.find(opt => opt.value === responseDelay)?.label}
                </span>
                <img
                  src={iconChevronDown}
                  alt=""
                  className={`w-[16px] h-[16px] opacity-60 transition-transform ${isDelayDropdownOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {isDelayDropdownOpen && (
                <div className="absolute top-full mt-[4px] w-full bg-[#26252a] border border-[#3e3d41] rounded-[8px] overflow-hidden z-10">
                  {delayOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => {
                        setResponseDelay(option.value);
                        setIsDelayDropdownOpen(false);
                      }}
                      className="w-full px-[14px] py-[10px] text-left text-[14px] font-normal leading-[20px] text-[#fcfcfc] hover:bg-[#3e3d41] transition-colors cursor-pointer"
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <span className="text-[14px] font-normal leading-[20px] text-[#9f9ea0]">
              Defina um delay em segundos antes do assistente enviar a resposta. Isso simula digitação natural.
            </span>
          </div>
        </div>
      </div>

      {/* Botão Salvar */}
      <div className="flex justify-end">
        <button
          onClick={handleSave}
          className="bg-[#6a5acd] rounded-[8px] px-[18px] py-[10px] text-[16px] font-semibold leading-[24px] text-[#fcfcfc] hover:bg-[#7a6add] transition-colors cursor-pointer"
        >
          Salvar alterações
        </button>
      </div>
    </div>
  );
};

export default ServiceGeneralInfo;
