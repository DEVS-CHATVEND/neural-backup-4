export const AgentTooltip = ({ onUnderstood }) => {
  return (
    <div className="bg-[#26252a] rounded-[8px] p-[10px] flex flex-col gap-[6px] items-end w-[323px] font-['Geist',sans-serif]">
      <p className="font-normal text-[14px] leading-[20px] text-[#fcfcfc] w-full">
        Sempre que precisar falar comigo, tirar uma dúvida ou realizar alguma ação, basta clicar nesse botão para iniciar a conversação.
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
