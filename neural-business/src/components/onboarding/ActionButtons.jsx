import React from 'react';
import iconRepeat from '../../assets/icons/repeat-alt.svg';
import iconArrow from '../../assets/icons/arrow-alt.svg';

export const ActionButtons = ({
  onRepeat,
  onStartJourney,
}) => {
  return (
    <div className="flex items-center justify-end gap-[12px] w-full">
      <div className="flex items-center gap-[8px]">
        {/* Repeat Button */}
        <button
          type="button"
          onClick={onRepeat}
          className="flex items-center gap-[8px] bg-[#0e0d12] px-[12px] py-[8px] rounded-[8px] hover:bg-[#26252a] transition-colors cursor-pointer"
        >
          <img src={iconRepeat} alt="" className="w-[15px] h-[13px]" />
          <span className="text-[#fcfcfc] typography-text-md-semibold">Repetir</span>
        </button>

        {/* Start Journey Button */}
        <button
          type="button"
          onClick={onStartJourney}
          className="flex items-center gap-[8px] bg-[#6a5acd] px-[12px] py-[8px] rounded-[8px] hover:opacity-90 transition-opacity cursor-pointer"
        >
          <span className="text-[#fcfcfc] typography-text-md-semibold">Iniciar jornada</span>
          <img src={iconArrow} alt="" className="w-[15px] h-[13px]" />
        </button>
      </div>
    </div>
  );
};
