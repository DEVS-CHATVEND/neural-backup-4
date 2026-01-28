import { useState, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { AgentVoiceButton } from './AgentVoiceButton';
import { AgentTooltip } from './AgentTooltip';
import { AgentAreasTooltip } from './AgentAreasTooltip';
import imgEclipse from '../../assets/images/eclipse.svg';

// Agent videos by gender (level 1 for onboarding)
import lvl1BreathingFem from '../../assets/images/agents-videos/assistente lvl 1 breathing v-final - fem.webm';
import lvl1BreathingMasc from '../../assets/images/agents-videos/assistente lvl 1 breathing v-final - masc.webm';

export const AgentSection = ({
  showVoiceButton = false,
  showTooltip = false,
  showAreasTooltip = false,
  onVoiceClick,
  onTooltipUnderstood,
  onAreasTooltipUnderstood,
  gender = 'Feminino',
}) => {
  const [isTransitioning, setIsTransitioning] = useState(false);
  const prevGenderRef = useRef(gender);

  // Drag state for voice button
  const [position, setPosition] = useState({ x: 670, y: 50 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0, posX: 0, posY: 0 });

  // Drag handlers
  const handleMouseDown = (e) => {
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      posX: position.x,
      posY: position.y
    };
    e.preventDefault();
  };

  const handleMouseMove = useCallback((e) => {
    if (!isDragging) return;

    const deltaX = e.clientX - dragStartRef.current.x;
    const deltaY = dragStartRef.current.y - e.clientY; // Inverted because we use bottom

    // Calculate new position with bounds
    const newX = Math.max(0, Math.min(window.innerWidth - 100, dragStartRef.current.posX + deltaX));
    const newY = Math.max(0, Math.min(window.innerHeight - 100, dragStartRef.current.posY + deltaY));

    setPosition({ x: newX, y: newY });
  }, [isDragging]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  // Add global event listeners for drag
  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, handleMouseMove, handleMouseUp]);

  // Get current agent video based on gender
  const breathingVideo = gender === 'Masculino' ? lvl1BreathingMasc : lvl1BreathingFem;

  // Detect gender change and trigger animation
  useEffect(() => {
    if (gender !== prevGenderRef.current) {
      setIsTransitioning(true);
      prevGenderRef.current = gender;

      const timer = setTimeout(() => {
        setIsTransitioning(false);
      }, 800);

      return () => clearTimeout(timer);
    }
  }, [gender]);

  return (
    <>
      <div className="fixed bottom-[-20px] left-0 overflow-visible z-[1]">
        {/* Eclipse/Glow Effect */}
        <div className="absolute left-[280px] top-[45%] -translate-y-1/2 w-[338px] h-[341px] pointer-events-none">
          <img
            src={imgEclipse}
            alt=""
            className="w-[700px] h-[700px] absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-80"
          />
        </div>

        {/* Agent Image */}
        <div className="relative">
          {/* Color Flash Overlay */}
          {isTransitioning && (
            <div className="absolute inset-0 z-20 pointer-events-none animate-color-flash bg-gradient-to-b from-[#2cd9ff]/60 via-[#6a5acd]/40 to-transparent" />
          )}

          {/* Vídeo Breathing */}
          <video
            src={breathingVideo}
            autoPlay
            loop
            muted
            playsInline
            className={`h-[88vh] w-auto pointer-events-none ${
              isTransitioning ? 'animate-agent-transition' : ''
            }`}
          />
        </div>
      </div>

      {/* Tooltip fixo - posição independente do botão */}
      {showTooltip && createPortal(
        <div
          style={{
            position: 'fixed',
            right: '720px',
            bottom: '180px',
            zIndex: 9999,
          }}
        >
          <AgentTooltip onUnderstood={onTooltipUnderstood} />
        </div>,
        document.body
      )}

      {/* Areas Tooltip - à esquerda do botão de voz */}
      {showAreasTooltip && createPortal(
        <div
          style={{
            position: 'fixed',
            left: `${position.x - 340}px`,
            bottom: `${position.y + 20}px`,
            zIndex: 9999,
          }}
        >
          <AgentAreasTooltip onUnderstood={onAreasTooltipUnderstood} />
        </div>,
        document.body
      )}

      {/* Voice Button - Draggable fixed position */}
      {showVoiceButton && createPortal(
        <div
          style={{
            position: 'fixed',
            left: `${position.x}px`,
            bottom: `${position.y}px`,
            zIndex: 9999,
          }}
        >
          {/* Drag Handle - Outer ring that can be grabbed */}
          <div
            className={`relative ${isDragging ? 'cursor-grabbing' : ''}`}
            onMouseDown={handleMouseDown}
          >
            {/* Drag indicator ring - visible on hover */}
            <div className={`absolute -inset-2 rounded-full border-2 border-transparent hover:border-[#2cd9ff]/30 transition-colors ${isDragging ? 'border-[#2cd9ff]/50' : ''} ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`} />

            {/* Voice Button */}
            <AgentVoiceButton onClick={onVoiceClick} />
          </div>
        </div>,
        document.body
      )}
    </>
  );
};
