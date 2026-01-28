import { useState } from 'react';
import iconClonagem from '../../assets/icons/clonagem.png';
import iconClonagem2 from '../../assets/icons/clonagem2.png';
import { VoiceCloningDetails } from './VoiceCloningDetails';

// Dados mock de créditos disponíveis
const mockCredits = [
  {
    id: 1,
    type: 'voice-cloning',
    title: 'Clonagem de voz',
    description: 'Envie mensagens de voz personalizadas para os seus clientes.',
    status: 'in-use', // 'in-use' | 'available' | 'unavailable'
  },
];

// Componente Badge de Status
const StatusBadge = ({ status }) => {
  if (status === 'in-use') {
    return (
      <div className="px-[8px] py-[2px] rounded-[6px] border bg-[rgba(5,79,49,0.2)] border-[#027a48] w-fit">
        <span className="text-[12px] font-medium leading-[18px] text-[#fcfcfc]">Em uso</span>
      </div>
    );
  }
  return null;
};

// Componente Card de Crédito
const CreditCard = ({ credit, onClick }) => (
  <button
    onClick={onClick}
    className="relative bg-[rgba(38,37,42,0.4)] rounded-[20px] p-[15px] w-[275px] overflow-hidden cursor-pointer hover:bg-[rgba(38,37,42,0.6)] transition-colors border-none text-left"
  >
    <div className="flex flex-col gap-[10px]">
      {/* Ícone */}
      <div className="bg-[#0e0d12] border border-[#0e0d12] rounded-full w-[40px] h-[40px] overflow-hidden">
        <img src={iconClonagem} alt="" className="w-full h-full object-cover" />
      </div>

      {/* Texto */}
      <div className="flex flex-col w-full">
        <span className="text-[#fcfcfc] text-[18px] font-semibold leading-[28px]">
          {credit.title}
        </span>
        <span className="text-[#9f9ea0] text-[14px] font-normal leading-[20px]">
          {credit.description}
        </span>
      </div>

      {/* Badge */}
      <StatusBadge status={credit.status} />
    </div>

    {/* Ilustração decorativa */}
    <div className="absolute top-[11px] right-[15px]">
      <img src={iconClonagem2} alt="" className="w-[70px] h-[63px]" />
    </div>
  </button>
);

export const CreditsContent = () => {
  const [selectedCredit, setSelectedCredit] = useState(null);

  const handleCreditClick = (credit) => {
    setSelectedCredit(credit);
  };

  const handleBack = () => {
    setSelectedCredit(null);
  };

  // Se um crédito foi selecionado, mostra a tela de detalhes
  if (selectedCredit) {
    if (selectedCredit.type === 'voice-cloning') {
      return <VoiceCloningDetails onBack={handleBack} />;
    }
  }

  // Lista de créditos
  return (
    <div className="flex flex-col gap-[20px] w-full">
      {mockCredits.map((credit) => (
        <CreditCard
          key={credit.id}
          credit={credit}
          onClick={() => handleCreditClick(credit)}
        />
      ))}
    </div>
  );
};

export default CreditsContent;
