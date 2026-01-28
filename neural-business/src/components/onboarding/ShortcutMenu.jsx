import iconAtendimento from '../../assets/icons/atendimento.svg';
import iconAgendas from '../../assets/icons/agendas.svg';
import iconFunil from '../../assets/icons/funil.svg';
import iconWhatsapp from '../../assets/icons/whatsapp.svg';
import iconMultichat from '../../assets/icons/multichat.svg';
import iconDashboard from '../../assets/icons/dashboard.svg';
import iconContatos from '../../assets/icons/contatos.svg';

// Item do menu
const MenuItem = ({ icon, label, onClick, blocked }) => (
  <button
    onClick={blocked ? undefined : onClick}
    className="group flex items-center gap-[10px] p-[10px] bg-[#0e0d12] rounded-[8px] w-full transition-colors border-none text-left cursor-pointer hover:bg-[#26252a]"
  >
    <div className="flex items-center justify-center p-[14px] bg-[#26252a] group-hover:bg-[#0e0d12] border border-[#3e3d41] rounded-full transition-colors">
      <img src={icon} alt="" className="w-[20px] h-[20px]" />
    </div>
    <span className="typography-text-sm-semibold text-[#fcfcfc] leading-[20px] overflow-hidden text-ellipsis whitespace-nowrap flex-1">
      {label}
    </span>
    {blocked && (
      <div className="hidden group-hover:flex items-center justify-center px-[8px] py-[2px] bg-[#0e0d12] border border-[#3e3d41] rounded-[6px]">
        <span className="typography-text-xs-medium text-[#fcfcfc] leading-[18px]">
          Bloqueado
        </span>
      </div>
    )}
  </button>
);

// Seção do menu
const MenuSection = ({ title, children }) => (
  <>
    <span className="typography-text-sm-medium text-[#9f9ea0] leading-[20px] w-full">
      {title}
    </span>
    <div className="flex flex-col gap-[15px] w-full">
      {children}
    </div>
  </>
);

export const ShortcutMenu = ({ isOpen, onClose }) => {
  const handleItemClick = (item) => {
    console.log('Navigate to:', item);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay de fundo */}
      <div
        onClick={onClose}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.4)',
          zIndex: 9998,
          cursor: 'pointer'
        }}
      />

      {/* Sidebar lateral - ocupa toda a altura da tela */}
      <div
        className="flex flex-col gap-[15px] items-center"
        style={{
          position: 'fixed',
          top: 0,
          right: 0,
          height: '100vh',
          width: '363px',
          zIndex: 9999,
          backgroundColor: '#0e0d12',
          borderLeft: '3px solid #0e0d12',
          borderTopLeftRadius: '20px',
          borderBottomLeftRadius: '20px',
          padding: '20px',
          boxShadow: '-8px 0 32px rgba(0,0,0,0.5)'
        }}
      >
        {/* Container com borda roxa */}
        <div
          className="flex flex-col gap-[15px] w-full flex-1"
          style={{
            marginRight: '30px',
            marginBottom: '30px',
            padding: '20px',
            borderRadius: '16px',
            background: '#0e0d12',
            border: '1px solid transparent',
            backgroundImage: 'linear-gradient(#0e0d12, #0e0d12), linear-gradient(180deg, #3e3d41 0%, #6a5acd 50%, #3e3d41 100%)',
            backgroundOrigin: 'border-box',
            backgroundClip: 'padding-box, border-box',
          }}
        >
          <MenuSection title="Áreas de atuação">
            <MenuItem
              icon={iconAtendimento}
              label="Atendimento ao cliente"
              onClick={() => handleItemClick('atendimento')}
            />
            <MenuItem
              icon={iconAgendas}
              label="Gestão de Agendas"
              onClick={() => handleItemClick('agendas')}
              blocked
            />
            <MenuItem
              icon={iconFunil}
              label="Neural Sales"
              onClick={() => handleItemClick('sales')}
              blocked
            />
            <MenuItem
              icon={iconWhatsapp}
              label="Campanhas de WhatsApp"
              onClick={() => handleItemClick('campanhas')}
              blocked
            />
          </MenuSection>

          <MenuSection title="Ferramentas adicionais">
            <MenuItem
              icon={iconMultichat}
              label="Multi-Chat"
              onClick={() => handleItemClick('multichat')}
              blocked
            />
            <MenuItem
              icon={iconDashboard}
              label="Dashboard"
              onClick={() => handleItemClick('dashboard')}
              blocked
            />
            <MenuItem
              icon={iconContatos}
              label="Gestão de contatos"
              onClick={() => handleItemClick('contatos')}
              blocked
            />
          </MenuSection>
        </div>
      </div>
    </>
  );
};

export default ShortcutMenu;
