import { useState, useEffect } from "react";
import { OnboardingScreen } from "./components/onboarding/OnboardingScreen";
import { DashboardScreen } from "./components/dashboard/DashboardScreen";
import { LoadingScreen } from "./components/loading/LoadingScreen";
import { PlanModals } from "./components/onboarding/PlanModals";
import { ChatSimulation } from "./components/chat/ChatSimulation";
import { AuthSuccessModal } from "./components/auth/AuthSuccessModal";
import { useImagePreloader } from "./hooks/useImagePreloader";
import { useAuthParams } from "./hooks/useAuthParams";

// Imagens dos agentes para preload
import agentLevel1Female from './assets/images/agents/agent-level1-female.png';
import agentLevel1Male from './assets/images/agents/agent-level1-male.png';
import agentLevel2Female from './assets/images/agents/agent-level2-female.png';
import agentLevel2Male from './assets/images/agents/agent-level2-male.png';
import agentLevel3Female from './assets/images/agents/agent-level3-female.png';
import agentLevel3Male from './assets/images/agents/agent-level3-male.png';
import agentLevel4Female from './assets/images/agents/agent-level4-female.png';
import agentLevel4Male from './assets/images/agents/agent-level4-male.png';
import agentLevel5Female from './assets/images/agents/agent-level5-female.png';
import agentLevel5Male from './assets/images/agents/agent-level5-male.png';

// Array de todas as imagens dos agentes
const AGENT_IMAGES = [
  agentLevel1Female,
  agentLevel1Male,
  agentLevel2Female,
  agentLevel2Male,
  agentLevel3Female,
  agentLevel3Male,
  agentLevel4Female,
  agentLevel4Male,
  agentLevel5Female,
  agentLevel5Male,
];

function App() {
  const [currentScreen, setCurrentScreen] = useState('onboarding'); // 'onboarding' or 'dashboard'
  const [onboardingData, setOnboardingData] = useState(null);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [authModal, setAuthModal] = useState({ show: false, user: null });

  // Captura parâmetros de autenticação da URL e salva no localStorage
  useAuthParams();

  // Escutar evento de sucesso de autenticação do Xano
  useEffect(() => {
    const handleAuthSuccess = (e) => {
      console.log('[App] Autenticação confirmada:', e.detail.user);
      setAuthModal({ show: true, user: e.detail.user });
    };
    window.addEventListener('authSuccess', handleAuthSuccess);
    return () => window.removeEventListener('authSuccess', handleAuthSuccess);
  }, []);

  // Event listeners para abrir/fechar chat via console
  useEffect(() => {
    const handleOpenChat = () => setIsChatOpen(true);
    const handleCloseChat = () => setIsChatOpen(false);

    window.addEventListener('openChatSimulation', handleOpenChat);
    window.addEventListener('closeChatSimulation', handleCloseChat);

    // Registra comandos no console
    window.openChat = () => {
      setIsChatOpen(true);
      console.log('Chat aberto! Use window.closeChat() ou pressione ESC para fechar.');
    };
    window.closeChat = () => {
      setIsChatOpen(false);
      console.log('Chat fechado!');
    };
    Object.defineProperty(window, 'chat', {
      get: function() {
        window.openChat();
        return 'Abrindo chat...';
      },
      configurable: true
    });

    return () => {
      window.removeEventListener('openChatSimulation', handleOpenChat);
      window.removeEventListener('closeChatSimulation', handleCloseChat);
    };
  }, []);

  // Preload das imagens dos agentes (level 1 primeiro, resto em background)
  // Índices 0 e 1 = level 1 female e male
  const { isLoaded } = useImagePreloader(AGENT_IMAGES, [0, 1]);

  const handleLanguageToggle = () => {
    console.log('Language toggle clicked');
  };

  const handleNotificationPress = () => {
    console.log('Notification pressed');
  };

  const handleSettingsPress = () => {
    console.log('Settings pressed');
  };

  const handleMenuPress = () => {
    console.log('Menu pressed');
  };

  const handleRepeat = () => {
    console.log('Repeat clicked');
  };

  const handleStartJourney = (data) => {
    console.log('Start journey clicked with data:', data);
    setOnboardingData(data);
    setCurrentScreen('dashboard');
  };

  return (
    <>
      <LoadingScreen isLoading={!isLoaded} />
      <PlanModals />
      <ChatSimulation isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
      <AuthSuccessModal
        isOpen={authModal.show}
        onClose={() => setAuthModal({ show: false, user: null })}
        user={authModal.user}
      />

      {currentScreen === 'dashboard' ? (
        <DashboardScreen
          onLanguageToggle={handleLanguageToggle}
          onNotificationPress={handleNotificationPress}
          onSettingsPress={handleSettingsPress}
          onMenuPress={handleMenuPress}
          selectedAreas={onboardingData?.selectedAreas || ['atendimento', 'agendas', 'funil', 'whatsapp']}
          gender={onboardingData?.gender || 'Feminino'}
        />
      ) : (
        <OnboardingScreen
          onLanguageToggle={handleLanguageToggle}
          onNotificationPress={handleNotificationPress}
          onSettingsPress={handleSettingsPress}
          onMenuPress={handleMenuPress}
          onRepeat={handleRepeat}
          onStartJourney={handleStartJourney}
        />
      )}
    </>
  );
}

export default App;
