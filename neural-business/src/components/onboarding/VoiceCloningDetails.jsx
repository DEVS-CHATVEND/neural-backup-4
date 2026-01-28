import { useState } from 'react';
import iconArrowBack from '../../assets/icons/arrow-back.svg';
import iconDownload from '../../assets/icons/download.svg';
import iconSort from '../../assets/icons/sort.svg';
import iconChevronLeft from '../../assets/icons/chevron-left.svg';
import iconChevronRight from '../../assets/icons/chevron-right.svg';
import iconCredits from '../../assets/icons/credits.png';

// Dados mock para pacotes
const mockPackages = [
  { id: 1, minutes: 5, price: 10.00, pricePerMinute: 1.98 },
  { id: 2, minutes: 30, price: 25.00, pricePerMinute: 1.98 },
  { id: 3, minutes: 60, price: 50.00, pricePerMinute: 1.98 },
  { id: 4, minutes: 90, price: 70.00, pricePerMinute: 1.98 },
  { id: 5, minutes: 120, price: 100.00, pricePerMinute: 1.98 },
  { id: 6, minutes: 150, price: 120.00, pricePerMinute: 1.98, popular: true },
  { id: 7, minutes: 150, price: 160.00, pricePerMinute: 1.98 },
  { id: 8, minutes: 180, price: 185.00, pricePerMinute: 1.98 },
  { id: 9, minutes: 210, price: 200.00, pricePerMinute: 1.98 },
  { id: 10, minutes: 240, price: 240.00, pricePerMinute: 1.98 },
  { id: 11, minutes: 270, price: 265.00, pricePerMinute: 1.98 },
  { id: 12, minutes: 300, price: 290.00, pricePerMinute: 1.98 },
];

// Dados mock para faturas
const mockInvoices = [
  { id: 13, package: '60 minutos', value: 'R$ 245,00', date: '21 Ago. 2025', status: 'Pendente' },
  { id: 13, package: '60 minutos', value: 'R$ 245,00', date: '21 Ago. 2025', status: 'Pago' },
  { id: 13, package: '60 minutos', value: 'R$ 245,00', date: '21 Ago. 2025', status: 'Pago' },
  { id: 13, package: '60 minutos', value: 'R$ 245,00', date: '21 Ago. 2025', status: 'Pago' },
];

// Badge de status
const StatusBadge = ({ status }) => {
  const getStatusStyles = () => {
    switch (status) {
      case 'Pago':
        return 'bg-[rgba(5,79,49,0.2)] border-[#027a48] text-[#fcfcfc]';
      case 'Pendente':
        return 'bg-[rgba(121,46,13,0.2)] border-[#b54708] text-[#fcfcfc]';
      default:
        return 'bg-[#0e0d12] border-[#3e3d41] text-[#fcfcfc]';
    }
  };

  return (
    <div className={`px-[8px] py-[2px] rounded-[6px] border ${getStatusStyles()}`}>
      <span className="text-[12px] font-medium leading-[18px]">{status}</span>
    </div>
  );
};

// Badge "Em uso"
const InUseBadge = () => (
  <div className="px-[8px] py-[2px] rounded-[6px] border bg-[rgba(5,79,49,0.2)] border-[#027a48]">
    <span className="text-[12px] font-medium leading-[18px] text-[#fcfcfc]">Em uso</span>
  </div>
);

// Badge "Popular"
const PopularBadge = () => (
  <div className="absolute top-[10px] right-[10px] px-[8px] py-[2px] rounded-[6px] bg-[#3e3d41]">
    <span className="text-[12px] font-medium leading-[18px] text-[#fcfcfc]">Popular</span>
  </div>
);

// Card de pacote
const PackageCard = ({ pkg, onSelect }) => (
  <div className="relative flex flex-col gap-[10px] p-[15px] bg-[rgba(38,37,42,0.4)] rounded-[14px] w-[170px]">
    {pkg.popular && <PopularBadge />}

    {/* Ícone */}
    <div
      className="flex items-center justify-center w-[42px] h-[42px] rounded-full p-[1px]"
      style={{ background: 'radial-gradient(100% 100% at 100% 100%, var(--color-primary-500) 0%, var(--color-success-500) 57%, var(--color-neutral-900) 100%)' }}
    >
      <div className="flex items-center justify-center w-[40px] h-[40px] rounded-full overflow-hidden">
        <img src={iconCredits} alt="" className="w-[40px] h-[40px]" />
      </div>
    </div>

    {/* Minutos */}
    <div className="flex items-baseline gap-[2px]">
      <span className="text-[#6a5acd] text-[24px] font-bold leading-[32px]">{pkg.minutes}</span>
      <span className="text-[#9f9ea0] text-[14px] font-normal"> minutos</span>
    </div>

    {/* Preço */}
    <div className="flex flex-col">
      <div className="flex items-baseline gap-[2px]">
        <span className="text-[#fcfcfc] text-[12px] font-medium">R$</span>
        <span className="text-[#fcfcfc] text-[24px] font-bold leading-[32px]">
          {pkg.price.toFixed(2).replace('.', ',')}
        </span>
      </div>
      <span className="text-[#9f9ea0] text-[12px] font-normal">
        R$ {pkg.pricePerMinute.toFixed(2).replace('.', ',')} por minuto
      </span>
    </div>

    {/* Botão */}
    <button
      onClick={() => onSelect(pkg)}
      className="w-full px-[14px] py-[8px] bg-[#6a5acd] rounded-[8px] cursor-pointer hover:bg-[#7b6bd8] transition-colors border-none text-[#fcfcfc] text-[14px] font-semibold leading-[20px]"
    >
      Fazer recarga
    </button>
  </div>
);

// Cabeçalho da tabela
const TableHeader = ({ label, width, showSort = true }) => (
  <div className={`flex items-center gap-[5px] ${width}`}>
    <span className="text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">{label}</span>
    {showSort && <img src={iconSort} alt="" className="w-[16px] h-[16px]" />}
  </div>
);

// Linha de fatura
const InvoiceRow = ({ invoice, isLast }) => (
  <div className={`flex items-center justify-between px-[15px] py-[10px] ${!isLast ? 'border-b border-[#3e3d41]' : ''}`}>
    <span className="text-[#fcfcfc] text-[14px] font-semibold leading-[20px] w-[30px]">{invoice.id}</span>
    <span className="text-[#fcfcfc] text-[14px] font-semibold leading-[20px] w-[88px]">{invoice.package}</span>
    <span className="text-[#fcfcfc] text-[14px] font-semibold leading-[20px] w-[82px]">{invoice.value}</span>
    <span className="text-[#fcfcfc] text-[14px] font-semibold leading-[20px] w-[120px]">{invoice.date}</span>
    <div className="w-[72px]">
      <StatusBadge status={invoice.status} />
    </div>
    <div className="flex items-center gap-[10px] min-w-[120px] justify-end">
      {invoice.status === 'Pendente' ? (
        <button className="px-[14px] py-[8px] bg-[#6a5acd] rounded-[8px] cursor-pointer hover:bg-[#7b6bd8] transition-colors border-none text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">
          Pagar
        </button>
      ) : (
        <button className="flex items-center gap-[8px] px-[14px] py-[8px] bg-[#0e0d12] border border-[#3e3d41] rounded-[8px] cursor-pointer hover:bg-[#26252a] transition-colors">
          <img src={iconDownload} alt="" className="w-[20px] h-[20px] invert" />
          <span className="text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">Download</span>
        </button>
      )}
    </div>
  </div>
);

// Paginação
const Pagination = ({ currentPage, totalPages, onPrev, onNext }) => (
  <div className="flex items-center justify-between p-[10px] bg-[rgba(38,37,42,0.4)] border-t border-[#3e3d41]">
    <span className="text-[#b7b6b8] text-[14px] font-normal leading-[20px]">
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

export const VoiceCloningDetails = ({ onBack }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 10;

  // Dados de exemplo do saldo atual
  const currentBalance = {
    totalMinutes: 120,
    remainingMinutes: 52.5,
    usedThisMonth: 8.5,
    usagePercent: 14,
  };

  const handleSelectPackage = (pkg) => {
    console.log('Selected package:', pkg);
  };

  return (
    <div className="flex flex-col gap-[20px] w-full">
      {/* Botão Voltar */}
      <button
        onClick={onBack}
        className="flex items-center gap-[8px] px-[14px] py-[8px] bg-[#26252a] rounded-[8px] cursor-pointer hover:bg-[#3e3d41] transition-colors border-none w-fit"
      >
        <img src={iconArrowBack} alt="" className="w-[20px] h-[20px]" />
        <span className="text-[#fcfcfc] text-[14px] font-medium leading-[20px]">Voltar</span>
      </button>

      {/* Card de Detalhes da Recarga */}
      <div className="flex flex-col gap-[15px] p-[20px] bg-[#26252a] rounded-[14px] border border-[#3e3d41]">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-[15px]">
            {/* Ícone */}
            <div
              className="flex items-center justify-center w-[50px] h-[50px] rounded-full p-[1px]"
              style={{ background: 'radial-gradient(100% 100% at 100% 100%, var(--color-primary-500) 0%, var(--color-success-500) 57%, var(--color-neutral-900) 100%)' }}
            >
              <div className="flex items-center justify-center w-[48px] h-[48px] rounded-full overflow-hidden">
                <img src={iconCredits} alt="" className="w-[48px] h-[48px]" />
              </div>
            </div>
            {/* Info */}
            <div className="flex flex-col">
              <span className="text-[#9f9ea0] text-[14px] font-normal leading-[20px]">Minutos disponíveis</span>
              <div className="flex items-baseline gap-[4px]">
                <span className="text-[#fcfcfc] text-[32px] font-bold leading-[40px]">{currentBalance.remainingMinutes}</span>
                <span className="text-[#9f9ea0] text-[16px] font-normal">minutos restantes</span>
              </div>
            </div>
          </div>
          <InUseBadge />
        </div>

        {/* Stats */}
        <div className="flex items-center gap-[30px]">
          <div className="flex flex-col">
            <span className="text-[#6a5acd] text-[12px] font-medium leading-[18px]">Recarga total</span>
            <span className="text-[#fcfcfc] text-[16px] font-semibold leading-[24px]">{currentBalance.totalMinutes} minutos</span>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-[4px]">
              <div className="w-[8px] h-[8px] rounded-full bg-[#12b76a]" />
              <span className="text-[#9f9ea0] text-[12px] font-medium leading-[18px]">Usados este mês</span>
            </div>
            <span className="text-[#fcfcfc] text-[16px] font-semibold leading-[24px]">{currentBalance.usedThisMonth} minutos</span>
          </div>
        </div>

        {/* Barra de progresso */}
        <div className="flex flex-col gap-[8px]">
          <div className="flex items-center justify-between">
            <span className="text-[#9f9ea0] text-[12px] font-normal leading-[18px]">Uso do saldo atual</span>
            <span className="text-[#9f9ea0] text-[12px] font-normal leading-[18px]">{currentBalance.usagePercent}%</span>
          </div>
          <div className="relative h-[6px] bg-[#3e3d41] rounded-full overflow-hidden">
            <div
              className="absolute left-0 top-0 h-full bg-[#6a5acd] rounded-full"
              style={{ width: `${currentBalance.usagePercent}%` }}
            />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[#9f9ea0] text-[10px] font-normal">0</span>
            <span className="text-[#9f9ea0] text-[10px] font-normal">100%</span>
          </div>
        </div>

        {/* Info box */}
        <div className="flex items-center gap-[10px] px-[15px] py-[10px] bg-[rgba(25,65,133,0.2)] border border-[#2e90fa] rounded-[8px]">
          <div className="w-[20px] h-[20px] flex items-center justify-center">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="10" cy="10" r="8" stroke="#2e90fa" strokeWidth="1.5"/>
              <path d="M10 6V10" stroke="#2e90fa" strokeWidth="1.5" strokeLinecap="round"/>
              <circle cx="10" cy="13" r="1" fill="#2e90fa"/>
            </svg>
          </div>
          <span className="text-[#d1e9ff] text-[14px] font-normal leading-[20px]">
            Seus créditos não expiram e podem ser usados a qualquer momento
          </span>
        </div>
      </div>

      {/* Pacotes disponíveis */}
      <div className="flex flex-col gap-[15px]">
        <span className="text-[#fcfcfc] text-[16px] font-semibold leading-[24px]">Pacotes disponíveis</span>
        <div className="flex flex-wrap gap-[15px]">
          {mockPackages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} onSelect={handleSelectPackage} />
          ))}
        </div>
      </div>

      {/* Tabela de Faturas */}
      <div className="flex flex-col gap-[15px]">
        <span className="text-[#fcfcfc] text-[16px] font-semibold leading-[24px]">Faturas de recargas</span>

        <div className="flex flex-col border border-[#3e3d41] rounded-[8px] overflow-hidden">
          {/* Table Header */}
          <div className="p-[5px]">
            <div className="flex items-center justify-between px-[15px] py-[10px] bg-[#26252a] rounded-[8px]">
              <TableHeader label="ID" width="w-[30px]" showSort={false} />
              <TableHeader label="Pacote" width="w-[88px]" showSort={false} />
              <TableHeader label="Valor" width="w-[82px]" />
              <TableHeader label="Data do processamento" width="w-[120px]" />
              <TableHeader label="Status" width="w-[72px]" />
              <div className="w-[120px] opacity-0">
                <span className="text-[#fcfcfc] text-[14px]">Ação</span>
              </div>
            </div>
          </div>

          {/* Table Body */}
          <div className="flex flex-col p-[10px]">
            {mockInvoices.map((invoice, index) => (
              <InvoiceRow
                key={index}
                invoice={invoice}
                isLast={index === mockInvoices.length - 1}
              />
            ))}
          </div>

          {/* Pagination */}
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPrev={() => currentPage > 1 && setCurrentPage(currentPage - 1)}
            onNext={() => currentPage < totalPages && setCurrentPage(currentPage + 1)}
          />
        </div>
      </div>
    </div>
  );
};

export default VoiceCloningDetails;
