import { createPortal } from 'react-dom';

// Icons
const CloseIcon = () => (
  <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M1 1L10 10M1 10L10 1" stroke="#9F9EA0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const NewFeatureModal = ({
  isOpen,
  onClose,
  imageUrl = null,
  badge = "Multi-chat",
  title = "Temos uma novidade para você",
  description = "Acabamos de lançar um recurso que vai tornar sua experiência ainda mais completa. Explore agora e descubra como ele pode ajudar no seu dia a dia.",
  primaryButtonText = "Saiba mais",
  secondaryButtonText = "Talvez depois",
  onPrimaryClick,
  onSecondaryClick
}) => {
  const handleSecondaryClick = () => {
    if (onSecondaryClick) {
      onSecondaryClick();
    } else {
      onClose();
    }
  };

  const handlePrimaryClick = () => {
    if (onPrimaryClick) {
      onPrimaryClick();
    }
  };

  if (!isOpen) return null;

  const modalContent = (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 z-[100]"
        onClick={onClose}
      />

      {/* Modal */}
      <div
        className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-[101] w-[637px] bg-[#0e0d12] rounded-[20px] overflow-hidden"
        style={{ fontFamily: '"Geist", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif' }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-[17px] right-[17px] w-[16px] h-[16px] flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity z-10"
        >
          <CloseIcon />
        </button>

        {/* Image Section */}
        <div
          className="relative w-full h-[349px]"
          style={{
            backgroundColor: '#6a5acd',
            background: 'radial-gradient(138.5% 138.5% at 11.5% 15.5%, #6a5acd 0%, #B7125A 100%)'
          }}
        >
          {imageUrl && (
            <img
              src={imageUrl}
              alt=""
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
        </div>

        {/* Content Section */}
        <div className="p-[20px] flex flex-col">
          {/* Badge */}
          <div className="flex items-start mb-[1px]">
            <div className="bg-[rgba(106,90,205,0.1)] border border-[#6a5acd] rounded-[6px] px-[8px] py-[2px]">
              <span className="text-[#fcfcfc] typography-text-xs-medium">
                {badge}
              </span>
            </div>
          </div>

          {/* Title and Description */}
          <div className="flex flex-col">
            <h2 className="text-[#fcfcfc] typography-text-xl-semibold">
              📢 {title}
            </h2>
            <p className="text-[#9f9ea0] typography-text-md-regular mt-[1px]">
              {description}
            </p>
          </div>

          {/* Buttons */}
          <div className="flex items-center justify-end gap-[15px]">
            <button
              onClick={handleSecondaryClick}
              className="bg-[#0e0d12] px-[14px] py-[8px] rounded-[8px] cursor-pointer hover:bg-[#1a191f] transition-colors"
            >
              <span className="text-[#fcfcfc] typography-text-sm-semibold">
                {secondaryButtonText}
              </span>
            </button>
            <button
              onClick={handlePrimaryClick}
              className="bg-[#6a5acd] px-[14px] py-[8px] rounded-[8px] cursor-pointer hover:bg-[#5a4abd] transition-colors"
            >
              <span className="text-[#fcfcfc] typography-text-sm-semibold">
                {primaryButtonText}
              </span>
            </button>
          </div>
        </div>
      </div>
    </>
  );

  return createPortal(modalContent, document.body);
};

export default NewFeatureModal;
