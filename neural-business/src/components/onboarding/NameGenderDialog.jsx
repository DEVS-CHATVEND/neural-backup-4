import { useState } from 'react';
import iconRepeat from '../../assets/icons/repeat.svg';
import iconArrow from '../../assets/icons/arrow.svg';
import iconChevronDown from '../../assets/icons/chevron-down.svg';
import iconMicrophone from '../../assets/icons/microphone2.svg';

export const NameGenderDialog = ({
  onBack,
  onRepeat,
  onNext,
  onGenderChange,
}) => {
  const [agentName, setAgentName] = useState('');
  const [gender, setGender] = useState('Feminino');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isRecording, setIsRecording] = useState(false);

  const genderOptions = ['Feminino', 'Masculino'];

  const handleGenderSelect = (option) => {
    setGender(option);
    setIsDropdownOpen(false);
    if (onGenderChange) {
      onGenderChange(option);
    }
  };

  const handleNext = () => {
    if (onNext) {
      onNext({ agentName, gender });
    }
  };

  return (
    <div
      className="relative rounded-[20px] p-[16px] min-w-[514px] w-[514px] min-h-[240px] flex flex-col gap-[16px]"
      style={{
        background: '#0e0d12',
        border: '1px solid transparent',
        backgroundImage: 'linear-gradient(#0e0d12, #0e0d12), linear-gradient(165deg, var(--color-primary-500) 0%, var(--color-neutral-900) 100%)',
        backgroundOrigin: 'border-box',
        backgroundClip: 'padding-box, border-box',
      }}
    >
      {/* Header Text */}
      <div className="flex flex-col gap-[6px] text-[#fcfcfc] w-full">
        <h2 className="typography-text-md-semibold leading-[24px]">
          Antes de tudo… como você quer me chamar? 😊
        </h2>
        <p className="typography-text-md-regular leading-[24px] text-[#fcfcfc]">
          Este nome não vai interferir em nenhuma das minhas funções, será apenas o nome que você vai escolher para a nossa relação.
        </p>
      </div>

      {/* Name Input Field */}
      <div className="flex flex-col gap-[4px] w-full">
        <div className="flex gap-[6px] items-center w-full">
          <input
            type="text"
            value={agentName}
            onChange={(e) => setAgentName(e.target.value.slice(0, 30))}
            placeholder="Digite um nome para o seu agente…"
            className="bg-[#26252a] border border-[#3e3d41] rounded-[8px] px-[12px] h-[32px] flex-1 text-[#fcfcfc] typography-text-xs-regular leading-[16px] placeholder:text-[#9f9ea0] focus:outline-none focus:border-[#6a5acd] transition-colors"
            maxLength={30}
          />

          {/* Audio Recording Button */}
          <div
            className={`relative rounded-full p-[2px] ${isRecording ? 'animate-spin-slow' : ''}`}
            style={isRecording ? {
              background: 'linear-gradient(90deg, #ff0000, #ff7f00, #ffff00, #00ff00, #0000ff, #4b0082, #9400d3, #ff0000)',
              backgroundSize: '400% 400%',
              animation: 'rgbRotate 2s linear infinite',
            } : {}}
          >
            <style>
              {`
                @keyframes rgbRotate {
                  0% { background-position: 0% 50%; }
                  100% { background-position: 400% 50%; }
                }
              `}
            </style>
            <button
              onClick={() => setIsRecording(!isRecording)}
              className={`bg-[#26252a] rounded-full w-[32px] h-[32px] flex items-center justify-center hover:bg-[#0e0d12] hover:scale-105 transition-all cursor-pointer ${!isRecording ? 'border border-[#3e3d41]' : ''}`}
              aria-label="Audio recording"
            >
              <img src={iconMicrophone} alt="" className="w-[20px] h-[20px]" />
            </button>
          </div>
        </div>
        <p className="typography-text-xxs-regular leading-[14px] text-[#9f9ea0]">
          máximo de 30 caracters
        </p>
      </div>

      {/* Gender Dropdown */}
      <div className="flex flex-col gap-[4px] w-full">
        <div className="flex items-center justify-between w-full">
          <p className="typography-text-xs-medium leading-[16px] text-[#fcfcfc]">
            Gênero
          </p>
        </div>

        <div className="relative">
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="bg-[#26252a] border border-[#3e3d41] rounded-[8px] px-[12px] py-[8px] h-[36px] w-full flex items-center justify-between gap-[8px] hover:border-[#6a5acd] transition-colors cursor-pointer"
          >
            <span className="typography-text-xs-regular leading-[16px] text-[#fcfcfc]">
              {gender}
            </span>
            <img
              src={iconChevronDown}
              alt=""
              className={`w-[12px] h-[7px] transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`}
            />
          </button>

          {/* Dropdown Menu */}
          {isDropdownOpen && (
            <div className="absolute top-full mt-[4px] w-full bg-[#26252a] border border-[#3e3d41] rounded-[8px] overflow-hidden z-10">
              {genderOptions.map((option) => (
                <button
                  key={option}
                  onClick={() => handleGenderSelect(option)}
                  className="w-full px-[12px] py-[8px] text-left typography-text-xs-regular leading-[16px] text-[#fcfcfc] hover:bg-[#3e3d41] transition-colors cursor-pointer"
                >
                  {option}
                </button>
              ))}
            </div>
          )}
        </div>

        <p className="typography-text-xxs-regular leading-[14px] text-[#9f9ea0]">
          Você pode alterar depois nas configurações em <span className="font-bold">Meu agente</span>
        </p>
      </div>

      {/* Bottom Actions */}
      <div className="flex items-center justify-between w-full">
        {/* Back Button */}
        <button
          type="button"
          onClick={onBack}
          className="bg-[#0e0d12] border border-[#3e3d41] rounded-[8px] px-[12px] py-[8px] hover:border-[#6a5acd] transition-colors cursor-pointer"
        >
          <span className="typography-text-md-semibold leading-[24px] text-[#fcfcfc]">
            Voltar
          </span>
        </button>

        {/* Right Actions */}
        <div className="flex items-center gap-[8px]">
          {/* Repeat Button */}
          <button
            type="button"
            onClick={onRepeat}
            className="bg-[#0e0d12] rounded-[8px] px-[12px] py-[8px] flex items-center gap-[8px] hover:bg-[#26252a] transition-colors cursor-pointer"
          >
            <img src={iconRepeat} alt="" className="w-[15px] h-[13px]" />
            <span className="typography-text-md-semibold leading-[24px] text-[#fcfcfc]">
              Repetir
            </span>
          </button>

          {/* Next Button */}
          <button
            type="button"
            onClick={handleNext}
            className="bg-[#6a5acd] rounded-[8px] px-[12px] py-[8px] flex items-center gap-[8px] hover:bg-[#7a6add] transition-colors cursor-pointer"
          >
            <span className="typography-text-md-semibold leading-[24px] text-[#fcfcfc]">
              Avançar
            </span>
            <img src={iconArrow} alt="" className="w-[15px] h-[13px]" />
          </button>
        </div>
      </div>
    </div>
  );
};
