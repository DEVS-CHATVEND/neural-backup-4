export const AgentAreasTooltip = ({ onUnderstood }) => {
  return (
    <div className="bg-[#26252a] rounded-[8px] p-[10px] flex flex-col gap-[6px] items-end w-[323px] font-['Geist',sans-serif] animate-slide-up">
      <p className="font-normal text-[14px] leading-[20px] text-[#fcfcfc] w-full">
        Aperte o botão e faça uma pergunta caso houver dúvidas sobre as áreas de atuação ou ferramentas adicionais.
      </p>
      <button
        onClick={onUnderstood}
        className="bg-[#26252a] border border-[#3e3d41] rounded-[8px] px-[6px] py-[2px] text-[12px] leading-[18px] font-medium text-[#fcfcfc] hover:border-[#6a5acd] transition-colors cursor-pointer"
      >
        Entendi
      </button>
    </div>
  );
};
