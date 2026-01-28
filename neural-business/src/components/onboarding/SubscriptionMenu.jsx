import iconSignature from '../../assets/icons/signature.svg';
import iconManagement from '../../assets/icons/gerenciamento.svg';
import iconDashboard from '../../assets/icons/aba dashboard.svg';
import iconPixelsTags from '../../assets/icons/pixels-tags.svg';
import iconWebConfig from '../../assets/icons/web-config.svg';
import iconMyAgent from '../../assets/icons/meu agente.svg';
import iconIntelligences from '../../assets/icons/inteligencias.svg';
import iconPriceTable from '../../assets/icons/tabela de preços.svg';
import iconAccount from '../../assets/icons/minha conta.svg';
import iconUsers from '../../assets/icons/usuarios.svg';
import iconBilling from '../../assets/icons/billing.svg';
import iconCredits from '../../assets/icons/creditos avulsos.svg';
import iconGoogleCalendar from '../../assets/icons/google-calendario.svg';
import iconApiKey from '../../assets/icons/apikey.svg';

// Filter to convert to gray (#9F9EA0)
const grayFilter = 'brightness(0) saturate(100%) invert(68%) sepia(5%) saturate(109%) hue-rotate(217deg) brightness(91%) contrast(87%)';

const menuSections = [
  {
    title: 'Assinatura',
    items: [
      { id: 'subscription', label: 'Minha assinatura', icon: iconSignature },
    ],
  },
  {
    title: 'Workspace',
    items: [
      { id: 'management', label: 'Gerenciamento', icon: iconManagement },
      { id: 'dashboard', label: 'Dashboard', icon: iconDashboard },
      { id: 'pixels-tags', label: 'Pixels e Tags', icon: iconPixelsTags, filter: grayFilter },
      { id: 'web-config', label: 'Configurações Web', icon: iconWebConfig, filter: grayFilter },
    ],
  },
  {
    title: 'Agente',
    items: [
      { id: 'my-agent', label: 'Meu agente', icon: iconMyAgent },
      { id: 'intelligences', label: 'Inteligências', icon: iconIntelligences },
      { id: 'price-table', label: 'Tabela de preços', icon: iconPriceTable },
    ],
  },
  {
    title: 'Conta',
    items: [
      { id: 'my-account', label: 'Minha conta', icon: iconAccount },
      { id: 'users', label: 'Usuários', icon: iconUsers },
      { id: 'billing', label: 'Faturamento', icon: iconBilling, filter: grayFilter },
      { id: 'credits', label: 'Créditos avulsos', icon: iconCredits },
    ],
  },
  {
    title: 'Integrações',
    items: [
      { id: 'google-calendar', label: 'Google Calendário', icon: iconGoogleCalendar },
      { id: 'api-key', label: 'API Key', icon: iconApiKey },
    ],
  },
];

export const SubscriptionMenu = ({ activeTab, onTabChange }) => {
  return (
    <>
      <div className="bg-[#0e0d12] border-r border-[#3e3d41] flex flex-col gap-[10px] p-[20px] rounded-bl-[30px] rounded-tl-[30px] w-[200px] shrink-0 self-stretch overflow-y-auto custom-scrollbar-menu">
        {menuSections.map((section) => (
          <div key={section.title} className="flex flex-col gap-[2px]">
            {/* Section Title */}
            <span className="text-[12px] font-semibold leading-[18px] text-[#9f9ea0] px-[14px] py-[4px]">
              {section.title}
            </span>

            {/* Section Items */}
            {section.items.map((item) => (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`w-full flex items-center gap-[8px] px-[14px] py-[8px] rounded-[8px] text-left text-[14px] font-semibold leading-[20px] text-[#fcfcfc] cursor-pointer transition-colors ${
                  activeTab === item.id
                    ? 'bg-[#26252a]'
                    : 'bg-[#0e0d12] hover:bg-[#26252a]/50'
                }`}
              >
                <img
                  src={item.icon}
                  alt=""
                  className="w-[20px] h-[20px] shrink-0"
                  style={item.filter ? { filter: item.filter } : {}}
                />
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        ))}
      </div>
      <style>{`
        .custom-scrollbar-menu::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar-menu::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar-menu::-webkit-scrollbar-thumb {
          background: #3e3d41;
          border-radius: 3px;
        }
        .custom-scrollbar-menu::-webkit-scrollbar-thumb:hover {
          background: #6a5acd;
        }
      `}</style>
    </>
  );
};

export default SubscriptionMenu;
