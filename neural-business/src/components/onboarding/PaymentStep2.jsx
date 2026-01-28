import iconCheckPurple from '../../assets/icons/check-purple.svg';
import iconInfo from '../../assets/icons/info-circle.svg';

const levelPrices = {
  1: 150,
  2: 200,
  3: 280,
  4: 380,
  5: 500,
};

export const PaymentStep2 = ({
  isYearly,
  onToggleYearly,
  selectedFeatures = [],
  intelligenceLevel = 1,
  agentName = 'Safira',
}) => {
  // Funcionalidades antigas (mockadas para demonstração)
  const oldFeatures = [
    { id: 'agent', name: `${agentName} nível de inteligência ${intelligenceLevel}`, price: levelPrices[intelligenceLevel] },
    { id: 'atendimento', name: 'Atendimento ao cliente', price: 150 },
    { id: 'agendas', name: 'Gestão de agendas', price: 150 },
  ];

  // Novas funcionalidades baseadas nas selecionadas
  const newFeatures = [
    { id: 'agent', name: `${agentName} nível de inteligência ${intelligenceLevel}`, price: levelPrices[intelligenceLevel] },
    { id: 'atendimento', name: 'Atendimento ao cliente', price: 150 },
    { id: 'whatsapp', name: 'Campanhas de WhatsApp', price: 150 },
    { id: 'agendas', name: 'Gestão de agendas', price: 150 },
    { id: 'funil', name: 'Funil de vendas (NeuralSales)', price: 150 },
    { id: 'dashboard', name: 'Dashboard avançado', price: 150 },
  ];

  const oldTotal = oldFeatures.reduce((acc, f) => acc + f.price, 0);
  const newTotal = newFeatures.reduce((acc, f) => acc + f.price, 0);

  // Componente de item de funcionalidade
  const FeatureItem = ({ name, price, hasBorder = true }) => (
    <div className={`flex items-center justify-between px-0 py-[10px] w-full ${hasBorder ? 'border-b border-[#3e3d41]' : ''}`}>
      <div className="flex gap-[5px] items-center">
        <img src={iconCheckPurple} alt="" className="w-[20px] h-[20px]" />
        <span className="typography-text-sm-medium text-[#fcfcfc]">{name}</span>
      </div>
      <div className="flex items-center">
        <span className="typography-text-sm-medium text-[#6a5acd]">R$ {price.toFixed(2).replace('.', ',')}</span>
        <span className="text-[12px] font-medium text-[#9f9ea0]">/mês</span>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col gap-[20px] w-full">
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

      {/* Two Columns Layout */}
      <div className="flex gap-[20px] items-start">
        {/* Left Column - Old Subscription */}
        <div className="flex flex-col items-start py-[10px] w-[384px]">
          <div className="bg-[#26252a] border border-[#3e3d41] rounded-[8px] overflow-hidden w-full">
            <div className="bg-[#0e0d12] flex flex-col gap-[10px] px-[15px] py-[10px]">
              <h3 className="typography-text-xl-medium text-[#fcfcfc]">Sua assinatura antiga</h3>

              {/* Feature Items */}
              {oldFeatures.map((feature, index) => (
                <FeatureItem
                  key={feature.id}
                  name={feature.name}
                  price={feature.price}
                  hasBorder={index < oldFeatures.length - 1}
                />
              ))}

              {/* Info Alert */}
              <div className="bg-[rgba(38,37,42,0.4)] border border-[#3e3d41] rounded-[8px] px-[15px] py-[10px] flex items-center gap-[10px]">
                <img src={iconInfo} alt="" className="w-[20px] h-[20px]" style={{ filter: 'brightness(0) saturate(100%) invert(45%) sepia(63%) saturate(747%) hue-rotate(213deg) brightness(91%) contrast(91%)' }} />
                <span className="typography-text-sm-medium text-[#d1e9ff] flex-1">
                  O seu agente possui nível {intelligenceLevel} de inteligência.
                </span>
              </div>
            </div>

            {/* Footer */}
            <div className="bg-[#0e0d12] border-t border-[#3e3d41] px-[10px] py-[15px] flex flex-col items-end">
              <div className="flex items-end">
                <span className="typography-text-md-semibold text-[#fcfcfc]">Valor antigo: R$ {oldTotal.toFixed(2).replace('.', ',')}</span>
                <span className="typography-text-xs-medium text-[#9f9ea0]">/mês</span>
              </div>
              <span className="typography-text-xs-medium text-[#9f9ea0]">Em vigor até 12/11/2025</span>
            </div>
          </div>
        </div>

        {/* Right Column - New Subscription (Highlighted) */}
        <div className="bg-[rgba(35,26,90,0.4)] rounded-[8px] p-[10px]">
          <div className="bg-[#26252a] border border-[#6a5acd] rounded-[8px] overflow-hidden w-[384px]">
            <div className="bg-[#0e0d12] flex flex-col gap-[10px] px-[15px] py-[10px]">
              <h3 className="typography-text-xl-medium text-[#fcfcfc]">Sua nova assinatura</h3>

              {/* Feature Items */}
              {newFeatures.map((feature, index) => (
                <FeatureItem
                  key={feature.id}
                  name={feature.name}
                  price={feature.price}
                  hasBorder={index < newFeatures.length - 1}
                />
              ))}

              {/* Info Alert */}
              <div className="bg-[rgba(35,26,90,0.4)] border border-[#6a5acd] rounded-[8px] px-[15px] py-[10px] flex items-center gap-[10px]">
                <img src={iconInfo} alt="" className="w-[20px] h-[20px]" style={{ filter: 'brightness(0) saturate(100%) invert(45%) sepia(63%) saturate(747%) hue-rotate(213deg) brightness(91%) contrast(91%)' }} />
                <span className="typography-text-sm-medium text-[#d1e9ff] flex-1">
                  O seu agente possui nível {intelligenceLevel} de inteligência.
                </span>
              </div>
            </div>

            {/* Footer */}
            <div className="bg-[#0e0d12] border-t border-[#3e3d41] px-[10px] py-[15px] flex flex-col items-end">
              <div className="flex items-end">
                <span className="typography-text-md-semibold text-[#17b26a]">Novo valor: R$ {newTotal.toFixed(2).replace('.', ',')}</span>
                <span className="typography-text-xs-medium text-[#9f9ea0]">/mês</span>
              </div>
              <span className="typography-text-xs-medium text-[#9f9ea0]">A partir de hoje</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentStep2;
