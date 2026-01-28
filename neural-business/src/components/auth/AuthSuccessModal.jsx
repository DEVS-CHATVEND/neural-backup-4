import { createPortal } from 'react-dom';

export const AuthSuccessModal = ({ isOpen, onClose, user }) => {
  if (!isOpen) return null;

  const modalContent = (
    <div
      style={{
        position: 'fixed',
        top: '0px',
        left: '0px',
        width: '100vw',
        height: '100vh',
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 99999,
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: `linear-gradient(#0e0d12, #0e0d12) padding-box,
                       linear-gradient(135deg, var(--color-success-500) 0%, var(--color-neutral-900) 100%) border-box`,
          border: '2px solid transparent',
        }}
        className="rounded-[20px] p-[40px] flex flex-col gap-[15px] items-center justify-center max-w-[400px]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Success Icon */}
        <div className="bg-[rgba(5,96,58,0.16)] rounded-full w-[79px] h-[79px] flex items-center justify-center">
          <div className="bg-[rgba(5,79,49,0.2)] rounded-full w-[56px] h-[56px] flex items-center justify-center">
            <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M25 8.75L11.25 22.5L5 16.25" stroke="#12B76A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>

        {/* Content Text */}
        <div className="flex flex-col items-center text-center w-full gap-[8px]">
          <span className="typography-text-xl-semibold text-[#fcfcfc]">
            Login realizado!
          </span>
          <span className="typography-text-sm-regular text-[#9f9ea0]">
            Você está logado com sucesso.
          </span>
          {user && (
            <div className="mt-[10px] bg-[#1a191e] rounded-[8px] p-[12px] w-full">
              {user.name && (
                <div className="mb-[8px]">
                  <span className="typography-text-xs-regular text-[#6b6a6d] block mb-[2px]">
                    Nome:
                  </span>
                  <span className="typography-text-sm-medium text-[#fcfcfc]">
                    {user.name}
                  </span>
                </div>
              )}
              {user.email && (
                <div>
                  <span className="typography-text-xs-regular text-[#6b6a6d] block mb-[2px]">
                    Email:
                  </span>
                  <span className="typography-text-sm-medium text-[#fcfcfc] break-all">
                    {user.email}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="bg-[#26252a] border border-[#3e3d41] rounded-[8px] px-[16px] py-[10px] cursor-pointer hover:bg-[#3e3d41] transition-colors typography-text-sm-semibold text-[#fcfcfc] mt-[5px]"
        >
          Fechar
        </button>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

export default AuthSuccessModal;
