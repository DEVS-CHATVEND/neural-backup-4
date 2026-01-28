import { useState, useEffect, useRef } from 'react';
import { OnboardingHeader } from '../onboarding/OnboardingHeader';
import { ToolButton } from './ToolButton';
import { IntelligenceLevelSlider } from './IntelligenceLevelSlider';
import { NavigationButtons } from './NavigationButtons';
import { CustomerServiceModal } from './CustomerServiceModal';
import { ChatTranscriptionModal } from './ChatTranscriptionModal';
import { BadgeCountdown } from './BadgeCountdown';
import backgroundVideo from '/backgroundvideo/background.mp4';
import iconVoice from '../../assets/icons/voice.svg';
import iconVoiceWave from '../../assets/icons/voice-wave.svg';
import iconMicMute from '../../assets/icons/mic-mute.svg';
import iconMicAtv from '../../assets/icons/mic_atv.svg';
import iconMicDesativ from '../../assets/icons/mic-desativ.svg';
import iconCheckWhite from '../../assets/icons/check-white.svg';
import iconCloseWhite from '../../assets/icons/close-white.svg';

// Breathing videos - Feminino
import lvl1BreathingFem from '../../assets/images/agents-videos/assistente lvl 1 breathing v-final - fem.webm';
import lvl2BreathingFem from '../../assets/images/agents-videos/assistente lvl 2 breathing v-final - fem.webm';
import lvl3BreathingFem from '../../assets/images/agents-videos/assistente lvl 3 breathing v-final - fem.webm';
import lvl4BreathingFem from '../../assets/images/agents-videos/assistente lvl 4 breathing v-final - fem.webm';
import lvl5BreathingFem from '../../assets/images/agents-videos/assistente lvl 5 breathing v-final - fem.webm';

// Breathing videos - Masculino
import lvl1BreathingMasc from '../../assets/images/agents-videos/assistente lvl 1 breathing v-final - masc.webm';
import lvl2BreathingMasc from '../../assets/images/agents-videos/assistente lvl 2 breathing v-final - masc.webm';
import lvl3BreathingMasc from '../../assets/images/agents-videos/assistente lvl 3 breathing v-final - masc.webm';
import lvl4BreathingMasc from '../../assets/images/agents-videos/assistente lvl 4 breathing v-final - masc.webm';
import lvl5BreathingMasc from '../../assets/images/agents-videos/assistente lvl 5 breathing v-final - masc.webm';

// Talking videos - Feminino
import lvl1TalkingFem from '../../assets/images/agents-videos/assistente lvl 1 talking v-final - fem.webm';
import lvl2TalkingFem from '../../assets/images/agents-videos/assistente lvl 2 talking v-final - fem.webm';
import lvl3TalkingFem from '../../assets/images/agents-videos/assistente lvl 3 talking v-final - fem.webm';
import lvl4TalkingFem from '../../assets/images/agents-videos/assistente lvl 4 talking v-final - fem.webm';
import lvl5TalkingFem from '../../assets/images/agents-videos/assistente lvl 5 talking v-final - fem.webm';

// Talking videos - Masculino
import lvl1TalkingMasc from '../../assets/images/agents-videos/assistente lvl 1 talking v-final - masc.webm';
import lvl2TalkingMasc from '../../assets/images/agents-videos/assistente lvl 2 talking v-final - masc.webm';
import lvl3TalkingMasc from '../../assets/images/agents-videos/assistente lvl 3 talking v-final - masc.webm';
import lvl4TalkingMasc from '../../assets/images/agents-videos/assistente lvl 4 talking v-final - masc.webm';
import lvl5TalkingMasc from '../../assets/images/agents-videos/assistente lvl 5 talking v-final - masc.webm';

// Agent videos mapping by gender, level, and state (breathing/talking)
const agentVideos = {
  Feminino: {
    1: { breathing: lvl1BreathingFem, talking: lvl1TalkingFem },
    2: { breathing: lvl2BreathingFem, talking: lvl2TalkingFem },
    3: { breathing: lvl3BreathingFem, talking: lvl3TalkingFem },
    4: { breathing: lvl4BreathingFem, talking: lvl4TalkingFem },
    5: { breathing: lvl5BreathingFem, talking: lvl5TalkingFem },
  },
  Masculino: {
    1: { breathing: lvl1BreathingMasc, talking: lvl1TalkingMasc },
    2: { breathing: lvl2BreathingMasc, talking: lvl2TalkingMasc },
    3: { breathing: lvl3BreathingMasc, talking: lvl3TalkingMasc },
    4: { breathing: lvl4BreathingMasc, talking: lvl4TalkingMasc },
    5: { breathing: lvl5BreathingMasc, talking: lvl5TalkingMasc },
  },
};

export const DashboardScreen = ({
  onLanguageToggle,
  onNotificationPress,
  onSettingsPress,
  onMenuPress,
  selectedAreas = ['atendimento', 'agendas', 'funil', 'whatsapp'],
  selectedTools = ['multichat', 'dashboard', 'contatos'],
  gender = 'Feminino',
}) => {
  const [intelligenceLevel, setIntelligenceLevel] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitionDirection, setTransitionDirection] = useState(null); // 'upgrade' | 'downgrade' | null
  const [showLightning, setShowLightning] = useState(false);
  const [exitingLevel, setExitingLevel] = useState(null); // Nível do vídeo que está saindo
  const [isEntering, setIsEntering] = useState(false); // Para animação de entrada do novo vídeo
  const prevLevelRef = useRef(intelligenceLevel);

  // Draggable voice button state
  const [voiceButtonPosition, setVoiceButtonPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [hasDragged, setHasDragged] = useState(false);
  const dragRef = useRef(null);
  const dragStartRef = useRef({ x: 0, y: 0, buttonX: 0, buttonY: 0 });

  const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [isVoiceExpanded, setIsVoiceExpanded] = useState(false);
  const [isMicMuted, setIsMicMuted] = useState(false);
  const [isSpeakerMuted, setIsSpeakerMuted] = useState(false);
  const [isChatModalOpen, setIsChatModalOpen] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [showBadge, setShowBadge] = useState(false);

  // Video refs for smooth transitions
  const breathingVideoRef = useRef(null);
  const talkingVideoRef = useRef(null);

  // Register badge() console command
  useEffect(() => {
    window.badge = () => {
      setShowBadge(prev => !prev);
      console.log('Badge toggled!');
    };

    return () => {
      delete window.badge;
    };
  }, []);

  // Update video sources when gender or level changes (without remounting)
  useEffect(() => {
    const breathingSrc = agentVideos[gender]?.[intelligenceLevel]?.breathing;
    const talkingSrc = agentVideos[gender]?.[intelligenceLevel]?.talking;

    if (breathingVideoRef.current && breathingSrc) {
      breathingVideoRef.current.src = breathingSrc;
      breathingVideoRef.current.load();
      breathingVideoRef.current.play().catch(() => {});
    }
    if (talkingVideoRef.current && talkingSrc) {
      talkingVideoRef.current.src = talkingSrc;
      talkingVideoRef.current.load();
      talkingVideoRef.current.play().catch(() => {});
    }
  }, [gender, intelligenceLevel]);

  // Detect level change and trigger differentiated animation (upgrade vs downgrade)
  useEffect(() => {
    if (intelligenceLevel !== prevLevelRef.current) {
      const direction = intelligenceLevel > prevLevelRef.current ? 'upgrade' : 'downgrade';
      setTransitionDirection(direction);
      setExitingLevel(prevLevelRef.current);
      setIsTransitioning(true);

      if (direction === 'upgrade') {
        // Upgrade: show lightning effect, 1.5s exit animation, then entry
        setShowLightning(true);

        const exitTimer = setTimeout(() => {
          setShowLightning(false);
          setIsEntering(true);
          prevLevelRef.current = intelligenceLevel;

          const entryTimer = setTimeout(() => {
            setIsEntering(false);
            setIsTransitioning(false);
            setTransitionDirection(null);
            setExitingLevel(null);
          }, 800);

          return () => clearTimeout(entryTimer);
        }, 1500);

        return () => clearTimeout(exitTimer);
      } else {
        // Downgrade: no lightning, 1.0s exit animation, then entry
        const exitTimer = setTimeout(() => {
          setIsEntering(true);
          prevLevelRef.current = intelligenceLevel;

          const entryTimer = setTimeout(() => {
            setIsEntering(false);
            setIsTransitioning(false);
            setTransitionDirection(null);
            setExitingLevel(null);
          }, 800);

          return () => clearTimeout(entryTimer);
        }, 1000);

        return () => clearTimeout(exitTimer);
      }
    }
  }, [intelligenceLevel]);

  // Drag handlers for voice button
  const handleDragStart = (e) => {
    if (isVoiceExpanded) return; // Don't allow drag when expanded

    const clientX = e.type === 'touchstart' ? e.touches[0].clientX : e.clientX;
    const clientY = e.type === 'touchstart' ? e.touches[0].clientY : e.clientY;

    setIsDragging(true);
    setHasDragged(false);
    dragStartRef.current = {
      x: clientX,
      y: clientY,
      buttonX: voiceButtonPosition.x,
      buttonY: voiceButtonPosition.y,
    };
  };

  const handleDragMove = (e) => {
    if (!isDragging) return;

    const clientX = e.type === 'touchmove' ? e.touches[0].clientX : e.clientX;
    const clientY = e.type === 'touchmove' ? e.touches[0].clientY : e.clientY;

    const deltaX = clientX - dragStartRef.current.x;
    const deltaY = clientY - dragStartRef.current.y;

    // Only consider it a drag if moved more than 5px
    if (Math.abs(deltaX) > 5 || Math.abs(deltaY) > 5) {
      setHasDragged(true);
    }

    setVoiceButtonPosition({
      x: dragStartRef.current.buttonX + deltaX,
      y: dragStartRef.current.buttonY + deltaY,
    });
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  const handleVoiceButtonClick = () => {
    if (!hasDragged) {
      handleVoiceClick();
    }
  };

  // Add/remove global event listeners for drag
  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleDragMove);
      window.addEventListener('mouseup', handleDragEnd);
      window.addEventListener('touchmove', handleDragMove);
      window.addEventListener('touchend', handleDragEnd);
    }

    return () => {
      window.removeEventListener('mousemove', handleDragMove);
      window.removeEventListener('mouseup', handleDragEnd);
      window.removeEventListener('touchmove', handleDragMove);
      window.removeEventListener('touchend', handleDragEnd);
    };
  }, [isDragging]);

  const handleVideoError = (e) => {
    console.error('Erro ao carregar vídeo:', e);
  };

  const handleToolClick = (tool) => {
    if (tool === 'atendimento') {
      setIsServiceModalOpen(true);
    }
    // Handle other tool navigation
  };

  const handleVoiceClick = () => {
    setIsVoiceExpanded(!isVoiceExpanded);
  };

  const handleChatToggle = () => {
    setIsChatModalOpen(!isChatModalOpen);
  };

  const handleMicMute = () => {
    setIsMicMuted(!isMicMuted);
  };

  const handleVoiceConfirm = () => {
    setIsThinking(true);
    setIsChatModalOpen(false);

    // Após 3 segundos, volta ao estado normal
    setTimeout(() => {
      setIsThinking(false);
      setIsVoiceExpanded(false);
    }, 3000);
  };

  const handleVoiceCancel = () => {
    setIsVoiceExpanded(false);
  };

  const handlePrevious = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < 2) {
      setCurrentPage(currentPage + 1);
    }
  };

  return (
    <div className="min-h-screen bg-[#0e0d12] relative overflow-hidden">
      {/* Lightning Overlay - Full screen above everything, Only for Upgrade transitions */}
      {showLightning && (
        <div className="fixed inset-0 z-[100] lightning-overlay active-storm" />
      )}

      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        src={backgroundVideo}
        onError={handleVideoError}
      >
        <source src={backgroundVideo} type="video/mp4" />
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/30 pointer-events-none"></div>

      {/* Countdown Banner - Top Center */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 z-[60]">
        <BadgeCountdown
          initialTime={30 * 60}
          onCancel={() => setShowBadge(false)}
          onPayment={() => console.log('Efetivar pagamento')}
          visible={showBadge}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col h-screen">
        {/* Header Section */}
        <OnboardingHeader
          onLanguageToggle={onLanguageToggle}
          onNotificationPress={onNotificationPress}
          onSettingsPress={onSettingsPress}
          onMenuPress={onMenuPress}
        />

        {/* Intelligence Level Slider - Top Center (outside overflow container) */}
        <div className="absolute top-[80px] left-1/2 -translate-x-1/2 z-50">
          <IntelligenceLevelSlider
            level={intelligenceLevel}
            onLevelChange={setIntelligenceLevel}
          />
        </div>

        {/* Main Content Area */}
        <div className="flex-1 relative overflow-hidden flex flex-col items-center justify-end">

          {/* Agent Video/Image - Full height from top */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[90%] w-[752px] z-10 overflow-hidden">
            {/* Color Flash Overlay */}
            {isTransitioning && (
              <div className="absolute inset-0 z-20 pointer-events-none animate-color-flash bg-gradient-to-b from-[#2cd9ff]/60 via-[#6a5acd]/40 to-transparent rounded-lg" />
            )}

            {/* Vídeo saindo (exiting) - durante transição mostra o nível anterior */}
            {isTransitioning && exitingLevel && !isEntering && (
              <>
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  src={agentVideos[gender]?.[exitingLevel]?.breathing}
                  className={`absolute inset-0 w-full h-full object-cover object-bottom ${
                    !isThinking ? 'opacity-100' : 'opacity-0'
                  } ${transitionDirection === 'upgrade' ? 'effect-blur-zoom-in' : 'effect-blur-zoom-out'}`}
                />
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  src={agentVideos[gender]?.[exitingLevel]?.talking}
                  className={`absolute inset-0 w-full h-full object-cover object-bottom ${
                    isThinking ? 'opacity-100' : 'opacity-0'
                  } ${transitionDirection === 'upgrade' ? 'effect-blur-zoom-in' : 'effect-blur-zoom-out'}`}
                />
              </>
            )}

            {/* Vídeo entrando (entering) - durante fase de entrada */}
            {isEntering && (
              <>
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  src={agentVideos[gender]?.[intelligenceLevel]?.breathing}
                  className={`absolute inset-0 w-full h-full object-cover object-bottom anim-entry-zoom ${
                    !isThinking ? 'opacity-100' : 'opacity-0'
                  }`}
                />
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  src={agentVideos[gender]?.[intelligenceLevel]?.talking}
                  className={`absolute inset-0 w-full h-full object-cover object-bottom anim-entry-zoom ${
                    isThinking ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </>
            )}

            {/* Vídeos principais - visíveis quando NÃO está em transição */}
            {!isTransitioning && (
              <>
                {/* Vídeo Breathing */}
                <video
                  ref={breathingVideoRef}
                  autoPlay
                  loop
                  muted
                  playsInline
                  src={agentVideos[gender]?.[intelligenceLevel]?.breathing}
                  className={`absolute inset-0 w-full h-full object-cover object-bottom transition-opacity duration-300 ${
                    !isThinking ? 'opacity-100' : 'opacity-0'
                  }`}
                />

                {/* Vídeo Talking */}
                <video
                  ref={talkingVideoRef}
                  autoPlay
                  loop
                  muted
                  playsInline
                  src={agentVideos[gender]?.[intelligenceLevel]?.talking}
                  className={`absolute inset-0 w-full h-full object-cover object-bottom transition-opacity duration-300 ${
                    isThinking ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </>
            )}
          </div>

          {/* Keyframes para animação RGB do botão de voz */}
          <style>
            {`
              @keyframes rgbRotate {
                0% { background-position: 0% 50%; }
                100% { background-position: 400% 50%; }
              }
            `}
          </style>

          {/* Voice Button with Expandable Controls - Draggable */}
          <div
            ref={dragRef}
            className={`absolute left-1/2 bottom-[30px] flex items-center gap-[10px] z-40 ${
              isDragging ? 'cursor-grabbing' : ''
            }`}
            style={{
              transform: `translate(calc(-50% + ${voiceButtonPosition.x}px), ${voiceButtonPosition.y}px)`,
            }}
          >
              {/* Left Controls - Mic & Speaker Mute */}
              {isVoiceExpanded && (
                <div className="flex flex-col gap-[10px] animate-slide-in-left relative">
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

              {/* Central Voice Button */}
              {isThinking ? (
                <div
                  className="rounded-full p-[3px] shadow-[-78px_3px_150px_0px_rgba(0,255,56,0.25),70px_-16px_144px_0px_rgba(27,118,255,0.25)]"
                  style={{
                    background: 'linear-gradient(135deg, #2CD9FF 0%, rgba(135, 126, 255, 0.81) 33%, rgba(255, 255, 255, 0) 58%, rgba(122, 235, 255, 0.82) 74%, #FFD80E 100%)',
                    backgroundSize: '400% 400%',
                    animation: 'rgbRotate 8s linear infinite',
                  }}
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
                <div
                  onMouseDown={handleDragStart}
                  onTouchStart={handleDragStart}
                  onClick={handleVoiceButtonClick}
                  className={`${isVoiceExpanded ? 'cursor-pointer' : 'cursor-grab'} ${isDragging ? 'cursor-grabbing' : ''} select-none`}
                >
                  <div
                    className="rounded-full p-[3px] shadow-[-78px_3px_150px_0px_rgba(0,255,56,0.25),70px_-16px_144px_0px_rgba(27,118,255,0.25)]"
                    style={isVoiceExpanded ? {
                      background: 'linear-gradient(135deg, #2CD9FF 0%, rgba(135, 126, 255, 0.81) 33%, rgba(255, 255, 255, 0) 58%, rgba(122, 235, 255, 0.82) 74%, #FFD80E 100%)',
                      backgroundSize: '400% 400%',
                      animation: 'rgbRotate 8s linear infinite',
                    } : {
                      background: 'linear-gradient(135deg, #2CD9FF 0%, rgba(135, 126, 255, 0.81) 33%, rgba(255, 255, 255, 0) 58%, rgba(122, 235, 255, 0.82) 74%, #FFD80E 100%)',
                    }}
                  >
                    <div className="bg-[#26252a] rounded-full p-[20px]">
                      <div className="bg-[#0e0d12] w-[49px] h-[49px] rounded-full flex items-center justify-center overflow-hidden p-[12px]">
                        <img
                          src={isVoiceExpanded ? iconVoiceWave : iconVoice}
                          alt="Voice"
                          className="w-[25px] h-[23px] pointer-events-none"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Right Controls - Confirm & Cancel */}
              {isVoiceExpanded && (
                <div className="flex flex-col gap-[10px] animate-slide-in-right">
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

          {/* Tool Buttons Container */}
          <div className="absolute inset-x-0 top-[120px] bottom-[40px] flex items-center justify-between px-[40px] z-20 pointer-events-none">
            {/* Page 1 */}
            <div
              className={`absolute inset-0 flex items-center justify-between px-[40px] transition-all duration-500 ease-out ${
                currentPage === 1
                  ? 'opacity-100 translate-x-0'
                  : 'opacity-0 -translate-x-[100px] pointer-events-none'
              }`}
            >
              {/* Left Column - Atendimento and Funil */}
              <div className="flex flex-col gap-[100px] -ml-[500px] pointer-events-auto">
                <ToolButton
                  type="atendimento"
                  disabled={!selectedAreas.includes('atendimento')}
                  onClick={() => handleToolClick('atendimento')}
                  animationDelay={0}
                />
                <ToolButton
                  type="funil"
                  disabled={!selectedAreas.includes('funil')}
                  onClick={() => handleToolClick('funil')}
                  animationDelay={0.5}
                />
              </div>

              {/* Right Column - Agendas and WhatsApp */}
              <div className="flex flex-col gap-[100px] mr-[-500px] pointer-events-auto">
                <ToolButton
                  type="agendas"
                  disabled={!selectedAreas.includes('agendas')}
                  onClick={() => handleToolClick('agendas')}
                  animationDelay={0.25}
                />
                <ToolButton
                  type="whatsapp"
                  disabled={!selectedAreas.includes('whatsapp')}
                  onClick={() => handleToolClick('whatsapp')}
                  animationDelay={0.75}
                />
              </div>
            </div>

            {/* Page 2 */}
            <div
              className={`absolute inset-0 flex items-center justify-between px-[40px] transition-all duration-500 ease-out ${
                currentPage === 2
                  ? 'opacity-100 translate-x-0'
                  : 'opacity-0 translate-x-[100px] pointer-events-none'
              }`}
            >
              {/* Left Column - Multi-Chat and Gestão de Contatos */}
              <div className="flex flex-col gap-[100px] -ml-[500px] pointer-events-auto">
                <ToolButton
                  type="multichat"
                  disabled={!selectedTools.includes('multichat')}
                  onClick={() => handleToolClick('multichat')}
                  animationDelay={0}
                />
                <ToolButton
                  type="contatos"
                  disabled={!selectedTools.includes('contatos')}
                  onClick={() => handleToolClick('contatos')}
                  animationDelay={0.5}
                />
              </div>

              {/* Right Column - Dashboard */}
              <div className="flex flex-col gap-[100px] mr-[-500px] pointer-events-auto">
                <ToolButton
                  type="dashboard"
                  disabled={!selectedTools.includes('dashboard')}
                  onClick={() => handleToolClick('dashboard')}
                  animationDelay={0.25}
                />
              </div>
            </div>
          </div>

          {/* Navigation Buttons - Bottom */}
          <div className="absolute bottom-[40px] left-[40px] right-[40px] z-10 pointer-events-none">
            <NavigationButtons
              onPrevious={handlePrevious}
              onNext={handleNext}
              currentPage={currentPage}
            />
          </div>
        </div>
      </div>

      {/* Modal de Atendimento ao Cliente */}
      <CustomerServiceModal
        isOpen={isServiceModalOpen}
        onClose={() => setIsServiceModalOpen(false)}
      />
    </div>
  );
};

export default DashboardScreen;
