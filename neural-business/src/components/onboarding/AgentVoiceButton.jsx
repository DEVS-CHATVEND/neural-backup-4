import { useState } from 'react';
import iconVoice from '../../assets/icons/voice.svg';
import iconVoiceWave from '../../assets/icons/voice-wave.svg';
import iconMicMute from '../../assets/icons/mic-mute.svg';
import iconMicAtv from '../../assets/icons/mic_atv.svg';
import iconMicDesativ from '../../assets/icons/mic-desativ.svg';
import iconCheckWhite from '../../assets/icons/check-white.svg';
import iconCloseWhite from '../../assets/icons/close-white.svg';
import { ChatTranscriptionModal } from '../dashboard/ChatTranscriptionModal';

export const AgentVoiceButton = ({ onClick }) => {
  const [isVoiceExpanded, setIsVoiceExpanded] = useState(false);
  const [isSpeakerMuted, setIsSpeakerMuted] = useState(false);
  const [isMicMuted, setIsMicMuted] = useState(false);
  const [isChatModalOpen, setIsChatModalOpen] = useState(false);
  const [isThinking, setIsThinking] = useState(false);

  const handleVoiceClick = () => {
    setIsVoiceExpanded(!isVoiceExpanded);
    if (onClick) onClick();
  };

  const handleChatToggle = () => {
    setIsChatModalOpen(!isChatModalOpen);
  };

  const handleMicMute = () => {
    setIsMicMuted(!isMicMuted);
  };

  const handleSpeakerMute = () => {
    setIsSpeakerMuted(!isSpeakerMuted);
  };

  const handleVoiceConfirm = () => {
    setIsThinking(true);
    setIsChatModalOpen(false);

    setTimeout(() => {
      setIsThinking(false);
      setIsVoiceExpanded(false);
    }, 3000);
  };

  const handleVoiceCancel = () => {
    setIsVoiceExpanded(false);
    setIsChatModalOpen(false);
  };

  // Estilos do gradiente estático (antes de clicar)
  const staticGradientStyle = {
    background: 'linear-gradient(135deg, #2CD9FF 0%, rgba(135, 126, 255, 0.81) 33%, rgba(255, 255, 255, 0) 58%, rgba(122, 235, 255, 0.82) 74%, #FFD80E 100%)',
  };

  // Estilos do gradiente RGB animado (após clicar)
  const animatedGradientStyle = {
    background: 'linear-gradient(135deg, #2CD9FF 0%, rgba(135, 126, 255, 0.81) 33%, rgba(255, 255, 255, 0) 58%, rgba(122, 235, 255, 0.82) 74%, #FFD80E 100%)',
    backgroundSize: '400% 400%',
    animation: 'rgbRotate 8s linear infinite',
  };

  return (
    <div className="relative">
      {/* Keyframes para animação RGB */}
      <style>
        {`
          @keyframes rgbRotate {
            0% { background-position: 0% 50%; }
            100% { background-position: 400% 50%; }
          }
        `}
      </style>

      {/* Central Voice Button - sempre fixo no lugar */}
      {isThinking ? (
        <div
          className="rounded-full p-[3px] shadow-[-78px_3px_150px_0px_rgba(0,255,56,0.25),70px_-16px_144px_0px_rgba(27,118,255,0.25)]"
          style={animatedGradientStyle}
        >
          <div className="bg-[#26252a] rounded-full p-[15px]">
            <div className="bg-[#0e0d12] h-[64px] rounded-full flex items-center justify-center gap-[13px] px-[20px]">
              {/* Dots animados */}
              <div className="flex gap-[4px] items-center">
                <span className="w-[8px] h-[8px] bg-[#fcfcfc] rounded-full animate-dot-1" />
                <span className="w-[6px] h-[6px] bg-[#6e6e71] rounded-full animate-dot-2" />
                <span className="w-[6px] h-[6px] bg-[#6e6e71] rounded-full animate-dot-3" />
              </div>
              <span className="text-[#fcfcfc] typography-text-md-semibold">Pensando...</span>
            </div>
          </div>
        </div>
      ) : (
        <button
          onClick={handleVoiceClick}
          className="cursor-pointer"
        >
          <div
            className="rounded-full p-[3px] shadow-[-78px_3px_150px_0px_rgba(0,255,56,0.25),70px_-16px_144px_0px_rgba(27,118,255,0.25)]"
            style={isVoiceExpanded ? animatedGradientStyle : staticGradientStyle}
          >
            <div className="bg-[#26252a] rounded-full p-[20px]">
              <div className="bg-[#0e0d12] w-[49px] h-[49px] rounded-full flex items-center justify-center overflow-hidden p-[12px]">
                <img
                  src={isVoiceExpanded ? iconVoiceWave : iconVoice}
                  alt="Voice"
                  className="w-[25px] h-[23px]"
                />
              </div>
            </div>
          </div>
        </button>
      )}

      {/* Left Controls - Mic & Speaker Mute - posicionados à esquerda */}
      {isVoiceExpanded && (
        <div className="absolute right-full mr-[10px] top-1/2 -translate-y-1/2 flex flex-col gap-[10px] animate-slide-in-left">
          {/* Chat Modal - positioned above the mic button */}
          {isChatModalOpen && !isThinking && (
            <div className="absolute bottom-[120px] left-[-160px] z-50">
              <ChatTranscriptionModal
                isOpen={isChatModalOpen}
                onClose={() => setIsChatModalOpen(false)}
              />
            </div>
          )}
          <button
            onClick={!isThinking ? handleChatToggle : undefined}
            className={`bg-[#0e0d12] rounded-full p-[14px] transition-all ${
              isThinking ? 'opacity-20 cursor-default' : 'cursor-pointer'
            } ${isChatModalOpen && !isThinking ? 'ring-2 ring-[#6a5acd]' : ''}`}
            disabled={isThinking}
          >
            <img src={iconMicMute} alt="Chat" className="w-[20px] h-[20px]" />
          </button>
          {!isThinking && (
            <button
              onClick={handleMicMute}
              className={`bg-[#0e0d12] rounded-full p-[14px] cursor-pointer transition-opacity ${isMicMuted ? 'opacity-50' : 'opacity-100'}`}
            >
              <img src={isMicMuted ? iconMicDesativ : iconMicAtv} alt={isMicMuted ? "Mic Off" : "Mic On"} className="w-[20px] h-[20px]" />
            </button>
          )}
        </div>
      )}

      {/* Right Controls - Confirm & Cancel - posicionados à direita */}
      {isVoiceExpanded && (
        <div className="absolute left-full ml-[10px] top-1/2 -translate-y-1/2 flex flex-col gap-[10px] animate-slide-in-right">
          {!isThinking && (
            <button
              onClick={handleVoiceConfirm}
              className="bg-[#0e0d12] rounded-full p-[14px] cursor-pointer hover:bg-[#26252a] transition-colors"
            >
              <img src={iconCheckWhite} alt="Confirm" className="w-[20px] h-[20px]" />
            </button>
          )}
          <button
            onClick={handleVoiceCancel}
            className="bg-[#0e0d12] rounded-full p-[14px] cursor-pointer hover:bg-[#26252a] transition-colors"
          >
            <img src={iconCloseWhite} alt="Cancel" className="w-[20px] h-[20px]" />
          </button>
        </div>
      )}
    </div>
  );
};
