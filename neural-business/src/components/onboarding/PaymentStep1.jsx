import { useState } from 'react';
import iconCheckPurple from '../../assets/icons/check-purple.svg';
import iconPlayCircle from '../../assets/icons/play-circle.svg';
import iconVideo from '../../assets/icons/videoicon.svg';
import iconEdit from '../../assets/icons/edit.svg';
import iconAlterNivel from '../../assets/icons/alternivel.svg';
import iconTrash from '../../assets/icons/trash.svg';
import iconPlus from '../../assets/icons/plus.svg';
import iconInfo from '../../assets/icons/info-circle.svg';
import RemoveFunctionalityModal from './RemoveFunctionalityModal';

// Agent images by level - Female
import agentLevel1Female from '../../assets/images/agents/agent-level1-female.png';
import agentLevel2Female from '../../assets/images/agents/agent-level2-female.png';
import agentLevel3Female from '../../assets/images/agents/agent-level3-female.png';
import agentLevel4Female from '../../assets/images/agents/agent-level4-female.png';
import agentLevel5Female from '../../assets/images/agents/agent-level5-female.png';

// Agent images by level - Male
import agentLevel1Male from '../../assets/images/agents/agent-level1-male.png';
import agentLevel2Male from '../../assets/images/agents/agent-level2-male.png';
import agentLevel3Male from '../../assets/images/agents/agent-level3-male.png';
import agentLevel4Male from '../../assets/images/agents/agent-level4-male.png';
import agentLevel5Male from '../../assets/images/agents/agent-level5-male.png';

const agentImagesByGender = {
  female: {
    1: agentLevel1Female,
    2: agentLevel2Female,
    3: agentLevel3Female,
    4: agentLevel4Female,
    5: agentLevel5Female,
  },
  male: {
    1: agentLevel1Male,
    2: agentLevel2Male,
    3: agentLevel3Male,
    4: agentLevel4Male,
    5: agentLevel5Male,
  },
};

const levelDescriptions = {
  1: { label: 'Ideal para começar', tags: ['Respostas básicas', 'Disponibilidade 12h/dia', 'Integração com ferramentas'] },
  2: { label: 'Mais inteligente', tags: ['Respostas avançadas', 'Disponibilidade 16h/dia', 'Integração com ferramentas'] },
  3: { label: 'Recomendado', tags: ['Respostas complexas', 'Disponibilidade 20h/dia', 'Múltiplas integrações'] },
  4: { label: 'Profissional', tags: ['Respostas especializadas', 'Disponibilidade 24h/dia', 'Integrações avançadas'] },
  5: { label: 'Máximo poder', tags: ['Respostas premium', 'Disponibilidade 24h/dia', 'Todas as integrações'] },
};

const levelPrices = {
  1: 150,
  2: 200,
  3: 280,
  4: 380,
  5: 500,
};

export const PaymentStep1 = ({
  isYearly,
  onToggleYearly,
  selectedFeatures = [],
  onFeaturesChange,
  intelligenceLevel = 1,
  agentName = 'Safira',
  agentGender = 'female',
  onIntelligenceLevelChange,
}) => {
  // Get the correct images based on gender
  const agentImages = agentImagesByGender[agentGender] || agentImagesByGender.female;
  const [showLevelSelector, setShowLevelSelector] = useState(false);
  const [currentLevel, setCurrentLevel] = useState(intelligenceLevel);
  const [tempLevel, setTempLevel] = useState(intelligenceLevel);
  const [removeModalOpen, setRemoveModalOpen] = useState(false);
  const [featureToRemove, setFeatureToRemove] = useState(null);

  const handleLevelChange = (level) => {
    setTempLevel(level);
  };

  const handleSaveLevel = () => {
    setCurrentLevel(tempLevel);
    if (onIntelligenceLevelChange) {
      onIntelligenceLevelChange(tempLevel);
    }
    setShowLevelSelector(false);
  };

  const handleCancelLevel = () => {
    setTempLevel(currentLevel);
    setShowLevelSelector(false);
  };

  const handleRemoveClick = (feature) => {
    setFeatureToRemove(feature);
    setRemoveModalOpen(true);
  };

  const handleConfirmRemove = () => {
    if (featureToRemove && onFeaturesChange) {
      onFeaturesChange(selectedFeatures.filter(f => f.id !== featureToRemove.id));
    }
    setFeatureToRemove(null);
  };

  const [features] = useState([
    {
      id: 'agent',
      name: `${agentName} nível de inteligência ${intelligenceLevel}`,
      price: 150,
      isAgent: true,
      badges: ['Respostas básicas', 'Disponibilidade 12h/dia', 'Integração com ferramentas']
    },
    { id: 'atendimento', name: 'Atendimento ao cliente', price: 150 },
    { id: 'whatsapp', name: 'Campanhas de WhatsApp', price: 150, hasConnections: true, connections: 1 },
    { id: 'agendas', name: 'Gestão de agendas', price: 150 },
  ]);

  const total = features.reduce((acc, f) => acc + f.price, 0);

  return (
    <div className="flex flex-col gap-[15px] w-full">
      {/* Recurrence Toggle */}
      <div className="bg-[rgba(38,37,42,0.4)] rounded-[8px] p-[10px] flex items-center justify-between">
        <div className="flex gap-[5px] items-center">
          <span className="typography-text-md-semibold text-[#fcfcfc]">Recorrência</span>
          <span className="bg-[rgba(106,90,205,0.1)] border border-[#6a5acd] rounded-[6px] px-[8px] py-[2px] typography-text-xs-medium text-[#fcfcfc]">
            {isYearly ? 'Anual' : 'Mensal'}
          </span>
        </div>
        <div className="flex gap-[8px] items-center">
          <button
            onClick={onToggleYearly}
            className={`w-[36px] h-[20px] rounded-[12px] p-[2px] cursor-pointer transition-colors ${
              isYearly ? 'bg-[#6a5acd]' : 'bg-[#26252a] border border-[#565659]'
            }`}
          >
            <div
              className={`w-[16px] h-[16px] rounded-full bg-[#fcfcfc] transition-transform ${
                isYearly ? 'translate-x-[16px]' : 'translate-x-0'
              }`}
            />
          </button>
          <span className="typography-text-sm-medium text-[#fcfcfc]">Anual</span>
        </div>
      </div>

      {/* Agent Intelligence Section */}
      <div className="bg-[#26252a] border border-[#3e3d41] rounded-[8px] overflow-hidden">
        <div className="border-b border-[#3e3d41] p-[10px]">
          <span className="typography-text-md-semibold text-[#fcfcfc]">Inteligência do agente</span>
        </div>
        <div className="bg-[#0e0d12] p-[15px] flex flex-col gap-[10px]">
          {/* Alert */}
          <div className="bg-[rgba(35,26,90,0.4)] border border-[#6a5acd] rounded-[8px] px-[15px] py-[10px] flex items-center gap-[10px]">
            <img src={iconInfo} alt="" className="w-[20px] h-[20px]" style={{ filter: 'brightness(0) saturate(100%) invert(45%) sepia(63%) saturate(747%) hue-rotate(213deg) brightness(91%) contrast(91%)' }} />
            <span className="typography-text-sm-medium text-[#d1e9ff] flex-1">
              O seu agente possui nível {currentLevel} de inteligência.
            </span>
            <button
              onClick={() => setShowLevelSelector(!showLevelSelector)}
              className="bg-[#26252a] border border-[#3e3d41] rounded-[8px] px-[10px] py-[5px] flex items-center gap-[8px] cursor-pointer hover:bg-[#3e3d41] transition-colors"
            >
              <img src={iconAlterNivel} alt="" className="w-[20px] h-[20px]" />
              <span className="typography-text-sm-semibold text-[#fcfcfc]">Alterar nível</span>
            </button>
          </div>

          {/* Agent Card */}
          <div className="bg-[rgba(38,37,42,0.4)] border border-[#6a5acd] rounded-[8px] p-[10px] flex items-center justify-between">
            <div className="flex gap-[15px] items-center">
              <div className="w-[91px] h-[91px] rounded-full overflow-hidden bg-[#26252a]">
                <img
                  src={agentImages[currentLevel]}
                  alt="Agent"
                  className="w-full h-full object-cover transition-all duration-300"
                />
              </div>
              <div className="flex flex-col gap-[8px]">
                <span className="typography-text-sm-medium text-[#fcfcfc]">
                  {agentName} nível de inteligência {currentLevel}
                </span>
                <div className="flex flex-wrap gap-[10px]">
                  {levelDescriptions[currentLevel].tags.map((badge) => (
                    <span
                      key={badge}
                      className="bg-[#0e0d12] border border-[#3e3d41] rounded-[6px] px-[8px] py-[2px] typography-text-xs-medium text-[#fcfcfc]"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
                <button className="bg-[#26252a] border border-[#3e3d41] rounded-[8px] px-[14px] py-[5px] flex items-center gap-[8px] w-fit cursor-pointer hover:bg-[#1a191e] transition-colors">
                  <img src={iconVideo} alt="" className="w-[20px] h-[20px]" />
                  <span className="typography-text-sm-semibold text-[#fcfcfc]">Vídeo</span>
                </button>
              </div>
            </div>
            <div className="flex flex-col items-end">
              <span className="typography-text-xl-medium text-[#fcfcfc]">R$ {levelPrices[currentLevel].toFixed(2).replace('.', ',')}</span>
              <span className="typography-text-xs-medium text-[#9f9ea0]">/mês</span>
            </div>
          </div>

          {/* Intelligence Level Selector - Expandable */}
          {showLevelSelector && (
            <div className="bg-[#1a1a1f] border border-[#3e3d41] rounded-[8px] p-[20px] mt-[10px] animate-fade-in">
              {/* Level Selector Header */}
              <div className="flex items-center justify-between mb-[15px]">
                <div className="flex flex-col">
                  <span className="typography-text-sm-semibold text-[#fcfcfc]">Nível de inteligência</span>
                  <span className="text-[12px] text-[#9f9ea0]">{levelDescriptions[tempLevel].label}</span>
                </div>
                <span className="bg-[#26252a] border border-[#3e3d41] rounded-[6px] px-[10px] py-[4px] text-[12px] text-[#fcfcfc]">
                  Nível {tempLevel} de inteligência
                </span>
              </div>

              {/* Slider */}
              <div className="relative pt-[10px] pb-[5px] px-[40px]">
                <div className="relative h-[4px] bg-[#3e3d41] rounded-full">
                  <div
                    className="absolute h-full bg-[#6a5acd] rounded-full transition-all duration-200"
                    style={{ width: `${((tempLevel - 1) / 4) * 100}%` }}
                  />
                  {/* Slider dots */}
                  {[1, 2, 3, 4, 5].map((level) => (
                    <button
                      key={level}
                      onClick={() => handleLevelChange(level)}
                      className={`absolute top-1/2 -translate-y-1/2 w-[14px] h-[14px] rounded-full border-2 transition-all cursor-pointer ${
                        level <= tempLevel
                          ? 'bg-[#6a5acd] border-[#6a5acd]'
                          : 'bg-[#26252a] border-[#565659]'
                      } ${level === tempLevel ? 'scale-125' : ''}`}
                      style={{ left: `calc(${((level - 1) / 4) * 100}% - 7px)` }}
                    />
                  ))}
                </div>
                {/* Level numbers */}
                <div className="relative mt-[10px] h-[16px]">
                  {[1, 2, 3, 4, 5].map((level) => (
                    <span
                      key={level}
                      className={`absolute typography-text-xs-medium transition-colors -translate-x-1/2 ${
                        level === tempLevel ? 'text-[#fcfcfc]' : 'text-[#565659]'
                      }`}
                      style={{ left: `${((level - 1) / 4) * 100}%` }}
                    >
                      {level}
                    </span>
                  ))}
                </div>
              </div>

              {/* Level Preview Cards */}
              <div className="flex gap-[8px] mt-[15px]">
                {[1, 2, 3, 4, 5].map((level) => (
                  <button
                    key={level}
                    onClick={() => handleLevelChange(level)}
                    className={`flex-1 bg-[#26252a] border rounded-[8px] p-[10px] flex flex-col items-center gap-[8px] cursor-pointer transition-all ${
                      level === tempLevel
                        ? 'border-[#6a5acd] bg-[rgba(35,26,90,0.4)]'
                        : 'border-[#3e3d41] hover:border-[#565659]'
                    }`}
                  >
                    <div className="w-[52px] h-[52px] rounded-full overflow-hidden bg-[#0e0d12]">
                      <img
                        src={agentImages[level]}
                        alt={`Nível ${level}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className={`typography-text-xxs-medium ${level === tempLevel ? 'text-[#fcfcfc]' : 'text-[#9f9ea0]'}`}>
                      Nível {level}
                    </span>
                  </button>
                ))}
              </div>

              {/* Info Message */}
              <div className="bg-[rgba(38,37,42,0.4)] border border-[#3e3d41] rounded-[8px] px-[15px] py-[10px] flex items-start gap-[10px] mt-[15px]">
                <img src={iconInfo} alt="" className="w-[18px] h-[18px] mt-[2px]" style={{ filter: 'brightness(0) saturate(100%) invert(45%) sepia(63%) saturate(747%) hue-rotate(213deg) brightness(91%) contrast(91%)' }} />
                <span className="text-[12px] text-[#d1e9ff] flex-1">
                  <strong>Nível de Inteligência:</strong> Determina a complexidade e precisão das respostas. Nível 1 é básico, Nível 5 oferece a maior capacidade de processamento e compreensão.
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-[10px] mt-[15px]">
                <button
                  onClick={handleCancelLevel}
                  className="bg-transparent border border-[#3e3d41] rounded-[8px] px-[20px] py-[8px] typography-text-sm-medium text-[#fcfcfc] cursor-pointer hover:border-[#565659] transition-colors"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleSaveLevel}
                  className="bg-[#6a5acd] rounded-[8px] px-[20px] py-[8px] typography-text-sm-medium text-[#fcfcfc] cursor-pointer hover:bg-[#7a6add] transition-colors"
                >
                  Salvar alterações
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Active Features Section */}
      <div className="bg-[#26252a] border border-[#3e3d41] rounded-[8px] overflow-hidden">
        <div className="border-b border-[#3e3d41] p-[10px] flex items-center justify-between">
          <span className="typography-text-md-semibold text-[#fcfcfc]">Funcionalidades ativas</span>
          <span className="typography-text-sm-regular text-[#9f9ea0]">
            {features.length} funcionalidade(s) selecionada(s)
          </span>
        </div>
        <div className="bg-[#0e0d12] px-[15px] py-[10px] flex flex-col gap-[10px]">
          {/* First Feature (Agent) - Highlighted */}
          <div className="bg-[rgba(38,37,42,0.4)] border border-[#6a5acd] rounded-[8px] p-[10px] flex items-center justify-between h-[72px]">
            <div className="flex gap-[10px] items-center">
              <img src={iconCheckPurple} alt="" className="w-[20px] h-[20px]" />
              <div className="flex flex-col">
                <span className="typography-text-md-medium text-[#fcfcfc]">{agentName} nível de inteligência {intelligenceLevel}</span>
                <div className="flex items-center">
                  <span className="typography-text-sm-medium text-[#f6fef9]">R$ 150,00</span>
                  <span className="typography-text-xs-medium text-[#9f9ea0]">/mês</span>
                </div>
              </div>
            </div>
            <div className="flex gap-[10px] items-center">
              <button className="bg-[#26252a] border border-[#3e3d41] rounded-[8px] px-[14px] py-[5px] flex items-center gap-[8px] cursor-pointer hover:bg-[#1a191e] transition-colors">
                <img src={iconVideo} alt="" className="w-[20px] h-[20px]" />
                <span className="typography-text-sm-semibold text-[#fcfcfc]">Vídeo</span>
              </button>
              <button className="bg-[#26252a] border border-[#3e3d41] rounded-full p-[5px] cursor-pointer hover:bg-[#3e3d41] transition-colors">
                <img src={iconAlterNivel} alt="" className="w-[20px] h-[20px]" />
              </button>
            </div>
          </div>

          <div className="bg-[#3e3d41] h-px w-full rounded-full" />

          {/* Other Features */}
          {features.slice(1).map((feature) => (
            <div key={feature.id} className="bg-[rgba(38,37,42,0.4)] border border-[#3e3d41] rounded-[8px] p-[10px] flex flex-col gap-[5px]">
              <div className="flex items-center justify-between">
                <div className="flex gap-[10px] items-center">
                  <img src={iconCheckPurple} alt="" className="w-[20px] h-[20px]" />
                  <div className="flex flex-col">
                    <span className="typography-text-md-medium text-[#fcfcfc]">{feature.name}</span>
                    <div className="flex items-center">
                      <span className="typography-text-sm-medium text-[#f6fef9]">R$ {feature.price.toFixed(2).replace('.', ',')}</span>
                      <span className="typography-text-xs-medium text-[#9f9ea0]">/mês</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-[10px] items-center">
                  <button className="bg-[#26252a] border border-[#3e3d41] rounded-[8px] px-[14px] py-[5px] flex items-center gap-[8px] cursor-pointer hover:bg-[#1a191e] transition-colors">
                    <img src={iconVideo} alt="" className="w-[20px] h-[20px]" />
                    <span className="typography-text-sm-semibold text-[#fcfcfc]">Vídeo</span>
                  </button>
                  <button
                    onClick={() => handleRemoveClick(feature)}
                    className="bg-[rgba(122,39,26,0.2)] rounded-full p-[5px] cursor-pointer hover:bg-[rgba(122,39,26,0.4)] transition-colors"
                  >
                    <img src={iconTrash} alt="" className="w-[20px] h-[20px]" style={{ filter: 'brightness(0) saturate(100%) invert(36%) sepia(97%) saturate(1544%) hue-rotate(340deg) brightness(96%) contrast(93%)' }} />
                  </button>
                </div>
              </div>
              {feature.hasConnections && (
                <div className="bg-[rgba(38,37,42,0.4)] rounded-[4px] px-[10px] py-[5px] flex items-center justify-between">
                  <span className="typography-text-sm-regular text-[#fcfcfc]">Valor unitário da conexão: R$ 30,00</span>
                  <div className="bg-[#26252a] border border-[#3e3d41] rounded-[8px] px-[8px] py-[6px] flex items-center justify-between w-[82px]">
                    <button className="text-[#6e6e71] hover:text-[#fcfcfc] transition-colors cursor-pointer">−</button>
                    <span className="typography-text-sm-regular text-[#9f9ea0]">{feature.connections}</span>
                    <button className="text-[#fcfcfc] hover:text-[#6a5acd] transition-colors cursor-pointer">+</button>
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* Add Features Button */}
          <button className="bg-[#6a5acd] rounded-[8px] px-[14px] py-[8px] flex items-center gap-[8px] w-fit cursor-pointer hover:bg-[#7a6add] transition-colors">
            <img src={iconPlus} alt="" className="w-[20px] h-[20px] brightness-0 invert" />
            <span className="typography-text-sm-semibold text-[#fcfcfc]">Adicionar funcionalidades</span>
          </button>
        </div>

        {/* Total */}
        <div className="bg-[rgba(38,37,42,0.4)] border-t border-[#3e3d41] px-[10px] py-[15px] flex justify-end">
          <span className="typography-text-md-semibold text-[#fcfcfc]">
            Total: R$ {total.toFixed(2).replace('.', ',')}
          </span>
        </div>
      </div>

      {/* Remove Functionality Modal */}
      <RemoveFunctionalityModal
        isOpen={removeModalOpen}
        onClose={() => setRemoveModalOpen(false)}
        onConfirm={handleConfirmRemove}
        featureName={featureToRemove?.name}
      />
    </div>
  );
};

export default PaymentStep1;
