import { useState, useRef, useEffect } from 'react';
import flagBrazil from '../../assets/icons/flag-brazil.svg';
import flagUsa from '../../assets/icons/flag-usa.svg';
import flagSpain from '../../assets/icons/flag-spain.svg';

const languages = [
  { code: 'pt', name: 'Português', flag: flagBrazil },
  { code: 'en', name: 'Inglês', flag: flagUsa },
  { code: 'es', name: 'Espanhol', flag: flagSpain },
];

export const LanguageToggle = ({ onPress, size = 'default', currentLanguage = 'pt' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState(currentLanguage);
  const dropdownRef = useRef(null);

  const isSmall = size === 'small';
  const currentLang = languages.find(lang => lang.code === selectedLanguage) || languages[0];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  const handleSelectLanguage = (langCode) => {
    setSelectedLanguage(langCode);
    setIsOpen(false);
    onPress?.(langCode);
  };

  return (
    <div ref={dropdownRef} className="relative">
      {/* Main Toggle Button */}
      <button
        onClick={handleToggle}
        className={`
          flex items-center bg-[#0e0d12] rounded-[8px] cursor-pointer
          transition-all duration-200 ease-out
          hover:border-[#3e3d41]
          active:scale-[0.98]
          ${isOpen
            ? 'border-2 border-[#3e3d41]'
            : 'border border-[#0e0d12]'
          }
          ${isSmall
            ? 'gap-[7px] px-[7px] py-[5px] w-[102px]'
            : 'gap-[10px] px-[10px] py-[8px] w-[145px]'
          }
        `}
      >
        <div className={`rounded-[2px] overflow-hidden shrink-0 transition-transform duration-200 ${
          isSmall ? 'w-[11px] h-[8px]' : 'w-[16px] h-[12px]'
        }`}>
          <img src={currentLang.flag} alt={currentLang.name} className="w-full h-full object-cover" />
        </div>
        <span className={`${
          isSmall ? 'typography-text-xxs-medium' : 'typography-text-sm-medium'
        }`}>
          <span className="text-[#9f9ea0]">({currentLang.code})</span>
          <span className="text-[#fcfcfc]">{currentLang.name}</span>
        </span>
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div
          className={`
            absolute top-full left-0 mt-[4px] z-50
            bg-[#0e0d12] border border-[#0e0d12] rounded-[8px]
            flex flex-col gap-[5px] p-[2px]
            animate-dropdown-open
            ${isSmall ? 'w-[102px]' : 'w-[145px]'}
          `}
          style={{
            animation: 'dropdownOpen 0.2s ease-out forwards',
          }}
        >
          {languages.map((lang) => {
            const isSelected = lang.code === selectedLanguage;
            return (
              <button
                key={lang.code}
                onClick={() => handleSelectLanguage(lang.code)}
                className={`
                  flex items-center rounded-[8px] cursor-pointer w-full
                  transition-all duration-150 ease-out
                  ${isSmall
                    ? 'gap-[6px] px-[7px] py-[5px]'
                    : 'gap-[8px] px-[10px] py-[8px]'
                  }
                  ${isSelected
                    ? 'bg-[#26252a] border border-[#3e3d41]'
                    : 'bg-[#0e0d12] border border-[#0e0d12] hover:bg-[#1a191e]'
                  }
                `}
              >
                <div className={`rounded-[2px] overflow-hidden shrink-0 ${
                  isSmall ? 'w-[11px] h-[8px]' : 'w-[16px] h-[12px]'
                }`}>
                  <img src={lang.flag} alt={lang.name} className="w-full h-full object-cover" />
                </div>
                <span className={`${
                  isSmall ? 'typography-text-xxs-medium' : 'typography-text-sm-medium'
                }`}>
                  <span className="text-[#9f9ea0]">({lang.code}) </span>
                  <span className="text-[#fcfcfc]">{lang.name}</span>
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Inline CSS for animation */}
      <style>{`
        @keyframes dropdownOpen {
          from {
            opacity: 0;
            transform: translateY(-8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};
