import { useState, useRef, useEffect } from 'react';
import logoAvatar from '../../assets/icons/avatar.svg';
import iconOnline from '../../assets/icons/online.svg';
import iconOffline from '../../assets/icons/offline.svg';
import iconUserAccount from '../../assets/icons/user-account.svg';
import iconHelp from '../../assets/icons/help.svg';
import iconSignature from '../../assets/icons/signature.svg';
import iconNeuralFlix from '../../assets/icons/neural-flix.svg';
import iconLogout from '../../assets/icons/logout.svg';
import iconTomada from '../../assets/icons/tomada.svg';
import { SubscriptionModal } from './SubscriptionModal';
import { WhatsAppConnectionModal } from './WhatsAppConnectionModal';
import { DisconnectWhatsAppModal } from './DisconnectWhatsAppModal';

export const UserProfile = ({
  userName = "Nome do Usuário",
  userEmail = "exemploemail@gmail.com",
  phoneNumber = "557399999999",
  isOnline = true,
  size = 'default',
  gender = 'Feminino',
  onHelp,
  onNeuralFlix,
  onLogout,
  isOpen: externalIsOpen,
  onToggle,
}) => {
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const isOpen = externalIsOpen !== undefined ? externalIsOpen : internalIsOpen;
  const [isSubscriptionModalOpen, setIsSubscriptionModalOpen] = useState(false);
  const [subscriptionInitialTab, setSubscriptionInitialTab] = useState('subscription');
  const [isConnectionModalOpen, setIsConnectionModalOpen] = useState(false);
  const [isDisconnectModalOpen, setIsDisconnectModalOpen] = useState(false);
  const dropdownRef = useRef(null);
  const isSmall = size === 'small';

  useEffect(() => {
    const handleClickOutside = (event) => {
      // Não fechar se clicar em elementos do modal de desconexão
      if (event.target.closest('[data-disconnect-modal]')) {
        return;
      }
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        if (onToggle) {
          onToggle(false);
        } else {
          setInternalIsOpen(false);
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onToggle]);

  const handleToggle = () => {
    if (onToggle) {
      onToggle(!isOpen);
    } else {
      setInternalIsOpen(!internalIsOpen);
    }
  };

  const menuItemClass = `
    flex items-center gap-[15px] px-[15px] py-[12px] rounded-[8px] w-full
    bg-[#0e0d12] cursor-pointer
    transition-all duration-150 ease-out
    hover:bg-[#26252a]
  `;

  return (
    <div ref={dropdownRef} className="relative">
      {/* Main Profile Button */}
      <button
        onClick={handleToggle}
        className={`
          flex items-center bg-[#0e0d12] rounded-[10px] cursor-pointer
          transition-all duration-200 ease-out
          hover:border-[#3e3d41]
          active:scale-[0.98]
          overflow-hidden
          ${isOpen
            ? 'border-2 border-[#3e3d41]'
            : 'border border-[#0e0d12]'
          }
          ${isSmall
            ? 'gap-[12px] p-[8px] w-[130px] h-[36px]'
            : 'gap-[17px] p-[12px] w-[186px] h-[52px]'
          }
        `}
      >
        {/* Avatar Icon */}
        <div className={`shrink-0 ${isSmall ? 'w-[21px] h-[24px]' : 'w-[30px] h-[34px]'}`}>
          <img src={logoAvatar} alt="Avatar" className="w-full h-full" />
        </div>

        {/* User Info */}
        <div className="flex flex-col items-start justify-center overflow-hidden -space-y-[2px]">
          {/* User Name */}
          <p className={`text-[#fcfcfc] text-left whitespace-nowrap overflow-hidden text-ellipsis w-full ${
            isSmall ? 'typography-text-xxs-semibold' : 'typography-text-sm-semibold'
          }`}>
            {userName}
          </p>

          {/* Connection Status */}
          <div className={`flex items-center shrink-0 ${isSmall ? 'gap-[3px]' : 'gap-[5px]'}`}>
            <img
              src={isOnline ? iconOnline : iconOffline}
              alt=""
              className={`shrink-0 ${isSmall ? 'w-[11px] h-[11px]' : 'w-[16px] h-[16px]'}`}
            />
            <span className={`whitespace-nowrap ${
              isSmall ? 'typography-text-xxs-semibold' : 'typography-text-xs-semibold'
            } ${isOnline ? 'text-[#12b76a]' : 'text-[#6e6e71]'}`}>
              {isOnline ? 'Online' : 'Offline'}
            </span>
          </div>
        </div>
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div
          className="absolute top-full right-0 -translate-x-[120px] mt-[4px] z-50 w-[304px] px-px bg-[#0e0d12] border border-[#0e0d12] rounded-[8px] flex flex-col pb-[2px]"
          style={{ animation: 'dropdownOpen 0.2s ease-out forwards' }}
        >
          {/* Profile Header */}
          <div className="flex gap-[10px] px-[10px] py-[8px] border-b border-[#26252a]">
            <div className="w-[24px] h-[28px] shrink-0 flex items-center justify-center">
              <img src={logoAvatar} alt="Avatar" className="w-full h-full" />
            </div>
            <div className="flex flex-col items-start justify-center -space-y-[2px]">
              <p className="text-[#fcfcfc] typography-text-sm-semibold leading-none">{userName}</p>
              <p className="text-[#9f9ea0] typography-text-sm-regular leading-none">{userEmail}</p>
            </div>
          </div>

          {/* My Signature Section */}
          <div className="w-full p-[3px] flex flex-col">
            <div className="bg-[rgba(38,37,42,0.4)] rounded-[8px] px-[12px] py-[10px] flex items-center gap-[5px] hover:bg-[#26252a] transition-colors cursor-pointer">
              <div className="flex gap-[10px] items-center flex-1 min-w-0">
                <img src={iconSignature} alt="" className="w-[20px] h-[20px] shrink-0" />
                <div className="flex flex-col items-start">
                  <p className="text-[#fcfcfc] typography-text-sm-regular leading-[20px]">Minha assinatura</p>
                  <span className="px-[8px] py-[2px] rounded-[6px] border border-[#6a5acd] bg-[rgba(106,90,205,0.1)] text-[#fcfcfc] typography-text-xs-medium leading-[18px]">
                    Recorrente
                  </span>
                </div>
              </div>
              <button
                onClick={() => { setSubscriptionInitialTab('subscription'); setIsSubscriptionModalOpen(true); onToggle ? onToggle(false) : setInternalIsOpen(false); }}
                className="px-[14px] py-[8px] bg-[#26252a] border border-[#3e3d41] rounded-[8px] text-[#fcfcfc] typography-text-sm-semibold cursor-pointer hover:bg-[#3e3d41] transition-colors shrink-0"
              >
                Gerenciar
              </button>
            </div>
          </div>

          {/* Navigation Links - Section 1 */}
          <div className="flex flex-col gap-[2px] p-[3px] border-t border-b border-[#26252a]">
            <button onClick={() => { setSubscriptionInitialTab('my-account'); setIsSubscriptionModalOpen(true); onToggle ? onToggle(false) : setInternalIsOpen(false); }} className={menuItemClass}>
              <img src={iconUserAccount} alt="" className="w-[20px] h-[20px] shrink-0" />
              <span className="text-[#fcfcfc] typography-text-sm-regular leading-[20px]">Minha conta</span>
            </button>
            <button onClick={() => { onHelp?.(); onToggle ? onToggle(false) : setInternalIsOpen(false); }} className={menuItemClass}>
              <img src={iconHelp} alt="" className="w-[20px] h-[20px] shrink-0" />
              <span className="text-[#fcfcfc] typography-text-sm-regular leading-[20px]">Ajuda</span>
            </button>
          </div>

          {/* Connection Status Section */}
          <div className="p-[3px] border-b border-[#26252a] flex flex-col">
            <div className="flex items-start justify-between px-[10px] py-[8px] bg-[#0e0d12] rounded-[8px] w-full">
              <button
                onClick={() => { setIsConnectionModalOpen(true); onToggle ? onToggle(false) : setInternalIsOpen(false); }}
                className="flex gap-[10px] items-center cursor-pointer hover:opacity-80 transition-opacity"
              >
                <img src={iconOnline} alt="" className="w-[16px] h-[16px] shrink-0" />
                <div className="flex flex-col items-start -space-y-[2px]">
                  <p className="text-[#fcfcfc] typography-text-sm-regular leading-none">Configurar conexão</p>
                  <p className="text-[#9f9ea0] typography-text-xs-regular leading-none">{phoneNumber}</p>
                </div>
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsDisconnectModalOpen(true);
                }}
                className="flex items-center gap-[4px] pl-[6px] pr-[8px] py-[2px] rounded-[6px] border border-[#027a48] bg-[rgba(5,79,49,0.2)] cursor-pointer hover:bg-[rgba(5,79,49,0.3)] transition-colors mr-[10px]"
              >
                <img src={iconTomada} alt="" className="w-[12px] h-[12px] shrink-0" />
                <span className="text-[#fcfcfc] typography-text-xs-medium leading-[18px]">Online</span>
              </button>
            </div>
          </div>

          {/* Navigation Links - Section 2 */}
          <div className="flex flex-col p-[3px]">
            <button onClick={() => { onNeuralFlix?.(); onToggle ? onToggle(false) : setInternalIsOpen(false); }} className={menuItemClass}>
              <img src={iconNeuralFlix} alt="" className="w-[20px] h-[20px] shrink-0" />
              <span className="text-[#fcfcfc] typography-text-sm-regular leading-[20px]">Neural Flix</span>
            </button>
            <button onClick={() => { onLogout?.(); onToggle ? onToggle(false) : setInternalIsOpen(false); }} className={menuItemClass}>
              <img src={iconLogout} alt="" className="w-[20px] h-[20px] shrink-0" />
              <span className="text-[#f04438] typography-text-sm-regular leading-[20px]">Logout</span>
            </button>
          </div>
        </div>
      )}

      {/* Inline CSS for animation */}
      <style>{`
        @keyframes dropdownOpen {
          from {
            opacity: 0;
            transform: translateY(-8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

      {/* Subscription Modal */}
      <SubscriptionModal
        isOpen={isSubscriptionModalOpen}
        onClose={() => setIsSubscriptionModalOpen(false)}
        initialTab={subscriptionInitialTab}
        gender={gender}
      />

      {/* WhatsApp Connection Modal */}
      <WhatsAppConnectionModal
        isOpen={isConnectionModalOpen}
        onClose={() => setIsConnectionModalOpen(false)}
      />

      {/* Disconnect WhatsApp Modal */}
      <DisconnectWhatsAppModal
        isOpen={isDisconnectModalOpen}
        onClose={() => setIsDisconnectModalOpen(false)}
        onDisconnect={() => {
          console.log('WhatsApp disconnected');
        }}
      />
    </div>
  );
};
