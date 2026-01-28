import { useState } from 'react';
import iconInfo from '../../assets/icons/info-circle.svg';
import iconStep1 from '../../assets/icons/etapa1.svg';
import iconStep2 from '../../assets/icons/etapa2.svg';
import iconStep3 from '../../assets/icons/etapa3.svg';

export const PaymentStepIndicator = ({
  currentStep = 1,
  subtotal = 450,
  discount = 0,
  nextCycleTotal = 680,
  nextCycleDate = '12 set. 2025'
}) => {
  const [showCouponInput, setShowCouponInput] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const finalTotal = subtotal - discount;
  const steps = [
    {
      number: 1,
      label: 'Etapa 1',
      description: 'Funcionalidades',
      icon: iconStep1,
    },
    {
      number: 2,
      label: 'Etapa 2',
      description: 'Confirmação',
      icon: iconStep2,
    },
    {
      number: 3,
      label: 'Etapa 3',
      description: 'Pagamento',
      icon: iconStep3,
    },
  ];

  // Titles based on current step
  const stepTitles = {
    1: {
      title: 'Escolha suas funcionalidades',
      subtitle: 'Selecione as funcionalidades que mais se adequam ao seu negócio.'
    },
    2: {
      title: 'Confirme sua assinatura',
      subtitle: 'Revise os detalhes da sua assinatura antes de prosseguir.'
    },
    3: {
      title: 'Finalize sua compra',
      subtitle: 'Escolha a forma de pagamento e conclua o pagamento da sua assinatura.'
    }
  };

  const currentStepData = stepTitles[currentStep] || stepTitles[1];

  return (
    <div
      className="flex flex-col justify-between h-full w-[307px] px-[30px] pb-[30px] rounded-l-[30px]"
      style={{
        background: 'radial-gradient(50% 50% at 50% 50%, var(--color-primary-500, #6a5acd) 0%, var(--color-neutral-800, #26252a) 100%)'
      }}
    >
      {/* Steps Progress */}
      <div className="flex flex-col w-full mb-[30px]">
        {steps.map((step, index) => {
          const isActive = step.number <= currentStep;

          return (
            <div key={step.number} className="flex gap-[8px] items-end">
              {/* Vertical Line and Circle */}
              <div className="flex flex-col items-center">
                {/* Line above */}
                {index === 0 ? (
                  // First step - gradient line from background to purple
                  <div
                    className="w-[2px] h-[55px]"
                    style={{
                      background: 'linear-gradient(to bottom, #0e0d12, #6a5acd)'
                    }}
                  />
                ) : (
                  // Other steps - solid gray line
                  <div className="w-[2px] h-[20px] bg-[#565659]" />
                )}

                {/* Circle with Icon - 10% bigger */}
                <div
                  className="p-[2px] rounded-full"
                  style={{
                    background: isActive
                      ? 'linear-gradient(180deg, var(--color-neutral-900, #0e0d12) 0%, var(--color-primary-500, #6a5acd) 100%)'
                      : 'linear-gradient(165deg, var(--color-primary-500, #6a5acd) 0%, var(--color-neutral-900, #0e0d12) 100%)'
                  }}
                >
                  <div className="bg-[#0e0d12] rounded-full p-[2px]">
                    <div className="bg-[#3e3d41] rounded-full p-[8px] flex items-center justify-center">
                      <div className="w-[16px] h-[16px] flex items-center justify-center overflow-hidden relative">
                        <img
                          src={step.icon}
                          alt=""
                          className={`block max-w-none w-full h-full object-contain transition-all ${isActive ? 'brightness-0 invert' : 'opacity-50'}`}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Step Label */}
              <div className="flex flex-col pb-[3px]">
                <span className="text-[11px] font-medium leading-[16px] text-[#fcfcfc]">
                  {step.label}
                </span>
                <span className="text-[11px] font-normal leading-[16px] text-[#9f9ea0]">
                  {step.description}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Purchase Summary - Only on Step 3 - 10% smaller */}
      {currentStep === 3 && (
        <div className="bg-[#26252a] border border-[#3e3d41] rounded-[7px] p-[13px] flex flex-col gap-[10px] w-[247px] mt-[10px]">
          <h3 className="text-[14px] font-semibold text-[#fcfcfc]">Resumo da compra</h3>

          {/* Subtotal */}
          <div className="flex items-center justify-between">
            <span className="text-[12px] text-[#9f9ea0]">Subtotal</span>
            <span className="text-[12px] font-medium text-[#fcfcfc]">R$ {subtotal.toFixed(2).replace('.', ',')}</span>
          </div>

          {/* Coupon Button */}
          {!showCouponInput ? (
            <button
              onClick={() => setShowCouponInput(true)}
              className="bg-[#0e0d12] border border-[#3e3d41] rounded-[7px] px-[12px] py-[6px] text-[12px] font-semibold text-[#fcfcfc] cursor-pointer hover:border-[#6a5acd] transition-colors w-fit"
            >
              Adicionar cupom
            </button>
          ) : (
            <div className="flex gap-[6px]">
              <input
                type="text"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                placeholder="Código"
                className="bg-[#0e0d12] border border-[#3e3d41] rounded-[7px] px-[8px] py-[5px] text-[12px] text-[#fcfcfc] flex-1 outline-none focus:border-[#6a5acd] w-[90px]"
              />
              <button
                onClick={() => setShowCouponInput(false)}
                className="bg-[#6a5acd] rounded-[7px] px-[8px] py-[5px] text-[11px] font-semibold text-[#fcfcfc] cursor-pointer hover:bg-[#7a6add] transition-colors"
              >
                Aplicar
              </button>
            </div>
          )}

          {/* Discounts */}
          <div className="flex items-center justify-between">
            <span className="text-[12px] text-[#9f9ea0]">Descontos</span>
            <span className="text-[12px] font-medium text-[#fcfcfc]">R$ {discount.toFixed(2).replace('.', ',')}</span>
          </div>

          <div className="h-px bg-[#3e3d41]" />

          {/* Pay Now */}
          <div className="flex flex-col gap-[3px]">
            <span className="text-[12px] text-[#9f9ea0]">Pague agora</span>
            <span className="text-[22px] font-semibold text-[#fcfcfc]">R$ {finalTotal.toFixed(2).replace('.', ',')}</span>
            <div className="flex items-start gap-[3px]">
              <span className="text-[11px] text-[#9f9ea0] flex-1">
                Na próxima cobrança do ciclo, será cobrado <span className="font-semibold text-[#fcfcfc]">R$ {nextCycleTotal.toFixed(2).replace('.', ',')}</span> em {nextCycleDate}
              </span>
              <img src={iconInfo} alt="" className="w-[14px] h-[14px] opacity-60 cursor-pointer mt-[2px]" />
            </div>
          </div>
        </div>
      )}

      {/* Title Section */}
      <div className="flex flex-col gap-[2px] w-full mb-[50px]">
        <h2 className="text-[30px] font-semibold leading-[38px] text-[#fcfcfc]">
          {currentStepData.title}
        </h2>
        <p className="text-[14px] font-normal leading-[20px] text-[#9f9ea0]">
          {currentStepData.subtitle}
        </p>
      </div>
    </div>
  );
};

export default PaymentStepIndicator;
