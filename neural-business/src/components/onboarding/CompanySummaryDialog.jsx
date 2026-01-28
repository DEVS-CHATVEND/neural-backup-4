import iconRepeat from '../../assets/icons/repeat.svg';

export const CompanySummaryDialog = ({
  companyDescription = "empresa de tecnologia focada no desenvolvimento de soluções empresariais baseadas em Inteligência Artificial",
  onBack,
  onRepeat,
  onConfirm,
  onAddMore,
}) => {
  const handleConfirm = () => {
    if (onConfirm) {
      onConfirm();
    }
  };

  const handleAddMore = () => {
    if (onAddMore) {
      onAddMore();
    }
  };

  return (
    <div
      className="relative rounded-[20px] p-[16px] min-w-[514px] w-[514px] min-h-[240px] flex flex-col gap-[16px]"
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
          Então, deixa eu ver se entendi direitinho…🧐
        </h2>
        <div className="typography-text-md-regular leading-[24px]">
          <p className="mb-[12px]">
            Você me contou que a sua empresa é uma{' '}
            <span className="font-bold">{companyDescription}</span>..
          </p>
          <p>
            É isso mesmo? Quer adicionar mais alguma coisa ou corrigir algum detalhe?
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-[8px] items-start flex-wrap">
        <button
          type="button"
          onClick={handleConfirm}
          className="bg-[#26252a] border border-[#3e3d41] rounded-[8px] px-[12px] py-[8px] hover:border-[#6a5acd] transition-colors cursor-pointer"
        >
          <span className="typography-text-md-semibold leading-[24px] text-[#fcfcfc]">
            Está perfeito! 🤩
          </span>
        </button>
        <button
          type="button"
          onClick={handleAddMore}
          className="bg-[#0e0d12] border border-[#3e3d41] rounded-[8px] px-[12px] py-[8px] hover:border-[#6a5acd] transition-colors cursor-pointer"
        >
          <span className="typography-text-md-semibold leading-[24px] text-[#fcfcfc]">
            Quero adicionar mais detalhes ✏️
          </span>
        </button>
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
        </div>
      </div>
    </div>
  );
};
