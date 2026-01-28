import { useState } from 'react';
import iconChevronDown from '../../assets/icons/chevron-down.svg';
import iconInfo from '../../assets/icons/info.svg';

const audioFrequencyOptions = [
  { value: '100', label: '100% dos áudios recebidos' },
  { value: '75', label: '75% dos áudios recebidos' },
  { value: '50', label: '50% dos áudios recebidos' },
  { value: '25', label: '25% dos áudios recebidos' },
];

export const ServiceAudioResponse = ({ onSave }) => {
  const [isAudioEnabled, setIsAudioEnabled] = useState(false);
  const [voiceCharacteristics, setVoiceCharacteristics] = useState('');
  const [audioFrequency, setAudioFrequency] = useState('100');
  const [responseMode, setResponseMode] = useState('audio_only');
  const [audioFile, setAudioFile] = useState(null);

  const [isFrequencyDropdownOpen, setIsFrequencyDropdownOpen] = useState(false);

  const handleSave = () => {
    if (onSave) {
      onSave({
        isAudioEnabled,
        voiceCharacteristics,
        audioFrequency,
        responseMode,
        audioFile,
      });
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const validTypes = ['audio/ogg', 'audio/mpeg', 'audio/mp3'];
      if (validTypes.includes(file.type) || file.name.endsWith('.ogg') || file.name.endsWith('.mp3')) {
        setAudioFile(file);
      }
    }
  };

  return (
    <div className="flex flex-col gap-[15px] w-full">
      {/* Configurações de resposta em áudio */}
      <div className="bg-[#26252a] border border-[#3e3d41] rounded-[8px] overflow-hidden w-full">
        {/* Header */}
        <div className="border-b border-[#3e3d41] p-[10px]">
          <span className="text-[16px] font-semibold leading-[24px] text-[#fcfcfc]">
            Configurações de resposta em áudio
          </span>
        </div>

        {/* Content */}
        <div className="bg-[#0e0d12] flex flex-col gap-[20px] p-[15px] pt-[10px]">
          {/* Toggle: Ativar resposta em áudio */}
          <div className="bg-[rgba(38,37,42,0.4)] rounded-[8px] p-[10px] flex items-center justify-between w-full">
            <div className="flex flex-col">
              <span className="text-[16px] font-semibold leading-[24px] text-[#fcfcfc]">
                Ativar resposta em áudio?
              </span>
              <span className="text-[14px] font-normal leading-[20px] text-[#9f9ea0]">
                Ao ativar, o seu assistente irá responder com áudio clonado.
              </span>
            </div>
            <button
              onClick={() => setIsAudioEnabled(!isAudioEnabled)}
              className={`w-[44px] h-[24px] rounded-[12px] p-[2px] cursor-pointer transition-colors ${
                isAudioEnabled ? 'bg-[#6a5acd]' : 'bg-[#26252a] border border-[#565659]'
              }`}
            >
              <div
                className={`w-[20px] h-[20px] rounded-full bg-white transition-transform ${
                  isAudioEnabled ? 'translate-x-[20px]' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Campo: Características da voz */}
          <div className="flex flex-col gap-[6px] w-full">
            <div className="flex items-center justify-between w-full">
              <label className="text-[14px] font-medium leading-[20px] text-[#fcfcfc] flex-1">
                Características da voz
              </label>
              <button className="p-[2px] rounded-[6px] cursor-pointer hover:bg-[#26252a] transition-colors">
                <img src={iconInfo} alt="Info" className="w-[16px] h-[16px] opacity-60" />
              </button>
            </div>
            <textarea
              value={voiceCharacteristics}
              onChange={(e) => setVoiceCharacteristics(e.target.value)}
              placeholder="Ex: Voz persuasiva e envolvente, cativando clientes com entusiasmo e charme convincente."
              className="bg-[#26252a] border border-[#3e3d41] rounded-[8px] px-[14px] py-[10px] min-h-[128px] w-full text-[14px] font-normal leading-[20px] text-[#fcfcfc] placeholder:text-[#9f9ea0] focus:outline-none focus:border-[#6a5acd] transition-colors resize-none"
            />
            <span className="text-[14px] font-normal leading-[20px] text-[#9f9ea0]">
              Descreva as características da voz que você quer clonar. Seja específico sobre tom, ritmo e estilo.
            </span>
          </div>

          {/* Campo: Quando responder em áudio */}
          <div className="flex flex-col gap-[6px] w-full">
            <label className="text-[14px] font-medium leading-[20px] text-[#fcfcfc]">
              Quando devo responder em áudio?
            </label>
            <div className="relative">
              <button
                onClick={() => setIsFrequencyDropdownOpen(!isFrequencyDropdownOpen)}
                className="bg-[#26252a] border border-[#3e3d41] rounded-[8px] px-[14px] py-[10px] h-[40px] w-full flex items-center justify-between gap-[8px] hover:border-[#6a5acd] transition-colors cursor-pointer"
              >
                <span className="text-[16px] font-normal leading-[24px] text-[#fcfcfc]">
                  {audioFrequencyOptions.find(opt => opt.value === audioFrequency)?.label}
                </span>
                <img
                  src={iconChevronDown}
                  alt=""
                  className={`w-[16px] h-[16px] opacity-60 transition-transform ${isFrequencyDropdownOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {isFrequencyDropdownOpen && (
                <div className="absolute top-full mt-[4px] w-full bg-[#26252a] border border-[#3e3d41] rounded-[8px] overflow-hidden z-10">
                  {audioFrequencyOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => {
                        setAudioFrequency(option.value);
                        setIsFrequencyDropdownOpen(false);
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
              Defina a frequência com que o assistente deve responder em áudio
            </span>
          </div>

          {/* Campo: Modo de resposta */}
          <div className="flex flex-col gap-[6px] w-full">
            <label className="text-[14px] font-medium leading-[20px] text-[#fcfcfc]">
              Devo responder somente em áudio?
            </label>
            <div className="flex flex-col gap-[10px]">
              {/* Opção 1: Somente áudio */}
              <button
                onClick={() => setResponseMode('audio_only')}
                className="bg-[rgba(38,37,42,0.4)] rounded-[8px] p-[10px] flex gap-[12px] items-start w-full text-left cursor-pointer"
              >
                <div className="pt-[2px]">
                  <div className={`w-[20px] h-[20px] rounded-full border ${
                    responseMode === 'audio_only'
                      ? 'border-[#6a5acd] bg-[#26252a]'
                      : 'border-[#3e3d41] bg-[#26252a]'
                  } flex items-center justify-center`}>
                    {responseMode === 'audio_only' && (
                      <div className="w-[8px] h-[8px] rounded-full bg-[#6a5acd]" />
                    )}
                  </div>
                </div>
                <div className="flex flex-col gap-[2px]">
                  <span className="text-[14px] font-normal leading-[20px] text-[#fcfcfc]">
                    Responder somente com áudio.
                  </span>
                  <span className="text-[14px] font-normal leading-[20px] text-[#9f9ea0]">
                    Envie apenas o arquivo de áudio para o cliente.
                  </span>
                </div>
              </button>

              {/* Opção 2: Áudio + texto */}
              <button
                onClick={() => setResponseMode('audio_and_text')}
                className="bg-[rgba(38,37,42,0.4)] rounded-[8px] p-[10px] flex gap-[12px] items-start w-full text-left cursor-pointer"
              >
                <div className="pt-[2px]">
                  <div className={`w-[20px] h-[20px] rounded-full border ${
                    responseMode === 'audio_and_text'
                      ? 'border-[#6a5acd] bg-[#26252a]'
                      : 'border-[#3e3d41] bg-[#26252a]'
                  } flex items-center justify-center`}>
                    {responseMode === 'audio_and_text' && (
                      <div className="w-[8px] h-[8px] rounded-full bg-[#6a5acd]" />
                    )}
                  </div>
                </div>
                <div className="flex flex-col gap-[2px]">
                  <span className="text-[14px] font-normal leading-[20px] text-[#fcfcfc]">
                    Enviar também o texto.
                  </span>
                  <span className="text-[14px] font-normal leading-[20px] text-[#9f9ea0]">
                    Envie o áudio acompanhado da transcrição em texto.
                  </span>
                </div>
              </button>
            </div>
          </div>

          {/* Campo: Upload de áudio */}
          <div className="flex flex-col gap-[10px] w-full">
            <div className="flex flex-col">
              <label className="text-[14px] font-medium leading-[20px] text-[#fcfcfc]">
                Arquivo de áudio (.ogg ou .mp3)
              </label>
              <span className="text-[14px] font-normal leading-[20px] text-[#9f9ea0]">
                Faça o upload de um áudio que realizar a clonagem de voz. Isso irá permitir que eu responda os áudios com base na clonagem.
              </span>
            </div>

            {/* Dicas */}
            <div className="bg-[rgba(25,65,133,0.2)] rounded-[8px] p-[10px] flex flex-col gap-[10px]">
              <span className="text-[14px] font-medium leading-[20px] text-[#fcfcfc]">
                Dicas para uma clonagem de melhor qualidade:
              </span>
              <div className="flex gap-[8px] items-center">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M13.3337 4L6.00033 11.3333L2.66699 8" stroke="#2E90FA" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span className="text-[14px] font-normal leading-[20px] text-[#fcfcfc]">
                  O áudio deve ter de 1 a 3min de duração.
                </span>
              </div>
              <div className="flex gap-[8px] items-center">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M13.3337 4L6.00033 11.3333L2.66699 8" stroke="#2E90FA" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span className="text-[14px] font-normal leading-[20px] text-[#fcfcfc]">
                  O áudio deve ser gravado em local silencioso, sem ruídos.
                </span>
              </div>
              <div className="flex gap-[8px] items-start">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0 mt-[2px]">
                  <path d="M13.3337 4L6.00033 11.3333L2.66699 8" stroke="#2E90FA" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span className="text-[14px] font-normal leading-[20px] text-[#fcfcfc]">
                  Tenha em mente que a clonagem tentará imitar a voz gravada, então a entonação, velocidade da fala e até ruídos de respiração interferem na qualidade.
                </span>
              </div>
            </div>

            {/* Upload area */}
            <label className="bg-[#0e0d12] border border-dashed border-[#6e6e71] rounded-[16px] p-[20px] flex flex-col gap-[10px] items-center justify-center cursor-pointer hover:border-[#6a5acd] transition-colors">
              <input
                type="file"
                accept=".ogg,.mp3,audio/ogg,audio/mpeg"
                onChange={handleFileUpload}
                className="hidden"
              />
              {/* Upload icon */}
              <svg width="39" height="32" viewBox="0 0 39 32" fill="none">
                <path d="M20.5 4V22M20.5 4L14.5 10M20.5 4L26.5 10" stroke="#6e6e71" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M4.5 22V26C4.5 27.1046 5.39543 28 6.5 28H34.5C35.6046 28 36.5 27.1046 36.5 26V22" stroke="#6e6e71" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <div className="flex flex-col items-center text-center">
                <span className="text-[16px] font-medium leading-[24px] text-[#fcfcfc]">
                  {audioFile ? audioFile.name : 'Upload de arquivos'}
                </span>
                <span className="text-[14px] font-normal leading-[20px] text-[#6e6e71]">
                  JPEG, PNG, PDF, e MP4 máximo 50MB
                </span>
              </div>
            </label>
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

export default ServiceAudioResponse;
