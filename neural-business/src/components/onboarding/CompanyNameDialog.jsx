import { useState } from 'react';
import iconRepeat from '../../assets/icons/repeat.svg';

// Info icon component (SVG inline)
const InfoIcon = () => (
  <svg width="100%" height="100%" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M11 13.25C11 13.4478 10.9414 13.6411 10.8315 13.8056C10.7216 13.97 10.5654 14.0982 10.3827 14.1739C10.2 14.2496 9.99889 14.2694 9.80491 14.2308C9.61093 14.1922 9.43275 14.097 9.2929 13.9571C9.15304 13.8173 9.0578 13.6391 9.01922 13.4451C8.98063 13.2511 9.00044 13.05 9.07612 12.8673C9.15181 12.6846 9.27998 12.5284 9.44443 12.4185C9.60888 12.3086 9.80222 12.25 10 12.25C10.2652 12.25 10.5196 12.3554 10.7071 12.5429C10.8946 12.7304 11 12.9848 11 13.25ZM16.75 10C16.75 11.335 16.3541 12.6401 15.6124 13.7501C14.8707 14.8601 13.8165 15.7253 12.5831 16.2362C11.3497 16.7471 9.99252 16.8808 8.68314 16.6203C7.37377 16.3598 6.17104 15.717 5.22703 14.773C4.28303 13.829 3.64015 12.6262 3.3797 11.3169C3.11925 10.0075 3.25292 8.65029 3.76382 7.41689C4.27471 6.18349 5.13987 5.12928 6.2499 4.38758C7.35994 3.64588 8.66498 3.25 10 3.25C11.7896 3.25199 13.5053 3.96378 14.7708 5.22922C16.0362 6.49466 16.748 8.2104 16.75 10ZM15.25 10C15.25 8.96165 14.9421 7.94661 14.3652 7.08326C13.7883 6.2199 12.9684 5.54699 12.0091 5.14963C11.0498 4.75227 9.99418 4.6483 8.97578 4.85088C7.95738 5.05345 7.02192 5.55346 6.28769 6.28769C5.55347 7.02191 5.05345 7.95738 4.85088 8.97578C4.64831 9.99418 4.75228 11.0498 5.14964 12.0091C5.547 12.9684 6.2199 13.7883 7.08326 14.3652C7.94662 14.9421 8.96165 15.25 10 15.25C11.3919 15.2485 12.7264 14.6949 13.7107 13.7107C14.6949 12.7264 15.2485 11.3919 15.25 10ZM10 6C8.48375 6 7.25 7.12125 7.25 8.5V8.75C7.25 8.94891 7.32902 9.13968 7.46967 9.28033C7.61032 9.42098 7.80109 9.5 8 9.5C8.19892 9.5 8.38968 9.42098 8.53033 9.28033C8.67099 9.13968 8.75 8.94891 8.75 8.75V8.5C8.75 7.94875 9.3125 7.5 10 7.5C10.6875 7.5 11.25 7.94875 11.25 8.5C11.25 9.05125 10.6875 9.5 10 9.5C9.80109 9.5 9.61032 9.57902 9.46967 9.71967C9.32902 9.86032 9.25 10.0511 9.25 10.25V10.75C9.24956 10.9353 9.31772 11.1142 9.44135 11.2522C9.56498 11.3902 9.73533 11.4776 9.91956 11.4975C10.1038 11.5174 10.2888 11.4683 10.4391 11.3599C10.5893 11.2514 10.694 11.0911 10.7331 10.91C11.8944 10.6175 12.75 9.64813 12.75 8.5C12.75 7.12125 11.5163 6 10 6Z" fill="#9F9EA0"/>
  </svg>
);

export const CompanyNameDialog = ({
  agentName = "Sofia",
  companyName = "Neural Business",
  onBack,
  onRepeat,
  onKeepName,
  onChangeName,
}) => {
  const [showInput, setShowInput] = useState(false);
  const [newCompanyName, setNewCompanyName] = useState(companyName);

  const handleKeepName = () => {
    if (onKeepName) {
      onKeepName(companyName);
    }
  };

  const handleChangeNameClick = () => {
    setShowInput(true);
  };

  const handleCancelEdit = () => {
    setShowInput(false);
    setNewCompanyName(companyName);
  };

  const handleConfirmChange = () => {
    if (onChangeName && newCompanyName.trim()) {
      onChangeName(newCompanyName.trim());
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
        {!showInput ? (
          <>
            <h2 className="typography-text-md-semibold leading-[24px]">
              Uau, que nome incrível! 💛
            </h2>
            <div className="typography-text-md-regular leading-[24px]">
              <p className="mb-[12px]">
                A partir de agora, pode me chamar de <span className="font-bold">{agentName}</span>.
              </p>
              <p>
                Já vi que vou trabalhar na empresa <span className="font-bold">{companyName}</span>, certo?
                <br />
                Quer manter esse nome mesmo ou por acaso você quer alterar?
              </p>
            </div>
          </>
        ) : (
          <>
            <h2 className="typography-text-md-semibold leading-[24px]">
              Informe o nome da sua empresa…
            </h2>
            <p className="typography-text-md-regular leading-[24px]">
              Esse nome será usado para personalizar todo o ambiente da sua empresa.
            </p>
          </>
        )}
      </div>

      {/* Input field (shown when user wants to change name) */}
      {showInput && (
        <div className="flex flex-col gap-[4px] w-full">
          <p className="typography-text-xs-medium leading-[16px] text-[#fcfcfc]">
            Nome da empresa
          </p>
          <div className="flex gap-[6px] items-center">
            <div className="relative flex-1">
              <input
                type="text"
                value={newCompanyName}
                onChange={(e) => setNewCompanyName(e.target.value)}
                placeholder="Digite o nome da empresa..."
                className="bg-[#26252a] border border-[#3e3d41] rounded-[8px] pl-[12px] pr-[28px] py-[8px] h-[36px] w-full text-[#fcfcfc] typography-text-xs-regular leading-[16px] placeholder:text-[#9f9ea0] focus:outline-none focus:border-[#6a5acd] transition-colors"
                autoFocus
              />

              {/* Info tooltip icon inside input - right side */}
              <div className="absolute right-[4px] top-1/2 -translate-y-1/2 pointer-events-none">
                <div className="w-[20px] h-[20px]">
                  <InfoIcon />
                </div>
              </div>
            </div>

            {/* Audio Recording Button outside */}
            <button
              className="w-[32px] h-[32px] flex items-center justify-center hover:opacity-80 transition-opacity cursor-pointer shrink-0"
              aria-label="Audio recording"
            >
              <svg width="32" height="32" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 0.5C30.7696 0.5 39.5 9.23045 39.5 20C39.5 30.7696 30.7696 39.5 20 39.5C9.23045 39.5 0.5 30.7696 0.5 20C0.5 9.23045 9.23045 0.5 20 0.5Z" fill="#26252A"/>
                <path d="M20 0.5C30.7696 0.5 39.5 9.23045 39.5 20C39.5 30.7696 30.7696 39.5 20 39.5C9.23045 39.5 0.5 30.7696 0.5 20C0.5 9.23045 9.23045 0.5 20 0.5Z" stroke="#3E3D41"/>
                <path d="M20 24.0625C21.0771 24.0613 22.1097 23.6328 22.8713 22.8713C23.6328 22.1097 24.0613 21.0771 24.0625 20V15C24.0625 13.9226 23.6345 12.8892 22.8726 12.1274C22.1108 11.3655 21.0774 10.9375 20 10.9375C18.9226 10.9375 17.8892 11.3655 17.1274 12.1274C16.3655 12.8892 15.9375 13.9226 15.9375 15V20C15.9387 21.0771 16.3672 22.1097 17.1287 22.8713C17.8903 23.6328 18.9229 24.0613 20 24.0625ZM17.8125 15C17.8125 14.4198 18.043 13.8634 18.4532 13.4532C18.8634 13.043 19.4198 12.8125 20 12.8125C20.5802 12.8125 21.1366 13.043 21.5468 13.4532C21.957 13.8634 22.1875 14.4198 22.1875 15V20C22.1875 20.5802 21.957 21.1366 21.5468 21.5468C21.1366 21.957 20.5802 22.1875 20 22.1875C19.4198 22.1875 18.8634 21.957 18.4532 21.5468C18.043 21.1366 17.8125 20.5802 17.8125 20V15ZM20.9375 27.1266V28.75C20.9375 28.9986 20.8387 29.2371 20.6629 29.4129C20.4871 29.5887 20.2486 29.6875 20 29.6875C19.7514 29.6875 19.5129 29.5887 19.3371 29.4129C19.1613 29.2371 19.0625 28.9986 19.0625 28.75V27.1266C17.3344 26.8969 15.7484 26.0479 14.5989 24.7372C13.4495 23.4266 12.8147 21.7433 12.8125 20C12.8125 19.7514 12.9113 19.5129 13.0871 19.3371C13.2629 19.1613 13.5014 19.0625 13.75 19.0625C13.9986 19.0625 14.2371 19.1613 14.4129 19.3371C14.5887 19.5129 14.6875 19.7514 14.6875 20C14.6875 21.409 15.2472 22.7602 16.2435 23.7565C17.2398 24.7528 18.591 25.3125 20 25.3125C21.409 25.3125 22.7602 24.7528 23.7565 23.7565C24.7528 22.7602 25.3125 21.409 25.3125 20C25.3125 19.7514 25.4113 19.5129 25.5871 19.3371C25.7629 19.1613 26.0014 19.0625 26.25 19.0625C26.4986 19.0625 26.7371 19.1613 26.9129 19.3371C27.0887 19.5129 27.1875 19.7514 27.1875 20C27.1853 21.7433 26.5505 23.4266 25.4011 24.7372C24.2516 26.0479 22.6656 26.8969 20.9375 27.1266Z" fill="#FCFCFC"/>
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      {!showInput && (
        <div className="flex gap-[8px] items-start flex-wrap">
          <button
            type="button"
            onClick={handleKeepName}
            className="bg-[#26252a] border border-[#3e3d41] rounded-[8px] px-[12px] py-[8px] hover:border-[#6a5acd] transition-colors cursor-pointer"
          >
            <span className="typography-text-md-semibold leading-[24px] text-[#fcfcfc]">
              Sim, quero manter 👍
            </span>
          </button>
          <button
            type="button"
            onClick={handleChangeNameClick}
            className="bg-[#0e0d12] border border-[#3e3d41] rounded-[8px] px-[12px] py-[8px] hover:border-[#6a5acd] transition-colors cursor-pointer"
          >
            <span className="typography-text-md-semibold leading-[24px] text-[#fcfcfc]">
              Quero alterar ✏️
            </span>
          </button>
        </div>
      )}

      {/* Bottom Actions */}
      <div className="flex items-center justify-between w-full mt-auto">
        {/* Back/Cancel Button */}
        <button
          type="button"
          onClick={showInput ? handleCancelEdit : onBack}
          className="bg-[#0e0d12] border border-[#3e3d41] rounded-[8px] px-[12px] py-[8px] hover:border-[#6a5acd] transition-colors cursor-pointer"
        >
          <span className="typography-text-md-semibold leading-[24px] text-[#fcfcfc]">
            {showInput ? 'Cancelar' : 'Voltar'}
          </span>
        </button>

        {/* Right Actions */}
        <div className="flex items-center gap-[8px]">
          {/* Repeat Button */}
          <button
            type="button"
            onClick={onRepeat}
            className="bg-[#0e0d12] rounded-[8px] px-[12px] py-[8px] flex items-center gap-[6px] hover:bg-[#26252a] transition-colors cursor-pointer"
          >
            <img src={iconRepeat} alt="" className="w-[15px] h-[13px]" />
            <span className="typography-text-md-semibold leading-[24px] text-[#fcfcfc]">
              Repetir
            </span>
          </button>

          {/* Confirm Button (only shown in edit mode) */}
          {showInput && (
            <button
              type="button"
              onClick={handleConfirmChange}
              className="bg-[#6a5acd] rounded-[8px] px-[12px] py-[8px] hover:bg-[#7a6add] transition-colors cursor-pointer"
            >
              <span className="typography-text-md-semibold leading-[24px] text-[#fcfcfc]">
                Confirmar nome
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
