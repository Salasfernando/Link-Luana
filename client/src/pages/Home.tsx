import {
  Droplets,
  Filter,
  Instagram,
  Lightbulb,
  Mail,
  MapPin,
  Phone,
  UserPlus,
  Wrench,
  ExternalLink,
  ChevronRight,
  Clock,
  Navigation,
  Car,
} from "lucide-react";

/**
 * Página de links — Luana Chaves, Consultora de Vendas Agro (Só Filtros)
 * Ideia: um "cartão de visita de balcão de peças". O cliente do campo chega
 * pelo celular, quer falar rápido e pedir orçamento. Por isso:
 * - Capa com a foto da lavoura (de ponta a ponta, sem cortar no meio)
 * - Um botão principal: pedir orçamento no WhatsApp
 * - Atalhos: ligar, e-mail, Instagram e salvar contato na agenda
 * - Linhas de produto com as marcas, cada uma abre o WhatsApp já com a mensagem certa
 * - Dica para agilizar o orçamento (modelo da máquina / foto do filtro)
 */

const PHONE = "5561992844746";
const PHONE_LABEL = "(61) 99284-4746";
const EMAIL = "luannachaves06@gruposofiltros.com.br";
const INSTAGRAM = "sofiltrosbsb";
const SITE = "https://sofiltros.com.br/";

// Endereço da loja (usado no mapa e nos botões de rota)
const ADDRESS_LINE = "Rua 10 B, Marginal Estrutural · St. Hab. Vicente Pires";
const ADDRESS_CITY = "Brasília - DF · CEP 72001-835";
const LAT = -15.7910355;
const LNG = -48.0218188;
const MAP_LINK = "https://maps.app.goo.gl/xpSRYSyBtnTjtE7m9";
const MAP_EMBED = `https://www.google.com/maps?q=${encodeURIComponent("Só Filtros, Rua 10 B Marginal Estrutural, Vicente Pires, Brasília - DF")}&ll=${LAT},${LNG}&z=16&output=embed`;
const UBER_ADDRESS = encodeURIComponent("Só Filtros, Rua 10 B Marginal Estrutural, Vicente Pires, Brasília - DF");
const routes = [
  { label: "Google Maps", href: MAP_LINK, className: "bg-white text-gray-900 ring-1 ring-gray-200 hover:ring-gray-300" },
  { label: "Waze", href: `https://waze.com/ul?ll=${LAT},${LNG}&navigate=yes`, className: "bg-[#33CCFF] text-gray-900 hover:bg-[#1fbdf0]" },
  { label: "Uber", href: `https://m.uber.com/ul/?action=setPickup&pickup=my_location&dropoff[latitude]=${LAT}&dropoff[longitude]=${LNG}&dropoff[nickname]=S%C3%B3%20Filtros&dropoff[formatted_address]=${UBER_ADDRESS}`, className: "bg-black text-white hover:bg-gray-800" },
];

// Horário de atendimento (horário de Brasília)
const HOURS = [
  { days: "Segunda a sexta", time: "08h às 18h" },
  { days: "Sábado", time: "08h às 12h" },
  { days: "Domingo", time: "Fechado" },
];

function isOpenNow(): boolean {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Sao_Paulo",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const day = get("weekday");
  const mins = Number(get("hour")) * 60 + Number(get("minute"));
  if (day === "Sun") return false;
  if (day === "Sat") return mins >= 8 * 60 && mins < 12 * 60;
  return mins >= 8 * 60 && mins < 18 * 60;
}

const wa = (text: string) =>
  `https://api.whatsapp.com/send?phone=${PHONE}&text=${encodeURIComponent(text)}`;

const WA_DEFAULT = wa(
  "Olá, Luana! Vim pelo seu link e gostaria de um orçamento.",
);

const productLines = [
  {
    id: "filtros",
    icon: Filter,
    title: "Filtros",
    text: "Óleo, ar, combustível e hidráulico para tratores, colheitadeiras, pulverizadores e caminhões.",
    brands: [
      { name: "Tecfil", src: "/images/tecfil.png" },
      { name: "Mann Filter", src: "/images/mann-filter.png" },
    ],
    message:
      "Olá, Luana! Preciso de orçamento de FILTROS. Máquina/modelo: ",
  },
  {
    id: "lubrificantes",
    icon: Droplets,
    title: "Lubrificantes",
    text: "Óleos para motor, transmissão e sistema hidráulico da frota e do maquinário.",
    brands: [
      { name: "Gulf", src: "/images/gulf.png" },
      { name: "MotorFix", src: "/images/motorfix.png" },
    ],
    message:
      "Olá, Luana! Preciso de orçamento de LUBRIFICANTES. Aplicação/quantidade: ",
  },
  {
    id: "aditivos",
    icon: Wrench,
    title: "Aditivos e tratamento",
    text: "Condicionadores de metais e aditivos para proteger o motor e reduzir o desgaste.",
    brands: [
      { name: "Militec", src: "/images/militec.png" },
      { name: "MotorFix", src: "/images/motorfix.png" },
      { name: "AgroFix", src: "/images/agrofix.png" },
    ],
    message:
      "Olá, Luana! Quero saber mais sobre ADITIVOS e tratamento de motor. ",
  },
];

function saveContact() {
  const vcard = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "N:Chaves;Luana;;;",
    "FN:Luana Chaves",
    "ORG:Só Filtros",
    "TITLE:Consultora de Vendas Agro",
    `TEL;TYPE=CELL:+${PHONE}`,
    `EMAIL;TYPE=WORK:${EMAIL}`,
    `URL:${SITE}`,
    "ADR;TYPE=WORK:;;Rua 10 B Marginal Estrutural - St. Hab. Vicente Pires;Brasília;DF;72001-835;Brasil",
    "END:VCARD",
  ].join("\r\n");
  const blob = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "Luana-Chaves-So-Filtros.vcf";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.04 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.2 4.24-9.44 9.45-9.44 2.52 0 4.89.99 6.67 2.77a9.37 9.37 0 0 1 2.76 6.68c0 5.21-4.24 9.44-9.44 9.44zm8.04-17.48A11.3 11.3 0 0 0 12.04.69C5.77.69.67 5.79.67 12.06c0 2 .52 3.96 1.52 5.68L.57 23.69l6.08-1.6a11.33 11.33 0 0 0 5.39 1.37h.01c6.26 0 11.36-5.1 11.37-11.37 0-3.04-1.18-5.89-3.34-8.04z" />
    </svg>
  );
}

export default function Home() {
  const open = isOpenNow();
  const quick = [
    { label: "Ligar", icon: Phone, href: `tel:+${PHONE}` },
    { label: "E-mail", icon: Mail, href: `mailto:${EMAIL}` },
    { label: "Instagram", icon: Instagram, href: `https://instagram.com/${INSTAGRAM}`, external: true },
  ];

  return (
    <div className="min-h-screen bg-stone-100 text-gray-900">
      {/* Capa */}
      <header className="relative h-72 overflow-hidden sm:h-96">
        <img
          src="/images/capa_agro.jpg"
          alt="Colheitadeira trabalhando na lavoura ao pôr do sol"
          fetchPriority="high"
          className="lp-cover absolute inset-0 h-full w-full object-cover object-[62%_55%] sm:object-[50%_42%]"
        />
        {/* leve escurecida só no topo, para os selos ficarem legíveis */}
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/50 to-transparent" />
        {/* a foto se dissolve no fundo da página, sem corte seco */}
        <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-b from-transparent via-stone-100/60 to-stone-100" />
        <div className="relative mx-auto flex h-full max-w-md items-start justify-between px-5 pt-5 text-white">
          <span className="rounded-full bg-black/25 px-3 py-1 text-xs font-medium backdrop-blur">
            Só Filtros · Agro
          </span>
          <span className="flex items-center gap-1 rounded-full bg-black/25 px-3 py-1 text-xs font-medium backdrop-blur">
            <MapPin className="h-3.5 w-3.5" /> Brasília - DF
          </span>
        </div>
      </header>

      <main className="relative mx-auto -mt-24 max-w-md px-4 pb-28">
        {/* Cartão de apresentação */}
        <section className="lp-in rounded-3xl bg-white px-6 pb-6 pt-5 text-center shadow-xl shadow-black/5">
          <div className="mx-auto -mt-20 mb-3 h-32 w-32 rounded-full bg-gradient-to-br from-red-500 to-red-700 p-1 shadow-xl shadow-red-900/20">
            <img
              src="/images/luana_foto_feijao.jpg"
              alt="Foto de Luana Chaves na lavoura de feijão"
              className="h-full w-full rounded-full border-4 border-white object-cover"
            />
          </div>
          <h1 className="text-3xl leading-tight text-gray-900">Luana Chaves</h1>
          <p className="subtitle mt-1 text-red-600">Consultora de Vendas Agro</p>
          <p className="mx-auto mt-3 max-w-xs text-sm text-gray-600">
            Filtros, lubrificantes e aditivos para manter sua máquina
            trabalhando no campo, com atendimento direto comigo.
          </p>

          {/* CTA principal */}
          <a
            href={WA_DEFAULT}
            target="_blank"
            rel="noopener noreferrer"
            data-umami-event="whatsapp-orcamento"
            className="mt-5 flex w-full items-center justify-center gap-3 rounded-2xl bg-[#25D366] px-5 py-4 text-base font-semibold text-white shadow-lg shadow-green-600/25 transition hover:-translate-y-0.5 hover:bg-[#1ebe5a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600"
          >
            <WhatsAppIcon className="h-6 w-6" />
            Orçamento no WhatsApp
          </a>
          <p className="mt-2 flex items-center justify-center gap-1 text-xs text-gray-600">
            <Phone className="h-3.5 w-3.5" /> {PHONE_LABEL}
          </p>
          <p className="mt-1.5 text-xs text-gray-600">
            <span className="inline-flex items-center gap-1.5 font-semibold text-gray-800">
              <span
                className={`h-2 w-2 rounded-full ${open ? "bg-green-500" : "bg-gray-400"}`}
                aria-hidden="true"
              />
              {open ? "Atendendo agora" : "Fora do horário"}
            </span>
            <span className="whitespace-nowrap"> · Seg a sex 8h–18h</span>
            <span className="whitespace-nowrap"> · Sáb 8h–12h</span>
          </p>

          {/* Atalhos */}
          <div className="mt-5 grid grid-cols-4 gap-2">
            {quick.map(({ label, icon: Icon, href, external }) => (
              <a
                key={label}
                href={href}
                data-umami-event={`atalho-${label.toLowerCase()}`}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex flex-col items-center gap-1.5 rounded-2xl py-2 text-xs font-medium text-gray-700 transition hover:bg-red-50"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-800 transition group-hover:bg-red-600 group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </span>
                {label}
              </a>
            ))}
            <button
              type="button"
              onClick={saveContact}
              data-umami-event="atalho-salvar-contato"
              className="group flex flex-col items-center gap-1.5 rounded-2xl py-2 text-xs font-medium text-gray-700 transition hover:bg-red-50"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-800 transition group-hover:bg-red-600 group-hover:text-white">
                <UserPlus className="h-5 w-5" />
              </span>
              Salvar
            </button>
          </div>
        </section>

        {/* Linhas de produto */}
        <section className="mt-8">
          <h2 className="px-1 text-lg text-gray-900">O que você precisa?</h2>
          <p className="px-1 text-sm text-gray-600">
            Toque numa linha e me mande o pedido já pronto.
          </p>
          <div className="mt-4 space-y-3">
            {productLines.map((line, i) => {
              const Icon = line.icon;
              return (
                <a
                  key={line.id}
                  href={wa(line.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-umami-event={`linha-${line.id}`}
                  style={{ animationDelay: `${0.1 + i * 0.08}s` }}
                  className="lp-in group flex gap-4 rounded-2xl border border-gray-200 bg-white p-4 transition hover:-translate-y-0.5 hover:border-red-300 hover:shadow-lg"
                >
                  <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-red-600 text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-gray-900">{line.title}</span>
                      <ChevronRight className="h-5 w-5 flex-none text-gray-400 transition group-hover:translate-x-0.5 group-hover:text-red-600" />
                    </span>
                    <span className="mt-0.5 block text-sm text-gray-600">{line.text}</span>
                    <span className="mt-3 flex flex-wrap items-center gap-2">
                      {line.brands.map((b) => (
                        <img
                          key={b.name}
                          src={b.src}
                          alt={b.name}
                          title={b.name}
                          loading="lazy"
                          width={44}
                          height={44}
                          className="h-11 w-11 rounded-lg object-cover ring-1 ring-gray-200"
                        />
                      ))}
                    </span>
                  </span>
                </a>
              );
            })}
          </div>
        </section>

        {/* Dica */}
        <section className="mt-6 flex gap-3 rounded-2xl bg-amber-50 p-4 text-sm text-amber-900 ring-1 ring-amber-200">
          <Lightbulb className="mt-0.5 h-5 w-5 flex-none text-amber-600" />
          <p>
            <strong>Para agilizar o orçamento:</strong> mande a marca e o modelo
            da máquina, o código da peça ou uma foto do filtro antigo.
          </p>
        </section>

        {/* Onde estamos */}
        <section className="mt-8">
          <h2 className="px-1 text-lg text-gray-900">Onde estamos</h2>
          <div className="mt-3 overflow-hidden rounded-2xl border border-gray-200 bg-white">
            <iframe
              title="Mapa da loja Só Filtros"
              src={MAP_EMBED}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-56 w-full border-0"
            />
            <div className="p-4">
              <p className="flex items-start gap-2 text-sm text-gray-700">
                <MapPin className="mt-0.5 h-4 w-4 flex-none text-red-600" />
                <span>
                  <strong className="block text-gray-900">Só Filtros</strong>
                  {ADDRESS_LINE}
                  <br />
                  {ADDRESS_CITY}
                </span>
              </p>
              <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-gray-600">
                Como chegar
              </p>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {routes.map((r) => (
                  <a
                    key={r.label}
                    href={r.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-umami-event={`rota-${r.label.toLowerCase().replace(/\s+/g, "-")}`}
                    className={`flex flex-col items-center justify-center gap-1 rounded-xl px-2 py-2.5 text-sm font-semibold transition ${r.className}`}
                  >
                    {r.label === "Uber" ? <Car className="h-4 w-4" /> : <Navigation className="h-4 w-4" />}
                    {r.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Horário */}
          <div className="mt-3 rounded-2xl border border-gray-200 bg-white p-4">
            <p className="flex items-center gap-2 font-semibold text-gray-900">
              <Clock className="h-4 w-4 text-red-600" /> Horário de atendimento
              <span
                className={`ml-auto rounded-full px-2 py-0.5 text-xs font-semibold ${open ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-700"}`}
              >
                {open ? "Aberto agora" : "Fechado agora"}
              </span>
            </p>
            <dl className="mt-3 space-y-1.5 text-sm">
              {HOURS.map((h) => (
                <div key={h.days} className="flex justify-between gap-4">
                  <dt className="text-gray-600">{h.days}</dt>
                  <dd className="font-medium text-gray-900">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Mais */}
        <section className="mt-8 space-y-3">
          <a
            href={`https://instagram.com/${INSTAGRAM}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-4 transition hover:border-pink-300 hover:shadow-md"
          >
            <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 via-pink-500 to-purple-600 text-white">
              <Instagram className="h-5 w-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-semibold">Instagram</span>
              <span className="block truncate text-sm text-gray-600">@{INSTAGRAM} · novidades e promoções</span>
            </span>
            <ExternalLink className="h-4 w-4 flex-none text-gray-400" />
          </a>
          <a
            href={SITE}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-4 transition hover:border-red-300 hover:shadow-md"
          >
            <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-gray-900 text-white">
              <ExternalLink className="h-5 w-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-semibold">Conheça a Só Filtros</span>
              <span className="block truncate text-sm text-gray-600">Site oficial da empresa</span>
            </span>
            <ChevronRight className="h-5 w-5 flex-none text-gray-400" />
          </a>
        </section>

        {/* Rodapé */}
        <footer className="mt-10 text-center text-xs text-gray-600">
          <img
            src="/images/logo_luana_chaves_256.jpg"
            alt="Logo Luana Chaves"
            loading="lazy"
            width={96}
            height={96}
            className="mx-auto mb-3 h-24 w-24 rounded-2xl object-cover shadow-sm ring-1 ring-gray-200"
          />
          <p>© {new Date().getFullYear()} Luana Chaves · Consultora de Vendas Agro · Só Filtros</p>
          <p className="mt-1 font-medium text-gray-600">Desenvolvido por Salas Tech</p>
        </footer>
      </main>

      {/* Botão flutuante do WhatsApp */}
      <a
        href={WA_DEFAULT}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp"
        data-umami-event="whatsapp-flutuante"
        className="fixed bottom-5 right-5 z-20 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-green-700/30 transition hover:scale-105"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>

      <style>{`
        @keyframes lpIn { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
        .lp-in { animation: lpIn .5s ease-out both; }
        @keyframes lpZoom { from { transform: scale(1.08); } to { transform: scale(1); } }
        .lp-cover { animation: lpZoom 1.6s ease-out both; }
        @media (prefers-reduced-motion: reduce) { .lp-in, .lp-cover { animation: none; } }
      `}</style>
    </div>
  );
}
