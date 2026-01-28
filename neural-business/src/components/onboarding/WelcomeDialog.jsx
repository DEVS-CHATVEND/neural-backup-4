import React from 'react';
import { ActionButtons } from './ActionButtons';

export const WelcomeDialog = ({
  welcomeTitle = "Bem-vindo(a)! Que bom ter você aqui 🌟",
  onRepeat,
  onStartJourney,
}) => {
  return (
    <div
      className="relative rounded-[20px] p-[16px] min-w-[514px] w-[514px] min-h-[240px] flex flex-col gap-[16px]"
      style={{
        background: '#0e0d12',
        border: '1px solid transparent',
        backgroundImage: 'linear-gradient(#0e0d12, #0e0d12), linear-gradient(165deg, var(--color-primary-500) 0%, var(--color-neutral-900) 100%)',
        backgroundOrigin: 'border-box',
        backgroundClip: 'padding-box, border-box',
      }}
    >
      <div className="flex flex-col gap-[6px] text-[#fcfcfc] w-full">
        <h2 className="typography-text-md-semibold leading-[24px]">
          {welcomeTitle}
        </h2>
        <div className="typography-text-md-regular leading-[24px]">
          <p className="mb-[12px]">
            Prazer em te conhecer! 😄 Eu sou a{' '}
            <span className="font-bold">Agente da sua empresa</span>
            {' '}— seu novo membro inteligente da equipe.
          </p>
          <p className="mb-[12px]">
            Eu vou te ajudar a configurar tudo, entender o seu negócio e deixar sua plataforma pronta para sua rotina.
          </p>
          <p>
            Antes de começarmos, só preciso de algumas informações rápidas.
            <br />
            Nada complicado — é só pra eu trabalhar do jeitinho que sua empresa merece. Vamos lá?
          </p>
        </div>
      </div>

      <ActionButtons onRepeat={onRepeat} onStartJourney={onStartJourney} />
    </div>
  );
};
