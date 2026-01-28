import { useState } from 'react';
import iconCode from '../../assets/icons/code.svg';
import iconHelpCircle from '../../assets/icons/help-circle.svg';

const PixelSection = ({ title, placeholder, description, helpTitle, helpDescription }) => {
  const [value, setValue] = useState('');

  return (
    <div className="bg-[#26252a] border border-[#3e3d41] rounded-[8px] overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-[10px] p-[10px] border-b border-[#3e3d41]">
        <img src={iconCode} alt="" className="w-[20px] h-[20px]" />
        <span className="text-[#fcfcfc] text-[16px] font-semibold leading-[24px]">{title}</span>
      </div>

      {/* Input Area */}
      <div className="bg-[#0e0d12] px-[15px] pt-[10px] pb-[15px]">
        <div className="flex flex-col gap-[6px]">
          <textarea
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder={placeholder}
            className="w-full min-h-[128px] bg-[#26252a] border border-[#3e3d41] rounded-[8px] px-[14px] py-[10px] text-[#fcfcfc] text-[14px] font-normal leading-[20px] placeholder:text-[#9f9ea0] resize-none outline-none focus:border-[#6a5acd] transition-colors"
          />
          <p className="text-[#9f9ea0] text-[14px] font-normal leading-[20px]">{description}</p>
        </div>
      </div>

      {/* Help Section */}
      <div className="bg-[#0e0d12] border-t border-[#3e3d41] flex items-start gap-[10px] p-[10px]">
        <img src={iconHelpCircle} alt="" className="w-[20px] h-[20px] mt-[2px]" />
        <div className="flex flex-col">
          <span className="text-[#fcfcfc] text-[14px] font-bold leading-[20px]">{helpTitle}</span>
          <span className="text-[#b7b6b8] text-[14px] font-normal leading-[20px]">{helpDescription}</span>
        </div>
      </div>
    </div>
  );
};

export const PixelsTagsContent = () => {
  return (
    <div className="flex flex-col gap-[15px]">
      {/* Facebook Pixel */}
      <PixelSection
        title="Pixel de Rastreamento Facebook"
        placeholder="Cole aqui o ID do pixel ou o script completo fornecido pelo Facebook"
        description="O pixel do Facebook será inserido automaticamente em todas as páginas para rastrear conversões."
        helpTitle="Como obter o código"
        helpDescription="Acesse o Gerenciador de Eventos do Facebook > Configurações de Dados > Pixels. Copie o ID do Pixel ou todo o script de instalação base."
      />

      {/* Google Tag Manager HEAD */}
      <PixelSection
        title="Pixel Google Tag Manager HEAD"
        placeholder="Cole aqui o código do Google Tag Manager que deve ser inserido no <head>"
        description="Este código será inserido dentro da tag <head> de todas as páginas."
        helpTitle="Como obter o código"
        helpDescription="No Google Tag Manager, acesse Admin > Instalar o Google Tag Manager. Você verá dois blocos de código: um para o <head> e outro para o <body>. Copie cada um no campo correspondente."
      />

      {/* Google Tag Manager BODY */}
      <div className="bg-[#26252a] border border-[#3e3d41] rounded-[8px] overflow-hidden">
        {/* Header */}
        <div className="flex items-center gap-[10px] p-[10px] border-b border-[#3e3d41]">
          <img src={iconCode} alt="" className="w-[20px] h-[20px]" />
          <span className="text-[#fcfcfc] text-[16px] font-semibold leading-[24px]">Pixel Google Tag Manager BODY</span>
        </div>

        {/* Input Area */}
        <div className="bg-[#0e0d12] px-[15px] pt-[10px] pb-[15px]">
          <div className="flex flex-col gap-[6px]">
            <textarea
              placeholder="Cole aqui o código do Google Tag Manager que deve ser inserido logo após o <body>"
              className="w-full min-h-[128px] bg-[#26252a] border border-[#3e3d41] rounded-[8px] px-[14px] py-[10px] text-[#fcfcfc] text-[14px] font-normal leading-[20px] placeholder:text-[#9f9ea0] resize-none outline-none focus:border-[#6a5acd] transition-colors"
            />
            <p className="text-[#9f9ea0] text-[14px] font-normal leading-[20px]">
              Este código será inserido logo após a tag de abertura &lt;body&gt; de todas as páginas
            </p>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button className="px-[18px] py-[10px] bg-[#6a5acd] rounded-[8px] text-[#fcfcfc] text-[16px] font-semibold leading-[24px] cursor-pointer hover:bg-[#7b6bd8] transition-colors border-none">
          Salvar alterações
        </button>
      </div>
    </div>
  );
};

export default PixelsTagsContent;
