import { useState } from 'react';
import { LanguageToggle } from './LanguageToggle';
import { UserProfile } from './UserProfile';
import { NotificationsPopup } from '../dashboard/NotificationsPopup';
import { ShortcutMenu } from './ShortcutMenu';
import iconGift from '../../assets/icons/gift.svg';
import iconHelp from '../../assets/icons/help.svg';
import iconNotification from '../../assets/icons/notification.svg';
import iconBadge from '../../assets/icons/badge.svg';

export const OnboardingHeader = ({
  greeting = "Olá, Neural Business!",
  subtitle = "Seja bem-vindo a sua área de aprendizado.",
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
    onMenuPress?.();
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

  // Common button styles with hover effects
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

  const iconButtonGradient = `
    ${iconButtonBase}
    hover:brightness-110 hover:shadow-[0_4px_12px_rgba(106,90,205,0.3)]
  `;

  return (
    <>
      <div className="w-full px-[14px] pt-[6px] pb-[14px]">
        <div className="flex justify-between items-center">
          {/* Left Side - Welcome Info */}
          <div className="flex gap-[10px] items-center">
            <div className="flex flex-col">
              <h1 className="text-[#fcfcfc] typography-display-md-semibold">
                {greeting}
              </h1>
              <p className="text-[#9f9ea0] typography-text-sm-medium -mt-[10px]">
                {subtitle}
              </p>
            </div>
            <div className="-mt-[10px]">
              <LanguageToggle onPress={onLanguageToggle} />
            </div>
          </div>

          {/* Right Side - Nav Controls */}
          <div className="flex items-center gap-[17px] mr-[50px]">
            {/* Gift/Rewards Button with gradient */}
            <button
              onClick={handleShortcutMenuClick}
              className={`${iconButtonGradient} group`}
              style={{
                backgroundImage: "linear-gradient(151deg, #0e0d12 20%, #3e3d41 82%)"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundImage = "linear-gradient(331deg, #0e0d12 20%, #3e3d41 82%)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundImage = "linear-gradient(151deg, #0e0d12 20%, #3e3d41 82%)";
              }}
            >
              <img src={iconGift} alt="Rewards" className="w-[20px] h-[20px]" />
            </button>

            {/* Help Button */}
            <button
              onClick={onSettingsPress}
              className={iconButtonFlat}
            >
              <img src={iconHelp} alt="Help" className="w-[20px] h-[20px]" />
            </button>

            {/* Notification Button with badge */}
            <div className="relative">
              <button
                onClick={handleNotificationClick}
                className={iconButtonFlat}
              >
                <img src={iconNotification} alt="Notifications" className="w-[20px] h-[20px]" />
                <img
                  src={iconBadge}
                  alt=""
                  className="w-[6px] h-[6px] absolute top-[10px] right-[10px]"
                />
              </button>

              {/* Notifications Popup */}
              <NotificationsPopup
                isOpen={isNotificationsOpen}
                onClose={() => setIsNotificationsOpen(false)}
              />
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
