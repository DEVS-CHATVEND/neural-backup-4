import iconRepeat from '../../assets/icons/repeat.svg';
import iconSkip from '../../assets/icons/skip.svg';

export const SkipConfirmationDialog = ({
  onRepeat,
  onContinue,
  onConfigureLater,
}) => {
  return (
    <div
      className="relative rounded-[20px] p-[16px] min-w-[514px] w-[514px] min-h-[180px] flex flex-col gap-[16px]"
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
          Falta pouco para tudo ficar pronto...
        </h2>
        <div className="typography-text-md-regular leading-[24px]">
          <p className="mb-[12px]">
            Ei, rapidinho! Falta pouco para completar a configuração do seu sistema e conseguir liberar seu período de teste grátis.
          </p>
          <p>
            Prometo que é super rápido — quer continuar agora?
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-[8px] items-center flex-wrap">
        {/* Continue Button */}
        <button
          type="button"
          onClick={onContinue}
          className="bg-[#26252a] border border-[#3e3d41] rounded-[8px] px-[12px] py-[8px] hover:border-[#6a5acd] transition-colors cursor-pointer"
        >
          <span className="typography-text-md-semibold leading-[24px] text-[#fcfcfc]">
            Claro, vamos lá 🚀
          </span>
        </button>

        {/* Configure Later Button */}
        <button
          type="button"
          onClick={onConfigureLater}
          className="bg-[#0e0d12] border border-[#3e3d41] rounded-[8px] px-[12px] py-[8px] flex items-center gap-[8px] hover:border-[#6a5acd] transition-colors cursor-pointer"
        >
          <img src={iconSkip} alt="" className="w-[20px] h-[20px]" />
          <span className="typography-text-md-semibold leading-[24px] text-[#fcfcfc]">
            Configurar depois
          </span>
        </button>
      </div>

      {/* Bottom Actions */}
      <div className="flex items-center justify-end w-full mt-auto">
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
  );
};
