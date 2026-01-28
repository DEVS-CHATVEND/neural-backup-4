import { useState } from 'react';
import iconSearchSeo from '../../assets/icons/search-seo.svg';
import iconCode from '../../assets/icons/code.svg';
import iconLink from '../../assets/icons/link.svg';
import iconChevronDown from '../../assets/icons/chevron-down.svg';

const SectionCard = ({ icon, title, children }) => (
  <div className="bg-[#26252a] border border-[#3e3d41] rounded-[8px] overflow-hidden">
    {/* Header */}
    <div className="flex items-center gap-[10px] p-[10px] border-b border-[#3e3d41]">
      <img src={icon} alt="" className="w-[20px] h-[20px]" />
      <span className="text-[#fcfcfc] text-[16px] font-semibold leading-[24px]">{title}</span>
    </div>

    {/* Content */}
    <div className="bg-[#0e0d12] px-[15px] pt-[10px] pb-[15px]">
      {children}
    </div>
  </div>
);

const InputField = ({ label, placeholder, helperText, value, onChange }) => (
  <div className="flex flex-col gap-[6px] w-full">
    <label className="text-[#fcfcfc] text-[14px] font-medium leading-[20px]">{label}</label>
    <input
      type="text"
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full h-[40px] bg-[#26252a] border border-[#3e3d41] rounded-[8px] px-[14px] py-[10px] text-[#fcfcfc] text-[14px] font-normal leading-[20px] placeholder:text-[#9f9ea0] outline-none focus:border-[#6a5acd] transition-colors"
    />
    {helperText && (
      <p className="text-[#9f9ea0] text-[14px] font-normal leading-[20px]">{helperText}</p>
    )}
  </div>
);

const TextareaField = ({ label, placeholder, helperText, value, onChange }) => (
  <div className="flex flex-col gap-[6px] w-full">
    <label className="text-[#fcfcfc] text-[14px] font-medium leading-[20px]">{label}</label>
    <textarea
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full min-h-[128px] bg-[#26252a] border border-[#3e3d41] rounded-[8px] px-[14px] py-[10px] text-[#fcfcfc] text-[14px] font-normal leading-[20px] placeholder:text-[#9f9ea0] resize-none outline-none focus:border-[#6a5acd] transition-colors"
    />
    {helperText && (
      <p className="text-[#9f9ea0] text-[14px] font-normal leading-[20px]">{helperText}</p>
    )}
  </div>
);

const UrlInputField = ({ label, placeholder, value, onChange }) => (
  <div className="flex flex-col gap-[6px] flex-1 min-w-0">
    <label className="text-[#fcfcfc] text-[14px] font-medium leading-[20px]">{label}</label>
    <div className="flex items-center h-[40px] bg-[#26252a] border border-[#3e3d41] rounded-[8px] overflow-hidden">
      <div className="h-full flex items-center px-[12px] border-r border-[#3e3d41]">
        <span className="text-[#9f9ea0] text-[16px] font-normal leading-[24px]">http://</span>
      </div>
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="flex-1 h-full bg-transparent px-[14px] py-[10px] text-[#fcfcfc] text-[14px] font-normal leading-[20px] placeholder:text-[#9f9ea0] outline-none border-none"
      />
    </div>
  </div>
);

const PhoneInputField = ({ label, placeholder, value, onChange }) => (
  <div className="flex flex-col gap-[6px] flex-1 min-w-0">
    <label className="text-[#fcfcfc] text-[14px] font-medium leading-[20px]">{label}</label>
    <div className="flex items-center h-[40px] bg-[#26252a] border border-[#3e3d41] rounded-[8px] overflow-hidden">
      <div className="h-full flex items-center gap-[4px] px-[12px]">
        <span className="text-[#e7e7e7] text-[16px] font-normal leading-[24px]">BR</span>
        <img src={iconChevronDown} alt="" className="w-[16px] h-[16px]" />
      </div>
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="flex-1 h-full bg-transparent px-[14px] py-[10px] text-[#fcfcfc] text-[14px] font-normal leading-[20px] placeholder:text-[#9f9ea0] outline-none border-none"
      />
    </div>
  </div>
);

export const WebConfigContent = () => {
  const [metaTitle, setMetaTitle] = useState('');
  const [metaDescription, setMetaDescription] = useState('');
  const [headerCode, setHeaderCode] = useState('');
  const [calendarLink, setCalendarLink] = useState('');
  const [supportPhone, setSupportPhone] = useState('');

  return (
    <div className="flex flex-col gap-[15px]">
      {/* SEO Section */}
      <SectionCard icon={iconSearchSeo} title="Otimização (SEO)">
        <div className="flex flex-col gap-[20px]">
          <InputField
            label="Título da página (Meta Title)"
            placeholder="Ex: Minha Empresa - Soluções em IA"
            helperText="Aparece na aba do navegador e nos resultados do Google."
            value={metaTitle}
            onChange={(e) => setMetaTitle(e.target.value)}
          />
          <TextareaField
            label="Descrição (Meta description)"
            placeholder="Descreva o seu negócio em poucas palavras para atrair clientes..."
            helperText="Resumo exibido abaixo do título nos buscadores."
            value={metaDescription}
            onChange={(e) => setMetaDescription(e.target.value)}
          />
        </div>
      </SectionCard>

      {/* Scripts & Analytics Section */}
      <SectionCard icon={iconCode} title="Scripts & Analytics">
        <TextareaField
          label="Código personalizado (Header)"
          placeholder="<!-- Google Analytics, Facebook Pixel, etc -->"
          helperText="O código inserido aqui será carregado no <head> de todas as páginas."
          value={headerCode}
          onChange={(e) => setHeaderCode(e.target.value)}
        />
      </SectionCard>

      {/* Support Links Section */}
      <SectionCard icon={iconLink} title="Links de Suporte">
        <div className="flex items-end gap-[10px]">
          <UrlInputField
            label="Link do calendário"
            placeholder="www.exemplo.com"
            value={calendarLink}
            onChange={(e) => setCalendarLink(e.target.value)}
          />
          <PhoneInputField
            label="Número de suporte"
            placeholder="+55 12 12345 6789"
            value={supportPhone}
            onChange={(e) => setSupportPhone(e.target.value)}
          />
        </div>
      </SectionCard>

      {/* Save Button */}
      <div className="flex justify-end">
        <button className="px-[18px] py-[10px] bg-[#6a5acd] rounded-[8px] text-[#fcfcfc] text-[16px] font-semibold leading-[24px] cursor-pointer hover:bg-[#7b6bd8] transition-colors border-none">
          Salvar alterações
        </button>
      </div>
    </div>
  );
};

export default WebConfigContent;
