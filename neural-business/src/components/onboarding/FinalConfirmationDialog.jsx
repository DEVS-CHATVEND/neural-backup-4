import iconRepeat from '../../assets/icons/repeat.svg';

export const FinalConfirmationDialog = ({
  onBack,
  onRepeat,
  onStartFreeTrial,
  onMakePayment,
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
          Tudo pronto para começarmos! 🥳
        </h2>
        <div className="typography-text-md-regular leading-[24px]">
          <p className="mb-[12px]">
            Parabéns! Todas as suas áreas de atuação forma configurada com sucesso. Lembre-se que qualquer ajuste que precisar você pode contar comigo sempre que precisar. 😉
          </p>
          <p>
            O próximo passo é iniciar seu período de <span className="font-bold">3 dias de teste gratuito</span> com tudo que preparei para você ou <span className="font-bold">realizar o pagamento</span> da sua assinatura. O que você prefere?
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-[8px] items-center flex-wrap">
        {/* Start Free Trial Button */}
        <button
          type="button"
          onClick={onStartFreeTrial}
          className="button-gradient px-[12px] py-[8px] cursor-pointer"
        >
          <span className="typography-text-md-semibold leading-[24px] text-[#fcfcfc]">
            Iniciar teste grátis 🚀
          </span>
        </button>

        {/* Make Payment Button */}
        <button
          type="button"
          onClick={onMakePayment}
          className="bg-[#6a5acd] rounded-[8px] px-[12px] py-[8px] hover:bg-[#7a6add] transition-colors cursor-pointer"
        >
          <span className="typography-text-md-semibold leading-[24px] text-[#fcfcfc]">
            Realizar pagamento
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
