"use client";

import { useEffect, useState } from "react";
import type { CSSProperties, FormEvent } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Brain,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  CloudRain,
  HeartHandshake,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sprout,
  UsersRound,
  Video,
} from "lucide-react";

const whatsappNumber = "5583987877257";
const whatsappDirect = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Olá, Leilane! Gostaria de saber mais sobre o atendimento psicológico.")}`;

type IntakeData = {
  objetivo: string; atendimento: string; diagnostico: string; diagnosticoQual: string;
  queixa: string; profissionais: string[]; outroProfissional: string; medicacao: string;
  medicacaoQual: string; origem: string; nome: string; nascimento: string;
  cidade: string; estado: string; contato: string; email: string;
};

const initialIntake: IntakeData = {
  objetivo: "", atendimento: "", diagnostico: "", diagnosticoQual: "", queixa: "",
  profissionais: [], outroProfissional: "", medicacao: "", medicacaoQual: "", origem: "",
  nome: "", nascimento: "", cidade: "", estado: "", contato: "", email: "",
};

const clinicalSteps = [
  { key: "objetivo", eyebrow: "Seu processo", title: "Você busca terapia ou aconselhamento?", description: "A terapia acontece semanalmente. O aconselhamento é realizado em uma única sessão.", options: ["Terapia (semanal)", "Aconselhamento (apenas 1 sessão)"] },
  { key: "atendimento", eyebrow: "Modalidade", title: "Como você prefere ser atendido?", description: "Escolha a modalidade que faz mais sentido para você neste momento.", options: ["Online", "Presencial em João Pessoa"] },
] as const;

const areas = [
  {
    number: "01",
    icon: Brain,
    title: "Ansiedade",
    text: "Quando a mente não desacelera e o controle, a hiperresponsabilidade, a insônia ou a irritabilidade ocupam espaço demais.",
  },
  {
    number: "02",
    icon: CloudRain,
    title: "Depressão",
    text: "Quando a vida perde o sentido e até as tarefas simples parecem pesadas, é possível construir compreensão e recursos para atravessar o sofrimento.",
  },
  {
    number: "03",
    icon: UsersRound,
    title: "Relações familiares e conjugais",
    text: "Para compreender padrões repetitivos, melhorar a comunicação e elaborar ressentimentos, rigidez emocional e conflitos importantes.",
  },
  {
    number: "04",
    icon: Sprout,
    title: "Amadurecimento pessoal",
    text: "Amadurecer não é endurecer. É desenvolver responsabilidade emocional e liberdade para viver de forma mais autêntica.",
  },
];

const process = [
  ["01", "Acolhimento e avaliação", "Compreensão da sua história, dificuldades atuais e necessidades clínicas."],
  ["02", "Formulação e objetivos", "Identificação dos padrões principais e construção de metas claras para o processo."],
  ["03", "Intervenção terapêutica", "Técnicas, exercícios e intervenções adaptadas ao seu momento e à sua demanda."],
  ["04", "Consolidação e autonomia", "Fortalecimento de recursos internos, prevenção de recaídas e mais autonomia."],
];

export default function Home() {
  const [step, setStep] = useState(0);
  const [intake, setIntake] = useState<IntakeData>(initialIntake);
  const [direction, setDirection] = useState<"forward" | "back">("forward");
  const totalSteps = 8;
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        // A seção precisa ocupar parte real da área visível antes de entrar.
        threshold: 0.08,
        rootMargin: "0px 0px -28% 0px",
      },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  function update<K extends keyof IntakeData>(key: K, value: IntakeData[K]) {
    setIntake((current) => ({ ...current, [key]: value }));
  }

  function goTo(next: number) {
    setDirection(next > step ? "forward" : "back");
    setStep(next);
  }

  function toggleProfessional(value: string) {
    setIntake((current) => ({
      ...current,
      profissionais: value === "Não estou em outro acompanhamento"
        ? (current.profissionais.includes(value) ? [] : [value])
        : current.profissionais.includes(value)
          ? current.profissionais.filter((item) => item !== value)
          : [...current.profissionais.filter((item) => item !== "Não estou em outro acompanhamento"), value],
    }));
  }

  function handleContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const texto = [
      "Olá, Leilane! Preenchi a triagem inicial pelo seu site e quero dar o próximo passo.",
      "", "*SOBRE O ATENDIMENTO*",
      `Processo desejado: ${intake.objetivo}`,
      `Modalidade: ${intake.atendimento}`,
      `Diagnóstico de saúde mental: ${intake.diagnostico}${intake.diagnosticoQual ? ` — ${intake.diagnosticoQual}` : ""}`,
      `Queixa principal: ${intake.queixa}`,
      `Acompanhamento com outro profissional: ${intake.profissionais.join(", ")}${intake.outroProfissional ? ` — ${intake.outroProfissional}` : ""}`,
      `Uso de medicação: ${intake.medicacao}${intake.medicacaoQual ? ` — ${intake.medicacaoQual}` : ""}`,
      `Como encontrou a psicóloga: ${intake.origem}`,
      "",
      "*DADOS PESSOAIS*",
      `Nome completo: ${intake.nome}`,
      `Data de nascimento: ${intake.nascimento.split("-").reverse().join("/")}`,
      `Cidade/Estado: ${intake.cidade}/${intake.estado}`,
      `WhatsApp: ${intake.contato}`,
      `E-mail: ${intake.email}`,
    ].join("\n");

    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(texto)}`, "_blank", "noopener,noreferrer");
  }

  const canContinue = (() => {
    if (step === 0) return Boolean(intake.objetivo);
    if (step === 1) return Boolean(intake.atendimento);
    if (step === 2) return Boolean(intake.diagnostico && (intake.diagnostico === "Não" || intake.diagnosticoQual.trim()));
    if (step === 3) return Boolean(intake.queixa.trim());
    if (step === 4) return intake.profissionais.length > 0 && (!intake.profissionais.includes("Outro") || Boolean(intake.outroProfissional.trim()));
    if (step === 5) return Boolean(intake.medicacao && (intake.medicacao === "Não" || intake.medicacaoQual.trim()));
    if (step === 6) return Boolean(intake.origem.trim());
    return true;
  })();

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Leilane Gomide — início">
          <img className="brand-mark" src="/favicon.png" alt="Monograma LG" width={42} height={42} />
          <span><strong>Leilane Gomide</strong><small>Psicóloga Clínica</small></span>
        </a>
        <nav aria-label="Navegação principal">
          <a href="#sobre">Sobre</a>
          <a href="#atuacao">Atuação</a>
          <a href="#localizacao">Localização</a>
        </nav>
        <a className="header-cta" href={whatsappDirect} target="_blank" rel="noreferrer">Entrar em contato</a>
      </header>

      <section className="hero reveal" id="inicio">
        <div className="hero-copy">
          <p className="eyebrow"><span /> Atendimento psicológico</p>
          <h1>Esse consultório guarda muitas histórias e tem um lugar para a sua também.</h1>
          <p className="hero-lead">Um espaço de escuta profunda para compreender padrões, elaborar emoções e viver com mais sentido, liberdade e maturidade.</p>
          <div className="hero-actions">
            <a className="primary-button" href={whatsappDirect} target="_blank" rel="noreferrer"><MessageCircle size={17} /> Agendar uma conversa <ArrowUpRight size={16} /></a>
            <a className="text-link" href="#sobre">Conhecer meu trabalho <ArrowDown size={15} /></a>
          </div>
          <div className="service-tags">
            <span><CalendarDays size={13} /> Atendimento presencial</span>
            <span><Video size={13} /> Atendimento online</span>
            <span><MapPin size={13} /> João Pessoa · PB</span>
          </div>
        </div>
        <div className="hero-visual" aria-label="Espaço reservado para a fotografia da psicóloga Leilane Gomide">
          <div className="soft-shape shape-one" />
          <div className="soft-shape shape-two" />
          <div className="photo-frame">
            <img
              src="/leilane-gomide.webp"
              alt="Psicóloga Leilane Gomide sentada em seu consultório"
              width="900"
              height="1200"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </div>
          <div className="visual-note"><HeartHandshake size={31} strokeWidth={1.4} /><span>Escuta ética,<br />profunda e humanizada</span></div>
        </div>
      </section>

      <section className="recognition band reveal">
        <p className="eyebrow"><span /> Talvez você se reconheça</p>
        <div className="recognition-grid">
          <h2>Você aprendeu a ser forte cedo demais?</h2>
          <div>
            <p>Você é competente, responsável e resolve problemas com eficiência. Cuida da família, da carreira e das decisões importantes — e muitas vezes se torna referência para todos ao redor.</p>
            <p>Por fora, parece firme. Por dentro, pode conviver com exaustão, medo, ansiedade, autocobrança ou a sensação de estar apenas sobrevivendo.</p>
          </div>
        </div>
        <blockquote>“Talvez você esteja funcionando no automático, mas não vivendo com sentido.”</blockquote>
      </section>

      <section className="about section reveal" id="sobre">
        <div className="section-label"><span>01</span> Sobre Leilane</div>
        <div className="about-grid">
          <div className="about-title">
            <p className="eyebrow"><span /> Psicóloga · esposa · mãe</p>
            <h2>Cada pessoa carrega uma história única e eterna.</h2>
          </div>
          <div className="about-copy">
            <p className="lead-paragraph">Sou psicóloga e acredito em uma clínica que acolhe o sofrimento sem reduzir a pessoa ao que ela está vivendo.</p>
            <p>Meu trabalho é oferecer um espaço seguro, ético e profundo, onde conflitos e perguntas possam ser compreendidos sem julgamentos.</p>
            <p>A psicoterapia não nos tira a experiência de viver dores e desafios. Ela amplia nossa capacidade de atravessá-los com sentido e maturidade.</p>
            <div className="signature">Leilane Gomide <span>Psicóloga Clínica</span></div>
          </div>
        </div>
      </section>

      <section className="practice section reveal" id="atuacao">
        <div className="section-label"><span>02</span> Como atuo</div>
        <div className="practice-heading">
          <div><p className="eyebrow"><span /> Áreas de atuação</p><h2>Cuidado atento e personalizado para cada pessoa.</h2></div>
          <p>O sofrimento nem sempre está apenas no que acontece agora. Ele também se relaciona aos significados construídos sobre si, o amor, as relações e o próprio valor.</p>
        </div>
        <div className="areas-grid">
          {areas.map((area, index) => {
            const Icon = area.icon;
            return (
            <article className="area-card reveal" style={{ "--delay": `${index * 90}ms` } as CSSProperties} key={area.number}>
              <div className="area-card-top"><span>{area.number}</span><Icon size={23} strokeWidth={1.35} /></div>
              <h3>{area.title}</h3>
              <p>{area.text}</p>
            </article>
          )})}
        </div>

        <div className="approach-panel">
          <div>
            <p className="eyebrow light"><span /> Abordagem terapêutica</p>
            <h2>Teoria a serviço de uma vida e história real.</h2>
          </div>
          <div className="approach-list">
            <article><strong>Logoterapia</strong><p>Compreende o ser humano a partir do sentido, da liberdade e da responsabilidade diante da vida.</p></article>
            <article><strong>Terapia dos Esquemas</strong><p>Ajuda a identificar padrões emocionais profundos que seguem influenciando escolhas e relacionamentos na vida adulta.</p></article>
            <p className="approach-note">Outras ferramentas clínicas são integradas de acordo com a necessidade de cada paciente.</p>
          </div>
        </div>

        <div className="process-block">
          <p className="eyebrow"><span /> O processo terapêutico</p>
          <h2>Um percurso construído com clareza e cuidado.</h2>
          <div className="process-list">
            {process.map(([number, title, text]) => (
              <article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="location section reveal" id="localizacao">
        <div className="location-card">
          <div className="map-art">
            <iframe
              title="Mapa do Eco Business Center em João Pessoa"
              src="https://www.google.com/maps?q=Eco+Business+Center,+Rua+Ant%C3%B4nio+Rabelo+J%C3%BAnior,+161,+Miramar,+Jo%C3%A3o+Pessoa,+PB&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <div className="map-badge"><MapPin size={16} /> Eco Business Center · Sala 610</div>
          </div>
          <div className="location-copy">
            <p className="eyebrow"><span /> Onde atendo</p>
            <h2>Presencialmente no Eco Business Center e online.</h2>
            <p>Um ambiente reservado e acolhedor em João Pessoa, com atendimento também disponível por videochamada para pacientes de outras localidades.</p>
            <div className="address"><span>Presencial</span><strong>Eco Business Center · Sala 610</strong><small>Rua Antônio Rabelo Júnior, 161 · Miramar<br />João Pessoa, Paraíba</small></div>
            <a className="text-link" href="https://www.google.com/maps/search/?api=1&query=Eco+Business+Center+Rua+Antonio+Rabelo+Junior+161+Joao+Pessoa+PB" target="_blank" rel="noreferrer">Ver rota no Google Maps <ArrowUpRight size={15} /></a>
          </div>
        </div>
      </section>

      <section className="contact intake-section section reveal" id="contato">
        <div className="contact-intro">
          <p className="eyebrow light"><span /> Primeiro passo</p>
          <h2>Vamos compreender o que você busca.</h2>
          <p>Responda a uma breve triagem. Ao final, suas respostas serão organizadas em uma mensagem para você enviar diretamente à Leilane pelo WhatsApp.</p>
          <div className="confidentiality"><ShieldCheck size={32} strokeWidth={1.35} /><span>As respostas não ficam salvas<br />neste site</span></div>
        </div>
        <form className="contact-form intake-form" onSubmit={handleContact}>
          <div className="progress-row"><span>Triagem inicial</span><strong>{step + 1} de {totalSteps}</strong></div>
          <div className="progress-track"><span style={{ width: `${((step + 1) / totalSteps) * 100}%` }} /></div>
          <div className={`intake-step ${direction}`} key={step}>
            {step <= 1 && (() => {
              const current = clinicalSteps[step];
              const value = intake[current.key];
              return <><p className="step-eyebrow">{current.eyebrow}</p><h3>{current.title}</h3><p className="step-description">{current.description}</p><div className="option-list">{current.options.map((option) => <button type="button" className={value === option ? "option selected" : "option"} onClick={() => update(current.key, option)} key={option}><span>{option}</span>{value === option && <Check size={18} />}</button>)}</div></>;
            })()}
            {step === 2 && <><p className="step-eyebrow">Saúde mental</p><h3>Possui algum diagnóstico de saúde mental?</h3><div className="option-grid">{["Sim", "Não"].map((option) => <button type="button" className={intake.diagnostico === option ? "option selected" : "option"} onClick={() => update("diagnostico", option)} key={option}>{option}{intake.diagnostico === option && <Check size={18} />}</button>)}</div>{intake.diagnostico === "Sim" && <label className="conditional-field">Qual diagnóstico?<textarea value={intake.diagnosticoQual} onChange={(e) => update("diagnosticoQual", e.target.value)} rows={3} placeholder="Conte apenas o que se sentir confortável em compartilhar" autoFocus required /></label>}</>}
            {step === 3 && <><p className="step-eyebrow">Motivo da busca</p><h3>Qual é a sua queixa principal?</h3><p className="step-description">Descreva brevemente o que motivou você a buscar atendimento neste momento.</p><label className="conditional-field"><textarea value={intake.queixa} onChange={(e) => update("queixa", e.target.value)} rows={5} placeholder="Escreva com suas palavras" autoFocus required /></label></>}
            {step === 4 && <><p className="step-eyebrow">Cuidado integrado</p><h3>Está em acompanhamento com outro profissional?</h3><p className="step-description">Você pode selecionar mais de uma opção.</p><div className="choice-grid">{["Não estou em outro acompanhamento", "Psiquiatra", "Nutricionista", "Personal trainer", "Fonoaudiólogo", "Fisioterapeuta", "Outro"].map((option) => <label className={intake.profissionais.includes(option) ? "check-option selected" : "check-option"} key={option}><input type="checkbox" checked={intake.profissionais.includes(option)} onChange={() => toggleProfessional(option)} /><span>{option}</span><Check size={16} /></label>)}</div>{intake.profissionais.includes("Outro") && <label className="conditional-field">Qual profissional?<input value={intake.outroProfissional} onChange={(e) => update("outroProfissional", e.target.value)} placeholder="Informe a especialidade" autoFocus required /></label>}</>}
            {step === 5 && <><p className="step-eyebrow">Medicação</p><h3>Faz uso de alguma medicação?</h3><div className="option-grid">{["Sim", "Não"].map((option) => <button type="button" className={intake.medicacao === option ? "option selected" : "option"} onClick={() => update("medicacao", option)} key={option}>{option}{intake.medicacao === option && <Check size={18} />}</button>)}</div>{intake.medicacao === "Sim" && <label className="conditional-field">Qual medicação?<textarea value={intake.medicacaoQual} onChange={(e) => update("medicacaoQual", e.target.value)} rows={3} placeholder="Informe o nome, se souber" autoFocus required /></label>}</>}
            {step === 6 && <><p className="step-eyebrow">Como chegou até aqui</p><h3>Como você encontrou a Leilane?</h3><label className="conditional-field"><textarea value={intake.origem} onChange={(e) => update("origem", e.target.value)} rows={4} placeholder="Instagram, indicação de paciente ou profissional..." autoFocus required /></label></>}
            {step === 7 && <><p className="step-eyebrow">Última etapa</p><h3>Agora, conte quem é você.</h3><p className="step-description">Preencha seus dados para que a Leilane possa retornar seu contato.</p><div className="personal-grid"><label>Nome completo<input value={intake.nome} onChange={(e) => update("nome", e.target.value)} autoComplete="name" required /></label><label>Data de nascimento<input type="date" value={intake.nascimento} onChange={(e) => update("nascimento", e.target.value)} required /></label><label>Cidade<input value={intake.cidade} onChange={(e) => update("cidade", e.target.value)} autoComplete="address-level2" required /></label><label>Estado<input value={intake.estado} onChange={(e) => update("estado", e.target.value.toUpperCase().slice(0, 2))} placeholder="PB" maxLength={2} autoComplete="address-level1" required /></label><label>WhatsApp com DDD<input type="tel" value={intake.contato} onChange={(e) => update("contato", e.target.value)} placeholder="(83) 00000-0000" autoComplete="tel" required /></label><label>E-mail<input type="email" value={intake.email} onChange={(e) => update("email", e.target.value)} autoComplete="email" required /></label></div><p className="privacy-note"><ShieldCheck size={15} /> Nada é enviado ou armazenado neste site. Ao continuar, você revisará a mensagem no WhatsApp antes de enviá-la.</p></>}
          </div>
          <div className="step-actions">
            {step > 0 ? <button className="back-button" type="button" onClick={() => goTo(step - 1)}><ChevronLeft size={17} /> Voltar</button> : <span />}
            {step < 7 ? <button className="next-button" type="button" disabled={!canContinue} onClick={() => goTo(step + 1)}>Próxima <ChevronRight size={17} /></button> : <button className="submit-button" type="submit"><span><MessageCircle size={17} /> Quero dar o próximo passo</span><ArrowUpRight size={17} /></button>}
          </div>
          <small className="form-disclaimer">Este formulário não substitui atendimento de urgência. Em uma emergência, procure o SAMU (192), uma UPA ou o serviço de saúde mais próximo.</small>
        </form>
      </section>

      <footer>
        <div className="footer-brand"><img className="brand-mark" src="/favicon.png" alt="Monograma LG" width={42} height={42} /><div><strong>Leilane Gomide</strong><small>Psicóloga Clínica</small></div></div>
        <div><span>Atendimentos</span><p>Online e presencial<br />João Pessoa · PB</p></div>
        <div><span>Navegação</span><a href="#sobre">Sobre</a><a href="#atuacao">Atuação</a><a href="#localizacao">Localização</a></div>
        <div><span>Informação profissional</span><p>CRP 13/4431<br /><a href="tel:+5583987877257">(83) 98787-7257</a><br />© 2026 Leilane Gomide</p></div>
      </footer>
    </main>
  );
}
