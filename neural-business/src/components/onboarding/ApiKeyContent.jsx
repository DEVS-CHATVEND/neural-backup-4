import { useState } from 'react';

// Ícone de chave
const KeyIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M13.3333 6.66667C13.3333 4.82572 11.8409 3.33333 10 3.33333C8.15905 3.33333 6.66667 4.82572 6.66667 6.66667C6.66667 8.50762 8.15905 10 10 10C10.9205 10 11.7531 9.62652 12.3571 9.02246L13.3333 10V11.6667H15V13.3333H16.6667V15H18.3333V12.5L14.9775 9.14417C15.2013 8.40157 15.3333 7.55277 15.3333 6.66667H13.3333ZM10 8.33333C9.07953 8.33333 8.33333 7.58714 8.33333 6.66667C8.33333 5.74619 9.07953 5 10 5C10.9205 5 11.6667 5.74619 11.6667 6.66667C11.6667 7.58714 10.9205 8.33333 10 8.33333Z" fill="#6E6E71"/>
  </svg>
);

// Ícone de copiar
const CopyIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6.66667 6.66667V4.33333C6.66667 3.86662 6.66667 3.63327 6.7575 3.45501C6.83739 3.29821 6.96487 3.17072 7.12167 3.09083C7.29993 3 7.53329 3 8 3H15.6667C16.1334 3 16.3668 3 16.545 3.09083C16.7018 3.17072 16.8293 3.29821 16.9092 3.45501C17 3.63327 17 3.86662 17 4.33333V12C17 12.4667 17 12.7001 16.9092 12.8783C16.8293 13.0351 16.7018 13.1626 16.545 13.2425C16.3668 13.3333 16.1334 13.3333 15.6667 13.3333H13.3333M4.33333 17H12C12.4667 17 12.7001 17 12.8783 16.9092C13.0351 16.8293 13.1626 16.7018 13.2425 16.545C13.3333 16.3668 13.3333 16.1334 13.3333 15.6667V8C13.3333 7.53329 13.3333 7.29993 13.2425 7.12167C13.1626 6.96487 13.0351 6.83739 12.8783 6.7575C12.7001 6.66667 12.4667 6.66667 12 6.66667H4.33333C3.86662 6.66667 3.63327 6.66667 3.45501 6.7575C3.29821 6.83739 3.17072 6.96487 3.09083 7.12167C3 7.29993 3 7.53329 3 8V15.6667C3 16.1334 3 16.3668 3.09083 16.545C3.17072 16.7018 3.29821 16.8293 3.45501 16.9092C3.63327 17 3.86662 17 4.33333 17Z" stroke="#fcfcfc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Ícone de link externo
const ExternalLinkIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M15.8333 15.8333H4.16667V4.16667H10V2.5H4.16667C3.24167 2.5 2.5 3.25 2.5 4.16667V15.8333C2.5 16.75 3.24167 17.5 4.16667 17.5H15.8333C16.75 17.5 17.5 16.75 17.5 15.8333V10H15.8333V15.8333ZM11.6667 2.5V4.16667H14.6583L6.46667 12.3583L7.64167 13.5333L15.8333 5.34167V8.33333H17.5V2.5H11.6667Z" fill="#fcfcfc"/>
  </svg>
);

// Ícone de warning
const WarningIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 6.66667V10M10 13.3333H10.0083M8.57465 3.21641L1.51632 14.9997C1.37079 15.2517 1.29379 15.5375 1.29298 15.8285C1.29216 16.1195 1.36756 16.4057 1.51167 16.6585C1.65579 16.9114 1.86359 17.1222 2.11441 17.2699C2.36523 17.4177 2.65032 17.4972 2.94132 17.5H17.0583C17.3493 17.4972 17.6344 17.4177 17.8852 17.2699C18.1361 17.1222 18.3439 16.9114 18.488 16.6585C18.6321 16.4057 18.7075 16.1195 18.7067 15.8285C18.7058 15.5375 18.6288 15.2517 18.4833 14.9997L11.425 3.21641C11.2764 2.97159 11.0673 2.76906 10.8178 2.62823C10.5683 2.48741 10.2867 2.41333 10 2.41333C9.71337 2.41333 9.43172 2.48741 9.18222 2.62823C8.93271 2.76906 8.72362 2.97159 8.57465 3.21641Z" stroke="#F79009" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Ícone de código
const CodeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M13.3333 15L18.3333 10L13.3333 5M6.66667 5L1.66667 10L6.66667 15" stroke="#6a5acd" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Ícone de settings/engrenagem
const SettingsIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 12.5C11.3807 12.5 12.5 11.3807 12.5 10C12.5 8.61929 11.3807 7.5 10 7.5C8.61929 7.5 7.5 8.61929 7.5 10C7.5 11.3807 8.61929 12.5 10 12.5Z" stroke="#6a5acd" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M16.1667 12.5C16.0557 12.7513 16.0226 13.0302 16.0716 13.3005C16.1207 13.5708 16.2495 13.8203 16.4417 14.0167L16.4917 14.0667C16.6466 14.2215 16.7695 14.4053 16.8533 14.6076C16.9372 14.8099 16.9804 15.0268 16.9804 15.2458C16.9804 15.4649 16.9372 15.6817 16.8533 15.8841C16.7695 16.0864 16.6466 16.2702 16.4917 16.425C16.3369 16.5799 16.1531 16.7028 15.9507 16.7866C15.7484 16.8705 15.5316 16.9137 15.3125 16.9137C15.0934 16.9137 14.8766 16.8705 14.6743 16.7866C14.4719 16.7028 14.2881 16.5799 14.1333 16.425L14.0833 16.375C13.8869 16.1828 13.6374 16.054 13.3671 16.005C13.0968 15.9559 12.8179 15.989 12.5667 16.1C12.3203 16.2056 12.1109 16.3812 11.9648 16.6046C11.8187 16.828 11.7421 17.0891 11.7417 17.3558V17.5C11.7417 17.942 11.5661 18.366 11.2536 18.6785C10.941 18.9911 10.517 19.1667 10.075 19.1667C9.63297 19.1667 9.20905 18.9911 8.89649 18.6785C8.58393 18.366 8.40833 17.942 8.40833 17.5V17.425C8.40208 17.1512 8.31731 16.885 8.16383 16.6589C8.01035 16.4328 7.79476 16.2569 7.54167 16.1533C7.29044 16.0423 7.01157 16.0092 6.74127 16.0583C6.47097 16.1073 6.22148 16.2361 6.025 16.4283L5.975 16.4783C5.82016 16.6332 5.63637 16.7561 5.43405 16.84C5.23173 16.9238 5.01487 16.967 4.79583 16.967C4.57679 16.967 4.35993 16.9238 4.15761 16.84C3.95529 16.7561 3.77151 16.6332 3.61667 16.4783C3.46176 16.3235 3.33893 16.1397 3.25505 15.9374C3.17117 15.735 3.12798 15.5182 3.12798 15.2992C3.12798 15.0801 3.17117 14.8633 3.25505 14.6609C3.33893 14.4586 3.46176 14.2748 3.61667 14.12L3.66667 14.07C3.85885 13.8735 3.98763 13.624 4.03667 13.3537C4.08571 13.0834 4.05259 12.8046 3.94167 12.5533C3.8361 12.307 3.66051 12.0976 3.43709 11.9515C3.21368 11.8054 2.95259 11.7287 2.68583 11.7283H2.54167C2.09964 11.7283 1.67572 11.5527 1.36316 11.2402C1.0506 10.9276 0.875 10.5037 0.875 10.0617C0.875 9.61964 1.0506 9.19572 1.36316 8.88316C1.67572 8.5706 2.09964 8.395 2.54167 8.395H2.61667C2.89042 8.38875 3.15666 8.30398 3.38275 8.1505C3.60884 7.99702 3.78477 7.78143 3.88833 7.52833C3.99926 7.27711 4.03237 6.99824 3.98333 6.72794C3.9343 6.45764 3.80552 6.20815 3.61333 6.01167L3.56333 5.96167C3.40843 5.80683 3.2856 5.62304 3.20172 5.42072C3.11784 5.2184 3.07465 5.00154 3.07465 4.7825C3.07465 4.56346 3.11784 4.3466 3.20172 4.14428C3.2856 3.94196 3.40843 3.75817 3.56333 3.60333C3.71817 3.44843 3.90196 3.3256 4.10428 3.24172C4.3066 3.15784 4.52346 3.11465 4.7425 3.11465C4.96154 3.11465 5.1784 3.15784 5.38072 3.24172C5.58304 3.3256 5.76683 3.44843 5.92167 3.60333L5.97167 3.65333C6.16815 3.84552 6.41764 3.9743 6.68794 4.02333C6.95824 4.07237 7.23711 4.03926 7.48833 3.92833H7.54167C7.78797 3.82277 7.99743 3.64718 8.14354 3.42376C8.28964 3.20035 8.36626 2.93926 8.36667 2.6725V2.5C8.36667 2.05797 8.54226 1.63405 8.85482 1.32149C9.16738 1.00893 9.5913 0.833333 10.0333 0.833333C10.4754 0.833333 10.8993 1.00893 11.2118 1.32149C11.5244 1.63405 11.7 2.05797 11.7 2.5V2.575C11.7004 2.84176 11.7771 3.10285 11.9232 3.32626C12.0693 3.54968 12.2787 3.72527 12.525 3.83083C12.7762 3.94176 13.0551 3.97487 13.3254 3.92583C13.5957 3.8768 13.8452 3.74802 14.0417 3.55583L14.0917 3.50583C14.2465 3.35093 14.4303 3.2281 14.6326 3.14422C14.835 3.06034 15.0518 3.01715 15.2708 3.01715C15.4899 3.01715 15.7067 3.06034 15.9091 3.14422C16.1114 3.2281 16.2952 3.35093 16.45 3.50583C16.6049 3.66067 16.7277 3.84446 16.8116 4.04678C16.8955 4.2491 16.9387 4.46596 16.9387 4.685C16.9387 4.90404 16.8955 5.1209 16.8116 5.32322C16.7277 5.52554 16.6049 5.70933 16.45 5.86417L16.4 5.91417C16.2078 6.11065 16.079 6.36014 16.03 6.63044C15.981 6.90074 16.0141 7.17961 16.125 7.43083V7.5C16.2306 7.7463 16.4062 7.95576 16.6296 8.10187C16.853 8.24797 17.1141 8.32459 17.3808 8.325H17.5C17.942 8.325 18.366 8.5006 18.6785 8.81316C18.9911 9.12572 19.1667 9.54964 19.1667 9.99167C19.1667 10.4337 18.9911 10.8576 18.6785 11.1702C18.366 11.4827 17.942 11.6583 17.5 11.6583H17.425C17.1582 11.6588 16.8972 11.7354 16.6737 11.8815C16.4503 12.0276 16.2747 12.237 16.1692 12.4833" stroke="#6a5acd" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Ícone de chat/suporte
const ChatIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M17.5 9.58333C17.5029 10.6832 17.2459 11.7683 16.75 12.75C16.162 13.9265 15.2581 14.916 14.1395 15.6078C13.021 16.2995 11.7319 16.6662 10.4167 16.6667C9.31678 16.6695 8.23176 16.4126 7.25 15.9167L2.5 17.5L4.08333 12.75C3.58744 11.7683 3.33047 10.6832 3.33333 9.58333C3.33384 8.26813 3.70051 6.97905 4.39227 5.86045C5.08402 4.74186 6.07355 3.838 7.25 3.25C8.23176 2.75411 9.31678 2.49714 10.4167 2.5H10.8333C12.5703 2.59583 14.2109 3.32897 15.441 4.55904C16.671 5.78911 17.4042 7.42973 17.5 9.16667V9.58333Z" stroke="#6a5acd" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Ícone de WhatsApp
const WhatsAppIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M17.05 2.91C15.1333 1 12.6333 0 10 0C4.53333 0 0.0833333 4.41667 0.0833333 9.83333C0.0833333 11.5667 0.55 13.2333 1.4 14.75L0 20L5.41667 18.6333C6.88333 19.4 8.41667 19.8333 10 19.8333C15.5 19.8333 20 15.4167 20 10C20 7.36667 18.9667 4.86667 17.05 2.91ZM10 18.1667C8.55 18.1667 7.16667 17.7667 5.93333 17.0333L5.66667 16.8667L2.45 17.7L3.36667 14.5667L3.18333 14.2833C2.36667 13.0167 1.93333 11.4833 1.93333 9.91667C1.93333 5.5 5.55 1.83333 10.0167 1.83333C12.1667 1.83333 14.1833 2.66667 15.7 4.18333C17.2167 5.7 18.0833 7.71667 18.0833 9.86667C18.0833 14.3333 14.4667 18.1667 10 18.1667ZM14.4333 11.8833C14.2167 11.7667 13.0333 11.1833 12.8333 11.1167C12.6333 11.0333 12.4833 11 12.3333 11.2167C12.1833 11.4333 11.7167 11.9667 11.5833 12.1167C11.4667 12.2667 11.3333 12.2833 11.1167 12.1667C9.78333 11.5 8.9 10.9667 8 9.43333C7.76667 9.03333 8.23333 9.06667 8.66667 8.2C8.73333 8.05 8.7 7.91667 8.63333 7.8C8.56667 7.68333 8.05 6.5 7.86667 6.05C7.7 5.61667 7.51667 5.68333 7.38333 5.66667H6.96667C6.81667 5.66667 6.58333 5.73333 6.38333 5.95C6.18333 6.16667 5.55 6.75 5.55 7.93333C5.55 9.11667 6.4 10.25 6.51667 10.4C6.65 10.55 8.03333 12.6833 10.1833 13.7167C11.6833 14.4 12.25 14.45 12.9667 14.35C13.4167 14.2833 14.3667 13.7333 14.55 13.1333C14.7333 12.5333 14.7333 12.0167 14.6667 11.9C14.6 11.7833 14.45 11.7167 14.2333 11.6L14.4333 11.8833Z" fill="#fcfcfc"/>
  </svg>
);

// Ícone de sparkle/novidades
const SparkleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 1.66667L11.7917 7.29167L17.5 8.33333L12.5 11.6667L13.75 17.5L10 14.1667L6.25 17.5L7.5 11.6667L2.5 8.33333L8.20833 7.29167L10 1.66667Z" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Badge simples
const Badge = ({ label }) => (
  <div className="px-[8px] py-[2px] bg-[#0e0d12] border border-[#3e3d41] rounded-[6px]">
    <span className="text-[12px] font-medium leading-[18px] text-[#fcfcfc]">{label}</span>
  </div>
);

export const ApiKeyContent = () => {
  const [copied, setCopied] = useState(false);
  const [endpointCopied, setEndpointCopied] = useState(false);

  const apiKey = '************************************************************erf68';
  const endpoint = 'https://xltw-api6-8lww.b2.xano.io/api:5ONttZdQ';

  const handleCopyApiKey = () => {
    navigator.clipboard.writeText('sua-api-key-real-aqui');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyEndpoint = () => {
    navigator.clipboard.writeText(endpoint);
    setEndpointCopied(true);
    setTimeout(() => setEndpointCopied(false), 2000);
  };

  const handleOpenDocumentation = () => {
    window.open('https://docs.neural.com', '_blank');
  };

  const handleWhatsAppContact = () => {
    window.open('https://wa.me/5511999999999', '_blank');
  };

  return (
    <div className="flex flex-col gap-[20px] w-full">
      {/* Card Sua chave API Key */}
      <div className="bg-[#26252a] border border-[#3e3d41] rounded-[8px] overflow-hidden w-full">
        {/* Header */}
        <div className="flex items-center p-[10px] border-b border-[#3e3d41]">
          <span className="text-[#fcfcfc] text-[16px] font-semibold leading-[24px]">
            Sua chave API Key
          </span>
        </div>

        {/* Body */}
        <div className="flex flex-col gap-[20px] px-[15px] py-[10px] pb-[15px] bg-[#0e0d12]">
          {/* Input + Botão Copiar */}
          <div className="flex gap-[10px] items-end w-full">
            <div className="flex flex-col gap-[6px] flex-1">
              <label className="text-[#fcfcfc] text-[14px] font-medium leading-[20px]">
                Chave API Key
              </label>
              <div className="flex items-center gap-[8px] px-[14px] py-[10px] bg-[#26252a] border border-[#3e3d41] rounded-[8px]">
                <KeyIcon />
                <span className="text-[#fcfcfc] text-[14px] font-normal leading-[20px]">
                  {apiKey}
                </span>
              </div>
            </div>
            <button
              onClick={handleCopyApiKey}
              className="flex items-center gap-[8px] px-[16px] py-[10px] bg-[#6a5acd] rounded-[8px] cursor-pointer hover:bg-[#7b6bd8] transition-colors border-none"
            >
              <CopyIcon />
              <span className="text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">
                {copied ? 'Copiado!' : 'Copiar'}
              </span>
            </button>
          </div>

          {/* Alert Warning */}
          <div className="flex items-center gap-[10px] px-[15px] py-[10px] bg-[rgba(121,46,13,0.2)] border border-[#f79009] rounded-[8px]">
            <WarningIcon />
            <span className="text-[#fef0c7] text-[14px] font-medium leading-[20px]">
              Mantenha sua chave de API em segurança. Não compartilhe publicamente ou em repositórios de código.
            </span>
          </div>
        </div>

        {/* Footer - Documentação */}
        <div className="flex items-center justify-between p-[10px] bg-[rgba(38,37,42,0.4)]">
          <div className="flex flex-col">
            <span className="text-[#fcfcfc] text-[14px] font-bold leading-[20px]">
              Documentação
            </span>
            <span className="text-[#b7b6b8] text-[14px] font-normal leading-[20px]">
              Acesso a nossa documentação completa
            </span>
          </div>
          <button
            onClick={handleOpenDocumentation}
            className="flex items-center gap-[8px] px-[16px] py-[10px] bg-[#1570ef] rounded-[8px] cursor-pointer hover:bg-[#1d7cf2] transition-colors border-none"
          >
            <span className="text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">
              Ver documentação
            </span>
            <ExternalLinkIcon />
          </button>
        </div>
      </div>

      {/* Card Informações de Integração */}
      <div className="bg-[#26252a] border border-[#3e3d41] rounded-[8px] overflow-hidden w-full">
        {/* Header */}
        <div className="flex items-center p-[10px] border-b border-[#3e3d41]">
          <span className="text-[#fcfcfc] text-[16px] font-semibold leading-[24px]">
            Informações de Integração
          </span>
        </div>

        {/* Body */}
        <div className="flex flex-col gap-[20px] px-[15px] py-[10px] pb-[15px] bg-[#0e0d12]">
          {/* Seção Autenticação */}
          <div className="flex flex-col gap-[10px] px-[15px] py-[10px] bg-[rgba(38,37,42,0.4)] border border-[#3e3d41] rounded-[8px]">
            <div className="flex items-center gap-[10px]">
              <CodeIcon />
              <span className="text-[#fcfcfc] text-[16px] font-medium leading-[24px]">
                Autenticação
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-[10px]">
              <span className="text-[#fcfcfc] text-[14px] font-medium leading-[20px]">
                Para usar a API, todos os endpoints exigem autenticação.
              </span>
              <div className="px-[5px] py-[2px] bg-[rgba(25,65,133,0.2)] rounded-[4px]">
                <span className="text-[#f79009] text-[14px] font-medium leading-[20px]">
                  "Authorization: Bearer"
                </span>
              </div>
              <span className="text-[#fcfcfc] text-[14px] font-medium leading-[20px]">
                deve ser enviado no cabeçalho de todas as chamadas.
              </span>
            </div>
            <div className="flex flex-col gap-[10px] p-[10px] bg-[rgba(25,65,133,0.2)] rounded-[4px]">
              <span className="text-[#b7b6b8] text-[14px] font-normal leading-[20px]">
                Endpoint base:
              </span>
              <div className="flex items-center justify-between w-full">
                <span className="text-[#2e90fa] text-[14px] font-medium leading-[20px]">
                  {endpoint}
                </span>
                <button
                  onClick={handleCopyEndpoint}
                  className="p-[4px] cursor-pointer hover:opacity-80 transition-opacity bg-transparent border-none"
                >
                  <CopyIcon />
                </button>
              </div>
            </div>
          </div>

          {/* Seção Integradores recomendados */}
          <div className="flex flex-col gap-[10px] px-[15px] py-[10px] bg-[rgba(38,37,42,0.4)] border border-[#3e3d41] rounded-[8px]">
            <div className="flex items-center gap-[10px]">
              <SettingsIcon />
              <span className="text-[#fcfcfc] text-[16px] font-medium leading-[24px]">
                Integradores recomendados
              </span>
            </div>
            <p className="text-[#fcfcfc] text-[14px] font-medium leading-[20px]">
              Recomendamos a utilização de um integrador do tipo <strong>ZAPIER</strong>, <strong>PLUGA</strong> ou <strong>INTEGROMAT</strong>. Através destes serviços, poderá utilizar o nosso software ligado a milhares de soluções.
            </p>
            <div className="flex items-center gap-[10px]">
              <Badge label="Zapier" />
              <Badge label="Pluga" />
              <Badge label="Integromat" />
            </div>
          </div>

          {/* Seção Suporte Técnico */}
          <div className="flex flex-col gap-[10px] px-[15px] py-[10px] bg-[rgba(38,37,42,0.4)] border border-[#3e3d41] rounded-[8px]">
            <div className="flex items-center gap-[10px]">
              <ChatIcon />
              <span className="text-[#fcfcfc] text-[16px] font-medium leading-[24px]">
                Suporte Técnico
              </span>
            </div>
            <span className="text-[#fcfcfc] text-[14px] font-medium leading-[20px]">
              A nossa equipe de suporte pode ajudá-lo através do WhatsApp:
            </span>
            <button
              onClick={handleWhatsAppContact}
              className="flex items-center gap-[8px] px-[14px] py-[8px] bg-[#039855] rounded-[8px] cursor-pointer hover:bg-[#03a85e] transition-colors border-none w-fit"
            >
              <WhatsAppIcon />
              <span className="text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">
                Entrar em contato
              </span>
            </button>
          </div>
        </div>

        {/* Footer - Novidades */}
        <div className="flex items-center gap-[10px] p-[10px] bg-[rgba(38,37,42,0.4)]">
          <SparkleIcon />
          <div className="flex flex-col">
            <span className="text-[#fcfcfc] text-[14px] font-bold leading-[20px]">
              Novidades em breve!
            </span>
            <span className="text-[#b7b6b8] text-[14px] font-normal leading-[20px]">
              Novas funcionalidades estão sendo desenvolvidas e serão lançadas em breve.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApiKeyContent;
