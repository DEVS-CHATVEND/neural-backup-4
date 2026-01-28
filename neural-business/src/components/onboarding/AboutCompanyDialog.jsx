import { useState, useRef } from 'react';
import iconRepeat from '../../assets/icons/repeat.svg';
import iconArrow from '../../assets/icons/arrow.svg';
import iconMicrophone from '../../assets/icons/microphone2.svg';
import iconArquivos from '../../assets/icons/arquivos.svg';

export const AboutCompanyDialog = ({
  onBack,
  onRepeat,
  onNext,
}) => {
  const [companyDescription, setCompanyDescription] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const fileInputRef = useRef(null);

  const handleNext = () => {
    if (onNext) {
      onNext({ companyDescription, uploadedFiles });
    }
  };

  const handleFileUpload = (files) => {
    const validFiles = Array.from(files).filter(file => {
      const validTypes = ['image/jpeg', 'image/png', 'application/pdf', 'video/mp4'];
      const maxSize = 50 * 1024 * 1024; // 50MB
      return validTypes.includes(file.type) && file.size <= maxSize;
    });
    setUploadedFiles(prev => [...prev, ...validFiles]);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    handleFileUpload(e.dataTransfer.files);
  };

  const handleFileInputChange = (e) => {
    handleFileUpload(e.target.files);
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div
      className="relative rounded-[20px] p-[16px] min-w-[514px] w-[514px] min-h-[280px] flex flex-col gap-[12px]"
      style={{
        background: '#0e0d12',
        border: '1px solid transparent',
        backgroundImage: 'linear-gradient(#0e0d12, #0e0d12), linear-gradient(165deg, var(--color-primary-500) 0%, var(--color-neutral-900) 100%)',
        backgroundOrigin: 'border-box',
        backgroundClip: 'padding-box, border-box',
      }}
    >
      {/* Header Text */}
      <div className="flex flex-col gap-[6px] text-[#fcfcfc] w-full">
        <h2 className="typography-text-md-semibold leading-[24px]">
          Muito bem! Agora me conte sobre a sua empresa… 🤝
        </h2>
        <p className="typography-text-md-regular leading-[24px]">
          Pode me contar do seu jeito — escrevendo, fazendo upload de arquivos ou gravando um áudio. Prometo que vou entender tudo 🤓💛
        </p>
      </div>

      {/* File Upload Area */}
      <div
        onClick={handleUploadClick}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className="bg-[#0e0d12] rounded-[8px] p-[10px] flex flex-col gap-[4px] items-center justify-center w-[calc(100%-20px)] cursor-pointer transition-colors"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3csvg width='100%25' height='100%25' xmlns='http://www.w3.org/2000/svg'%3e%3crect width='100%25' height='100%25' fill='none' rx='8' ry='8' stroke='${isDragging ? '%236a5acd' : '%236e6e71'}' stroke-width='1' stroke-dasharray='12%2c 8' stroke-dashoffset='0' stroke-linecap='round'/%3e%3c/svg%3e")`,
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundImage = `url("data:image/svg+xml,%3csvg width='100%25' height='100%25' xmlns='http://www.w3.org/2000/svg'%3e%3crect width='100%25' height='100%25' fill='none' rx='8' ry='8' stroke='%236a5acd' stroke-width='1' stroke-dasharray='12%2c 8' stroke-dashoffset='0' stroke-linecap='round'/%3e%3c/svg%3e")`;
          e.currentTarget.style.backgroundColor = 'rgba(106, 90, 205, 0.15)';
        }}
        onMouseLeave={(e) => {
          if (!isDragging) {
            e.currentTarget.style.backgroundImage = `url("data:image/svg+xml,%3csvg width='100%25' height='100%25' xmlns='http://www.w3.org/2000/svg'%3e%3crect width='100%25' height='100%25' fill='none' rx='8' ry='8' stroke='%236e6e71' stroke-width='1' stroke-dasharray='12%2c 8' stroke-dashoffset='0' stroke-linecap='round'/%3e%3c/svg%3e")`;
          }
          e.currentTarget.style.backgroundColor = '#0e0d12';
        }}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept=".jpeg,.jpg,.png,.pdf,.mp4"
          onChange={handleFileInputChange}
          className="hidden"
        />
        <img src={iconArquivos} alt="" className="w-[50px] h-[50px] mt-[8px]" />
        <div className="flex flex-col items-center justify-center text-center gap-0">
          <p className="typography-text-xs-medium leading-[14px] text-[#fcfcfc]">
            Upload de arquivos
          </p>
          <p className="typography-text-xs-regular leading-[10px] text-[#6e6e71] mt-[-2px]">
            JPEG, PNG, PDF, e MP4 máximo 50MB
          </p>
        </div>
      </div>

      {/* Uploaded Files List */}
      {uploadedFiles.length > 0 && (
        <div className="flex flex-wrap gap-[4px] w-full">
          {uploadedFiles.map((file, index) => (
            <div key={index} className="bg-[#26252a] border border-[#3e3d41] rounded-[6px] px-[8px] py-[4px] flex items-center gap-[4px]">
              <span className="text-[10px] text-[#fcfcfc] truncate max-w-[100px]">{file.name}</span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setUploadedFiles(prev => prev.filter((_, i) => i !== index));
                }}
                className="text-[#9f9ea0] hover:text-[#fcfcfc] transition-colors text-[10px]"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Textarea Input */}
      <div className="flex flex-col gap-[4px] w-[calc(100%-20px)]">
        <div className="relative">
          <textarea
            value={companyDescription}
            onChange={(e) => setCompanyDescription(e.target.value)}
            placeholder="Conte aqui sobre a sua empresa…"
            className="bg-[#26252a] border border-[#3e3d41] rounded-[8px] px-[12px] py-[8px] min-h-[60px] w-full text-[#fcfcfc] typography-text-xs-regular leading-[16px] placeholder:text-[#9f9ea0] focus:outline-none focus:border-[#6a5acd] transition-colors resize-none"
          />
          {/* Audio Recording Button */}
          <div
            className="absolute bottom-[6px] right-[-20px]"
          >
            <div
              className={`relative rounded-full p-[2px]`}
              style={isRecording ? {
                background: 'linear-gradient(90deg, #ff0000, #ff7f00, #ffff00, #00ff00, #0000ff, #4b0082, #9400d3, #ff0000)',
                backgroundSize: '400% 400%',
                animation: 'rgbRotate 2s linear infinite',
              } : {}}
            >
              <style>
                {`
                  @keyframes rgbRotate {
                    0% { background-position: 0% 50%; }
                    100% { background-position: 400% 50%; }
                  }
                `}
              </style>
              <button
                onClick={() => setIsRecording(!isRecording)}
                className={`bg-[#26252a] rounded-full w-[32px] h-[32px] flex items-center justify-center hover:bg-[#0e0d12] hover:scale-105 transition-all cursor-pointer ${!isRecording ? 'border border-[#3e3d41]' : ''}`}
                aria-label="Audio recording"
              >
                <img src={iconMicrophone} alt="" className="w-[20px] h-[20px]" />
              </button>
            </div>
          </div>
        </div>
        <p className="typography-text-xxs-regular leading-[14px] text-[#9f9ea0]">
          Essas informações me ajudam a ter um bom conhecimento contextual.
        </p>
      </div>

      {/* Bottom Actions */}
      <div className="flex items-center justify-between w-full mt-auto">
        {/* Back Button */}
        <button
          type="button"
          onClick={onBack}
          className="bg-[#0e0d12] border border-[#3e3d41] rounded-[8px] px-[12px] py-[8px] hover:border-[#6a5acd] transition-colors cursor-pointer"
        >
          <span className="typography-text-md-semibold leading-[24px] text-[#fcfcfc]">
            Voltar
          </span>
        </button>

        {/* Right Actions */}
        <div className="flex items-center gap-[8px]">
          {/* Repeat Button */}
          <button
            type="button"
            onClick={onRepeat}
            className="bg-[#0e0d12] rounded-[8px] px-[12px] py-[8px] flex items-center gap-[8px] hover:bg-[#26252a] transition-colors cursor-pointer"
          >
            <img src={iconRepeat} alt="" className="w-[15px] h-[13px]" />
            <span className="typography-text-md-semibold leading-[24px] text-[#fcfcfc]">
              Repetir
            </span>
          </button>

          {/* Next Button */}
          <button
            type="button"
            onClick={handleNext}
            className="bg-[#6a5acd] rounded-[8px] px-[12px] py-[8px] flex items-center gap-[8px] hover:bg-[#7a6add] transition-colors cursor-pointer"
          >
            <span className="typography-text-md-semibold leading-[24px] text-[#fcfcfc]">
              Avançar
            </span>
            <img src={iconArrow} alt="" className="w-[15px] h-[13px]" />
          </button>
        </div>
      </div>
    </div>
  );
};
