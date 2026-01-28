import { useState } from 'react';
import iconSearch from '../../assets/icons/search.svg';
import iconSort from '../../assets/icons/sort.svg';
import iconEdit from '../../assets/icons/edit.svg';
import iconChevronLeft from '../../assets/icons/chevron-left.svg';
import iconChevronRight from '../../assets/icons/chevron-right.svg';
import iconArrowUpGreen from '../../assets/icons/arrow-up-green.svg';
import { FunctionalityDetailsModal } from './FunctionalityDetailsModal';
import { CouponModal } from './CouponModal';
import { AffiliateModal } from './AffiliateModal';
import { RemunerationModal } from './RemunerationModal';
import { DeleteConfirmationModal } from './DeleteConfirmationModal';

// Trash icon for delete button
const TrashIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M2.5 5H4.16667H17.5" stroke="#F04438" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M6.66667 5V3.33333C6.66667 2.89131 6.84226 2.46738 7.15482 2.15482C7.46738 1.84226 7.89131 1.66667 8.33333 1.66667H11.6667C12.1087 1.66667 12.5326 1.84226 12.8452 2.15482C13.1577 2.46738 13.3333 2.89131 13.3333 3.33333V5M15.8333 5V16.6667C15.8333 17.1087 15.6577 17.5326 15.3452 17.8452C15.0326 18.1577 14.6087 18.3333 14.1667 18.3333H5.83333C5.39131 18.3333 4.96738 18.1577 4.65482 17.8452C4.34226 17.5326 4.16667 17.1087 4.16667 16.6667V5H15.8333Z" stroke="#F04438" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const functionalitiesData = [
  { name: 'Nome da Funcionalidade', description: 'Curta descrição da funcionalidade', costValue: 'R$ 89,90', saleValue: 'R$ 119,90', profit: 'R$ 119,90', profitPercent: '100%', annualDiscount: '30%' },
  { name: 'Nome da Funcionalidade', description: 'Curta descrição da funcionalidade', costValue: 'R$ 89,90', saleValue: 'R$ 119,90', profit: 'R$ 119,90', profitPercent: '90%', annualDiscount: '30%' },
  { name: 'Nome da Funcionalidade', description: 'Curta descrição da funcionalidade', costValue: 'R$ 89,90', saleValue: 'R$ 119,90', profit: 'R$ 119,90', profitPercent: '100%', annualDiscount: '30%' },
  { name: 'Nome da Funcionalidade', description: 'Curta descrição da funcionalidade', costValue: 'R$ 89,90', saleValue: 'R$ 119,90', profit: 'R$ 119,90', profitPercent: '100%', annualDiscount: '30%' },
  { name: 'Nome da Funcionalidade', description: 'Curta descrição da funcionalidade', costValue: 'R$ 89,90', saleValue: 'R$ 119,90', profit: 'R$ 119,90', profitPercent: '100%', annualDiscount: '30%' },
];

const couponsData = [
  { name: 'Nome do cupom', code: 'CÓDIGODOCUPOM', codeNum: '60/100', type: 'Percentual (%)', typeColor: '#6A5ACD', startDate: '30 set. 2024 23:59', expireDate: '30 set. 2024 23:59' },
  { name: 'Nome do cupom', code: 'CÓDIGODOCUPOM', codeNum: '40/100', type: 'Fixo (R$)', typeColor: '#9F9EA0', startDate: '30 set. 2024 23:59', expireDate: '30 set. 2024 23:59' },
  { name: 'Nome do cupom', code: 'CÓDIGODOCUPOM', codeNum: '60/100', type: 'Percentual (%)', typeColor: '#6A5ACD', startDate: '30 set. 2024 23:59', expireDate: '30 set. 2024 23:59' },
  { name: 'Nome do cupom', code: 'CÓDIGODOCUPOM', codeNum: '60/100', type: 'Percentual (%)', typeColor: '#6A5ACD', startDate: '30 set. 2024 23:59', expireDate: '30 set. 2024 23:59' },
  { name: 'Nome do cupom', code: 'CÓDIGODOCUPOM', codeNum: '60/100', type: 'Percentual (%)', typeColor: '#6A5ACD', startDate: '30 set. 2024 23:59', expireDate: '30 set. 2024 23:59' },
];

const affiliatesData = [
  { name: 'Nome do Afiliado', email: 'exemploemail@gmail.com', walletId: '1cb51583-a817-4769-af61-4b526f7f7c8f' },
  { name: 'Nome do Afiliado', email: 'exemploemail@gmail.com', walletId: '1cb51583-a817-4769-af61-4b526f7f7c8f' },
  { name: 'Nome do Afiliado', email: 'exemploemail@gmail.com', walletId: '1cb51583-a817-4769-af61-4b526f7f7c8f' },
  { name: 'Nome do Afiliado', email: 'exemploemail@gmail.com', walletId: '1cb51583-a817-4769-af61-4b526f7f7c8f' },
  { name: 'Nome do Afiliado', email: 'exemploemail@gmail.com', walletId: '1cb51583-a817-4769-af61-4b526f7f7c8f' },
];

const remunerationsData = [
  { description: 'Curta descrição da remuneração', recurrence: 'Recorrente', limit: 'Ilimitado', paymentType: 'Percentual (%)', value: '46%' },
  { description: 'Curta descrição da remuneração', recurrence: 'Recorrente', limit: 'Ilimitado', paymentType: 'Percentual (%)', value: '46%' },
  { description: 'Curta descrição da remuneração', recurrence: 'Recorrente', limit: 'Ilimitado', paymentType: 'Percentual (%)', value: '46%' },
  { description: 'Curta descrição da remuneração', recurrence: 'Recorrente', limit: 'Ilimitado', paymentType: 'Percentual (%)', value: '46%' },
  { description: 'Curta descrição da remuneração', recurrence: 'Recorrente', limit: 'Ilimitado', paymentType: 'Percentual (%)', value: '46%' },
];

const tabs = [
  { id: 'functionalities', label: 'Funcionalidades' },
  { id: 'coupons', label: 'Cupons' },
  { id: 'affiliates', label: 'Afiliados' },
  { id: 'remunerations', label: 'Remunerações' },
];

const TableHeader = ({ children }) => (
  <div className="flex items-center gap-[5px]">
    <span className="text-[#fcfcfc] text-[16px] font-semibold leading-[24px]">{children}</span>
    <img src={iconSort} alt="" className="w-[16px] h-[16px]" />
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

const ActionButton = ({ onClick, variant = "primary", children }) => (
  <button
    onClick={onClick}
    className={`px-[14px] py-[8px] rounded-[8px] text-[14px] font-semibold leading-[20px] cursor-pointer transition-colors ${
      variant === "primary"
        ? "bg-[#6a5acd] text-[#fcfcfc] hover:bg-[#7b6bd8]"
        : "border border-[#3e3d41] bg-[#0e0d12] text-[#fcfcfc] hover:bg-[#26252a]"
    }`}
  >
    {children}
  </button>
);

const FunctionalitiesTable = ({ onEdit }) => (
  <div className="border border-[#3e3d41] rounded-[8px] overflow-hidden">
    {/* Header */}
    <div className="p-[5px]">
      <div className="bg-[#26252a] rounded-[8px] px-[20px] py-[10px] flex items-center justify-between">
        <div className="w-[165px]"><TableHeader>Nome</TableHeader></div>
        <div className="w-[204px] text-[#fcfcfc] text-[16px] font-semibold leading-[24px]">Descrição</div>
        <TableHeader>Valor de custo</TableHeader>
        <TableHeader>Valor de venda</TableHeader>
        <div className="w-[100px]"><TableHeader>Lucro</TableHeader></div>
        <div className="text-[#fcfcfc] text-[16px] font-semibold leading-[24px]">Desconto anual</div>
        <div className="w-[82px] text-center text-[#fcfcfc] text-[16px] font-semibold leading-[24px]">Ações</div>
      </div>
    </div>

    {/* Body */}
    <div className="flex flex-col gap-[5px] p-[10px]">
      {functionalitiesData.map((item, index) => (
        <div
          key={index}
          className="flex items-center justify-between px-[15px] py-[10px] border-b border-[#3e3d41] last:border-b-0"
        >
          <div className="w-[165px] text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">{item.name}</div>
          <div className="w-[204px] text-[#9f9ea0] text-[14px] font-semibold leading-[20px]">{item.description}</div>
          <div className="w-[132px] text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">{item.costValue}</div>
          <div className="w-[135px] text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">{item.saleValue}</div>
          <div className="w-[100px] flex flex-col gap-[5px]">
            <span className="text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">{item.profit}</span>
            <div className="flex items-center gap-[2px]">
              <img src={iconArrowUpGreen} alt="" className="w-[14px] h-[14px]" />
              <span className="text-[#9f9ea0] text-[12px] font-normal leading-[18px]">{item.profitPercent}</span>
            </div>
          </div>
          <div className="w-[120px] text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">{item.annualDiscount}</div>
          <div className="w-[82px] flex items-center justify-center">
            <button
              onClick={() => onEdit && onEdit(item)}
              className="p-[8px] rounded-[8px] border border-[#3e3d41] bg-[#0e0d12] cursor-pointer hover:bg-[#26252a] transition-colors"
            >
              <img src={iconEdit} alt="Editar" className="w-[20px] h-[20px]" />
            </button>
          </div>
        </div>
      ))}
    </div>

    <Pagination />
  </div>
);

const CouponsTable = ({ onEdit, onDelete }) => (
  <div className="border border-[#3e3d41] rounded-[8px] overflow-hidden">
    {/* Header */}
    <div className="p-[5px]">
      <div className="bg-[#26252a] rounded-[8px] px-[20px] py-[10px] flex items-center justify-between">
        <div className="w-[140px]"><TableHeader>Nome</TableHeader></div>
        <div className="w-[180px]"><TableHeader>Código do cupom</TableHeader></div>
        <div className="w-[120px]"><TableHeader>Tipo</TableHeader></div>
        <div className="w-[140px]"><TableHeader>Data de início</TableHeader></div>
        <div className="w-[140px]"><TableHeader>Data de expiração</TableHeader></div>
        <div className="w-[82px] text-center text-[#fcfcfc] text-[16px] font-semibold leading-[24px]">Ações</div>
      </div>
    </div>

    {/* Body */}
    <div className="flex flex-col gap-[5px] p-[10px]">
      {couponsData.map((item, index) => (
        <div
          key={index}
          className="flex items-center justify-between px-[15px] py-[10px] border-b border-[#3e3d41] last:border-b-0"
        >
          <div className="w-[140px] text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">{item.name}</div>
          <div className="w-[180px] flex flex-col gap-[2px]">
            <div className="flex items-center gap-[5px]">
              <span className="text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">{item.code}</span>
            </div>
            <div className="h-[4px] bg-[#3e3d41] rounded-full overflow-hidden w-[100px]">
              <div className="h-full bg-[#6a5acd] rounded-full" style={{ width: `${parseInt(item.codeNum) || 60}%` }} />
            </div>
          </div>
          <div className="w-[120px]">
            <span
              className="px-[8px] py-[2px] rounded-[4px] text-[12px] font-medium leading-[18px]"
              style={{ backgroundColor: `${item.typeColor}20`, color: item.typeColor, border: `1px solid ${item.typeColor}` }}
            >
              {item.type}
            </span>
          </div>
          <div className="w-[140px] text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">{item.startDate}</div>
          <div className="w-[140px] text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">{item.expireDate}</div>
          <div className="w-[82px] flex items-center justify-center gap-[5px]">
            <button
              onClick={() => onEdit && onEdit(item)}
              className="p-[8px] rounded-[8px] border border-[#3e3d41] bg-[#0e0d12] cursor-pointer hover:bg-[#26252a] transition-colors"
            >
              <img src={iconEdit} alt="Editar" className="w-[20px] h-[20px]" />
            </button>
            <button
              onClick={() => onDelete && onDelete(item)}
              className="p-[8px] rounded-[8px] border border-[#3e3d41] bg-[#0e0d12] cursor-pointer hover:bg-[#26252a] transition-colors"
            >
              <TrashIcon />
            </button>
          </div>
        </div>
      ))}
    </div>

    <Pagination />
  </div>
);

const AffiliatesTable = ({ onEdit, onDelete }) => (
  <div className="border border-[#3e3d41] rounded-[8px] overflow-hidden">
    {/* Header */}
    <div className="p-[5px]">
      <div className="bg-[#26252a] rounded-[8px] px-[20px] py-[10px] flex items-center justify-between">
        <div className="w-[180px]"><TableHeader>Nome do afiliado</TableHeader></div>
        <div className="w-[220px]"><TableHeader>Email</TableHeader></div>
        <div className="flex-1"><span className="text-[#fcfcfc] text-[16px] font-semibold leading-[24px]">Wallet ID</span></div>
        <div className="w-[82px] text-center text-[#fcfcfc] text-[16px] font-semibold leading-[24px]">Ações</div>
      </div>
    </div>

    {/* Body */}
    <div className="flex flex-col gap-[5px] p-[10px]">
      {affiliatesData.map((item, index) => (
        <div
          key={index}
          className="flex items-center justify-between px-[15px] py-[10px] border-b border-[#3e3d41] last:border-b-0"
        >
          <div className="w-[180px] text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">{item.name}</div>
          <div className="w-[220px] text-[#9f9ea0] text-[14px] font-normal leading-[20px]">{item.email}</div>
          <div className="flex-1 text-[#9f9ea0] text-[14px] font-normal leading-[20px]">{item.walletId}</div>
          <div className="w-[82px] flex items-center justify-center gap-[5px]">
            <button
              onClick={() => onEdit && onEdit(item)}
              className="p-[8px] rounded-[8px] border border-[#3e3d41] bg-[#0e0d12] cursor-pointer hover:bg-[#26252a] transition-colors"
            >
              <img src={iconEdit} alt="Editar" className="w-[20px] h-[20px]" />
            </button>
            <button
              onClick={() => onDelete && onDelete(item)}
              className="p-[8px] rounded-[8px] border border-[#3e3d41] bg-[#0e0d12] cursor-pointer hover:bg-[#26252a] transition-colors"
            >
              <TrashIcon />
            </button>
          </div>
        </div>
      ))}
    </div>

    <Pagination />
  </div>
);

const RemunerationsTable = ({ onEdit, onDelete }) => (
  <div className="border border-[#3e3d41] rounded-[8px] overflow-hidden">
    {/* Header */}
    <div className="p-[5px]">
      <div className="bg-[#26252a] rounded-[8px] px-[20px] py-[10px] flex items-center justify-between">
        <div className="w-[200px]"><TableHeader>Descrição</TableHeader></div>
        <div className="w-[120px]"><TableHeader>Recorrência</TableHeader></div>
        <div className="w-[100px]"><TableHeader>Limite</TableHeader></div>
        <div className="w-[150px]"><TableHeader>Tipo de pagamento</TableHeader></div>
        <div className="w-[80px]"><TableHeader>Valor</TableHeader></div>
        <div className="w-[82px] text-center text-[#fcfcfc] text-[16px] font-semibold leading-[24px]">Ações</div>
      </div>
    </div>

    {/* Body */}
    <div className="flex flex-col gap-[5px] p-[10px]">
      {remunerationsData.map((item, index) => (
        <div
          key={index}
          className="flex items-center justify-between px-[15px] py-[10px] border-b border-[#3e3d41] last:border-b-0"
        >
          <div className="w-[200px] text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">{item.description}</div>
          <div className="w-[120px]">
            <span className="px-[8px] py-[2px] rounded-[4px] text-[12px] font-medium leading-[18px] bg-[rgba(106,90,205,0.1)] text-[#6a5acd] border border-[#6a5acd]">
              {item.recurrence}
            </span>
          </div>
          <div className="w-[100px]">
            <span className="px-[8px] py-[2px] rounded-[4px] text-[12px] font-medium leading-[18px] bg-[rgba(159,158,160,0.1)] text-[#9f9ea0] border border-[#9f9ea0]">
              {item.limit}
            </span>
          </div>
          <div className="w-[150px]">
            <span className="px-[8px] py-[2px] rounded-[4px] text-[12px] font-medium leading-[18px] bg-[rgba(106,90,205,0.1)] text-[#6a5acd] border border-[#6a5acd]">
              {item.paymentType}
            </span>
          </div>
          <div className="w-[80px] text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">{item.value}</div>
          <div className="w-[82px] flex items-center justify-center gap-[5px]">
            <button
              onClick={() => onEdit && onEdit(item)}
              className="p-[8px] rounded-[8px] border border-[#3e3d41] bg-[#0e0d12] cursor-pointer hover:bg-[#26252a] transition-colors"
            >
              <img src={iconEdit} alt="Editar" className="w-[20px] h-[20px]" />
            </button>
            <button
              onClick={() => onDelete && onDelete(item)}
              className="p-[8px] rounded-[8px] border border-[#3e3d41] bg-[#0e0d12] cursor-pointer hover:bg-[#26252a] transition-colors"
            >
              <TrashIcon />
            </button>
          </div>
        </div>
      ))}
    </div>

    <Pagination />
  </div>
);

export const ManagementContent = () => {
  const [activeTab, setActiveTab] = useState('functionalities');
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  // Coupon modal state
  const [isCouponModalOpen, setIsCouponModalOpen] = useState(false);
  const [selectedCoupon, setSelectedCoupon] = useState(null);
  const [isEditingCoupon, setIsEditingCoupon] = useState(false);

  // Affiliate modal state
  const [isAffiliateModalOpen, setIsAffiliateModalOpen] = useState(false);
  const [selectedAffiliate, setSelectedAffiliate] = useState(null);
  const [isEditingAffiliate, setIsEditingAffiliate] = useState(false);

  // Remuneration modal state
  const [isRemunerationModalOpen, setIsRemunerationModalOpen] = useState(false);
  const [selectedRemuneration, setSelectedRemuneration] = useState(null);
  const [isEditingRemuneration, setIsEditingRemuneration] = useState(false);

  // Delete modal state
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [deleteItemType, setDeleteItemType] = useState('item');

  const handleViewDetails = (item) => {
    setSelectedItem(item);
    setIsDetailsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsDetailsModalOpen(false);
    setSelectedItem(null);
  };

  // Coupon modal handlers
  const handleEditCoupon = (coupon) => {
    setSelectedCoupon(coupon);
    setIsEditingCoupon(true);
    setIsCouponModalOpen(true);
  };

  const handleNewCoupon = () => {
    setSelectedCoupon(null);
    setIsEditingCoupon(false);
    setIsCouponModalOpen(true);
  };

  const handleCloseCouponModal = () => {
    setIsCouponModalOpen(false);
    setSelectedCoupon(null);
    setIsEditingCoupon(false);
  };

  const handleSaveCoupon = (couponData) => {
    console.log('Coupon saved:', couponData);
    // Here you would typically save the coupon to your backend
    handleCloseCouponModal();
  };

  // Affiliate modal handlers
  const handleEditAffiliate = (affiliate) => {
    setSelectedAffiliate(affiliate);
    setIsEditingAffiliate(true);
    setIsAffiliateModalOpen(true);
  };

  const handleNewAffiliate = () => {
    setSelectedAffiliate(null);
    setIsEditingAffiliate(false);
    setIsAffiliateModalOpen(true);
  };

  const handleCloseAffiliateModal = () => {
    setIsAffiliateModalOpen(false);
    setSelectedAffiliate(null);
    setIsEditingAffiliate(false);
  };

  const handleSaveAffiliate = (affiliateData) => {
    console.log('Affiliate saved:', affiliateData);
    // Here you would typically save the affiliate to your backend
    handleCloseAffiliateModal();
  };

  // Remuneration modal handlers
  const handleEditRemuneration = (remuneration) => {
    setSelectedRemuneration(remuneration);
    setIsEditingRemuneration(true);
    setIsRemunerationModalOpen(true);
  };

  const handleNewRemuneration = () => {
    setSelectedRemuneration(null);
    setIsEditingRemuneration(false);
    setIsRemunerationModalOpen(true);
  };

  const handleCloseRemunerationModal = () => {
    setIsRemunerationModalOpen(false);
    setSelectedRemuneration(null);
    setIsEditingRemuneration(false);
  };

  const handleSaveRemuneration = (remunerationData) => {
    console.log('Remuneration saved:', remunerationData);
    // Here you would typically save the remuneration to your backend
    handleCloseRemunerationModal();
  };

  // Delete modal handlers
  const handleDeleteCoupon = (coupon) => {
    setItemToDelete(coupon);
    setDeleteItemType('coupon');
    setIsDeleteModalOpen(true);
  };

  const handleDeleteAffiliate = (affiliate) => {
    setItemToDelete(affiliate);
    setDeleteItemType('affiliate');
    setIsDeleteModalOpen(true);
  };

  const handleDeleteRemuneration = (remuneration) => {
    setItemToDelete(remuneration);
    setDeleteItemType('remuneration');
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setItemToDelete(null);
    setDeleteItemType('item');
  };

  const handleConfirmDelete = () => {
    console.log('Deleted:', deleteItemType, itemToDelete);
    // Here you would typically delete the item from your backend
    handleCloseDeleteModal();
  };

  const getTabTitle = () => {
    const titles = {
      functionalities: 'Funcionalidades',
      coupons: 'Cupons',
      affiliates: 'Afiliados',
      remunerations: 'Remunerações',
    };
    return titles[activeTab];
  };

  const getAddButtonLabel = () => {
    const labels = {
      functionalities: null,
      coupons: '+ Novo cupom',
      affiliates: '+ Novo afiliado',
      remunerations: '+ Nova remuneração',
    };
    return labels[activeTab];
  };

  const renderTable = () => {
    switch (activeTab) {
      case 'functionalities':
        return <FunctionalitiesTable onEdit={handleViewDetails} />;
      case 'coupons':
        return <CouponsTable onEdit={handleEditCoupon} onDelete={handleDeleteCoupon} />;
      case 'affiliates':
        return <AffiliatesTable onEdit={handleEditAffiliate} onDelete={handleDeleteAffiliate} />;
      case 'remunerations':
        return <RemunerationsTable onEdit={handleEditRemuneration} onDelete={handleDeleteRemuneration} />;
      default:
        return null;
    }
  };

  return (
    <>
      <div className="flex flex-col gap-[20px]">
        {/* Tabs */}
        <div className="flex items-center gap-[20px] border-b border-[#3e3d41]">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-0 py-[10px] text-[16px] font-semibold leading-[24px] cursor-pointer transition-colors ${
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
          <div className="flex items-center gap-[10px]">
            <SearchInput />
            {getAddButtonLabel() && (
              <ActionButton
                variant="primary"
                onClick={
                  activeTab === 'coupons' ? handleNewCoupon :
                  activeTab === 'affiliates' ? handleNewAffiliate :
                  activeTab === 'remunerations' ? handleNewRemuneration :
                  undefined
                }
              >
                {getAddButtonLabel()}
              </ActionButton>
            )}
          </div>
        </div>

        {/* Table */}
        {renderTable()}
      </div>

      {/* Functionality Details Modal */}
      <FunctionalityDetailsModal
        isOpen={isDetailsModalOpen}
        onClose={handleCloseModal}
        itemData={selectedItem}
      />

      {/* Coupon Modal */}
      <CouponModal
        isOpen={isCouponModalOpen}
        onClose={handleCloseCouponModal}
        onSave={handleSaveCoupon}
        itemData={selectedCoupon}
        isEditing={isEditingCoupon}
      />

      {/* Affiliate Modal */}
      <AffiliateModal
        isOpen={isAffiliateModalOpen}
        onClose={handleCloseAffiliateModal}
        onSave={handleSaveAffiliate}
        itemData={selectedAffiliate}
        isEditing={isEditingAffiliate}
      />

      {/* Remuneration Modal */}
      <RemunerationModal
        isOpen={isRemunerationModalOpen}
        onClose={handleCloseRemunerationModal}
        onSave={handleSaveRemuneration}
        itemData={selectedRemuneration}
        isEditing={isEditingRemuneration}
      />

      {/* Delete Confirmation Modal */}
      <DeleteConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={handleCloseDeleteModal}
        onConfirm={handleConfirmDelete}
        itemType={deleteItemType}
      />
    </>
  );
};

export default ManagementContent;
