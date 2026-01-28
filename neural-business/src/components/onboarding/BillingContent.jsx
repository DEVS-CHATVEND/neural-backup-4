import { useState } from 'react';
import iconVisa from '../../assets/icons/visa.svg';
import iconDownload from '../../assets/icons/download.svg';
import iconEye from '../../assets/icons/eye.svg';
import iconSort from '../../assets/icons/sort.svg';
import iconChevronLeft from '../../assets/icons/chevron-left.svg';
import iconChevronRight from '../../assets/icons/chevron-right.svg';
import iconChevronDown from '../../assets/icons/chevron-down.svg';
import iconEdit from '../../assets/icons/edit.svg';
import iconCreditCard from '../../assets/icons/credit-card.svg';
import iconPix from '../../assets/icons/pix.svg';
import iconBarcode from '../../assets/icons/barras.svg';

// Mock data for subscription invoices
const mockSubscriptionInvoices = [
  { id: 13, cycle: 'Mensal', date: '21 Ago. 2025', value: 'R$ 245,00', status: 'Pendente' },
  { id: 13, cycle: 'Mensal', date: '21 Ago. 2025', value: 'R$ 245,00', status: 'Pendente' },
  { id: 13, cycle: 'Mensal', date: '21 Ago. 2025', value: 'R$ 245,00', status: 'Extornado' },
  { id: 13, cycle: 'Mensal', date: '21 Ago. 2025', value: 'R$ 245,00', status: 'Pago' },
  { id: 13, cycle: 'Mensal', date: '21 Ago. 2025', value: 'R$ 245,00', status: 'Pago' },
  { id: 13, cycle: 'Mensal', date: '21 Ago. 2025', value: 'R$ 245,00', status: 'Pago' },
  { id: 13, cycle: 'Mensal', date: '21 Ago. 2025', value: 'R$ 245,00', status: 'Pago' },
];

// Mock data for recharge invoices
const mockRechargeInvoices = [
  { id: 13, package: '60 minutos', value: 'R$ 245,00', date: '21 Ago. 2025', status: 'Pendente' },
  { id: 13, package: '60 minutos', value: 'R$ 245,00', date: '21 Ago. 2025', status: 'Pago' },
  { id: 13, package: '60 minutos', value: 'R$ 245,00', date: '21 Ago. 2025', status: 'Pago' },
  { id: 13, package: '60 minutos', value: 'R$ 245,00', date: '21 Ago. 2025', status: 'Pago' },
  { id: 13, package: '60 minutos', value: 'R$ 245,00', date: '21 Ago. 2025', status: 'Pago' },
  { id: 13, package: '60 minutos', value: 'R$ 245,00', date: '21 Ago. 2025', status: 'Pago' },
  { id: 13, package: '60 minutos', value: 'R$ 245,00', date: '21 Ago. 2025', status: 'Pago' },
];

const StatusBadge = ({ status }) => {
  const getStatusStyles = () => {
    switch (status) {
      case 'Pago':
        return 'bg-[rgba(5,79,49,0.2)] border-[#027a48] text-[#fcfcfc]';
      case 'Pendente':
        return 'bg-[rgba(121,46,13,0.2)] border-[#b54708] text-[#fcfcfc]';
      case 'Extornado':
        return 'bg-[#0e0d12] border-[#3e3d41] text-[#fcfcfc]';
      default:
        return 'bg-[#0e0d12] border-[#3e3d41] text-[#fcfcfc]';
    }
  };

  return (
    <div className={`px-[8px] py-[2px] rounded-[6px] border ${getStatusStyles()}`}>
      <span className="typography-text-xs-medium leading-[18px]">{status}</span>
    </div>
  );
};

const TableHeader = ({ label, width, showSort = true }) => (
  <div className={`flex items-center gap-[5px] ${width}`}>
    <span className="text-[#fcfcfc] typography-text-md-semibold leading-[24px]">{label}</span>
    {showSort && (
      <img src={iconSort} alt="" className="w-[16px] h-[16px]" />
    )}
  </div>
);

const SubscriptionInvoiceRow = ({ invoice, isLast }) => (
  <div className={`flex items-center justify-between px-[15px] py-[10px] ${!isLast ? 'border-b border-[#3e3d41]' : ''}`}>
    <span className="text-[#fcfcfc] typography-text-md-semibold leading-[24px] w-[25px]">{invoice.id}</span>
    <span className="text-[#fcfcfc] typography-text-md-semibold leading-[24px] w-[70px]">{invoice.cycle}</span>
    <span className="text-[#fcfcfc] typography-text-md-semibold leading-[24px] w-[204px]">{invoice.date}</span>
    <span className="text-[#fcfcfc] typography-text-md-semibold leading-[24px]">{invoice.value}</span>
    <div className="w-[72px]">
      <StatusBadge status={invoice.status} />
    </div>
    <div className="flex items-center gap-[10px] min-w-[169px] justify-end">
      {invoice.status === 'Pendente' ? (
        <>
          <button className="px-[14px] py-[8px] bg-[#6a5acd] rounded-[8px] cursor-pointer hover:bg-[#7b6bd8] transition-colors border-none text-[#fcfcfc] typography-text-sm-semibold leading-[20px]">
            Pagar fatura
          </button>
          <button className="flex items-center justify-center p-[8px] bg-[#0e0d12] border border-[#3e3d41] rounded-[8px] cursor-pointer hover:bg-[#26252a] transition-colors">
            <img src={iconEye} alt="Ver" className="w-[20px] h-[20px]" />
          </button>
        </>
      ) : (
        <button className="flex items-center gap-[8px] px-[14px] py-[8px] bg-[#0e0d12] border border-[#3e3d41] rounded-[8px] cursor-pointer hover:bg-[#26252a] transition-colors">
          <img src={iconDownload} alt="" className="w-[20px] h-[20px]" />
          <span className="text-[#fcfcfc] typography-text-sm-semibold leading-[20px]">Download</span>
        </button>
      )}
    </div>
  </div>
);

const RechargeInvoiceRow = ({ invoice, isLast }) => (
  <div className={`flex items-center justify-between px-[15px] py-[10px] ${!isLast ? 'border-b border-[#3e3d41]' : ''}`}>
    <span className="text-[#fcfcfc] typography-text-md-semibold leading-[24px] w-[25px]">{invoice.id}</span>
    <span className="text-[#fcfcfc] typography-text-md-semibold leading-[24px] w-[88px]">{invoice.package}</span>
    <span className="text-[#fcfcfc] typography-text-md-semibold leading-[24px] w-[82px]">{invoice.value}</span>
    <span className="text-[#fcfcfc] typography-text-md-semibold leading-[24px] w-[204px]">{invoice.date}</span>
    <div className="w-[72px]">
      <StatusBadge status={invoice.status} />
    </div>
    <div className="flex items-center gap-[10px] min-w-[169px] justify-end">
      {invoice.status === 'Pendente' ? (
        <button className="px-[14px] py-[8px] bg-[#6a5acd] rounded-[8px] cursor-pointer hover:bg-[#7b6bd8] transition-colors border-none text-[#fcfcfc] typography-text-sm-semibold leading-[20px] w-[103px]">
          Pagar
        </button>
      ) : (
        <button className="flex items-center gap-[8px] px-[14px] py-[8px] bg-[#0e0d12] border border-[#3e3d41] rounded-[8px] cursor-pointer hover:bg-[#26252a] transition-colors">
          <img src={iconDownload} alt="" className="w-[20px] h-[20px]" />
          <span className="text-[#fcfcfc] typography-text-sm-semibold leading-[20px]">Download</span>
        </button>
      )}
    </div>
  </div>
);

const Pagination = ({ currentPage, totalPages, onPrev, onNext }) => (
  <div className="flex items-center justify-between p-[10px] bg-[rgba(38,37,42,0.4)] border-t border-[#3e3d41]">
    <span className="text-[#b7b6b8] typography-text-sm-regular leading-[20px]">
      {currentPage} de {totalPages} páginas
    </span>
    <div className="flex items-center gap-[5px]">
      <button
        onClick={onPrev}
        className="flex items-center justify-center p-[5px] bg-[#0e0d12] border border-[#3e3d41] rounded-[8px] cursor-pointer hover:bg-[#26252a] transition-colors"
      >
        <img src={iconChevronLeft} alt="Anterior" className="w-[20px] h-[20px] opacity-60" />
      </button>
      <button
        onClick={onNext}
        className="flex items-center justify-center p-[5px] bg-[#0e0d12] border border-[#3e3d41] rounded-[8px] cursor-pointer hover:bg-[#26252a] transition-colors"
      >
        <img src={iconChevronRight} alt="Próximo" className="w-[20px] h-[20px] opacity-60" />
      </button>
    </div>
  </div>
);

// Radio Button Component
const RadioButton = ({ selected, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className="w-[20px] h-[20px] rounded-full flex items-center justify-center cursor-pointer p-0 shrink-0"
    style={{
      border: `2px solid ${selected ? '#6a5acd' : '#3e3d41'}`,
      backgroundColor: '#26252a',
    }}
  >
    {selected && (
      <div className="w-[8px] h-[8px] rounded-full bg-[#6a5acd]" />
    )}
  </button>
);

// Visual Credit Card Component
const VisualCreditCard = ({ cardNumber, holderName, validity }) => (
  <div className="w-full bg-[#0e0d12] rounded-[20px] py-[29px] flex items-center justify-center overflow-hidden relative min-h-[220px]">
    {/* Background aurora effect */}
    <div className="absolute inset-0 w-full h-full">
      <svg className="absolute top-0 left-0 w-full h-full" viewBox="0 0 792 254" fill="none" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <g filter="url(#filter0_f_9170_13671)">
          <ellipse cx="478.746" cy="81.2437" rx="478.746" ry="81.2437" transform="matrix(-0.999871 -0.0160393 0.558626 -0.82942 168.367 90.917)" fill="#991167"/>
        </g>
        <g filter="url(#filter1_f_9170_13671)">
          <ellipse cx="440.901" cy="95.0985" rx="440.901" ry="95.0985" transform="matrix(-0.99896 -0.0455938 0.886548 -0.462636 806.262 126.713)" fill="#0025CE"/>
        </g>
        <g filter="url(#filter2_f_9170_13671)">
          <ellipse cx="440.901" cy="95.0985" rx="440.901" ry="95.0985" transform="matrix(-0.99896 -0.0455937 0.886549 -0.462635 923.379 160)" fill="#6A5ACD"/>
        </g>
        <g filter="url(#filter3_f_9170_13671)">
          <path d="M122.868 50.1714C512.677 59.6511 595.003 118.588 732.413 119.152C905.146 119.861 909.227 65.884 783.516 43.2762C635.338 16.6277 -141.3 43.7472 122.868 50.1714Z" fill="#4959EC"/>
        </g>
        <g filter="url(#filter4_f_9170_13671)">
          <path d="M546.177 52.7525C666.556 54.6835 729.797 45.7123 738.769 32.3904C757.491 4.5927 -298.466 -22.3368 -474.995 -1.73634C-604.727 13.4031 -605.721 37.6359 -486.802 48.1539C-352.414 60.0401 -360.531 62.0253 -217.002 56.636C-97.2436 52.1392 40.0909 44.1426 170.597 40.8238C292.75 37.7175 439.25 51.0373 546.177 52.7525Z" fill="#5CCEFF"/>
        </g>
        <defs>
          <filter id="filter0_f_9170_13671" x="-832.086" y="-138.262" width="1134.31" height="308.231" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feFlood floodOpacity="0" result="BackgroundImageFix"/>
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
            <feGaussianBlur stdDeviation="43.1439" result="effect1_foregroundBlur_9170_13671"/>
          </filter>
          <filter id="filter1_f_9170_13671" x="-119.196" y="-106.572" width="1138.65" height="338.372" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feFlood floodOpacity="0" result="BackgroundImageFix"/>
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
            <feGaussianBlur stdDeviation="60.4015" result="effect1_foregroundBlur_9170_13671"/>
          </filter>
          <filter id="filter2_f_9170_13671" x="-2.0784" y="-73.2835" width="1138.65" height="338.371" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feFlood floodOpacity="0" result="BackgroundImageFix"/>
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
            <feGaussianBlur stdDeviation="60.4015" result="effect1_foregroundBlur_9170_13671"/>
          </filter>
          <filter id="filter3_f_9170_13671" x="-23.5326" y="-60.2699" width="986.415" height="271.469" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feFlood floodOpacity="0" result="BackgroundImageFix"/>
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
            <feGaussianBlur stdDeviation="46.0202" result="effect1_foregroundBlur_9170_13671"/>
          </filter>
          <filter id="filter4_f_9170_13671" x="-666.244" y="-101.045" width="1497.3" height="252.562" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feFlood floodOpacity="0" result="BackgroundImageFix"/>
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
            <feGaussianBlur stdDeviation="46.0202" result="effect1_foregroundBlur_9170_13671"/>
          </filter>
        </defs>
      </svg>
    </div>

    <div className="w-[380px] bg-[#26252a] border border-[#3e3d41] rounded-[8px] p-[20px] relative z-10">
      <div className="flex flex-col gap-[41px]">
        {/* Top row */}
        <div className="flex items-center justify-between">
          {/* NFC Icon */}
          <svg width="20" height="24" viewBox="0 0 20 24" fill="none">
            <path d="M2 12C2 12 5 8 10 8C15 8 18 12 18 12" stroke="#fcfcfc" strokeWidth="2" strokeLinecap="round" opacity="0.6"/>
            <path d="M4 12C4 12 6 9 10 9C14 9 16 12 16 12" stroke="#fcfcfc" strokeWidth="2" strokeLinecap="round" opacity="0.4"/>
            <path d="M6 12C6 12 7.5 10 10 10C12.5 10 14 12 14 12" stroke="#fcfcfc" strokeWidth="2" strokeLinecap="round" opacity="0.2"/>
          </svg>
          {/* Visa badge */}
          <div className="bg-[#ffffff] rounded-[6px] w-[46px] h-[32px] flex items-center justify-center">
            <span className="text-[#1a1f71] text-[12px] font-bold italic">VISA</span>
          </div>
        </div>

        {/* Name and validity */}
        <div className="flex items-center justify-between text-[#fcfcfc] typography-text-xs-semibold">
          <span>{holderName || 'NOME DO USUÁRIO'}</span>
          <span>{validity || '06/24'}</span>
        </div>

        {/* Card number */}
        <p className="text-[#fcfcfc] text-[16px] font-medium tracking-[3.04px]">
          {cardNumber || '1234 1234 1234 1234'}
        </p>
      </div>
    </div>
  </div>
);

// Payment Method Form Component
const PaymentMethodForm = ({ onCancel, onSave }) => {
  const [selectedMethod, setSelectedMethod] = useState('credit-card');
  const [holderName, setHolderName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [validity, setValidity] = useState('');
  const [cvv, setCvv] = useState('');
  const [cpfCnpj, setCpfCnpj] = useState('');
  const [cep, setCep] = useState('');
  const [address, setAddress] = useState('');
  const [country, setCountry] = useState('Brasil');
  const [phone, setPhone] = useState('');

  const formatCardNumber = (value) => {
    const cleaned = value.replace(/\D/g, '');
    const formatted = cleaned.replace(/(\d{4})(?=\d)/g, '$1 ');
    return formatted.substring(0, 19);
  };

  const formatValidity = (value) => {
    const cleaned = value.replace(/\D/g, '');
    if (cleaned.length >= 2) {
      return cleaned.substring(0, 2) + '/' + cleaned.substring(2, 4);
    }
    return cleaned;
  };

  const handleSave = () => {
    onSave({
      method: selectedMethod,
      holderName,
      cardNumber,
      validity,
      cvv,
      cpfCnpj,
      cep,
      address,
      country,
      phone,
    });
  };

  return (
    <div className="flex flex-col gap-[15px] w-full">
      {/* Credit Card Option */}
      <div className="flex flex-col w-full">
        {/* Header */}
        <div
          onClick={() => setSelectedMethod('credit-card')}
          className={`bg-[#26252a] border border-[#3e3d41] flex items-center gap-[15px] p-[10px] cursor-pointer ${
            selectedMethod === 'credit-card' ? 'rounded-t-[8px]' : 'rounded-[8px]'
          }`}
        >
          <RadioButton selected={selectedMethod === 'credit-card'} onClick={() => setSelectedMethod('credit-card')} />
          <div className="flex items-center gap-[10px]">
            <img src={iconCreditCard} alt="" className="w-[30px] h-[30px] brightness-0 invert" />
            <span className="text-[#fcfcfc] typography-text-sm-medium">Cartão de crédito</span>
          </div>
        </div>

        {/* Form Content */}
        {selectedMethod === 'credit-card' && (
          <div className="border-l border-r border-b border-[#3e3d41] rounded-b-[8px] p-[15px] flex flex-col gap-[20px]">
            {/* Visual Card */}
            <VisualCreditCard
              cardNumber={cardNumber}
              holderName={holderName}
              validity={validity}
            />

            {/* Form Fields */}
            <div className="flex flex-col gap-[15px]">
              {/* Nome do titular */}
              <div className="flex flex-col gap-[6px]">
                <label className="text-[#fcfcfc] typography-text-sm-medium">Nome do titular do cartão</label>
                <input
                  type="text"
                  value={holderName}
                  onChange={(e) => setHolderName(e.target.value.toUpperCase())}
                  placeholder="Nome completo"
                  className="bg-[#26252a] border border-[#3e3d41] rounded-[8px] px-[14px] py-[10px] text-[#fcfcfc] typography-text-sm-regular placeholder:text-[#9f9ea0] outline-none h-[40px]"
                />
              </div>

              {/* Dados do cartão */}
              <div className="flex flex-col gap-[6px]">
                <label className="text-[#fcfcfc] typography-text-sm-medium">Dados do cartão</label>
                <div className="bg-[#26252a] border border-[#3e3d41] rounded-[8px] px-[10px] py-[10px] flex items-center gap-[8px] h-[40px]">
                  <div className="bg-[#ffffff] border border-[#cfcfd0] rounded-[4px] w-[34px] h-[24px] flex items-center justify-center">
                    <span className="text-[#1a1f71] text-[10px] font-bold italic">VISA</span>
                  </div>
                  <input
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                    placeholder="1234 1234 1234 1234"
                    className="bg-transparent text-[#fcfcfc] typography-text-sm-regular placeholder:text-[#9f9ea0] outline-none flex-1"
                  />
                </div>
              </div>

              {/* MM/AA e CVC */}
              <div className="flex gap-[15px]">
                <div className="flex-1">
                  <input
                    type="text"
                    value={validity}
                    onChange={(e) => setValidity(formatValidity(e.target.value))}
                    placeholder="MM/AA"
                    maxLength={5}
                    className="w-full bg-[#26252a] border border-[#3e3d41] rounded-[8px] px-[14px] py-[10px] text-[#fcfcfc] typography-text-sm-regular placeholder:text-[#9f9ea0] outline-none h-[40px]"
                  />
                </div>
                <div className="flex-1">
                  <div className="bg-[#26252a] border border-[#3e3d41] rounded-[8px] px-[14px] py-[10px] flex items-center gap-[8px] h-[40px]">
                    <svg width="20" height="14" viewBox="0 0 20 14" fill="none">
                      <rect x="0.5" y="0.5" width="19" height="13" rx="1.5" stroke="#9f9ea0"/>
                      <text x="10" y="10" textAnchor="middle" fill="#9f9ea0" fontSize="8" fontWeight="bold">CVC</text>
                    </svg>
                    <input
                      type="text"
                      value={cvv}
                      onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').substring(0, 4))}
                      placeholder="CVC"
                      maxLength={4}
                      className="bg-transparent text-[#fcfcfc] typography-text-sm-regular placeholder:text-[#9f9ea0] outline-none flex-1"
                    />
                  </div>
                </div>
              </div>

              {/* Bandeiras aceitas */}
              <div className="flex items-center justify-between">
                <span className="text-[#9f9ea0] typography-text-sm-medium">Bandeiras aceitas</span>
                <div className="flex gap-[10px]">
                  <div className="bg-[#ffffff] border border-[#cfcfd0] rounded-[4px] w-[34px] h-[24px] flex items-center justify-center">
                    <span className="text-[#1a1f71] text-[8px] font-bold italic">VISA</span>
                  </div>
                  <div className="bg-[#ffffff] border border-[#cfcfd0] rounded-[4px] w-[34px] h-[24px] flex items-center justify-center">
                    <div className="flex">
                      <div className="w-[10px] h-[10px] rounded-full bg-[#EB001B]" />
                      <div className="w-[10px] h-[10px] rounded-full bg-[#F79E1B] -ml-[4px]" />
                    </div>
                  </div>
                  <div className="bg-[#ffffff] border border-[#cfcfd0] rounded-[4px] w-[34px] h-[24px] flex items-center justify-center">
                    <span className="text-[#003087] text-[6px] font-bold">PayPal</span>
                  </div>
                  <div className="bg-[#ffffff] border border-[#cfcfd0] rounded-[4px] w-[34px] h-[24px] flex items-center justify-center">
                    <div className="flex">
                      <div className="w-[10px] h-[10px] rounded-full bg-[#0099DF]" />
                      <div className="w-[10px] h-[10px] rounded-full bg-[#EB001B] -ml-[4px]" />
                    </div>
                  </div>
                </div>
              </div>

              {/* CPF/CNPJ */}
              <div className="flex flex-col gap-[6px]">
                <label className="text-[#fcfcfc] typography-text-sm-medium">CPF/CNPJ</label>
                <input
                  type="text"
                  value={cpfCnpj}
                  onChange={(e) => setCpfCnpj(e.target.value)}
                  placeholder="000.000.000-00"
                  className="bg-[#26252a] border border-[#3e3d41] rounded-[8px] px-[14px] py-[10px] text-[#fcfcfc] typography-text-sm-regular placeholder:text-[#9f9ea0] outline-none h-[40px]"
                />
              </div>

              {/* Endereço de cobrança label */}
              <span className="text-[#9f9ea0] typography-text-sm-medium">Endereço de cobrança</span>

              {/* CEP */}
              <div className="flex flex-col gap-[6px]">
                <label className="text-[#fcfcfc] typography-text-sm-medium">CEP</label>
                <input
                  type="text"
                  value={cep}
                  onChange={(e) => setCep(e.target.value)}
                  placeholder="00.000-00"
                  className="bg-[#26252a] border border-[#3e3d41] rounded-[8px] px-[14px] py-[10px] text-[#fcfcfc] typography-text-sm-regular placeholder:text-[#9f9ea0] outline-none h-[40px]"
                />
              </div>

              {/* Endereço */}
              <div className="flex flex-col gap-[6px]">
                <label className="text-[#fcfcfc] typography-text-sm-medium">Endereço</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Endereço completo"
                  className="bg-[#26252a] border border-[#3e3d41] rounded-[8px] px-[14px] py-[10px] text-[#fcfcfc] typography-text-sm-regular placeholder:text-[#9f9ea0] outline-none h-[40px]"
                />
              </div>

              {/* País ou região */}
              <div className="flex flex-col gap-[6px]">
                <label className="text-[#fcfcfc] typography-text-sm-medium">País ou região</label>
                <div className="bg-[#26252a] border border-[#3e3d41] rounded-[8px] px-[14px] py-[10px] flex items-center justify-between h-[40px] cursor-pointer">
                  <span className="text-[#9f9ea0] typography-text-sm-regular">{country}</span>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
                    <path d="M4 6L8 10L12 6" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>

              {/* Telefone */}
              <div className="flex flex-col gap-[6px]">
                <label className="text-[#fcfcfc] typography-text-sm-medium">Telefone</label>
                <div className="bg-[#26252a] border border-[#3e3d41] rounded-[8px] flex items-center h-[40px] overflow-hidden">
                  <div className="flex items-center gap-[4px] px-[12px] py-[10px] border-r border-[#3e3d41]">
                    <span className="text-[#e7e7e7] typography-text-md-regular">+55</span>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
                      <path d="M4 6L8 10L12 6" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="12 12345 6789"
                    className="bg-transparent px-[14px] py-[10px] text-[#fcfcfc] typography-text-sm-regular placeholder:text-[#9f9ea0] outline-none flex-1"
                  />
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex items-center justify-between">
              <button
                onClick={onCancel}
                className="px-[14px] py-[8px] bg-[#0e0d12] border border-[#3e3d41] rounded-[8px] cursor-pointer hover:bg-[#26252a] transition-colors"
              >
                <span className="text-[#fcfcfc] typography-text-sm-semibold">Cancelar</span>
              </button>
              <button
                onClick={handleSave}
                className="px-[14px] py-[8px] bg-[#6a5acd] rounded-[8px] cursor-pointer hover:bg-[#7b6bd8] transition-colors border-none"
              >
                <span className="text-[#fcfcfc] typography-text-sm-semibold">Salvar método de pagamento</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Pix Option */}
      <div
        onClick={() => setSelectedMethod('pix')}
        className="bg-[#26252a] border border-[#3e3d41] rounded-[8px] flex items-center gap-[15px] p-[10px] cursor-pointer"
      >
        <RadioButton selected={selectedMethod === 'pix'} onClick={() => setSelectedMethod('pix')} />
        <div className="flex items-center gap-[10px]">
          <img src={iconPix} alt="" className="w-[30px] h-[30px] brightness-0 invert" />
          <span className="text-[#fcfcfc] typography-text-sm-medium">Pix</span>
        </div>
      </div>

      {/* Código de barras Option */}
      <div
        onClick={() => setSelectedMethod('barcode')}
        className="bg-[#26252a] border border-[#3e3d41] rounded-[8px] flex items-center gap-[15px] p-[10px] cursor-pointer"
      >
        <RadioButton selected={selectedMethod === 'barcode'} onClick={() => setSelectedMethod('barcode')} />
        <div className="flex items-center gap-[10px]">
          <img src={iconBarcode} alt="" className="w-[30px] h-[30px] brightness-0 invert" />
          <span className="text-[#fcfcfc] typography-text-sm-medium">Código de barras</span>
        </div>
      </div>
    </div>
  );
};

export const BillingContent = () => {
  const [subscriptionPage, setSubscriptionPage] = useState(1);
  const [rechargePage, setRechargePage] = useState(1);
  const [isEditingPayment, setIsEditingPayment] = useState(false);
  const totalPages = 10;

  const handleChangePaymentMethod = () => {
    setIsEditingPayment(true);
  };

  const handleCancelPaymentEdit = () => {
    setIsEditingPayment(false);
  };

  const handleSavePaymentMethod = (paymentData) => {
    console.log('Payment method saved:', paymentData);
    setIsEditingPayment(false);
  };

  return (
    <div className="flex flex-col gap-[20px] w-full">
      {/* Método de pagamento */}
      <div className="bg-[#26252a] border border-[#3e3d41] rounded-[8px] overflow-hidden w-full">
        {/* Header */}
        <div className="flex items-center p-[10px] border-b border-[#3e3d41]">
          <span className="text-[#fcfcfc] typography-text-md-semibold leading-[24px]">
            Método de pagamento
          </span>
        </div>

        {/* Content */}
        <div className="flex flex-col gap-[15px] px-[15px] py-[10px] bg-[#0e0d12]">
          {isEditingPayment ? (
            <PaymentMethodForm
              onCancel={handleCancelPaymentEdit}
              onSave={handleSavePaymentMethod}
            />
          ) : (
            <>
              {/* Card info */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-[10px]">
                  <img src={iconVisa} alt="Visa" className="w-[44px] h-[30px]" />
                  <div className="flex flex-col">
                    <span className="text-[#fcfcfc] typography-text-sm-medium leading-[20px]">
                      Visa terminado em 1234
                    </span>
                    <span className="text-[#9f9ea0] typography-text-xs-medium leading-[18px]">
                      Expira em 06/30
                    </span>
                    <span className="text-[#9f9ea0] typography-text-xs-medium leading-[18px]">
                      @email@gmail.com
                    </span>
                  </div>
                </div>
              </div>
              <button
                onClick={handleChangePaymentMethod}
                className="flex items-center gap-[8px] px-[14px] py-[8px] bg-[#0e0d12] border border-[#3e3d41] rounded-[8px] cursor-pointer hover:bg-[#26252a] transition-colors w-fit"
              >
                <img src={iconEdit} alt="" className="w-[20px] h-[20px]" />
                <span className="text-[#fcfcfc] typography-text-sm-semibold leading-[20px]">
                  Alterar forma de pagamento
                </span>
              </button>
            </>
          )}
        </div>

        {/* Info footer */}
        {!isEditingPayment && (
          <div className="flex flex-col p-[10px] bg-[rgba(38,37,42,0.4)]">
            <span className="text-[#fcfcfc] typography-text-sm-bold leading-[20px]">
              Sobre o método de pagamento
            </span>
            <span className="text-[#b7b6b8] typography-text-sm-regular leading-[20px]">
              Os pagamentos futuros serão feitos pelo seu método de pagamento selecionado. Você pode alterar clicado no botão acima para alterar a forma de pagamento.
            </span>
          </div>
        )}
      </div>

      {/* Faturas da assinatura */}
      <span className="text-[#fcfcfc] typography-text-md-semibold leading-[24px]">
        Faturas da assinatura
      </span>

      <div className="flex flex-col border border-[#3e3d41] rounded-[8px] overflow-hidden w-full">
        {/* Table Header */}
        <div className="p-[5px]">
          <div className="flex items-center justify-between px-[20px] py-[10px] bg-[#26252a] rounded-[8px]">
            <TableHeader label="ID" width="w-[25px]" showSort={false} />
            <TableHeader label="Ciclo" width="w-[70px]" />
            <TableHeader label="Data do processamento" width="w-[204px]" />
            <TableHeader label="Valor" width="w-[82px]" />
            <TableHeader label="Status" width="w-[72px]" />
            <div className="w-[169px] opacity-0">
              <span className="text-[#fcfcfc] typography-text-sm-regular">Download</span>
            </div>
          </div>
        </div>

        {/* Table Body */}
        <div className="flex flex-col gap-[10px] p-[10px]">
          {mockSubscriptionInvoices.map((invoice, index) => (
            <SubscriptionInvoiceRow
              key={index}
              invoice={invoice}
              isLast={index === mockSubscriptionInvoices.length - 1}
            />
          ))}
        </div>

        {/* Pagination */}
        <Pagination
          currentPage={subscriptionPage}
          totalPages={totalPages}
          onPrev={() => subscriptionPage > 1 && setSubscriptionPage(subscriptionPage - 1)}
          onNext={() => subscriptionPage < totalPages && setSubscriptionPage(subscriptionPage + 1)}
        />
      </div>

      {/* Faturas de recargas */}
      <span className="text-[#fcfcfc] typography-text-md-semibold leading-[24px]">
        Faturas de recargas
      </span>

      <div className="flex flex-col border border-[#3e3d41] rounded-[8px] overflow-hidden w-full">
        {/* Table Header */}
        <div className="p-[5px]">
          <div className="flex items-center justify-between px-[20px] py-[10px] bg-[#26252a] rounded-[8px]">
            <TableHeader label="ID" width="w-[25px]" showSort={false} />
            <TableHeader label="Pacote" width="w-[88px]" showSort={false} />
            <TableHeader label="Valor" width="w-[82px]" />
            <TableHeader label="Data do processamento" width="w-[204px]" />
            <TableHeader label="Status" width="w-[72px]" />
            <div className="w-[169px] opacity-0">
              <span className="text-[#fcfcfc] typography-text-sm-regular">Download</span>
            </div>
          </div>
        </div>

        {/* Table Body */}
        <div className="flex flex-col gap-[10px] p-[10px]">
          {mockRechargeInvoices.map((invoice, index) => (
            <RechargeInvoiceRow
              key={index}
              invoice={invoice}
              isLast={index === mockRechargeInvoices.length - 1}
            />
          ))}
        </div>

        {/* Pagination */}
        <Pagination
          currentPage={rechargePage}
          totalPages={totalPages}
          onPrev={() => rechargePage > 1 && setRechargePage(rechargePage - 1)}
          onNext={() => rechargePage < totalPages && setRechargePage(rechargePage + 1)}
        />
      </div>
    </div>
  );
};

export default BillingContent;
