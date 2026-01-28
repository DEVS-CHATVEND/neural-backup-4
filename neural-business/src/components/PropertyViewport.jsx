import React from "react";
import { BaseDuotoneIcons } from "./BaseDuotoneIcons";
import { BaseIcons } from "./BaseIcons";
import { BaseIcons1 } from "./BaseIcons1";
import { BaseIcons2 } from "./BaseIcons2";
import { BaseIcons3 } from "./BaseIcons3";
import { IconComponentNode } from "./IconComponentNode";
import { BrazilFlag } from "./BrazilFlag";

export const PropertyViewport = () => {
  const headerIcons = [
    { id: 1, component: BaseDuotoneIcons, hasGradient: true },
    { id: 2, component: BaseIcons, hasGradient: false },
    { id: 3, component: IconComponentNode, hasGradient: false },
  ];

  const welcomeMessages = [
    {
      id: 1,
      text: "Prazer em te conhecer! 😄 Eu sou a ",
      highlight: "Agente da sua empresa",
      continuation: " — seu novo membro inteligente da equipe.",
    },
    {
      id: 2,
      text: "Eu vou te ajudar a configurar tudo, entender o seu negócio e deixar sua plataforma pronta para sua rotina.",
    },
    {
      id: 3,
      text: "Antes de começarmos, só preciso de algumas informações rápidas. Nada complicado — é só pra eu trabalhar do jeitinho que sua empresa merece. Vamos lá?",
    },
  ];

  return (
    <div className="flex w-[1280px] h-[832px] items-start relative bg-white">
      <main className="flex items-center relative flex-1 self-stretch grow bg-[rgba(14,13,18,0.78)]">
        <div className="flex-col flex-1 grow flex items-center justify-between relative self-stretch">
          <header className="p-5 w-full flex-[0_0_auto] flex items-center justify-between relative self-stretch">
            <div className="inline-flex items-center justify-center gap-2.5 relative flex-[0_0_auto]">
              <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                <h1 className="relative flex items-center justify-center self-stretch mt-[-1.00px] font-display-md-semibold font-[number:var(--display-md-semibold-font-weight)] text-[#fcfcfc] text-[length:var(--display-md-semibold-font-size)] tracking-[var(--display-md-semibold-letter-spacing)] leading-[var(--display-md-semibold-line-height)] [font-style:var(--display-md-semibold-font-style)]">
                  Olá, Neural Business!
                </h1>

                <p className="relative flex items-center justify-center self-stretch font-text-sm-medium font-[number:var(--text-sm-medium-font-weight)] text-[#9f9ea0] text-[length:var(--text-sm-medium-font-size)] tracking-[var(--text-sm-medium-letter-spacing)] leading-[var(--text-sm-medium-line-height)] [font-style:var(--text-sm-medium-font-style)]">
                  Seja bem-vindo a sua área de aprendizado.
                </p>
              </div>

              <button
                className="flex w-[145px] items-center justify-center gap-2.5 px-2.5 py-2 relative bg-[rgba(14,13,18,0.78)] rounded-lg border border-solid border-[rgba(14,13,18,0.78)]"
                aria-label="Selecionar idioma Português"
              >
                <BrazilFlag className="relative w-4 h-3 flex-shrink-0 rounded-sm" />

                <span className="relative flex items-center justify-center w-fit mt-[-1.00px] font-text-sm-medium font-[number:var(--text-sm-medium-font-weight)] text-transparent text-[length:var(--text-sm-medium-font-size)] tracking-[var(--text-sm-medium-letter-spacing)] leading-[var(--text-sm-medium-line-height)] whitespace-nowrap [font-style:var(--text-sm-medium-font-style)]">
                  <span className="text-[#9f9ea0] font-text-sm-medium [font-style:var(--text-sm-medium-font-style)] font-[number:var(--text-sm-medium-font-weight)] tracking-[var(--text-sm-medium-letter-spacing)] leading-[var(--text-sm-medium-line-height)] text-[length:var(--text-sm-medium-font-size)]">
                    (pt){" "}
                  </span>

                  <span className="text-[#fcfcfc] font-text-sm-medium [font-style:var(--text-sm-medium-font-style)] font-[number:var(--text-sm-medium-font-weight)] tracking-[var(--text-sm-medium-letter-spacing)] leading-[var(--text-sm-medium-line-height)] text-[length:var(--text-sm-medium-font-size)]">
                    Português
                  </span>
                </span>
              </button>
            </div>

            <nav className="inline-flex items-center justify-center gap-[17px] relative flex-[0_0_auto]">
              {headerIcons.map((icon) => {
                const IconComponent = icon.component;
                return (
                  <div
                    key={icon.id}
                    className="inline-flex items-start relative flex-[0_0_auto]"
                  >
                    <button
                      className={`p-3 rounded-[999px] ${
                        icon.hasGradient
                          ? "bg-[linear-gradient(151deg,rgba(14,13,18,0.78)_20.06%,#3E3D41_82.18%)]"
                          : "bg-[rgba(14,13,18,0.78)]"
                      } inline-flex items-center justify-center gap-2 relative flex-[0_0_auto] overflow-hidden`}
                      aria-label={`Ícone de navegação ${icon.id}`}
                    >
                      <IconComponent className="!relative !w-5 !h-5 !aspect-[1]" />
                    </button>
                  </div>
                );
              })}

              <div className="flex w-[186px] items-start relative">
                <button className="flex w-[186px] h-[52px] items-center gap-[17px] p-3 relative bg-[rgba(14,13,18,0.78)] rounded-[10px] border border-solid border-[rgba(14,13,18,0.78)]">
                  <img
                    className="relative w-[30px] h-[34px] mt-[-3.00px] mb-[-3.00px]"
                    alt="Avatar do usuário"
                    src="/icon-logo-avatar.svg"
                  />

                  <div className="inline-flex flex-col items-start justify-center relative flex-[0_0_auto] mt-[-4.00px] mb-[-4.00px] rounded-[1200px]">
                    <span className="relative flex items-center justify-center w-fit mt-[-1.00px] font-text-sm-semibold font-[number:var(--text-sm-semibold-font-weight)] text-[#fcfcfc] text-[length:var(--text-sm-semibold-font-size)] tracking-[var(--text-sm-semibold-letter-spacing)] leading-[var(--text-sm-semibold-line-height)] whitespace-nowrap [font-style:var(--text-sm-semibold-font-style)]">
                      Nome do Usuário
                    </span>

                    <div className="inline-flex items-center gap-[5px] relative flex-[0_0_auto]">
                      <BaseIcons1 className="!relative !w-4 !h-4 !aspect-[1]" />
                      <span className="relative flex items-center justify-center w-fit mt-[-0.50px] typography-text-xs-semibold text-[#6e6e71]">
                        Offline
                      </span>
                    </div>
                  </div>
                </button>
              </div>
            </nav>
          </header>

          <section className="flex items-end gap-2.5 px-5 py-0 relative flex-1 self-stretch w-full grow">
            <div className="inline-flex items-end gap-2.5 relative self-stretch flex-[0_0_auto]">
              <div
                className="absolute top-[calc(50.00%_-_171px)] left-[calc(50.00%_-_169px)] w-[338px] h-[341px] rounded-[169px/170.5px] blur-[175px] bg-[linear-gradient(180deg,rgba(81,66,173,0.24)_0%,rgba(81,66,173,1)_100%)]"
                aria-hidden="true"
              />

              <img
                className="relative w-[890px] h-[728px]"
                alt="Assistente virtual feminina nível 1"
                src="/assistente-lvl-1-fem-1.png"
              />
            </div>

            <article className="inline-flex flex-col items-start absolute top-[68px] right-[100px]">
              <div className="flex flex-col w-[514px] min-w-[514px] items-center justify-center gap-5 p-[15px] relative flex-[0_0_auto] bg-[rgba(14,13,18,0.78)] rounded-[20px] border border-solid border-[#6A5ACD]">
                <div className="flex flex-col items-start gap-[5px] relative self-stretch w-full flex-[0_0_auto]">
                  <h2 className="relative flex items-center justify-center self-stretch mt-[-1.00px] font-text-lg-semibold font-[number:var(--text-lg-semibold-font-weight)] text-[#fcfcfc] text-[length:var(--text-lg-semibold-font-size)] tracking-[var(--text-lg-semibold-letter-spacing)] leading-[var(--text-lg-semibold-line-height)] [font-style:var(--text-lg-semibold-font-style)]">
                    Bem-vindo(a)! Que bom ter você aqui 🌟
                  </h2>

                  <div className="flex flex-col h-56 items-start gap-4">
                    {welcomeMessages.map((message) => (
                      <p
                        key={message.id}
                        className="relative flex items-center justify-center self-stretch font-text-md-regular font-[number:var(--text-md-regular-font-weight)] text-[#fcfcfc] text-[length:var(--text-md-regular-font-size)] tracking-[var(--text-md-regular-letter-spacing)] leading-[var(--text-md-regular-line-height)] [font-style:var(--text-md-regular-font-style)]"
                      >
                        {message.highlight ? (
                          <>
                            <span className="font-text-md-regular font-[number:var(--text-md-regular-font-weight)] text-[#fcfcfc] text-[length:var(--text-md-regular-font-size)] tracking-[var(--text-md-regular-letter-spacing)] leading-[var(--text-md-regular-line-height)] [font-style:var(--text-md-regular-font-style)]">
                              {message.text}
                            </span>

                            <span className="font-text-md-regular font-[number:var(--text-md-regular-font-weight)] [font-style:var(--text-md-regular-font-style)] tracking-[var(--text-md-regular-letter-spacing)] leading-[var(--text-md-regular-line-height)] text-[length:var(--text-md-regular-font-size)]">
                              {message.highlight}
                            </span>

                            <span className="font-text-md-regular font-[number:var(--text-md-regular-font-weight)] text-[#fcfcfc] text-[length:var(--text-md-regular-font-size)] tracking-[var(--text-md-regular-letter-spacing)] leading-[var(--text-md-regular-line-height)] [font-style:var(--text-md-regular-font-style)]">
                              {message.continuation}
                            </span>
                          </>
                        ) : (
                          <span className="font-text-md-regular font-[number:var(--text-md-regular-font-weight)] text-[#fcfcfc] text-[length:var(--text-md-regular-font-size)] tracking-[var(--text-md-regular-letter-spacing)] leading-[var(--text-md-regular-line-height)] [font-style:var(--text-md-regular-font-style)]">
                            {message.text}
                          </span>
                        )}
                      </p>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-end gap-[15px] relative self-stretch w-full flex-[0_0_auto]">
                  <div className="inline-flex items-center justify-end gap-2.5 relative flex-[0_0_auto]">
                    <div className="items-start inline-flex relative flex-[0_0_auto]">
                      <div className="inline-flex items-start relative flex-[0_0_auto]">
                        <button
                          className="px-3.5 py-2 bg-[rgba(14,13,18,0.78)] rounded-lg inline-flex items-center justify-center gap-2 relative flex-[0_0_auto] overflow-hidden"
                          aria-label="Repetir mensagem"
                        >
                          <BaseIcons2 className="!relative !w-5 !h-5 !aspect-[1]" />
                          <span className="relative w-fit mt-[-1.00px] font-text-sm-semibold font-[number:var(--text-sm-semibold-font-weight)] text-[#fcfcfc] text-[length:var(--text-sm-semibold-font-size)] tracking-[var(--text-sm-semibold-letter-spacing)] leading-[var(--text-sm-semibold-line-height)] whitespace-nowrap [font-style:var(--text-sm-semibold-font-style)]">
                            Repetir
                          </span>
                        </button>
                      </div>
                    </div>

                    <div className="inline-flex items-start relative flex-[0_0_auto]">
                      <button className="px-3.5 py-2 bg-[#6a5acd] rounded-lg inline-flex items-center justify-center gap-2 relative flex-[0_0_auto] overflow-hidden">
                        <span className="relative w-fit mt-[-1.00px] font-text-sm-semibold font-[number:var(--text-sm-semibold-font-weight)] text-[#fcfcfc] text-[length:var(--text-sm-semibold-font-size)] tracking-[var(--text-sm-semibold-letter-spacing)] leading-[var(--text-sm-semibold-line-height)] whitespace-nowrap [font-style:var(--text-sm-semibold-font-style)]">
                          Iniciar jornada
                        </span>

                        <BaseIcons3 className="!relative !w-5 !h-5 !aspect-[1]" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </section>
        </div>
      </main>
    </div>
  );
};
