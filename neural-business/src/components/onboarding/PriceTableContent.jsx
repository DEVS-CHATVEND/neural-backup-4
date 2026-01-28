import iconPlay from '../../assets/icons/play-circle.svg';

const PriceRow = ({ name, description, monthlyPrice, yearlyPrice, discount, extraInfo, isHighlighted }) => (
  <div
    className={`flex flex-col gap-[5px] px-[15px] py-[10px] rounded-[8px] w-full ${
      isHighlighted ? 'bg-[rgba(35,26,90,0.32)]' : ''
    } ${extraInfo ? 'border-b border-[#3e3d41]' : ''}`}
  >
    <div className="flex items-center justify-between w-full">
      {/* Funcionalidade */}
      <div className="flex flex-col items-start justify-center w-[346px]">
        <span className="text-[#fcfcfc] text-[14px] font-medium leading-[20px]">{name}</span>
        <span className="text-[#9f9ea0] text-[14px] font-normal leading-[20px]">{description}</span>
      </div>

      {/* Valor mensal */}
      <div className="flex items-center gap-[5px] w-[106px]">
        <span className="text-[#fcfcfc] text-[16px] font-medium leading-[24px]">{monthlyPrice}</span>
        <span className="text-[#9f9ea0] text-[12px] font-medium leading-[18px]">/mês</span>
      </div>

      {/* Valor anual */}
      <div className="flex flex-col gap-[5px] items-start justify-center">
        <div className="flex items-center gap-[5px] w-[106px]">
          <span className="text-[#fcfcfc] text-[16px] font-medium leading-[24px]">{yearlyPrice}</span>
          <span className="text-[#9f9ea0] text-[12px] font-medium leading-[18px]">/ano</span>
        </div>
        {discount && (
          <span className="px-[8px] py-[2px] bg-[rgba(5,79,49,0.2)] border border-[#027a48] rounded-[6px] text-[#fcfcfc] text-[12px] font-medium leading-[18px]">
            {discount}
          </span>
        )}
      </div>

      {/* Ações */}
      <button className="flex items-center gap-[8px] px-[14px] py-[8px] bg-[#26252a] border border-[#3e3d41] rounded-[8px] cursor-pointer hover:bg-[#3e3d41] transition-colors mr-[30px]">
        <img src={iconPlay} alt="" className="w-[20px] h-[20px]" />
        <span className="text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">Assistir vídeo</span>
      </button>
    </div>

    {/* Extra info (for connection pricing) */}
    {extraInfo && (
      <div className="flex items-center px-[10px] py-[5px] bg-[rgba(38,37,42,0.4)] rounded-[4px] w-full">
        <span className="text-[#fcfcfc] text-[14px] font-normal leading-[20px]">{extraInfo}</span>
      </div>
    )}
  </div>
);

const TableHeader = () => (
  <div className="p-[5px]">
    <div className="flex items-center justify-between px-[20px] py-[10px] bg-[#26252a] rounded-[8px]">
      <div className="flex items-center gap-[5px] w-[346px]">
        <span className="text-[#fcfcfc] text-[16px] font-semibold leading-[24px]">Funcionalidade</span>
      </div>
      <span className="text-[#fcfcfc] text-[16px] font-semibold leading-[24px] w-[106px]">Valor mensal</span>
      <span className="text-[#fcfcfc] text-[16px] font-semibold leading-[24px] w-[106px]">Valor anual</span>
      <span className="text-[#fcfcfc] text-[16px] font-semibold leading-[24px] text-center w-[118px]">Ações</span>
    </div>
  </div>
);

export const PriceTableContent = () => {
  const intelligencePrices = [
    {
      name: 'Inteligência nível 1',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      monthlyPrice: 'R$ 30,00',
      yearlyPrice: 'R$ 60,00',
      discount: '30% off',
    },
    {
      name: 'Inteligência nível 2',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      monthlyPrice: 'R$ 30,00',
      yearlyPrice: 'R$ 60,00',
      discount: '30% off',
    },
    {
      name: 'Inteligência nível 3',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      monthlyPrice: 'R$ 30,00',
      yearlyPrice: 'R$ 60,00',
      discount: '30% off',
    },
    {
      name: 'Inteligência nível 4',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      monthlyPrice: 'R$ 30,00',
      yearlyPrice: 'R$ 60,00',
      discount: '30% off',
    },
    {
      name: 'Inteligência nível 5',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      monthlyPrice: 'R$ 30,00',
      yearlyPrice: 'R$ 60,00',
      discount: '30% off',
    },
  ];

  const featurePrices = [
    {
      name: 'Nome da funcionalidade',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      monthlyPrice: 'R$ 30,00',
      yearlyPrice: 'R$ 60,00',
      discount: '30% off',
      extraInfo: 'Valor unitário da conexão: R$ 30,00',
    },
    {
      name: 'Nome da funcionalidade',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      monthlyPrice: 'R$ 30,00',
      yearlyPrice: 'R$ 60,00',
      discount: '30% off',
    },
    {
      name: 'Nome da funcionalidade',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      monthlyPrice: 'R$ 30,00',
      yearlyPrice: 'R$ 60,00',
      discount: '30% off',
    },
    {
      name: 'Nome da funcionalidade',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      monthlyPrice: 'R$ 30,00',
      yearlyPrice: 'R$ 60,00',
      discount: '30% off',
    },
    {
      name: 'Nome da funcionalidade',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      monthlyPrice: 'R$ 30,00',
      yearlyPrice: 'R$ 60,00',
      discount: '30% off',
    },
  ];

  return (
    <div className="flex flex-col w-full">
      {/* Table Container */}
      <div className="border border-[#3e3d41] rounded-[8px] overflow-hidden">
        {/* Header */}
        <TableHeader />

        {/* Body */}
        <div className="flex flex-col gap-[10px] px-[10px] pb-[5px]">
          {/* Intelligence Prices (highlighted) */}
          {intelligencePrices.map((item, index) => (
            <PriceRow
              key={`intelligence-${index}`}
              {...item}
              isHighlighted={true}
            />
          ))}

          {/* Divider */}
          <div className="h-[1px] bg-[#3e3d41] rounded-full w-full" />

          {/* Feature Prices */}
          {featurePrices.map((item, index) => (
            <PriceRow
              key={`feature-${index}`}
              {...item}
              isHighlighted={false}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default PriceTableContent;
