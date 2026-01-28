import { useState } from 'react';
import iconMail from '../../assets/icons/mail.svg';
import iconCreditCard from '../../assets/icons/credit-card.svg';
import iconPix from '../../assets/icons/pix.svg';
import iconBarcode from '../../assets/icons/barras.svg';

export const PaymentStep3 = () => {
  const [email, setEmail] = useState('exemploemail@gmail.com');
  const [paymentMethod, setPaymentMethod] = useState('credit-card');
  const [isEmailFocused, setIsEmailFocused] = useState(false);

  const PaymentOption = ({ id, icon, label, isSelected, onClick, children }) => (
    <div
      onClick={onClick}
      className={`rounded-[8px] p-[15px] cursor-pointer transition-all ${
        isSelected
          ? 'bg-[rgba(35,26,90,0.4)] border border-[#6a5acd]'
          : 'bg-[#0e0d12] border border-[#3e3d41] hover:border-[#565659]'
      }`}
    >
      <div className="flex items-center gap-[10px]">
        <div
          className={`w-[20px] h-[20px] rounded-full border-2 flex items-center justify-center ${
            isSelected ? 'border-[#6a5acd]' : 'border-[#565659]'
          }`}
        >
          {isSelected && <div className="w-[10px] h-[10px] rounded-full bg-[#6a5acd]" />}
        </div>
        <img src={icon} alt="" className="w-[20px] h-[20px] brightness-0 invert" />
        <span className="text-[14px] font-medium text-[#fcfcfc]">{label}</span>
      </div>
      {isSelected && children && <div className="mt-[15px]">{children}</div>}
    </div>
  );

  return (
    <div className="flex flex-col gap-[20px] w-full">
      {/* Email Field */}
      <div className="flex flex-col gap-[6px]">
        <label className="text-[14px] font-medium text-[#fcfcfc]">E-mail</label>
        <div className={`rounded-[8px] px-[14px] py-[10px] flex items-center gap-[8px] transition-all ${
          isEmailFocused
            ? 'bg-[rgba(35,26,90,0.4)] border border-[#6a5acd]'
            : 'bg-[#0e0d12] border border-[#3e3d41]'
        }`}>
          <img src={iconMail} alt="" className="w-[20px] h-[20px] opacity-60" />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onFocus={() => setIsEmailFocused(true)}
            onBlur={() => setIsEmailFocused(false)}
            className="bg-transparent text-[14px] text-[#fcfcfc] flex-1 outline-none"
            placeholder="seu@email.com"
          />
        </div>
      </div>

      {/* Payment Methods */}
      <div className="flex flex-col gap-[10px]">
        {/* Credit Card */}
        <PaymentOption
          id="credit-card"
          icon={iconCreditCard}
          label="Cartão de crédito"
          isSelected={paymentMethod === 'credit-card'}
          onClick={() => setPaymentMethod('credit-card')}
        >
          {/* Saved Card */}
          <div className="bg-[#26252a] border border-[#3e3d41] rounded-[8px] p-[12px] flex items-center gap-[12px]">
            <div className="bg-[#fcfcfc] rounded-[4px] px-[8px] py-[4px]">
              <span className="text-[12px] font-bold text-[#1a1f71]">VISA</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[14px] font-medium text-[#fcfcfc]">Visa terminado em 1234</span>
              <span className="text-[12px] text-[#9f9ea0]">Expira em 06/30</span>
              <span className="text-[12px] text-[#9f9ea0]">@ email@gmail.com</span>
            </div>
          </div>
        </PaymentOption>

        {/* Pix */}
        <PaymentOption
          id="pix"
          icon={iconPix}
          label="Pix"
          isSelected={paymentMethod === 'pix'}
          onClick={() => setPaymentMethod('pix')}
        />

        {/* Código de barras */}
        <PaymentOption
          id="barcode"
          icon={iconBarcode}
          label="Código de barras"
          isSelected={paymentMethod === 'barcode'}
          onClick={() => setPaymentMethod('barcode')}
        />
      </div>
    </div>
  );
};

export default PaymentStep3;
