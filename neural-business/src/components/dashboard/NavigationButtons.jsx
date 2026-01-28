import iconArrowLeft from '../../assets/icons/arrow-left.svg';
import iconArrowRight from '../../assets/icons/arrow-right.svg';

export const NavigationButtons = ({ onPrevious, onNext, currentPage = 1 }) => {
  const isFirstPage = currentPage === 1;

  return (
    <div className="flex items-center justify-between w-full">
      {/* Previous Button */}
      <button
        onClick={onPrevious}
        className={`w-[100px] h-[100px] rounded-full backdrop-blur-[1.272px] border border-[rgba(251,213,255,0.1)] flex items-center justify-center cursor-pointer hover:bg-[rgba(13,18,14,0.15)] transition-colors pointer-events-auto ${
          isFirstPage ? 'bg-[rgba(13,18,14,0.08)]' : 'bg-[#0d120e]'
        }`}
      >
        <img
          src={iconArrowLeft}
          alt="Previous"
          className={`w-[16px] h-[15px] rotate-180 ${isFirstPage ? 'opacity-60' : 'opacity-100'}`}
        />
      </button>

      {/* Next Button */}
      <button
        onClick={onNext}
        className={`w-[100px] h-[100px] rounded-full backdrop-blur-[1.272px] border border-[rgba(251,213,255,0.1)] flex items-center justify-center cursor-pointer hover:bg-[rgba(13,18,14,0.15)] transition-colors pointer-events-auto ${
          isFirstPage ? 'bg-[#0d120e]' : 'bg-[rgba(13,18,14,0.08)]'
        }`}
      >
        <img
          src={iconArrowRight}
          alt="Next"
          className={`w-[16px] h-[15px] ${isFirstPage ? 'opacity-100' : 'opacity-60'}`}
        />
      </button>
    </div>
  );
};
