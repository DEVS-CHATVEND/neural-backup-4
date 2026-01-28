import React, { useState } from 'react';
import iconLimpar from '../../assets/icons/limpar.svg';
import { NewFeatureModal } from './NewFeatureModal';

const NotificationItem = ({
  title = "Título da Notificação",
  description = "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  time = "Agora",
  type = "text", // "text" | "media_side" | "media_bottom"
  mediaUrl = null,
  isUnread = true,
  onClick
}) => {
  return (
    <div
      className="bg-[#0e0d12] rounded-[8px] p-[8px] w-full max-w-full hover:bg-[#1a191f] transition-colors cursor-pointer shrink-0 overflow-hidden box-border"
      style={{ fontFamily: '"Geist", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif' }}
      onClick={onClick}
    >
      {/* Header */}
      <div className="flex items-center gap-[4px] w-full mb-[4px] overflow-hidden">
        {/* Status marker */}
        {isUnread && (
          <div className="w-[14px] h-[14px] flex items-center justify-center shrink-0">
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path fillRule="evenodd" clipRule="evenodd" d="M6.5 12.6C9.86918 12.6 12.6 9.86918 12.6 6.5C12.6 3.13082 9.86918 0.4 6.5 0.4C3.13082 0.4 0.4 3.13082 0.4 6.5C0.4 9.86918 3.13082 12.6 6.5 12.6ZM6.5 9.55C8.18447 9.55 9.55 8.18447 9.55 6.5C9.55 4.81553 8.18447 3.45 6.5 3.45C4.81553 3.45 3.45 4.81553 3.45 6.5C3.45 8.18447 4.81553 9.55 6.5 9.55Z" fill="#6A5ACD"/>
            </svg>
          </div>
        )}
        <span className="text-[#6a5acd] typography-text-sm-medium truncate min-w-0">
          {title}
        </span>
        <div className="w-[3px] h-[3px] rounded-full bg-[#9f9ea0] shrink-0"></div>
        <span className="text-[#9f9ea0] typography-text-xs-regular shrink-0">
          {time}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-col gap-[5px] w-full overflow-hidden">
        <div className="flex gap-[4px] items-start w-full overflow-hidden">
          <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
            <span className="text-[#fcfcfc] typography-text-sm-regular break-all">
              {title}
            </span>
            <p className="text-[#9f9ea0] typography-text-sm-regular break-all">
              {description}
            </p>
          </div>

          {/* Side media */}
          {type === 'media_side' && mediaUrl && (
            <div className="w-[80px] h-[80px] rounded-[8px] overflow-hidden shrink-0">
              <img
                src={mediaUrl}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
          )}
        </div>

        {/* Bottom media */}
        {type === 'media_bottom' && mediaUrl && (
          <div className="w-full aspect-[293/92] rounded-[8px] overflow-hidden">
            <img
              src={mediaUrl}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export const NotificationsPopup = ({
  isOpen,
  onClose,
  notifications = []
}) => {
  const [isNewFeatureModalOpen, setIsNewFeatureModalOpen] = useState(false);

  if (!isOpen) return null;

  const handleNotificationClick = () => {
    setIsNewFeatureModalOpen(true);
  };

  const defaultNotifications = [
    {
      id: 1,
      title: "Título da Notificação",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam in sem in nisl consequat tincidunt. Sed rhoncus feugiat dictum.",
      time: "Agora",
      type: "text",
      isUnread: true
    },
    {
      id: 2,
      title: "Título da Notificação",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam in sem in nisl consequat tincidunt. Sed rhoncus feugiat dictum.",
      time: "Agora",
      type: "media_side",
      mediaUrl: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=200&h=200&fit=crop",
      isUnread: true
    },
    {
      id: 3,
      title: "Título da Notificação",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam in sem in nisl consequat tincidunt.",
      time: "Agora",
      type: "media_bottom",
      mediaUrl: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=400&h=130&fit=crop",
      isUnread: true
    },
    {
      id: 4,
      title: "Nova Mensagem",
      description: "Você recebeu uma nova mensagem do cliente João Silva.",
      time: "5 min",
      type: "text",
      isUnread: true
    },
    {
      id: 5,
      title: "Atualização do Sistema",
      description: "Uma nova versão está disponível. Atualize para ter acesso às novas funcionalidades.",
      time: "1h",
      type: "text",
      isUnread: false
    },
    {
      id: 6,
      title: "Lembrete",
      description: "Você tem uma reunião agendada para amanhã às 14h.",
      time: "2h",
      type: "text",
      isUnread: false
    }
  ];

  const displayNotifications = notifications.length > 0 ? notifications : defaultNotifications;

  const handleClearAll = () => {
    console.log('Clear all notifications');
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40"
        onClick={onClose}
      />

      {/* Popup */}
      <div className="absolute top-full right-[-10px] mt-[8px] z-50 w-[385px] rounded-[8px] p-[10px] shadow-xl overflow-hidden" style={{ background: 'linear-gradient(#0e0d12, #0e0d12) padding-box, linear-gradient(180deg, var(--color-neutral-700) 0%, var(--color-neutral-900) 50%, var(--color-neutral-700) 100%) border-box', border: '1px solid transparent', fontFamily: '"Geist", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif' }}>
        {/* Header */}
        <div className="flex items-center gap-[7px] w-full mb-[5px]">
          <span className="flex-1 text-[#fcfcfc] typography-text-sm-semibold">
            Notificações
          </span>

          {/* Clear all button */}
          <button
            onClick={handleClearAll}
            className="flex items-center gap-[3px] cursor-pointer hover:opacity-80 transition-opacity"
          >
            <img src={iconLimpar} alt="" className="w-[16px] h-[16px]" />
            <span className="text-[#fcfcfc] typography-text-xs-semibold">
              Limpar tudo
            </span>
          </button>

          {/* Close button */}
          <button
            onClick={onClose}
            className="w-[20px] h-[20px] flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity"
          >
            <svg width="18" height="18" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1 1L10 10M1 10L10 1" stroke="#9F9EA0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        {/* Notification List */}
        <div className="flex flex-col gap-[5px] max-h-[350px] overflow-y-auto overflow-x-hidden custom-scrollbar" style={{ width: 'calc(385px - 20px)' }}>
          {displayNotifications.map((notification) => (
            <NotificationItem
              key={notification.id}
              title={notification.title}
              description={notification.description}
              time={notification.time}
              type={notification.type}
              mediaUrl={notification.mediaUrl}
              isUnread={notification.isUnread}
              onClick={handleNotificationClick}
            />
          ))}
        </div>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #3e3d41;
          border-radius: 2px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #5e5d61;
        }
      `}</style>

      {/* New Feature Modal */}
      <NewFeatureModal
        isOpen={isNewFeatureModalOpen}
        onClose={() => setIsNewFeatureModalOpen(false)}
        onPrimaryClick={() => {
          console.log('Saiba mais clicked');
          setIsNewFeatureModalOpen(false);
        }}
        onSecondaryClick={() => setIsNewFeatureModalOpen(false)}
      />
    </>
  );
};

export default NotificationsPopup;
