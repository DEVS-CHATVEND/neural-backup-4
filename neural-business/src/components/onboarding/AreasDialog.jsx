import { useState } from 'react';
import iconAtendimento from '../../assets/icons/atendimento.svg';
import iconWhatsapp from '../../assets/icons/whatsapp.svg';
import iconFunil from '../../assets/icons/funil.svg';
import iconAgendas from '../../assets/icons/agendas.svg';
import iconDashboard from '../../assets/icons/dashboard.svg';
import iconContatos from '../../assets/icons/contatos.svg';
import iconMultiChat from '../../assets/icons/multichat.svg';
import iconRepeat from '../../assets/icons/repeat.svg';
import iconArrow from '../../assets/icons/arrow.svg';

// Checkmark icon component
const CheckIcon = () => (
  <svg width="13" height="13" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M11.375 3.9375L5.6875 9.625L2.625 6.5625" stroke="#FCFCFC" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const AreaChip = ({ icon, label, selected, onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex gap-[6px] items-center justify-center px-[10px] py-[8px] rounded-full border cursor-pointer transition-colors ${
        selected
          ? 'bg-[rgba(35,26,90,0.25)] border-[#6a5acd]'
          : 'bg-[#0e0d12] border-[#3e3d41] hover:border-[#6a5acd]'
      }`}
    >
      <img src={icon} alt="" className="w-[16px] h-[16px]" />
      <span className="typography-text-xs-semibold leading-[18px] text-[#fcfcfc]">
        {label}
      </span>
      {selected && <CheckIcon />}
    </button>
  );
};

export const AreasDialog = ({
  selectedAreas,
  setSelectedAreas,
  selectedTools,
  setSelectedTools,
  onBack,
  onRepeat,
  onNext,
}) => {
  const areasOptions = [
    { id: 'atendimento', label: 'Atendimento ao cliente', icon: iconAtendimento },
    { id: 'whatsapp', label: 'Campanhas de WhatsApp', icon: iconWhatsapp },
    { id: 'funil', label: 'Funil de vendas (NeuralSales)', icon: iconFunil },
    { id: 'agendas', label: 'Gestão de agendas', icon: iconAgendas },
  ];

  const toolsOptions = [
    { id: 'dashboard', label: 'Dashboard', icon: iconDashboard },
    { id: 'contatos', label: 'Gestão de contatos', icon: iconContatos },
    { id: 'multichat', label: 'Multi-Chat', icon: iconMultiChat },
  ];

  const toggleArea = (id) => {
    if (selectedAreas.includes(id)) {
      setSelectedAreas(selectedAreas.filter(a => a !== id));
    } else {
      setSelectedAreas([...selectedAreas, id]);
    }
  };

  const toggleTool = (id) => {
    if (selectedTools.includes(id)) {
      setSelectedTools(selectedTools.filter(t => t !== id));
    } else {
      setSelectedTools([...selectedTools, id]);
    }
  };

  return (
    <div
      className="relative rounded-[20px] p-[16px] min-w-[514px] w-[514px] min-h-[300px] flex flex-col gap-[6px] -top-[50px]"
      style={{
        background: '#0e0d12',
        border: '1px solid transparent',
        backgroundImage: 'linear-gradient(#0e0d12, #0e0d12), linear-gradient(165deg, var(--color-primary-500) 0%, var(--color-neutral-900) 100%)',
        backgroundOrigin: 'border-box',
        backgroundClip: 'padding-box, border-box',
      }}
    >
      {/* Header Text */}
      <div className="flex flex-col gap-[6px] text-[#fcfcfc] w-full">
        <h2 className="typography-text-md-semibold leading-[24px]">
          Encontrei algumas áreas perfeitas pro seu negócio 💡
        </h2>
        <div className="typography-text-md-regular leading-[24px]">
          <p className="mb-[4px]">
            Logo abaixo, está todas as área em que eu posso atuar. Analisei tudo o que você me contou e selecionei áreas que têm tudo a ver com o seu tipo de empresa.
            <br />
            Se quiser, pode ajustar agora — adicionar ou remover à vontade.
          </p>
          <p>
            Ah! Você pode alterar essas áreas depois, sempre que quiser, é só me pedir. 😉
          </p>
        </div>
      </div>

      {/* Áreas de atuação */}
      <div className="flex flex-col gap-[4px] w-full -mt-[18px]">
        <p className="typography-text-md-medium leading-[24px] text-[#9f9ea0]">
          Áreas de atuação:
        </p>
        <div className="flex flex-wrap gap-[8px]">
          {areasOptions.map((area) => (
            <AreaChip
              key={area.id}
              icon={area.icon}
              label={area.label}
              selected={selectedAreas.includes(area.id)}
              onClick={() => toggleArea(area.id)}
            />
          ))}
        </div>
        <p className="typography-text-xs-medium leading-[18px] text-[#868688]">
          Selecione ao menos uma
        </p>
      </div>

      {/* Ferramentas adicionais */}
      <div className="flex flex-col gap-[4px] w-full -mt-[18px]">
        <p className="typography-text-md-medium leading-[24px] text-[#9f9ea0]">
          Ferramentas adicionais:
        </p>
        <div className="flex flex-wrap gap-[8px]">
          {toolsOptions.map((tool) => (
            <AreaChip
              key={tool.id}
              icon={tool.icon}
              label={tool.label}
              selected={selectedTools.includes(tool.id)}
              onClick={() => toggleTool(tool.id)}
            />
          ))}
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="flex items-center justify-between w-full mt-auto">
        {/* Back Button */}
        <button
          type="button"
          onClick={onBack}
          className="bg-[#0e0d12] border border-[#3e3d41] rounded-[8px] px-[12px] py-[8px] hover:border-[#6a5acd] transition-colors cursor-pointer"
        >
          <span className="typography-text-md-semibold leading-[24px] text-[#fcfcfc]">
            Voltar
          </span>
        </button>

        {/* Right Actions */}
        <div className="flex items-center gap-[8px]">
          {/* Repeat Button */}
          <button
            type="button"
            onClick={onRepeat}
            className="bg-[#0e0d12] rounded-[8px] px-[12px] py-[8px] flex items-center gap-[8px] hover:bg-[#26252a] transition-colors cursor-pointer"
          >
            <img src={iconRepeat} alt="" className="w-[15px] h-[13px]" />
            <span className="typography-text-md-semibold leading-[24px] text-[#fcfcfc]">
              Repetir
            </span>
          </button>

          {/* Next Button */}
          <button
            type="button"
            onClick={onNext}
            className="bg-[#6a5acd] rounded-[8px] px-[12px] py-[8px] flex items-center gap-[8px] hover:bg-[#7a6add] transition-colors cursor-pointer"
          >
            <span className="typography-text-md-semibold leading-[24px] text-[#fcfcfc]">
              Avançar
            </span>
            <img src={iconArrow} alt="" className="w-[15px] h-[13px]" />
          </button>
        </div>
      </div>
    </div>
  );
};
