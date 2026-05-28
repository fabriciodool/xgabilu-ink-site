import Image from 'next/image'
import Navbar from './components/Navbar'
import WhatsAppButton from './components/WhatsAppButton'

const WA =
  'https://api.whatsapp.com/send/?phone=5511948149114&text=Ol%C3%A1%2C+gostaria+de+realizar+um+or%C3%A7amento%21&type=phone_number&app_absent=0'
const IG = 'https://instagram.com/xgabilu.ink'

// ─── data ───────────────────────────────────────────────────────────────────

const specialties = [
  {
    num: '01',
    title: 'Colorido',
    sub: 'Realismo / New School',
    desc: 'Paletas vibrantes e transições impecáveis. Do realismo fotográfico ao traço exuberante do new school — cores que duram e impressionam.',
  },
  {
    num: '02',
    title: 'Preto e Cinza',
    sub: 'Sombreamento / Profundidade',
    desc: 'Jogos de luz e sombra que criam volume e emoção. Técnica refinada que transforma a pele em tela de arte clássica.',
  },
  {
    num: '03',
    title: 'Cobertura',
    sub: 'Transformação Personalizada',
    desc: 'Tatuagens antigas ganham nova vida. Cada cobertura é um projeto único — desenhado para revelar, não para esconder.',
  },
]

const portfolio = [
  { id:  2, file: 'foto-02.jpg', label: 'Black work — skull', span: true },
  { id:  3, file: 'foto-03.jpg', label: 'Pontilhismo — detalhe', span: false },
  { id:  4, file: 'foto-04.jpg', label: 'Black work', span: false },
  { id:  5, file: 'foto-05.jpg', label: 'Black work', span: false },
  { id:  6, file: 'foto-06.jpg', label: 'Traço — autoral', span: false },
  { id:  7, file: 'foto-07.jpg', label: 'Black work — figura', span: true },
  { id:  8, file: 'foto-08.jpg', label: 'Pontilhismo', span: false },
  { id:  9, file: 'foto-09.jpg', label: 'Black work', span: false },
  { id: 10, file: 'foto-10.jpg', label: 'Floral — japonês', span: false },
  { id: 11, file: 'foto-11.jpg', label: 'Black work', span: false },
  { id: 12, file: 'foto-12.jpg', label: 'Detalhe', span: false },
  { id: 13, file: 'foto-13.jpg', label: 'Black work', span: true },
  { id: 14, file: 'foto-14.jpg', label: 'Sketch — figura', span: false },
  { id: 20, file: 'foto-20.jpg', label: 'Sleeve — black work', span: false },
]

const journey = [
  {
    step: '01',
    title: 'Higiene Rigorosa',
    desc: 'Protocolo de biossegurança completo antes de qualquer procedimento. Sua saúde é prioridade máxima.',
  },
  {
    step: '02',
    title: 'Técnica Apurada',
    desc: 'Anos de prática refinada em cada traço. Precisão e controle que resultam em arte duradoura.',
  },
  {
    step: '03',
    title: 'Desenho Autoral',
    desc: 'Cada projeto é desenvolvido do zero, exclusivamente para você. Nada de templates ou cópias.',
  },
  {
    step: '04',
    title: 'Atendimento Humanizado',
    desc: 'Escuta ativa e respeito às suas ideias e limites. Você é parte criativa do processo.',
  },
  {
    step: '05',
    title: 'Orientação Pós-Tattoo',
    desc: 'Cuidados detalhados para cicatrização perfeita. O trabalho não termina quando a sessão acaba.',
  },
]

const studio = [
  {
    icon: '✦',
    title: 'Higiene Total',
    sub: 'Autoclave certificada',
    desc: 'Todos os materiais passam por esterilização em autoclave. Materiais descartáveis trocados a cada cliente. Protocolo de biossegurança classe A.',
  },
  {
    icon: '◈',
    title: 'Ambiente Exclusivo',
    sub: 'Privacidade garantida',
    desc: 'Atendimento individualizado em ambiente privativo. Sem filas, sem compartilhamento de espaço. Cada sessão é uma experiência exclusiva.',
  },
  {
    icon: '◉',
    title: 'Equipamentos Premium',
    sub: 'Tintas veganas · Máquinas de ponta',
    desc: 'Pigmentos veganos, hipoalergênicos e de alta fixação. Máquinas de última geração para máxima precisão no traço.',
  },
]

// ─── page ────────────────────────────────────────────────────────────────────

export default function Page() {
  return (
    <>
      <Navbar />
      <WhatsAppButton />

      <main>
        {/* ── HERO ─────────────────────────────────────────────────────── */}
        <section
          id="inicio"
          className="relative min-h-screen flex items-end pb-28 pt-32 px-6 overflow-hidden"
          style={{ background: '#080808' }}
        >
          {/* Noise texture */}
          <div
            className="absolute inset-0 pointer-events-none select-none opacity-[0.04]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4'/%3E%3C/filter%3E%3Crect width='400' height='400' filter='url(%23n)'/%3E%3C/svg%3E")`,
              backgroundSize: '300px 300px',
            }}
            aria-hidden
          />

          {/* Decorative BG word */}
          <div
            className="absolute right-[-2vw] top-1/2 -translate-y-1/2 text-[28vw] font-[family-name:var(--font-display)] font-black leading-none select-none pointer-events-none tracking-tighter"
            style={{ color: '#0e0e0e' }}
            aria-hidden
          >
            ART
          </div>

          {/* Left rule */}
          <div
            className="absolute left-6 top-32 bottom-24 w-px hidden md:block pointer-events-none"
            style={{
              background:
                'linear-gradient(to bottom, transparent, #1e1e1e 25%, #1e1e1e 75%, transparent)',
            }}
            aria-hidden
          />

          <div className="relative max-w-7xl mx-auto w-full md:pl-10">
            <p
              className="text-xs tracking-[0.5em] uppercase mb-6"
              style={{ color: '#d4b896' }}
            >
              Estúdio Privado · ZL, SP
            </p>

            <h1
              className="font-[family-name:var(--font-display)] font-black leading-[0.88] uppercase tracking-tight mb-8"
              style={{
                fontSize: 'clamp(4rem, 12vw, 10rem)',
                color: '#f0f0f0',
              }}
            >
              Arte
              <br />
              <span className="text-outline">na Pele</span>
            </h1>

            <p
              className="text-base md:text-lg max-w-md mb-10 leading-relaxed"
              style={{
                color: '#5a5a5a',
                fontFamily: 'var(--font-body)',
              }}
            >
              Colorido · Preto e Cinza · Cobertura
              <br />
              Black Work · Pontilhismo
              <br />
              <span className="text-sm">
                Cada projeto tratado de forma única. Seu corpo é a tela.
              </span>
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#portfolio"
                className="inline-flex items-center justify-center text-xs tracking-widest uppercase px-8 py-4 font-semibold transition-colors duration-200 hover:bg-[#d4b896]"
                style={{ background: '#f0f0f0', color: '#080808' }}
              >
                Ver Portfólio
              </a>
              <a
                href={WA}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 text-xs tracking-widest uppercase px-8 py-4 border transition-colors duration-200 hover:border-[#d4b896] hover:text-[#d4b896]"
                style={{ borderColor: '#f0f0f0', color: '#f0f0f0' }}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Agendar pelo WhatsApp
              </a>
            </div>
          </div>

          {/* Scroll cue */}
          <div
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
            style={{ opacity: 0.25 }}
            aria-hidden
          >
            <span
              className="text-[10px] tracking-[0.4em] uppercase"
              style={{ color: '#f0f0f0' }}
            >
              scroll
            </span>
            <div
              className="w-px h-10"
              style={{ background: '#f0f0f0' }}
            />
          </div>
        </section>

        {/* ── ESPECIALIDADES ──────────────────────────────────────────── */}
        <section
          id="especialidades"
          className="py-24 px-6"
          style={{ background: '#080808', borderTop: '1px solid #1e1e1e' }}
        >
          <div className="max-w-7xl mx-auto">
            <div className="mb-16">
              <p
                className="text-xs tracking-[0.4em] uppercase mb-3"
                style={{ color: '#d4b896' }}
              >
                Especialidades
              </p>
              <h2
                className="font-[family-name:var(--font-display)] font-black uppercase leading-tight"
                style={{
                  fontSize: 'clamp(2rem, 6vw, 4rem)',
                  color: '#f0f0f0',
                }}
              >
                O que fazemos
              </h2>
            </div>

            <div
              className="grid grid-cols-1 md:grid-cols-3 gap-px"
              style={{ background: '#1e1e1e' }}
            >
              {specialties.map((card) => (
                <div
                  key={card.num}
                  className="p-10 group"
                  style={{ background: '#080808' }}
                >
                  <p
                    className="font-[family-name:var(--font-display)] font-black leading-none mb-6 transition-colors duration-300"
                    style={{
                      fontSize: 'clamp(4rem, 6vw, 5rem)',
                      color: '#141414',
                    }}
                  >
                    {card.num}
                  </p>
                  <h3
                    className="font-[family-name:var(--font-display)] font-black uppercase text-2xl mb-1"
                    style={{ color: '#f0f0f0' }}
                  >
                    {card.title}
                  </h3>
                  <p
                    className="text-xs tracking-widest uppercase mb-4"
                    style={{ color: '#d4b896' }}
                  >
                    {card.sub}
                  </p>
                  <p
                    className="text-sm leading-relaxed"
                    style={{
                      color: '#5a5a5a',
                      fontFamily: 'var(--font-body)',
                    }}
                  >
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── PORTFÓLIO ───────────────────────────────────────────────── */}
        <section
          id="portfolio"
          className="py-24 px-6"
          style={{ background: '#080808', borderTop: '1px solid #1e1e1e' }}
        >
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div>
                <p
                  className="text-xs tracking-[0.4em] uppercase mb-3"
                  style={{ color: '#d4b896' }}
                >
                  Portfólio
                </p>
                <h2
                  className="font-[family-name:var(--font-display)] font-black uppercase leading-tight"
                  style={{
                    fontSize: 'clamp(2rem, 6vw, 4rem)',
                    color: '#f0f0f0',
                  }}
                >
                  Trabalhos
                </h2>
              </div>
              <a
                href={IG}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs tracking-widest uppercase transition-colors hover:text-[#f0f0f0] shrink-0"
                style={{ color: '#5a5a5a' }}
              >
                Ver mais no Instagram →
              </a>
            </div>

            {/* Masonry-style grid */}
            <div className="columns-2 md:columns-4 gap-px space-y-px">
              {portfolio.map((item) => (
                <div
                  key={item.id}
                  className="break-inside-avoid group relative overflow-hidden cursor-pointer"
                  style={{
                    background: '#0a0a0a',
                    minHeight: item.span ? '380px' : '200px',
                  }}
                >
                  <Image
                    src={`/portfolio/${item.file}`}
                    alt={item.label}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />

                  <span
                    className="absolute top-3 left-3 text-[10px] tracking-widest pointer-events-none select-none"
                    style={{ color: '#1c1c1c' }}
                    aria-hidden
                  >
                    {String(item.id).padStart(2, '0')}
                  </span>

                  <div className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div
                      className="w-full pt-2"
                      style={{
                        borderTop: '1px solid rgba(212,184,150,0.25)',
                      }}
                    >
                      <span
                        className="block text-[10px] tracking-widest uppercase translate-y-1 group-hover:translate-y-0 transition-transform duration-300"
                        style={{ color: '#d4b896' }}
                      >
                        {item.label}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 flex justify-center">
              <a
                href={IG}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs tracking-widest uppercase px-8 py-4 transition-all duration-200 hover:border-[#5a5a5a] hover:text-[#f0f0f0]"
                style={{ border: '1px solid #1e1e1e', color: '#5a5a5a' }}
              >
                Ver portfólio completo no Instagram
              </a>
            </div>
          </div>
        </section>

        {/* ── SOBRE ───────────────────────────────────────────────────── */}
        <section
          id="sobre"
          className="py-24 px-6"
          style={{ background: '#080808', borderTop: '1px solid #1e1e1e' }}
        >
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            {/* Visual card */}
            <div className="relative order-2 md:order-1">
              <div
                className="aspect-[3/4] relative overflow-hidden"
                style={{
                  background: '#0d0d0d',
                  border: '1px solid #1e1e1e',
                }}
              >
                <Image
                  src="/gabriel-perfil.jpg"
                  alt="Gabriel Paulino — tatuador"
                  fill
                  className="object-cover object-top"
                />

                {/* Caption bar */}
                <div
                  className="absolute bottom-0 left-0 right-0 px-8 py-6"
                  style={{
                    background:
                      'linear-gradient(to top, #080808 60%, transparent)',
                  }}
                >
                  <p
                    className="text-xs tracking-[0.3em] uppercase mb-1"
                    style={{ color: '#d4b896' }}
                  >
                    xgabilu.ink
                  </p>
                  <p
                    className="font-[family-name:var(--font-display)] font-black text-xl"
                    style={{ color: '#f0f0f0' }}
                  >
                    Black Work · Pontilhismo
                  </p>
                  <p className="text-xs mt-1" style={{ color: '#5a5a5a' }}>
                    ZL, SP
                  </p>
                </div>
              </div>

              {/* Floating tag */}
              <div
                className="absolute -top-4 -right-4 px-4 py-3"
                style={{ background: '#d4b896' }}
              >
                <p
                  className="text-xs font-black tracking-widest uppercase"
                  style={{ color: '#080808' }}
                >
                  Arte Autoral
                </p>
              </div>

              {/* Corner accent */}
              <div
                className="absolute -bottom-4 -left-4 w-14 h-14"
                style={{ border: '1px solid #1e1e1e' }}
                aria-hidden
              />
            </div>

            {/* Text */}
            <div className="order-1 md:order-2">
              <p
                className="text-xs tracking-[0.4em] uppercase mb-3"
                style={{ color: '#d4b896' }}
              >
                Sobre
              </p>
              <h2
                className="font-[family-name:var(--font-display)] font-black uppercase leading-tight mb-10"
                style={{
                  fontSize: 'clamp(2.5rem, 6vw, 5rem)',
                  color: '#f0f0f0',
                }}
              >
                Gabriel
                <br />
                Paulino
              </h2>

              <div className="space-y-5">
                {[
                  'Tatuador profissional especializado em Black Work e Pontilhismo, Gabriel Paulino transforma ideias em arte permanente com escuta ativa e atenção obsessiva aos detalhes.',
                  'Cada cliente chega com uma história. Gabriel a ouve com cuidado antes de criar um traço sequer — porque uma tatuagem perfeita começa muito antes da agulha tocar a pele.',
                  'O atendimento é exclusivo e sem pressa. Do briefing ao resultado final, você participa de cada etapa do processo criativo.',
                ].map((text, i) => (
                  <p
                    key={i}
                    className="text-sm leading-relaxed"
                    style={{
                      color: '#5a5a5a',
                      fontFamily: 'var(--font-body)',
                    }}
                  >
                    {text}
                  </p>
                ))}
              </div>

              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href={WA}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-xs tracking-widest uppercase px-8 py-4 transition-all duration-200 hover:bg-[#d4b896] hover:text-[#080808]"
                  style={{ border: '1px solid #d4b896', color: '#d4b896' }}
                >
                  Conversar com Gabriel
                </a>
                <a
                  href={IG}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-xs tracking-widest uppercase px-8 py-4 transition-colors hover:text-[#f0f0f0]"
                  style={{ border: '1px solid #1e1e1e', color: '#5a5a5a' }}
                >
                  @xgabilu.ink
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── JORNADA DO CLIENTE ──────────────────────────────────────── */}
        <section
          id="jornada"
          className="py-24 px-6"
          style={{ background: '#060606', borderTop: '1px solid #1e1e1e' }}
        >
          <div className="max-w-7xl mx-auto">
            <div className="mb-16">
              <p
                className="text-xs tracking-[0.4em] uppercase mb-3"
                style={{ color: '#d4b896' }}
              >
                Processo
              </p>
              <h2
                className="font-[family-name:var(--font-display)] font-black uppercase leading-tight"
                style={{
                  fontSize: 'clamp(2rem, 6vw, 4rem)',
                  color: '#f0f0f0',
                }}
              >
                A Jornada
                <br />
                do Cliente
              </h2>
            </div>

            <div
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-px"
              style={{ background: '#1e1e1e' }}
            >
              {journey.map((item) => (
                <div
                  key={item.step}
                  className="p-8"
                  style={{ background: '#060606' }}
                >
                  <p
                    className="font-[family-name:var(--font-display)] font-black leading-none mb-5"
                    style={{
                      fontSize: 'clamp(2.5rem, 4vw, 3.5rem)',
                      color: '#d4b896',
                    }}
                  >
                    {item.step}
                  </p>
                  <h3
                    className="font-[family-name:var(--font-display)] font-black uppercase text-sm tracking-wide mb-3"
                    style={{ color: '#f0f0f0' }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="text-xs leading-relaxed"
                    style={{
                      color: '#5a5a5a',
                      fontFamily: 'var(--font-body)',
                    }}
                  >
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── O ESTÚDIO ────────────────────────────────────────────────── */}
        <section
          id="estudio"
          className="py-24 px-6"
          style={{ background: '#080808', borderTop: '1px solid #1e1e1e' }}
        >
          <div className="max-w-7xl mx-auto">
            <div className="mb-16">
              <p
                className="text-xs tracking-[0.4em] uppercase mb-3"
                style={{ color: '#d4b896' }}
              >
                O Espaço
              </p>
              <h2
                className="font-[family-name:var(--font-display)] font-black uppercase leading-tight"
                style={{
                  fontSize: 'clamp(2rem, 6vw, 4rem)',
                  color: '#f0f0f0',
                }}
              >
                Elegant
                <br />
                Black Tattoos
              </h2>
            </div>

            {/* Differentials */}
            <div
              className="grid grid-cols-1 md:grid-cols-3 gap-px mb-16"
              style={{ background: '#1e1e1e' }}
            >
              {studio.map((card) => (
                <div
                  key={card.title}
                  className="p-10"
                  style={{ background: '#080808' }}
                >
                  <span
                    className="text-2xl block mb-6"
                    style={{ color: '#d4b896' }}
                    aria-hidden
                  >
                    {card.icon}
                  </span>
                  <h3
                    className="font-[family-name:var(--font-display)] font-black uppercase text-xl mb-1"
                    style={{ color: '#f0f0f0' }}
                  >
                    {card.title}
                  </h3>
                  <p
                    className="text-xs tracking-widest uppercase mb-4"
                    style={{ color: '#d4b896' }}
                  >
                    {card.sub}
                  </p>
                  <p
                    className="text-sm leading-relaxed"
                    style={{
                      color: '#5a5a5a',
                      fontFamily: 'var(--font-body)',
                    }}
                  >
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA block */}
            <div
              className="relative text-center overflow-hidden py-16 md:py-24 px-8"
              style={{ border: '1px solid #1e1e1e' }}
            >
              <div
                className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
                aria-hidden
              >
                <span
                  className="font-[family-name:var(--font-display)] font-black leading-none"
                  style={{
                    fontSize: '14vw',
                    color: '#f0f0f0',
                    opacity: 0.025,
                  }}
                >
                  INK
                </span>
              </div>

              <p
                className="relative text-xs tracking-[0.4em] uppercase mb-5"
                style={{ color: '#d4b896' }}
              >
                Pronto para começar?
              </p>
              <h3
                className="relative font-[family-name:var(--font-display)] font-black uppercase leading-tight mb-10"
                style={{
                  fontSize: 'clamp(1.8rem, 5vw, 3.5rem)',
                  color: '#f0f0f0',
                }}
              >
                Transforme sua ideia
                <br />
                em arte permanente
              </h3>
              <a
                href={WA}
                target="_blank"
                rel="noopener noreferrer"
                className="relative inline-block text-xs tracking-widest uppercase px-14 py-5 font-black transition-colors duration-200 hover:bg-[#f0f0f0]"
                style={{ background: '#d4b896', color: '#080808' }}
              >
                Agendar Sessão
              </a>
            </div>
          </div>
        </section>

        {/* ── FOOTER / CONTATO ─────────────────────────────────────────── */}
        <footer
          id="contato"
          className="py-16 px-6"
          style={{ background: '#080808', borderTop: '1px solid #1e1e1e' }}
        >
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-14">
              {/* Brand */}
              <div>
                <p
                  className="font-[family-name:var(--font-display)] text-xl tracking-widest uppercase mb-4"
                  style={{ color: '#f0f0f0' }}
                >
                  xgabilu<span style={{ color: '#d4b896' }}>.ink</span>
                </p>
                <p
                  className="text-sm leading-relaxed"
                  style={{
                    color: '#5a5a5a',
                    fontFamily: 'var(--font-body)',
                  }}
                >
                  Tatuagens autorais com técnica refinada,
                  <br />
                  cuidado com a saúde e atendimento exclusivo.
                </p>
              </div>

              {/* Location */}
              <div>
                <p
                  className="text-xs tracking-[0.3em] uppercase mb-4"
                  style={{ color: '#d4b896' }}
                >
                  Localização
                </p>
                <p className="text-sm mb-1" style={{ color: '#f0f0f0' }}>
                  ZL, SP
                </p>
                <p className="text-sm mb-3" style={{ color: '#5a5a5a' }}>
                  Estúdio Privado
                </p>
                <span
                  className="text-xs tracking-wide px-3 py-1.5 inline-block"
                  style={{ border: '1px solid #1e1e1e', color: '#5a5a5a' }}
                >
                  Atendimento sob agendamento
                </span>
              </div>

              {/* Social */}
              <div>
                <p
                  className="text-xs tracking-[0.3em] uppercase mb-4"
                  style={{ color: '#d4b896' }}
                >
                  Redes Sociais
                </p>
                <div className="flex flex-col gap-4">
                  <a
                    href={IG}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm transition-colors hover:text-[#f0f0f0]"
                    style={{ color: '#5a5a5a' }}
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden
                    >
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                    @xgabilu.ink
                  </a>
                  <a
                    href={WA}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm transition-colors hover:text-[#f0f0f0]"
                    style={{ color: '#5a5a5a' }}
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>

            <div
              className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8"
              style={{ borderTop: '1px solid #1e1e1e' }}
            >
              <p
                className="text-xs tracking-widest"
                style={{ color: '#3a3a3a', fontFamily: 'var(--font-body)' }}
              >
                © 2026 xgabilu.ink · Gabriel Paulino · ZL, SP
              </p>
              <p className="text-xs tracking-widest" style={{ color: '#3a3a3a' }}>
                Todos os direitos reservados
              </p>
            </div>
          </div>
        </footer>
      </main>
    </>
  )
}
