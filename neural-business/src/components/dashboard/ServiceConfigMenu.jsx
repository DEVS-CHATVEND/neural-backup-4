import { useState } from 'react';

const menuItems = [
  { id: 'general', label: 'Informações gerais' },
  { id: 'audio', label: 'Resposta em áudio' },
  { id: 'webchat', label: 'Webchat' },
];

export const ServiceConfigMenu = ({ activeTab, onTabChange }) => {
  return (
    <div className="bg-[#0e0d12] border-r border-[#3e3d41] flex flex-col gap-[10px] p-[20px] rounded-bl-[30px] rounded-tl-[30px] w-[220px] shrink-0 self-stretch">
      {/* Title */}
      <span className="text-[12px] font-semibold leading-[18px] text-[#9f9ea0]">
        Configurações
      </span>

      {/* Menu Items */}
      {menuItems.map((item) => (
        <button
          key={item.id}
          onClick={() => onTabChange(item.id)}
          className={`w-full px-[14px] py-[8px] rounded-[8px] text-left text-[14px] font-semibold leading-[20px] text-[#fcfcfc] cursor-pointer transition-colors ${
            activeTab === item.id
              ? 'bg-[#26252a]'
              : 'bg-[#0e0d12] hover:bg-[#26252a]/50'
          }`}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
};

export default ServiceConfigMenu;
