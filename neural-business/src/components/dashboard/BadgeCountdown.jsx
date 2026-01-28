import { useState, useEffect } from 'react';

export const BadgeCountdown = ({
  initialTime = 30 * 60, // 30 minutes in seconds
  onCancel,
  onPayment,
  visible = true
}) => {
  const [timeLeft, setTimeLeft] = useState(initialTime);

  useEffect(() => {
    if (!visible || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [visible, timeLeft]);

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  if (!visible) return null;

  return (
    <div
      className="flex items-center justify-center gap-[10px] rounded-b-[8px] px-[10px]"
      style={{
        background: 'linear-gradient(34deg, #FD23B4 9%, #2E90FA 78%, #12B76A 119%)',
        height: '46px',
        fontFamily: "'Geist', sans-serif"
      }}
    >
      {/* Message */}
      <p
        className="text-[#fcfcfc] text-[16px] font-semibold leading-[24px] whitespace-nowrap"
        style={{ fontFamily: "'Geist', sans-serif" }}
      >
        📢 Atenção: seu período experimental do novo nível de inteligência termina em:
      </p>

      {/* Countdown Timer */}
      <p
        className="text-[#fcfcfc] text-[24px] font-semibold leading-[32px] whitespace-nowrap"
        style={{ fontFamily: "'Geist', sans-serif" }}
      >
        {formatTime(timeLeft)}
      </p>

      {/* Cancel Button */}
      <button
        onClick={onCancel}
        className="border border-[#cfcfd0] rounded-[8px] px-[10px] py-[6px] text-[#cfcfd0] text-[14px] font-semibold leading-[20px] hover:bg-white/10 transition-colors shrink-0"
        style={{ fontFamily: "'Geist', sans-serif" }}
      >
        Cancelar
      </button>

      {/* Payment Button */}
      <button
        onClick={onPayment}
        className="bg-[#0e0d12] rounded-[8px] px-[14px] py-[8px] text-[#fcfcfc] text-[14px] font-semibold leading-[20px] hover:bg-[#1a191f] transition-colors shrink-0 whitespace-nowrap"
        style={{ fontFamily: "'Geist', sans-serif" }}
      >
        Efetivar pagamento 🚀
      </button>
    </div>
  );
};

export default BadgeCountdown;
