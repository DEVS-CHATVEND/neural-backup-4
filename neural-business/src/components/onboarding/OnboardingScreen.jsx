import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { OnboardingHeader } from './OnboardingHeader';
import { WelcomeDialog } from './WelcomeDialog';
import { NameGenderDialog } from './NameGenderDialog';
import { CompanyNameDialog } from './CompanyNameDialog';
import { AboutCompanyDialog } from './AboutCompanyDialog';
import { CompanySummaryDialog } from './CompanySummaryDialog';
import { AreasDialog } from './AreasDialog';
import { ConfigurationDialog } from './ConfigurationDialog';
import { SkipConfirmationDialog } from './SkipConfirmationDialog';
import { FinalConfirmationDialog } from './FinalConfirmationDialog';
import { AgentSection } from './AgentSection';
import { PaymentModal } from './PaymentModal';
import backgroundVideo from '/backgroundvideo/background.mp4';
import iconRotatePhone from '../../assets/icons/rotate-phone.svg';

export const OnboardingScreen = ({
  onLanguageToggle,
  onNotificationPress,
  onSettingsPress,
  onMenuPress,
  onRepeat,
  onStartJourney,
}) => {
  const [currentStep, setCurrentStep] = useState('welcome'); // 'welcome', 'nameGender', 'companyName', 'aboutCompany', 'companySummary', 'voiceIntro', 'areasSelection', 'configuration', 'skipConfirmation', 'finalConfirmation'
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isPortrait, setIsPortrait] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile and orientation
  useEffect(() => {
    const checkMobileAndOrientation = () => {
      const mobile = window.innerWidth <= 1024 || 'ontouchstart' in window;
      const portrait = window.innerHeight > window.innerWidth;
      setIsMobile(mobile);
      setIsPortrait(mobile && portrait);
    };

    checkMobileAndOrientation();
    window.addEventListener('resize', checkMobileAndOrientation);
    window.addEventListener('orientationchange', checkMobileAndOrientation);

    return () => {
      window.removeEventListener('resize', checkMobileAndOrientation);
      window.removeEventListener('orientationchange', checkMobileAndOrientation);
    };
  }, []);

  const [onboardingData, setOnboardingData] = useState({
    agentName: '',
    gender: 'Feminino',
    companyName: 'Neural Business',
    companyDescription: '',
    uploadedFiles: [],
    selectedAreas: ['atendimento', 'agendas'],
    selectedTools: ['dashboard'],
  });

  // Estado para controlar a tooltip de áreas
  const [showAreasTooltip, setShowAreasTooltip] = useState(false);

  // Estado para controlar quando o agente está falando
  const [isAgentTalking, setIsAgentTalking] = useState(true);

  // Alterna entre talking e breathing baseado no step
  useEffect(() => {
    // Agente começa falando quando muda de step
    setIsAgentTalking(true);

    // Após 3 segundos (tempo de "ler" o texto), volta a respirar
    const timer = setTimeout(() => {
      setIsAgentTalking(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, [currentStep]);
  const handleVideoError = (e) => {
    console.error('Erro ao carregar vídeo:', e);
    console.log('Caminho do vídeo:', backgroundVideo);
  };

  const handleStartJourney = () => {
    setCurrentStep('nameGender');
  };

  const handleBackToWelcome = () => {
    setCurrentStep('welcome');
  };

  const handleNameGenderNext = (data) => {
    setOnboardingData(prevData => ({ ...prevData, ...data }));
    setCurrentStep('companyName');
  };

  const handleGenderChange = (gender) => {
    setOnboardingData(prevData => ({ ...prevData, gender }));
  };

  const handleBackToNameGender = () => {
    setCurrentStep('nameGender');
  };

  const handleKeepCompanyName = (companyName) => {
    setOnboardingData(prevData => ({ ...prevData, companyName }));
    // Proceed to aboutCompany step
    setCurrentStep('aboutCompany');
  };

  const handleChangeCompanyName = (companyName) => {
    setOnboardingData(prevData => ({ ...prevData, companyName }));
    // Proceed to aboutCompany step
    setCurrentStep('aboutCompany');
  };

  const handleBackToCompanyName = () => {
    setCurrentStep('companyName');
  };

  const handleAboutCompanyNext = (data) => {
    setOnboardingData(prevData => ({ ...prevData, ...data }));
    // Proceed to company summary step
    setCurrentStep('companySummary');
  };

  const handleBackToAboutCompany = () => {
    setCurrentStep('aboutCompany');
  };

  const handleSummaryConfirm = () => {
    // Go to voice intro step
    setCurrentStep('voiceIntro');
  };

  const handleSummaryAddMore = () => {
    // Go back to about company to add more details
    setCurrentStep('aboutCompany');
  };

  const handleTooltipUnderstood = () => {
    // Go to areas selection step and show areas tooltip
    setCurrentStep('areasSelection');
    setShowAreasTooltip(true);
  };

  const handleAreasTooltipUnderstood = () => {
    setShowAreasTooltip(false);
  };

  const handleBackToSummary = () => {
    setCurrentStep('companySummary');
  };

  const handleAreasNext = () => {
    // Go to configuration step and hide areas tooltip
    setCurrentStep('configuration');
    setShowAreasTooltip(false);
  };

  const handleBackToAreas = () => {
    setCurrentStep('areasSelection');
  };

  const handleStartConfiguration = () => {
    // Go to final confirmation dialog
    setCurrentStep('finalConfirmation');
  };

  const handleSkipConfiguration = () => {
    // Show skip confirmation dialog
    setCurrentStep('skipConfirmation');
  };

  const handleContinueConfiguration = () => {
    // Go to final confirmation dialog (user clicked "Claro, vamos lá")
    setCurrentStep('finalConfirmation');
  };

  const handleConfigureLater = () => {
    // Skip and complete onboarding
    if (onStartJourney) {
      onStartJourney(onboardingData);
    }
  };

  const handleBackToConfiguration = () => {
    setCurrentStep('configuration');
  };

  const handleStartFreeTrial = () => {
    // Start free trial and complete onboarding
    if (onStartJourney) {
      onStartJourney({ ...onboardingData, paymentType: 'freeTrial' });
    }
  };

  const handleMakePayment = () => {
    // Open payment modal
    setIsPaymentModalOpen(true);
  };

  const handlePaymentComplete = (paymentData) => {
    setIsPaymentModalOpen(false);
    if (onStartJourney) {
      onStartJourney({ ...onboardingData, paymentType: 'payment', ...paymentData });
    }
  };

  const setSelectedAreas = (areas) => {
    setOnboardingData(prevData => ({ ...prevData, selectedAreas: areas }));
  };

  const setSelectedTools = (tools) => {
    setOnboardingData(prevData => ({ ...prevData, selectedTools: tools }));
  };

  // Determine AgentSection props based on current step
  const showVoiceButton = currentStep === 'voiceIntro' || currentStep === 'areasSelection' || currentStep === 'configuration' || currentStep === 'skipConfirmation' || currentStep === 'finalConfirmation';
  const showTooltip = currentStep === 'voiceIntro';


  // Get the first selected area name for configuration dialog
  const getAreaName = () => {
    const areaNames = {
      'atendimento': 'Atendimento ao cliente',
      'whatsapp': 'Campanhas de WhatsApp',
      'funil': 'Funil de vendas (NeuralSales)',
      'agendas': 'Gestão de agendas',
    };
    const firstArea = onboardingData.selectedAreas[0];
    return areaNames[firstArea] || 'Atendimento ao cliente';
  };

  // Show rotate screen overlay when in portrait mode on mobile
  if (isPortrait) {
    return (
      <div className="min-h-screen bg-[#0e0d12] flex flex-col items-center justify-center gap-6 p-8">
        <img
          src={iconRotatePhone}
          alt="Rotate phone"
          className="w-24 h-24 animate-pulse"
        />
        <div className="text-center">
          <h2 className="text-[#fcfcfc] typography-display-sm-semibold mb-2">
            Gire seu dispositivo
          </h2>
          <p className="text-[#a0a0a0] typography-text-md-regular max-w-[280px]">
            Para uma melhor experiência no onboarding, por favor coloque seu dispositivo na horizontal.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen w-screen bg-[#0e0d12] relative overflow-hidden">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        src={backgroundVideo}
        onError={handleVideoError}
        onLoadedData={() => console.log('Vídeo carregado com sucesso!')}
      >
        <source src={backgroundVideo} type="video/mp4" />
        Seu navegador não suporta vídeos HTML5.
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/30 pointer-events-none"></div>

      {/* Tooltip Highlight Overlay - aparece quando showTooltip está ativo */}
      {showTooltip && createPortal(
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            zIndex: 9990,
            pointerEvents: 'none',
          }}
        />,
        document.body
      )}

      {/* Content */}
      <div className="relative z-10 flex flex-col h-screen">
        {/* Header Section */}
        <OnboardingHeader
          onLanguageToggle={onLanguageToggle}
          onNotificationPress={onNotificationPress}
          onSettingsPress={onSettingsPress}
          onMenuPress={onMenuPress}
        />

        {/* Main Content Area */}
        <div className="flex-1 relative">
          {/* Agent Section - Left Side */}
          <AgentSection
            showVoiceButton={showVoiceButton}
            showTooltip={showTooltip}
            showAreasTooltip={showAreasTooltip}
            onTooltipUnderstood={handleTooltipUnderstood}
            onAreasTooltipUnderstood={handleAreasTooltipUnderstood}
            gender={onboardingData.gender}
            isTalking={isAgentTalking}
          />

          {/* Dialog - Right Side */}
          <div className="absolute right-[300px] xl:right-[520px] top-[48px] z-20">
            {currentStep === 'welcome' && (
              <WelcomeDialog
                onRepeat={onRepeat}
                onStartJourney={handleStartJourney}
              />
            )}
            {currentStep === 'nameGender' && (
              <NameGenderDialog
                onBack={handleBackToWelcome}
                onRepeat={onRepeat}
                onNext={handleNameGenderNext}
                onGenderChange={handleGenderChange}
              />
            )}
            {currentStep === 'companyName' && (
              <CompanyNameDialog
                agentName={onboardingData.agentName}
                companyName={onboardingData.companyName}
                onBack={handleBackToNameGender}
                onRepeat={onRepeat}
                onKeepName={handleKeepCompanyName}
                onChangeName={handleChangeCompanyName}
              />
            )}
            {currentStep === 'aboutCompany' && (
              <AboutCompanyDialog
                onBack={handleBackToCompanyName}
                onRepeat={onRepeat}
                onNext={handleAboutCompanyNext}
              />
            )}
            {currentStep === 'companySummary' && (
              <CompanySummaryDialog
                companyDescription={onboardingData.companyDescription}
                onBack={handleBackToAboutCompany}
                onRepeat={onRepeat}
                onConfirm={handleSummaryConfirm}
                onAddMore={handleSummaryAddMore}
              />
            )}
            {currentStep === 'areasSelection' && (
              <AreasDialog
                selectedAreas={onboardingData.selectedAreas}
                setSelectedAreas={setSelectedAreas}
                selectedTools={onboardingData.selectedTools}
                setSelectedTools={setSelectedTools}
                onBack={handleBackToSummary}
                onRepeat={onRepeat}
                onNext={handleAreasNext}
              />
            )}
            {currentStep === 'configuration' && (
              <ConfigurationDialog
                areaName={getAreaName()}
                onBack={handleBackToAreas}
                onRepeat={onRepeat}
                onStartConfiguration={handleStartConfiguration}
                onSkip={handleSkipConfiguration}
              />
            )}
            {currentStep === 'skipConfirmation' && (
              <SkipConfirmationDialog
                onRepeat={onRepeat}
                onContinue={handleContinueConfiguration}
                onConfigureLater={handleConfigureLater}
              />
            )}
            {currentStep === 'finalConfirmation' && (
              <FinalConfirmationDialog
                onBack={handleBackToConfiguration}
                onRepeat={onRepeat}
                onStartFreeTrial={handleStartFreeTrial}
                onMakePayment={handleMakePayment}
              />
            )}
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      <PaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        onComplete={handlePaymentComplete}
        agentName={onboardingData.agentName || 'Safira'}
        intelligenceLevel={1}
        agentGender={onboardingData.gender === 'Masculino' ? 'male' : 'female'}
      />
    </div>
  );
};

export default OnboardingScreen;
