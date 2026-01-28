import { useState } from 'react';
import iconBuilding from '../../assets/icons/building.svg';
import iconMail from '../../assets/icons/mail.svg';
import iconLock from '../../assets/icons/lock.svg';

// Check icon for confirm button
const CheckIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M16.6667 5L7.5 14.1667L3.33333 10" stroke="#fcfcfc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// X icon for cancel button
const XIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M15 5L5 15M5 5L15 15" stroke="#fcfcfc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Info icon for banners
const InfoIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M10 18.3333C14.6024 18.3333 18.3333 14.6024 18.3333 10C18.3333 5.39763 14.6024 1.66667 10 1.66667C5.39763 1.66667 1.66667 5.39763 1.66667 10C1.66667 14.6024 5.39763 18.3333 10 18.3333Z" stroke="#6a5acd" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M10 13.3333V10" stroke="#6a5acd" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M10 6.66667H10.0083" stroke="#6a5acd" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Input field component for forms
const FormInput = ({ label, icon, value, onChange, type = 'text', placeholder, disabled = false, helperText }) => (
  <div className="flex flex-col gap-[6px] items-start w-full min-w-0">
    <label className="text-[#fcfcfc] typography-text-sm-medium leading-[20px]">
      {label}
    </label>
    <div className={`flex items-center gap-[8px] px-[14px] py-[10px] bg-[#0e0d12] rounded-[8px] w-full min-w-0 border border-[#3e3d41] ${disabled ? 'opacity-60' : ''}`}>
      {icon && (
        <img src={icon} alt="" className="w-[20px] h-[20px] opacity-50 flex-shrink-0" />
      )}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        className="flex-1 min-w-0 bg-transparent border-none outline-none text-[#fcfcfc] typography-text-sm-regular leading-[20px] placeholder:text-[#9f9ea0]"
      />
    </div>
    {helperText && (
      <span className="text-[#9f9ea0] typography-text-xs-regular leading-[16px]">
        {helperText}
      </span>
    )}
  </div>
);

// Info banner component
const InfoBanner = ({ children }) => (
  <div className="flex items-start gap-[10px] p-[12px] bg-[rgba(106,90,205,0.1)] border border-[#6a5acd] rounded-[8px] w-full min-w-0">
    <div className="flex-shrink-0 mt-[2px]">
      <InfoIcon />
    </div>
    <span className="text-[#fcfcfc] typography-text-sm-regular leading-[20px] break-words min-w-0">
      {children}
    </span>
  </div>
);

// Editable field component - inline editing with confirm/cancel buttons (for company name)
const EditableField = ({ label, icon, value, type = 'text', isEditing, editedValue, onEditedValueChange, onEdit, onCancel, onConfirm, buttonText = 'Editar' }) => (
  <div className="flex flex-col gap-[6px] items-start w-full">
    <label className="text-[#fcfcfc] typography-text-sm-medium leading-[20px]">
      {label}
    </label>
    <div className="flex gap-[10px] items-center w-full">
      <div className={`flex items-center gap-[8px] px-[14px] py-[10px] bg-[#26252a] rounded-[8px] flex-1 ${isEditing ? 'border-2 border-[#6a5acd]' : 'border border-[#3e3d41]'}`}>
        {icon && (
          <img src={icon} alt="" className="w-[20px] h-[20px] opacity-50" />
        )}
        <input
          type={type}
          value={isEditing ? editedValue : value}
          onChange={(e) => onEditedValueChange(e.target.value)}
          readOnly={!isEditing}
          className="flex-1 bg-transparent border-none outline-none text-[#fcfcfc] typography-text-sm-regular leading-[20px]"
        />
      </div>
      {isEditing ? (
        <div className="flex gap-[8px]">
          <button
            onClick={onCancel}
            className="w-[40px] h-[40px] rounded-full bg-[#3e3d41] flex items-center justify-center cursor-pointer hover:bg-[#4e4d51] transition-colors border-none"
          >
            <XIcon />
          </button>
          <button
            onClick={onConfirm}
            className="w-[40px] h-[40px] rounded-full bg-[#6a5acd] flex items-center justify-center cursor-pointer hover:bg-[#7b6bd8] transition-colors border-none"
          >
            <CheckIcon />
          </button>
        </div>
      ) : (
        <button
          onClick={onEdit}
          className="px-[16px] py-[10px] bg-[#6a5acd] rounded-[8px] text-[#fcfcfc] typography-text-sm-semibold leading-[20px] cursor-pointer hover:bg-[#7b6bd8] transition-colors border-none whitespace-nowrap"
        >
          {buttonText}
        </button>
      )}
    </div>
  </div>
);

// Display field with button (for email/password when not editing)
const DisplayField = ({ label, icon, value, type = 'text', buttonText, onButtonClick }) => (
  <div className="flex flex-col gap-[6px] items-start w-full">
    <label className="text-[#fcfcfc] typography-text-sm-medium leading-[20px]">
      {label}
    </label>
    <div className="flex gap-[10px] items-center w-full">
      <div className="flex items-center gap-[8px] px-[14px] py-[10px] bg-[#26252a] rounded-[8px] flex-1 border border-[#3e3d41]">
        {icon && (
          <img src={icon} alt="" className="w-[20px] h-[20px] opacity-50" />
        )}
        <input
          type={type}
          value={value}
          readOnly
          className="flex-1 bg-transparent border-none outline-none text-[#fcfcfc] typography-text-sm-regular leading-[20px]"
        />
      </div>
      <button
        onClick={onButtonClick}
        className="px-[16px] py-[10px] bg-[#6a5acd] rounded-[8px] text-[#fcfcfc] typography-text-sm-semibold leading-[20px] cursor-pointer hover:bg-[#7b6bd8] transition-colors border-none whitespace-nowrap"
      >
        {buttonText}
      </button>
    </div>
  </div>
);

export const MyAccountContent = () => {
  // Data states
  const [companyName, setCompanyName] = useState('Chatvend');
  const [email, setEmail] = useState('exemploemail@gmail.com');

  // Editing states for company name
  const [isEditingCompanyName, setIsEditingCompanyName] = useState(false);
  const [editedCompanyName, setEditedCompanyName] = useState(companyName);

  // Editing states for email (multi-field form)
  const [isEditingEmail, setIsEditingEmail] = useState(false);
  const [newEmail, setNewEmail] = useState('');
  const [emailConfirmPassword, setEmailConfirmPassword] = useState('');

  // Editing states for password (multi-field form)
  const [isEditingPassword, setIsEditingPassword] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');

  // Company name handlers
  const handleEditCompany = () => {
    setEditedCompanyName(companyName);
    setIsEditingCompanyName(true);
  };

  const handleCancelEditCompany = () => {
    setEditedCompanyName(companyName);
    setIsEditingCompanyName(false);
  };

  const handleConfirmEditCompany = () => {
    setCompanyName(editedCompanyName);
    setIsEditingCompanyName(false);
    console.log('Company name updated:', editedCompanyName);
  };

  // Email handlers
  const handleEditEmail = () => {
    setNewEmail('');
    setEmailConfirmPassword('');
    setIsEditingEmail(true);
  };

  const handleCancelEditEmail = () => {
    setNewEmail('');
    setEmailConfirmPassword('');
    setIsEditingEmail(false);
  };

  const handleSaveEmail = () => {
    if (newEmail && emailConfirmPassword) {
      setEmail(newEmail);
      console.log('Email updated:', newEmail);
    }
    setIsEditingEmail(false);
    setNewEmail('');
    setEmailConfirmPassword('');
  };

  // Password handlers
  const handleEditPassword = () => {
    setCurrentPassword('');
    setNewPassword('');
    setConfirmNewPassword('');
    setIsEditingPassword(true);
  };

  const handleCancelEditPassword = () => {
    setCurrentPassword('');
    setNewPassword('');
    setConfirmNewPassword('');
    setIsEditingPassword(false);
  };

  const handleSavePassword = () => {
    if (currentPassword && newPassword && confirmNewPassword && newPassword === confirmNewPassword) {
      console.log('Password updated');
    }
    setIsEditingPassword(false);
    setCurrentPassword('');
    setNewPassword('');
    setConfirmNewPassword('');
  };

  const handleDeleteAccount = () => {
    // TODO: Implement delete account with confirmation
    console.log('Delete account');
  };

  return (
    <div className="flex flex-col gap-[15px] w-full">
      {/* Credenciais e segurança */}
      <div className="bg-[#26252a] border border-[#3e3d41] rounded-[8px] overflow-hidden w-full">
        {/* Header */}
        <div className="flex items-center p-[10px] border-b border-[#3e3d41]">
          <span className="text-[#fcfcfc] typography-text-md-semibold leading-[24px]">
            Credenciais e segurança
          </span>
        </div>

        {/* Body */}
        <div className="flex flex-col gap-[15px] p-[15px] bg-[#0e0d12]">
          {/* Nome da empresa - Inline Editable */}
          <EditableField
            label="Nome da empresa"
            icon={iconBuilding}
            value={companyName}
            type="text"
            isEditing={isEditingCompanyName}
            editedValue={editedCompanyName}
            onEditedValueChange={setEditedCompanyName}
            onEdit={handleEditCompany}
            onCancel={handleCancelEditCompany}
            onConfirm={handleConfirmEditCompany}
            buttonText="Editar"
          />

          {/* E-mail - Display or Multi-field Form */}
          {isEditingEmail ? (
            <div className="flex flex-col gap-[15px] p-[15px] bg-[#26252a] rounded-[8px] border border-[#3e3d41] overflow-hidden">
              {/* E-mail atual (read-only) */}
              <FormInput
                label="E-mail atual"
                icon={iconMail}
                value={email}
                disabled
                type="email"
              />

              {/* Novo email */}
              <FormInput
                label="Novo email"
                icon={iconMail}
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                type="email"
                placeholder="Digite seu novo email"
              />

              {/* Confirmar com senha */}
              <FormInput
                label="Confirmar com senha"
                icon={iconLock}
                value={emailConfirmPassword}
                onChange={(e) => setEmailConfirmPassword(e.target.value)}
                type="password"
                placeholder="Digite sua senha para confirmar"
              />

              {/* Info banner */}
              <InfoBanner>
                Após a alteração, você receberá um email de confirmação no novo endereço.
              </InfoBanner>

              {/* Action buttons */}
              <div className="flex items-center justify-end gap-[15px]">
                <button
                  onClick={handleCancelEditEmail}
                  className="px-[18px] py-[10px] bg-transparent rounded-[8px] text-[#fcfcfc] typography-text-md-semibold leading-[24px] cursor-pointer hover:bg-[#26252a] transition-colors border-none"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleSaveEmail}
                  className="px-[18px] py-[10px] bg-[#6a5acd] rounded-[8px] text-[#fcfcfc] typography-text-md-semibold leading-[24px] cursor-pointer hover:bg-[#7b6bd8] transition-colors border-none"
                >
                  Salvar alterações
                </button>
              </div>
            </div>
          ) : (
            <DisplayField
              label="E-mail"
              icon={iconMail}
              value={email}
              type="email"
              buttonText="Alterar e-mail"
              onButtonClick={handleEditEmail}
            />
          )}

          {/* Senha - Display or Multi-field Form */}
          {isEditingPassword ? (
            <div className="flex flex-col gap-[15px] p-[15px] bg-[#26252a] rounded-[8px] border border-[#3e3d41] overflow-hidden">
              {/* Section header */}
              <div className="flex items-center p-[10px] bg-[#26252a] rounded-[8px] border-b border-[#3e3d41] -mx-[15px] -mt-[15px] mb-[5px]" style={{ marginLeft: '-15px', marginRight: '-15px', marginTop: '-15px', paddingLeft: '15px', paddingRight: '15px' }}>
                <span className="text-[#fcfcfc] typography-text-md-semibold leading-[24px]">
                  Credenciais e segurança
                </span>
              </div>

              {/* Senha atual */}
              <FormInput
                label="Senha atual"
                icon={iconLock}
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                type="password"
                placeholder="Digite sua senha atual"
              />

              {/* Nova senha */}
              <FormInput
                label="Nova senha"
                icon={iconLock}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                type="password"
                placeholder="Digite sua nova senha"
                helperText="Mínimo de 8 caracteres"
              />

              {/* Confirmar nova senha */}
              <FormInput
                label="Confirmar nova senha"
                icon={iconLock}
                value={confirmNewPassword}
                onChange={(e) => setConfirmNewPassword(e.target.value)}
                type="password"
                placeholder="Digite novamente a nova senha"
              />

              {/* Info banner */}
              <InfoBanner>
                Recomendamos usar letras maiúsculas, minúsculas, números e símbolos para maior segurança.
              </InfoBanner>

              {/* Action buttons */}
              <div className="flex items-center justify-end gap-[15px]">
                <button
                  onClick={handleCancelEditPassword}
                  className="px-[18px] py-[10px] bg-transparent rounded-[8px] text-[#fcfcfc] typography-text-md-semibold leading-[24px] cursor-pointer hover:bg-[#26252a] transition-colors border-none"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleSavePassword}
                  className="px-[18px] py-[10px] bg-[#6a5acd] rounded-[8px] text-[#fcfcfc] typography-text-md-semibold leading-[24px] cursor-pointer hover:bg-[#7b6bd8] transition-colors border-none"
                >
                  Salvar alterações
                </button>
              </div>
            </div>
          ) : (
            <DisplayField
              label="Senha"
              icon={iconLock}
              value="**************"
              type="password"
              buttonText="Alterar senha"
              onButtonClick={handleEditPassword}
            />
          )}
        </div>
      </div>

      {/* Deletar conta */}
      <div className="flex gap-[15px] items-center justify-center p-[10px] bg-[rgba(38,37,42,0.4)] rounded-[8px] w-full">
        <div className="flex flex-col items-start flex-1">
          <span className="text-[#fcfcfc] typography-text-sm-bold leading-[20px]">
            Deletar conta
          </span>
          <span className="text-[#b7b6b8] typography-text-sm-regular leading-[20px]">
            Delete permanentemente sua conta. Isso não poderá ser desfeito.
          </span>
        </div>
        <button
          onClick={handleDeleteAccount}
          className="px-[14px] py-[8px] bg-[rgba(122,39,26,0.2)] rounded-[8px] text-[#f04438] typography-text-sm-semibold leading-[20px] cursor-pointer hover:bg-[rgba(122,39,26,0.3)] transition-colors border-none"
        >
          Deletar conta
        </button>
      </div>
    </div>
  );
};

export default MyAccountContent;
