import iconAtendimento from '../../assets/icons/atendimento-dashboard.svg';
import iconAgendas from '../../assets/icons/agendas-dashboard.svg';
import iconFunil from '../../assets/icons/funil-dashboard.svg';
import iconWhatsapp from '../../assets/icons/whatsapp-dashboard.svg';
import iconMultichat from '../../assets/icons/multichat.svg';
import iconDashboard from '../../assets/icons/dashboard.svg';
import iconContatos from '../../assets/icons/contatos.svg';

const toolIcons = {
  atendimento: iconAtendimento,
  agendas: iconAgendas,
  funil: iconFunil,
  whatsapp: iconWhatsapp,
  multichat: iconMultichat,
  dashboard: iconDashboard,
  contatos: iconContatos,
};

const toolLabels = {
  atendimento: 'Atendimento ao cliente',
  agendas: 'Gestão de Agendas',
  funil: 'Funil de vendas (Neural Sales)',
  whatsapp: 'Campanhas de WhatsApp',
  multichat: 'Multi-Chat',
  dashboard: 'Dashboard',
  contatos: 'Gestão de Contatos',
};

export const ToolButton = ({ type, disabled = false, onClick, animationDelay = 0 }) => {
  const icon = toolIcons[type];
  const label = toolLabels[type];
  const isEnabled = type === 'atendimento';

  return (
    <>
      <button
        onClick={isEnabled ? onClick : undefined}
        disabled={!isEnabled}
        className={`flex flex-col gap-[15px] items-center justify-center group transition-all duration-300 ease-out animate-float ${
          isEnabled ? 'cursor-pointer' : 'cursor-default'
        }`}
        style={{ animationDelay: `${animationDelay}s` }}
      >
        {/* Icon Container Wrapper */}
        <div className="relative">
          {/* Glow effect - propagação do gradiente para fora */}
          <div
            className={`absolute inset-[-4px] rounded-full blur-xl transition-opacity duration-300 ease-out opacity-0 group-hover:opacity-30 ${
              isEnabled ? 'bg-[var(--color-primary-500)]' : 'bg-[var(--color-neutral-700)]'
            }`}
          />

          {/* Icon Container - Outer Ring */}
          <div
            className="relative w-[140px] h-[140px] rounded-full flex items-center justify-center overflow-visible transition-all duration-300 ease-out"
            style={{
              background: isEnabled
                ? 'linear-gradient(135deg, #0e0d12 0%, #4e4d51 100%)'
                : 'transparent',
              padding: '2px'
            }}
            onMouseEnter={(e) => {
              if (isEnabled) {
                e.currentTarget.style.background = 'linear-gradient(135deg, #0e0d12 0%, var(--color-primary-500) 100%)';
              } else {
                e.currentTarget.style.background = 'linear-gradient(135deg, rgba(14, 13, 18, 0) 4%, var(--color-neutral-700) 100%)';
              }
            }}
            onMouseLeave={(e) => {
              if (isEnabled) {
                e.currentTarget.style.background = 'linear-gradient(135deg, #0e0d12 0%, #4e4d51 100%)';
              } else {
                e.currentTarget.style.background = 'transparent';
              }
            }}
          >
            {/* Middle Ring - preenche entre outer e inner com gradiente */}
            <div
              className="w-full h-full rounded-full flex items-center justify-center"
              style={{
                background: 'linear-gradient(to bottom, #0e0d12, #26252a)'
              }}
            >
              {/* Inner Circle */}
              <div className={`w-[106px] h-[106px] rounded-full flex items-center justify-center overflow-hidden transition-all duration-300 ease-out shrink-0 ${
                isEnabled
                  ? 'bg-[#0e0d12] animate-pulse-subtle'
                  : 'bg-[#0e0d12]'
              }`}>
                <img
                  src={icon}
                  alt={label}
                  className={`w-[42px] h-[42px] object-contain transition-all duration-300 ease-out ${
                    isEnabled ? 'opacity-100' : 'opacity-40 grayscale group-hover:opacity-50'
                  }`}
                />
              </div>
            </div>
            {/* Inset Shadow */}
            <div className="absolute inset-0 pointer-events-none shadow-[inset_0px_4px_100px_0px_rgba(0,0,0,0.25)] rounded-full" />
          </div>
        </div>

        {/* Label */}
        <div className={`backdrop-blur-[30px] border rounded-[10px] p-[10px] max-w-[140px] text-center transition-all duration-300 ease-out ${
          isEnabled
            ? 'bg-[rgba(255,255,255,0.05)] border-[rgba(255,255,255,0.1)] group-hover:border-[rgba(106,90,205,0.3)]'
            : 'bg-[rgba(255,255,255,0.03)] border-[rgba(255,255,255,0.05)] group-hover:border-[rgba(62,61,65,0.3)]'
        }`}>
          <span className={`typography-text-sm-semibold transition-colors duration-300 ease-out ${
            isEnabled ? 'text-[#fcfcfc]' : 'text-[#6e6e70] group-hover:text-[#8e8e90]'
          }`}>
            {label}
          </span>
        </div>
      </button>

      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-8px);
          }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
        @keyframes pulse-subtle {
          0%, 100% {
            box-shadow: 0 0 0 0 rgba(106, 90, 205, 0);
          }
          50% {
            box-shadow: 0 0 20px 2px rgba(106, 90, 205, 0.15);
          }
        }
        .animate-pulse-subtle {
          animation: pulse-subtle 3s ease-in-out infinite;
        }
      `}</style>
    </>
  );
};
