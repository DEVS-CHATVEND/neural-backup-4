import { useState } from 'react';
import iconSearch from '../../assets/icons/search.svg';
import iconSort from '../../assets/icons/sort.svg';
import iconFilter from '../../assets/icons/filter.svg';
import iconExport from '../../assets/icons/export.svg';
import iconPlus from '../../assets/icons/plus.svg';
import iconChevronLeft from '../../assets/icons/chevron-left.svg';
import iconChevronRight from '../../assets/icons/chevron-right.svg';
import iconEye from '../../assets/icons/eye.svg';
import iconVisa from '../../assets/icons/visa.svg';
import { NewCampaignModal } from './NewCampaignModal';
import { AccountDetailsModal } from './AccountDetailsModal';
import { ChargeDetailsModal } from './ChargeDetailsModal';
import { AddExpenseModal } from './AddExpenseModal';
import { ExpenseDetailsModal } from './ExpenseDetailsModal';

const accountsData = [
  {
    id: '6382',
    clientName: 'Nome do cliente',
    clientEmail: 'exemploemail@gmail.com',
    clientPhone: '+5547996819591',
    planName: 'Nome do plano',
    planFeatures: 'Funcionalidades: 15',
    planPlatform: 'Plataforma: Nome',
    couponCode: 'CÓDIGODOCUPOM',
    couponDiscount: 'Desconto: 0%',
    totalValue: 'R$ 1190,00',
    totalPaid: 'R$ 7140,00',
    costValue: 'R$37,99',
    profitValue: 'R$37,99',
    profitObtained: 'R$37,99',
    paymentMethod: 'Visa terminado em 1234',
    paymentExpiry: 'Expira em 06/30',
    lastCharge: '30 set. 2024',
    nextCharge: '30 set. 2024',
    firstPayment: '30 set. 2024',
    subscriptionStatus: 'Ativa',
    connectionStatus: 'Conectado',
    connectionPhone: '+5547996819591',
  },
  {
    id: '6383',
    clientName: 'Nome do cliente',
    clientEmail: 'exemploemail@gmail.com',
    clientPhone: '+5547996819591',
    planName: 'Nome do plano',
    planFeatures: 'Funcionalidades: 15',
    planPlatform: 'Plataforma: Nome',
    couponCode: 'CÓDIGODOCUPOM',
    couponDiscount: 'Desconto: 0%',
    totalValue: 'R$ 1190,00',
    totalPaid: 'R$ 7140,00',
    costValue: 'R$37,99',
    profitValue: 'R$37,99',
    profitObtained: 'R$37,99',
    paymentMethod: 'Visa terminado em 1234',
    paymentExpiry: 'Expira em 06/30',
    lastCharge: '30 set. 2024',
    nextCharge: '30 set. 2024',
    firstPayment: '30 set. 2024',
    subscriptionStatus: 'Ativa',
    connectionStatus: 'Conectado',
    connectionPhone: '+5547996819591',
  },
  {
    id: '6384',
    clientName: 'Nome do cliente',
    clientEmail: 'exemploemail@gmail.com',
    clientPhone: '+5547996819591',
    planName: 'Nome do plano',
    planFeatures: 'Funcionalidades: 15',
    planPlatform: 'Plataforma: Nome',
    couponCode: 'CÓDIGODOCUPOM',
    couponDiscount: 'Desconto: 0%',
    totalValue: 'R$ 1190,00',
    totalPaid: 'R$ 7140,00',
    costValue: 'R$37,99',
    profitValue: 'R$37,99',
    profitObtained: 'R$37,99',
    paymentMethod: 'Visa terminado em 1234',
    paymentExpiry: 'Expira em 06/30',
    lastCharge: '30 set. 2024',
    nextCharge: '30 set. 2024',
    firstPayment: '30 set. 2024',
    subscriptionStatus: 'Ativa',
    connectionStatus: 'Conectado',
    connectionPhone: '+5547996819591',
  },
];

const chargesData = [
  {
    clientName: 'Nome do cliente',
    clientEmail: 'exemploemail@gmail.com',
    value: 'R$43,00',
    costValue: 'R$5,01',
    profitValue: 'R$37,99',
    paymentMethod: 'Visa terminado em 1234',
    paymentExpiry: 'Expira em 06/30',
    paymentDate: '30 set. 2024',
    dueDate: '30 set. 2024',
    createdDate: '30 set. 2024',
    nextDueDate: '30 set. 2024',
    status: 'Pago',
  },
  {
    clientName: 'Nome do cliente',
    clientEmail: 'exemploemail@gmail.com',
    value: 'R$43,00',
    costValue: 'R$5,01',
    profitValue: 'R$37,99',
    paymentMethod: 'Visa terminado em 1234',
    paymentExpiry: 'Expira em 06/30',
    paymentDate: '-',
    dueDate: '30 out. 2024',
    createdDate: '30 set. 2024',
    nextDueDate: '30 out. 2024',
    status: 'Pendente',
  },
  {
    clientName: 'Nome do cliente',
    clientEmail: 'exemploemail@gmail.com',
    value: 'R$43,00',
    costValue: 'R$5,01',
    profitValue: 'R$37,99',
    paymentMethod: 'Visa terminado em 1234',
    paymentExpiry: 'Expira em 06/30',
    paymentDate: '-',
    dueDate: '30 ago. 2024',
    createdDate: '30 set. 2024',
    nextDueDate: '30 set. 2024',
    status: 'Atrasado',
  },
];

const expensesData = [
  {
    title: 'Título da despesa',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce quis leo et mauris luctus tristique nec et urna. Maecenas massa augue, dictum in faucibus sit amet, convallis vel velit.',
    category: 'Categoria da despesa',
    value: 'R$300,00',
    dueDate: '30 set. 2024',
    paymentDate: '30 set. 2024',
    status: 'Pago',
  },
  {
    title: 'Título da despesa',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce quis leo et mauris luctus tristique nec et urna. Maecenas massa augue, dictum in faucibus sit amet, convallis vel velit.',
    category: 'Categoria da despesa',
    value: 'R$300,00',
    dueDate: '30 set. 2024',
    paymentDate: '30 set. 2024',
    status: 'Pago',
  },
  {
    title: 'Título da despesa',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce quis leo et mauris luctus tristique nec et urna. Maecenas massa augue, dictum in faucibus sit amet, convallis vel velit.',
    category: 'Categoria da despesa',
    value: 'R$300,00',
    dueDate: '30 set. 2024',
    paymentDate: '30 set. 2024',
    status: 'Pago',
  },
];

const platformsData = [
  {
    name: 'Nome da plataforma',
    email: 'exemploemail@gmail.com',
    date: '30 set. 2024',
    status: 'Plataforma ativa',
  },
  {
    name: 'Nome da plataforma',
    email: 'exemploemail@gmail.com',
    date: '30 set. 2024',
    status: 'Plataforma ativa',
  },
  {
    name: 'Nome da plataforma',
    email: 'exemploemail@gmail.com',
    date: '30 set. 2024',
    status: 'Plataforma ativa',
  },
];

const tabs = [
  { id: 'accounts', label: 'Relatório de contas' },
  { id: 'charges', label: 'Relatório de cobranças' },
  { id: 'expenses', label: 'Relatório de despesas' },
  { id: 'platforms', label: 'Relatório de plataformas' },
];

const TableHeader = ({ children, withSort = true }) => (
  <div className="flex items-center gap-[5px]">
    <span className="text-[#fcfcfc] text-[16px] font-semibold leading-[24px]">{children}</span>
    {withSort && <img src={iconSort} alt="" className="w-[16px] h-[16px]" />}
  </div>
);

const Pagination = () => (
  <div className="bg-[rgba(38,37,42,0.4)] border-t border-[#3e3d41] flex items-center justify-between p-[10px]">
    <span className="text-[#b7b6b8] text-[14px] font-normal leading-[20px]">1 de 10 páginas</span>
    <div className="flex items-center gap-[5px]">
      <button className="p-[5px] rounded-[8px] border border-[#3e3d41] bg-[#0e0d12] cursor-pointer hover:bg-[#26252a] transition-colors">
        <img src={iconChevronLeft} alt="Anterior" className="w-[20px] h-[20px]" />
      </button>
      <button className="p-[5px] rounded-[8px] border border-[#3e3d41] bg-[#0e0d12] cursor-pointer hover:bg-[#26252a] transition-colors">
        <img src={iconChevronRight} alt="Próximo" className="w-[20px] h-[20px]" />
      </button>
    </div>
  </div>
);

const SearchInput = ({ placeholder = "Pesquisar..." }) => (
  <div className="bg-[#0e0d12] border-2 border-[#6a5acd] rounded-[8px] px-[15px] py-[9px] flex items-center gap-[10px] w-[288px]">
    <img src={iconSearch} alt="" className="w-[12px] h-[12px]" />
    <input
      type="text"
      placeholder={placeholder}
      className="bg-transparent border-none outline-none text-[14px] font-medium leading-[20px] text-white/60 placeholder:text-white/60 w-full"
    />
  </div>
);

const StatusBadge = ({ status, variant }) => {
  const getStyles = () => {
    switch (variant) {
      case 'subscription':
        return 'bg-[rgba(106,90,205,0.1)] border-[#6a5acd] text-[#fcfcfc]';
      case 'connection':
        return 'bg-[rgba(5,79,49,0.2)] border-[#027a48] text-[#fcfcfc]';
      case 'paid':
        return 'bg-[rgba(5,79,49,0.2)] border-[#027a48] text-[#fcfcfc]';
      case 'pending':
        return 'bg-[rgba(253,176,34,0.2)] border-[#fdb022] text-[#fcfcfc]';
      case 'late':
        return 'bg-[rgba(240,68,56,0.2)] border-[#f04438] text-[#fcfcfc]';
      case 'inactive':
        return 'bg-[rgba(159,158,160,0.1)] border-[#9f9ea0] text-[#9f9ea0]';
      default:
        return 'bg-[rgba(106,90,205,0.1)] border-[#6a5acd] text-[#fcfcfc]';
    }
  };

  return (
    <span className={`px-[12px] py-[4px] rounded-[6px] border text-[12px] font-medium leading-[18px] ${getStyles()}`}>
      {status}
    </span>
  );
};

// Connection status icon
const ConnectionIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
    <circle cx="6" cy="6" r="5" fill="#9f9ea0" />
  </svg>
);

const AccountsTable = ({ onView }) => (
  <div className="border border-[#3e3d41] rounded-[8px] overflow-hidden">
    {/* Scrollable container */}
    <div className="overflow-x-auto custom-scrollbar">
      <div style={{ minWidth: '2720px' }}>
        {/* Header */}
        <div className="p-[5px]">
          <div className="bg-[#26252a] rounded-[8px] px-[15px] py-[10px] flex items-center gap-[20px]">
            <div className="w-[50px]"><TableHeader withSort={false}>ID</TableHeader></div>
            <div className="w-[204px]"><TableHeader>Cliente</TableHeader></div>
            <div className="w-[204px]"><TableHeader>Plano</TableHeader></div>
            <div className="w-[204px]"><TableHeader>Cupom</TableHeader></div>
            <div className="w-[132px]"><TableHeader>Valor total</TableHeader></div>
            <div className="w-[132px]"><TableHeader>Total pago</TableHeader></div>
            <div className="w-[132px]"><TableHeader>Valor de custo</TableHeader></div>
            <div className="w-[132px]"><TableHeader>Valor do lucro</TableHeader></div>
            <div className="w-[132px]"><TableHeader>Lucro obtido</TableHeader></div>
            <div className="w-[200px]"><TableHeader>Forma de pagamento</TableHeader></div>
            <div className="w-[147px]"><TableHeader>Última cobrança</TableHeader></div>
            <div className="w-[159px]"><TableHeader>Próxima cobrança</TableHeader></div>
            <div className="w-[177px]"><TableHeader>Primeiro pagamento</TableHeader></div>
            <div className="w-[180px]"><TableHeader>Status assinatura</TableHeader></div>
            <div className="w-[164px]"><TableHeader>Status da conexão</TableHeader></div>
            <div className="w-[42px] text-center"><span className="text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">Ações</span></div>
          </div>
        </div>

        {/* Body */}
        <div className="flex flex-col px-[10px] pb-[10px]">
          {accountsData.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-[20px] px-[15px] py-[10px] border-b border-[#3e3d41] last:border-b-0 hover:bg-[#26252a] hover:rounded-[8px] transition-colors cursor-pointer"
            >
              {/* ID */}
              <div className="w-[50px] text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">{item.id}</div>

              {/* Cliente */}
              <div className="w-[204px] flex flex-col">
                <span className="text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">{item.clientName}</span>
                <span className="text-[#9f9ea0] text-[14px] font-semibold leading-[20px]">{item.clientEmail}</span>
                <span className="text-[#9f9ea0] text-[14px] font-semibold leading-[20px]">{item.clientPhone}</span>
              </div>

              {/* Plano */}
              <div className="w-[204px] flex flex-col">
                <span className="text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">{item.planName}</span>
                <span className="text-[#9f9ea0] text-[14px] font-semibold leading-[20px]">{item.planFeatures}</span>
                <span className="text-[#9f9ea0] text-[14px] font-semibold leading-[20px]">{item.planPlatform}</span>
              </div>

              {/* Cupom */}
              <div className="w-[204px] flex flex-col">
                <span className="text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">{item.couponCode}</span>
                <span className="text-[#9f9ea0] text-[14px] font-semibold leading-[20px]">{item.couponDiscount}</span>
              </div>

              {/* Valor total */}
              <div className="w-[132px] text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">{item.totalValue}</div>

              {/* Total pago */}
              <div className="w-[132px] text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">{item.totalPaid}</div>

              {/* Valor de custo */}
              <div className="w-[132px] text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">{item.costValue}</div>

              {/* Valor do lucro */}
              <div className="w-[132px] text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">{item.profitValue}</div>

              {/* Lucro obtido */}
              <div className="w-[132px] text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">{item.profitObtained}</div>

              {/* Forma de pagamento */}
              <div className="w-[200px] flex items-center gap-[10px]">
                <img src={iconVisa} alt="Visa" className="w-[44px] h-[30px]" />
                <div className="flex flex-col">
                  <span className="text-[#fcfcfc] text-[14px] font-medium leading-[20px]">{item.paymentMethod}</span>
                  <span className="text-[#9f9ea0] text-[12px] font-medium leading-[18px]">{item.paymentExpiry}</span>
                </div>
              </div>

              {/* Última cobrança */}
              <div className="w-[147px] text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">{item.lastCharge}</div>

              {/* Próxima cobrança */}
              <div className="w-[159px] text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">{item.nextCharge}</div>

              {/* Primeiro pagamento */}
              <div className="w-[177px] text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">{item.firstPayment}</div>

              {/* Status assinatura */}
              <div className="w-[180px]">
                <StatusBadge status={item.subscriptionStatus} variant="subscription" />
              </div>

              {/* Status da conexão */}
              <div className="w-[164px] flex flex-col gap-[5px]">
                <div className="flex items-center gap-[4px]">
                  <ConnectionIcon />
                  <span className="px-[8px] py-[4px] rounded-[6px] border border-[#027a48] bg-[rgba(5,79,49,0.2)] text-[#fcfcfc] text-[12px] font-medium leading-[18px]">
                    {item.connectionStatus}
                  </span>
                </div>
                <span className="text-[#9f9ea0] text-[12px] font-medium leading-[18px]">{item.connectionPhone}</span>
              </div>

              {/* Ações */}
              <div className="w-[42px] flex items-center justify-center">
                <button
                  onClick={() => onView && onView(item, index)}
                  className="p-[8px] rounded-[8px] border border-[#3e3d41] bg-[#0e0d12] cursor-pointer hover:bg-[#26252a] transition-colors"
                >
                  <img src={iconEye} alt="Ver" className="w-[20px] h-[20px]" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>

    <Pagination />
  </div>
);

const ChargesTable = ({ onView }) => (
  <div className="border border-[#3e3d41] rounded-[8px] overflow-hidden">
    {/* Scrollable container */}
    <div className="overflow-x-auto custom-scrollbar">
      <div style={{ minWidth: '1836px' }}>
        {/* Header */}
        <div className="p-[5px]">
          <div className="bg-[#26252a] rounded-[8px] px-[15px] py-[10px] flex items-center gap-[20px]">
            <div className="w-[204px]"><TableHeader>Cliente</TableHeader></div>
            <div className="w-[132px]"><TableHeader>Valor</TableHeader></div>
            <div className="w-[132px]"><TableHeader>Custo</TableHeader></div>
            <div className="w-[132px]"><TableHeader>Lucro</TableHeader></div>
            <div className="w-[200px]"><TableHeader>Forma de pagamento</TableHeader></div>
            <div className="w-[176px]"><TableHeader>Data de pagamento</TableHeader></div>
            <div className="w-[141px]"><TableHeader>Data de vencimento</TableHeader></div>
            <div className="w-[171px]"><TableHeader>Data de criação</TableHeader></div>
            <div className="w-[192px]"><TableHeader>Próximo vencimento</TableHeader></div>
            <div className="w-[72px]"><TableHeader>Status</TableHeader></div>
            <div className="w-[42px] text-center"><span className="text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">Ações</span></div>
          </div>
        </div>

        {/* Body */}
        <div className="flex flex-col px-[10px] pb-[10px]">
          {chargesData.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-[20px] px-[15px] py-[10px] border-b border-[#3e3d41] last:border-b-0 hover:bg-[#26252a] hover:rounded-[8px] transition-colors cursor-pointer"
            >
              {/* Cliente */}
              <div className="w-[204px] flex flex-col">
                <span className="text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">{item.clientName}</span>
                <span className="text-[#9f9ea0] text-[14px] font-semibold leading-[20px]">{item.clientEmail}</span>
              </div>

              {/* Valor */}
              <div className="w-[132px] text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">{item.value}</div>

              {/* Custo */}
              <div className="w-[132px] text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">{item.costValue}</div>

              {/* Lucro */}
              <div className="w-[132px] text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">{item.profitValue}</div>

              {/* Forma de pagamento */}
              <div className="w-[200px] flex items-center gap-[10px]">
                <img src={iconVisa} alt="Visa" className="w-[44px] h-[30px]" />
                <div className="flex flex-col">
                  <span className="text-[#fcfcfc] text-[14px] font-medium leading-[20px]">{item.paymentMethod}</span>
                  <span className="text-[#9f9ea0] text-[12px] font-medium leading-[18px]">{item.paymentExpiry}</span>
                </div>
              </div>

              {/* Data de pagamento */}
              <div className="w-[176px] text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">{item.paymentDate}</div>

              {/* Data de vencimento */}
              <div className="w-[141px] text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">{item.dueDate}</div>

              {/* Data de criação */}
              <div className="w-[171px] text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">{item.createdDate}</div>

              {/* Próximo vencimento */}
              <div className="w-[192px] text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">{item.nextDueDate}</div>

              {/* Status */}
              <div className="w-[72px]">
                <StatusBadge
                  status={item.status}
                  variant={item.status === 'Pago' ? 'paid' : item.status === 'Pendente' ? 'pending' : 'late'}
                />
              </div>

              {/* Ações */}
              <div className="w-[42px] flex items-center justify-center">
                <button
                  onClick={() => onView && onView(item, index)}
                  className="p-[8px] rounded-[8px] border border-[#3e3d41] bg-[#0e0d12] cursor-pointer hover:bg-[#26252a] transition-colors"
                >
                  <img src={iconEye} alt="Ver" className="w-[20px] h-[20px]" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>

    <Pagination />
  </div>
);

// Trash icon for delete button
const TrashIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M2.5 5H4.16667H17.5" stroke="#F04438" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M6.66667 5V3.33333C6.66667 2.89131 6.84226 2.46738 7.15482 2.15482C7.46738 1.84226 7.89131 1.66667 8.33333 1.66667H11.6667C12.1087 1.66667 12.5326 1.84226 12.8452 2.15482C13.1577 2.46738 13.3333 2.89131 13.3333 3.33333V5M15.8333 5V16.6667C15.8333 17.1087 15.6577 17.5326 15.3452 17.8452C15.0326 18.1577 14.6087 18.3333 14.1667 18.3333H5.83333C5.39131 18.3333 4.96738 18.1577 4.65482 17.8452C4.34226 17.5326 4.16667 17.1087 4.16667 16.6667V5H15.8333Z" stroke="#F04438" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ExpensesTable = ({ onView, onDelete }) => (
  <div className="border border-[#3e3d41] rounded-[8px] overflow-hidden">
    {/* Scrollable container */}
    <div className="overflow-x-auto custom-scrollbar">
      <div style={{ minWidth: '1200px' }}>
        {/* Header */}
        <div className="p-[5px]">
          <div className="bg-[#26252a] rounded-[8px] px-[15px] py-[10px] flex items-center gap-[20px]">
            <div className="w-[158px]"><TableHeader>Título</TableHeader></div>
            <div className="w-[276px]"><TableHeader>Descrição</TableHeader></div>
            <div className="w-[160px]"><TableHeader>Categoria</TableHeader></div>
            <div className="w-[132px]"><TableHeader>Valor</TableHeader></div>
            <div className="w-[113px]"><TableHeader>Data de vencimento</TableHeader></div>
            <div className="w-[109px]"><TableHeader>Data de pagamento</TableHeader></div>
            <div className="w-[72px]"><TableHeader>Status</TableHeader></div>
            <div className="w-[82px] text-center"><span className="text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">Ações</span></div>
          </div>
        </div>

        {/* Body */}
        <div className="flex flex-col px-[10px] pb-[10px]">
          {expensesData.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-[20px] px-[15px] py-[10px] border-b border-[#3e3d41] last:border-b-0 hover:bg-[#26252a] hover:rounded-[8px] transition-colors cursor-pointer"
            >
              {/* Título */}
              <div className="w-[158px] text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">{item.title}</div>

              {/* Descrição */}
              <div className="w-[276px] text-[#9f9ea0] text-[12px] font-semibold leading-[18px] line-clamp-2">{item.description}</div>

              {/* Categoria */}
              <div className="w-[160px] text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">{item.category}</div>

              {/* Valor */}
              <div className="w-[132px] text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">{item.value}</div>

              {/* Data de vencimento */}
              <div className="w-[113px] text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">{item.dueDate}</div>

              {/* Data de pagamento */}
              <div className="w-[109px] text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">{item.paymentDate}</div>

              {/* Status */}
              <div className="w-[72px]">
                <StatusBadge
                  status={item.status}
                  variant={item.status === 'Pago' ? 'paid' : 'pending'}
                />
              </div>

              {/* Ações */}
              <div className="w-[82px] flex items-center justify-center gap-[10px]">
                <button
                  onClick={() => onView && onView(item, index)}
                  className="p-[8px] rounded-[8px] border border-[#3e3d41] bg-[#0e0d12] cursor-pointer hover:bg-[#26252a] transition-colors"
                >
                  <img src={iconEye} alt="Ver" className="w-[20px] h-[20px]" />
                </button>
                <button
                  onClick={() => onDelete && onDelete(item, index)}
                  className="p-[8px] rounded-[8px] bg-[rgba(122,39,26,0.2)] cursor-pointer hover:bg-[rgba(122,39,26,0.3)] transition-colors"
                >
                  <TrashIcon />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>

    <Pagination />
  </div>
);

// External link icon for Acessar button
const ExternalLinkIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M15 10.8333V15.8333C15 16.2754 14.8244 16.6993 14.5118 17.0118C14.1993 17.3244 13.7754 17.5 13.3333 17.5H4.16667C3.72464 17.5 3.30072 17.3244 2.98816 17.0118C2.67559 16.6993 2.5 16.2754 2.5 15.8333V6.66667C2.5 6.22464 2.67559 5.80072 2.98816 5.48816C3.30072 5.17559 3.72464 5 4.16667 5H9.16667" stroke="#fcfcfc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12.5 2.5H17.5V7.5" stroke="#fcfcfc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M8.33333 11.6667L17.5 2.5" stroke="#fcfcfc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const PlatformsTable = () => (
  <div className="border border-[#3e3d41] rounded-[8px] overflow-hidden">
    {/* Header */}
    <div className="p-[5px]">
      <div className="bg-[#26252a] rounded-[8px] px-[15px] py-[10px] flex items-center justify-between">
        <div className="flex-1"><TableHeader>Nome da plataforma</TableHeader></div>
        <div className="w-[150px]"><TableHeader>Data</TableHeader></div>
        <div className="w-[180px]"><TableHeader>Status</TableHeader></div>
        <div className="w-[120px] text-center"><span className="text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">Ações</span></div>
      </div>
    </div>

    {/* Body */}
    <div className="flex flex-col px-[10px] pb-[10px]">
      {platformsData.map((item, index) => (
        <div
          key={index}
          className="flex items-center justify-between px-[15px] py-[10px] border-b border-[#3e3d41] last:border-b-0 hover:bg-[#26252a] hover:rounded-[8px] transition-colors cursor-pointer"
        >
          {/* Nome da plataforma */}
          <div className="flex-1 flex flex-col">
            <span className="text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">{item.name}</span>
            <span className="text-[#9f9ea0] text-[14px] font-semibold leading-[20px]">{item.email}</span>
          </div>

          {/* Data */}
          <div className="w-[150px] text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">{item.date}</div>

          {/* Status */}
          <div className="w-[180px]">
            <StatusBadge
              status={item.status}
              variant="paid"
            />
          </div>

          {/* Ações */}
          <div className="w-[120px] flex items-center justify-center">
            <button className="px-[14px] py-[8px] rounded-[8px] bg-[#6a5acd] text-[#fcfcfc] text-[14px] font-semibold leading-[20px] cursor-pointer hover:bg-[#7b6bd8] transition-colors flex items-center gap-[8px] border-none">
              <ExternalLinkIcon />
              Acessar
            </button>
          </div>
        </div>
      ))}
    </div>

    <Pagination />
  </div>
);

export const DashboardContent = () => {
  const [activeTab, setActiveTab] = useState('accounts');
  const [isCampaignModalOpen, setIsCampaignModalOpen] = useState(false);

  // Account details modal state
  const [isAccountDetailsOpen, setIsAccountDetailsOpen] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState(null);
  const [currentAccountIndex, setCurrentAccountIndex] = useState(0);

  // Charge details modal state
  const [isChargeDetailsOpen, setIsChargeDetailsOpen] = useState(false);
  const [selectedCharge, setSelectedCharge] = useState(null);
  const [currentChargeIndex, setCurrentChargeIndex] = useState(0);

  // Add Expense modal state
  const [isExpenseModalOpen, setIsExpenseModalOpen] = useState(false);

  // Expense details modal state
  const [isExpenseDetailsOpen, setIsExpenseDetailsOpen] = useState(false);
  const [selectedExpense, setSelectedExpense] = useState(null);
  const [currentExpenseIndex, setCurrentExpenseIndex] = useState(0);

  const handleNewCampaign = () => {
    setIsCampaignModalOpen(true);
  };

  const handleCloseCampaignModal = () => {
    setIsCampaignModalOpen(false);
  };

  const handleSaveCampaign = (campaignData) => {
    console.log('Campaign saved:', campaignData);
    // Here you would typically save the campaign to your backend
    handleCloseCampaignModal();
  };

  // Account details modal handlers
  const handleViewAccount = (account, index) => {
    setSelectedAccount(account);
    setCurrentAccountIndex(index);
    setIsAccountDetailsOpen(true);
  };

  const handleCloseAccountDetails = () => {
    setIsAccountDetailsOpen(false);
    setSelectedAccount(null);
  };

  const handlePreviousAccount = () => {
    if (currentAccountIndex > 0) {
      const newIndex = currentAccountIndex - 1;
      setCurrentAccountIndex(newIndex);
      setSelectedAccount(accountsData[newIndex]);
    }
  };

  const handleNextAccount = () => {
    if (currentAccountIndex < accountsData.length - 1) {
      const newIndex = currentAccountIndex + 1;
      setCurrentAccountIndex(newIndex);
      setSelectedAccount(accountsData[newIndex]);
    }
  };

  // Charge details modal handlers
  const handleViewCharge = (charge, index) => {
    setSelectedCharge(charge);
    setCurrentChargeIndex(index);
    setIsChargeDetailsOpen(true);
  };

  const handleCloseChargeDetails = () => {
    setIsChargeDetailsOpen(false);
    setSelectedCharge(null);
  };

  const handlePreviousCharge = () => {
    if (currentChargeIndex > 0) {
      const newIndex = currentChargeIndex - 1;
      setCurrentChargeIndex(newIndex);
      setSelectedCharge(chargesData[newIndex]);
    }
  };

  const handleNextCharge = () => {
    if (currentChargeIndex < chargesData.length - 1) {
      const newIndex = currentChargeIndex + 1;
      setCurrentChargeIndex(newIndex);
      setSelectedCharge(chargesData[newIndex]);
    }
  };

  // Add Expense modal handlers
  const handleAddExpense = () => {
    setIsExpenseModalOpen(true);
  };

  const handleCloseExpenseModal = () => {
    setIsExpenseModalOpen(false);
  };

  const handleSaveExpense = (expenseData) => {
    console.log('Expense saved:', expenseData);
    // Here you would typically save the expense to your backend
    handleCloseExpenseModal();
  };

  // Expense details modal handlers
  const handleViewExpense = (expense, index) => {
    setSelectedExpense(expense);
    setCurrentExpenseIndex(index);
    setIsExpenseDetailsOpen(true);
  };

  const handleCloseExpenseDetails = () => {
    setIsExpenseDetailsOpen(false);
    setSelectedExpense(null);
  };

  const handlePreviousExpense = () => {
    if (currentExpenseIndex > 0) {
      const newIndex = currentExpenseIndex - 1;
      setCurrentExpenseIndex(newIndex);
      setSelectedExpense(expensesData[newIndex]);
    }
  };

  const handleNextExpense = () => {
    if (currentExpenseIndex < expensesData.length - 1) {
      const newIndex = currentExpenseIndex + 1;
      setCurrentExpenseIndex(newIndex);
      setSelectedExpense(expensesData[newIndex]);
    }
  };

  const handleEditExpense = (expense) => {
    console.log('Edit expense:', expense);
    // Here you would open edit modal or handle edit logic
  };

  const handleDeleteExpense = (expense) => {
    console.log('Delete expense:', expense);
    // Here you would handle delete logic
  };

  const getTabTitle = () => {
    const titles = {
      accounts: 'Todas as contas',
      charges: 'Todas as cobranças',
      expenses: 'Todas as despesas',
      platforms: 'Todas as plataformas',
    };
    return titles[activeTab];
  };

  const renderTable = () => {
    switch (activeTab) {
      case 'accounts':
        return <AccountsTable onView={handleViewAccount} />;
      case 'charges':
        return <ChargesTable onView={handleViewCharge} />;
      case 'expenses':
        return <ExpensesTable onView={handleViewExpense} onDelete={handleDeleteExpense} />;
      case 'platforms':
        return <PlatformsTable />;
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col gap-[14px]">
      {/* Tabs */}
      <div className="flex items-center gap-[20px] border-b border-[#3e3d41]">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-0 py-[10px] text-[16px] font-semibold leading-[24px] cursor-pointer transition-colors bg-transparent border-l-0 border-r-0 border-t-0 ${
              activeTab === tab.id
                ? 'text-[#fcfcfc] border-b-2 border-[#fcfcfc]'
                : 'text-[#565659] border-b-2 border-transparent hover:text-[#9f9ea0]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Section Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-[#fcfcfc] text-[20px] font-semibold leading-[30px]">
          {getTabTitle()}
        </h3>
        <div className="flex items-center gap-[15px]">
          <SearchInput />
          {activeTab !== 'platforms' && (
            <button className="px-[14px] py-[8px] rounded-[8px] border border-[#3e3d41] bg-[#26252a] text-[#fcfcfc] text-[14px] font-semibold leading-[20px] cursor-pointer hover:bg-[#3e3d41] transition-colors flex items-center gap-[8px]">
              <img src={iconFilter} alt="" className="w-[20px] h-[20px]" />
              Filtrar
            </button>
          )}
          <button className="px-[14px] py-[8px] rounded-[8px] border border-[#3e3d41] bg-[#26252a] text-[#fcfcfc] text-[14px] font-semibold leading-[20px] cursor-pointer hover:bg-[#3e3d41] transition-colors flex items-center gap-[8px]">
            <img src={iconExport} alt="" className="w-[20px] h-[20px]" />
            Exportar
          </button>
          {activeTab === 'accounts' && (
            <button
              onClick={handleNewCampaign}
              className="px-[14px] py-[8px] rounded-[8px] bg-[#6a5acd] text-[#fcfcfc] text-[14px] font-semibold leading-[20px] cursor-pointer hover:bg-[#7b6bd8] transition-colors flex items-center gap-[8px] border-none"
            >
              <img src={iconPlus} alt="" className="w-[20px] h-[20px] brightness-0 invert" />
              Nova campanha
            </button>
          )}
          {activeTab === 'expenses' && (
            <button
              onClick={handleAddExpense}
              className="px-[14px] py-[8px] rounded-[8px] bg-[#6a5acd] text-[#fcfcfc] text-[14px] font-semibold leading-[20px] cursor-pointer hover:bg-[#7b6bd8] transition-colors flex items-center gap-[8px] border-none"
            >
              <img src={iconPlus} alt="" className="w-[20px] h-[20px] brightness-0 invert" />
              Adicionar despesa
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      {renderTable()}

      {/* New Campaign Modal */}
      <NewCampaignModal
        isOpen={isCampaignModalOpen}
        onClose={handleCloseCampaignModal}
        onSave={handleSaveCampaign}
      />

      {/* Account Details Modal */}
      <AccountDetailsModal
        isOpen={isAccountDetailsOpen}
        onClose={handleCloseAccountDetails}
        accountData={selectedAccount}
        currentIndex={currentAccountIndex}
        totalAccounts={accountsData.length}
        onPrevious={handlePreviousAccount}
        onNext={handleNextAccount}
      />

      {/* Charge Details Modal */}
      <ChargeDetailsModal
        isOpen={isChargeDetailsOpen}
        onClose={handleCloseChargeDetails}
        chargeData={selectedCharge}
        currentIndex={currentChargeIndex}
        totalCharges={chargesData.length}
        onPrevious={handlePreviousCharge}
        onNext={handleNextCharge}
      />

      {/* Add Expense Modal */}
      <AddExpenseModal
        isOpen={isExpenseModalOpen}
        onClose={handleCloseExpenseModal}
        onSave={handleSaveExpense}
      />

      {/* Expense Details Modal */}
      <ExpenseDetailsModal
        isOpen={isExpenseDetailsOpen}
        onClose={handleCloseExpenseDetails}
        expenseData={selectedExpense}
        currentIndex={currentExpenseIndex}
        totalExpenses={expensesData.length}
        onPrevious={handlePreviousExpense}
        onNext={handleNextExpense}
        onEdit={handleEditExpense}
        onDelete={handleDeleteExpense}
      />
    </div>
  );
};

export default DashboardContent;
