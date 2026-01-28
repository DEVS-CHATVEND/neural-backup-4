import { useState } from 'react';
import { LanguageToggle } from '../onboarding/LanguageToggle';
import { UserProfile } from '../onboarding/UserProfile';
import { NotificationsPopup } from './NotificationsPopup';
import { ShortcutMenu } from '../onboarding/ShortcutMenu';
import iconGift from '../../assets/icons/gift.svg';
import iconHelp from '../../assets/icons/help.svg';
import iconNotification from '../../assets/icons/notification.svg';
import iconBadge from '../../assets/icons/badge.svg';

// Logo hexagonal da Neural
const NeuralLogo = () => (
  <svg width="30" height="34" viewBox="0 0 30 34" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="logoGradient" x1="15" y1="0" x2="15" y2="34" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#6a5acd" />
        <stop offset="100%" stopColor="#3e3d41" />
      </linearGradient>
    </defs>
    <path
      d="M15 0L28.66 7.89V23.11L15 31L1.34 23.11V7.89L15 0Z"
      fill="url(#logoGradient)"
    />
    <circle cx="15" cy="15.5" r="6" fill="#0e0d12" />
    <circle cx="12" cy="14" r="1.5" fill="#fcfcfc" />
    <circle cx="18" cy="14" r="1.5" fill="#fcfcfc" />
    <rect x="12" y="17" width="6" height="1.5" rx="0.75" fill="#fcfcfc" />
  </svg>
);

export const SimpleHeader = ({
  email = 'email@gmail.com',
  connectionStatus = 'online',
  onLanguageToggle,
  onNotificationPress,
  onSettingsPress,
  onMenuPress,
}) => {
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isShortcutMenuOpen, setIsShortcutMenuOpen] = useState(false);
  const [isUserProfileOpen, setIsUserProfileOpen] = useState(false);

  const handleNotificationClick = () => {
    setIsShortcutMenuOpen(false);
    setIsUserProfileOpen(false);
    setIsNotificationsOpen(!isNotificationsOpen);
    onNotificationPress?.();
  };

  const handleShortcutMenuClick = (e) => {
    e.stopPropagation();
    setIsNotificationsOpen(false);
    setIsUserProfileOpen(false);
    setIsShortcutMenuOpen(!isShortcutMenuOpen);
  };

  const handleUserProfileToggle = (open) => {
    if (open) {
      setIsNotificationsOpen(false);
      setIsShortcutMenuOpen(false);
    }
    setIsUserProfileOpen(open);
  };

  // Mesmos estilos de botão do OnboardingHeader
  const iconButtonBase = `
    p-[12px] rounded-full flex items-center justify-center cursor-pointer
    transition-all duration-200 ease-out
    hover:scale-105 active:scale-95
  `;

  const iconButtonFlat = `
    ${iconButtonBase}
    bg-[#0e0d12]
    hover:bg-[#26252a] hover:shadow-[0_0_0_1px_#3e3d41]
  `;

  return (
    <>
      {/* Header simplificado com fundo e borda para uso em modais */}
      <div className="w-full max-w-[100vw] bg-[#0e0d12] border-b border-[#3e3d41] px-[20px] py-[10px] box-border">
        <div className="flex justify-between items-center">
          {/* Left Side - Welcome Info Group */}
          <div className="flex items-center gap-[10px]">
            {/* Logo */}
            <NeuralLogo />

            {/* Separator */}
            <span className="text-[#565659] typography-text-sm-semibold">/</span>

            {/* Email */}
            <div className="flex items-center gap-[5px]">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M7 7C8.65685 7 10 5.65685 10 4C10 2.34315 8.65685 1 7 1C5.34315 1 4 2.34315 4 4C4 5.65685 5.34315 7 7 7Z"
                  fill="#868688"
                />
                <path
                  d="M7 8.5C4.23858 8.5 2 10.0147 2 11.875C2 12.4963 2.50368 13 3.125 13H10.875C11.4963 13 12 12.4963 12 11.875C12 10.0147 9.76142 8.5 7 8.5Z"
                  fill="#868688"
                />
              </svg>
              <span className="text-[#fcfcfc] typography-text-sm-medium">{email}</span>
            </div>

            {/* Separator */}
            <span className="text-[#565659] typography-text-sm-semibold">/</span>

            {/* Language Toggle */}
            <LanguageToggle onPress={onLanguageToggle} />

            {/* Separator */}
            <span className="text-[#565659] typography-text-sm-semibold">/</span>

            {/* Connection Status Badge */}
            <div className={`flex items-center gap-[4px] px-[8px] py-[4px] rounded-[6px] border ${
              connectionStatus === 'online'
                ? 'bg-[rgba(5,79,49,0.2)] border-[#027a48]'
                : 'bg-[rgba(240,68,56,0.2)] border-[#f04438]'
            }`}>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <circle cx="6" cy="6" r="5.5" fill="#9f9ea0" />
              </svg>
              <span className="text-[#fcfcfc] typography-text-xs-medium">
                {connectionStatus === 'online' ? 'Online' : 'Offline'}
              </span>
            </div>
          </div>

          {/* Right Side - Nav Controls */}
          <div className="flex items-center gap-[10px]">
            {/* Feedback Button */}
            <button className="h-[30px] px-[12px] py-[4px] bg-[#26252a] border border-[#3e3d41] rounded-full flex items-center justify-center cursor-pointer hover:bg-[#3e3d41] transition-all duration-200 hover:scale-105 active:scale-95">
              <span className="text-[#fcfcfc] typography-text-xs-medium">Feedback</span>
            </button>

            {/* Icons Group com borda */}
            <div className="flex items-center gap-[10px] p-[5px] border border-[#3e3d41] rounded-full">
              {/* Help */}
              <button
                onClick={onSettingsPress}
                className="w-[20px] h-[20px] flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity"
              >
                <img src={iconHelp} alt="Help" className="w-[20px] h-[20px]" />
              </button>

              {/* Shortcuts */}
              <button
                onClick={handleShortcutMenuClick}
                className="w-[20px] h-[20px] flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity"
              >
                <img src={iconGift} alt="Shortcuts" className="w-[20px] h-[20px]" />
              </button>

              {/* Notifications */}
              <div className="relative">
                <button
                  onClick={handleNotificationClick}
                  className="w-[20px] h-[20px] flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity"
                >
                  <img src={iconNotification} alt="Notifications" className="w-[20px] h-[20px]" />
                  <img
                    src={iconBadge}
                    alt=""
                    className="w-[6px] h-[6px] absolute top-[-2px] right-[-2px]"
                  />
                </button>

                {/* Notifications Popup */}
                <NotificationsPopup
                  isOpen={isNotificationsOpen}
                  onClose={() => setIsNotificationsOpen(false)}
                />
              </div>
            </div>

            {/* User Profile */}
            <UserProfile
              isOpen={isUserProfileOpen}
              onToggle={handleUserProfileToggle}
            />
          </div>
        </div>
      </div>

      {/* ShortcutMenu - renderizado fora do container do header */}
      <ShortcutMenu
        isOpen={isShortcutMenuOpen}
        onClose={() => setIsShortcutMenuOpen(false)}
      />
    </>
  );
};

export default SimpleHeader;
