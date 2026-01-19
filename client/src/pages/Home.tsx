import { Button } from "@/components/ui/button";
import { Mail, Phone, Instagram, ExternalLink } from "lucide-react";
import { useState } from "react";

/**
 * Design Philosophy: Minimalismo Corporativo Agro
 * - Paleta: Vermelho (#DC2626), Preto (#1F2937), Branco (#FFFFFF)
 * - Tipografia: Poppins (títulos), Inter (corpo)
 * - Layout: Vertical linear com cartão central e links empilhados
 * - Interações: Hover effects sutis com elevação e mudança de cor
 */

export default function Home() {
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  const links = [
    {
      id: "whatsapp",
      icon: Phone,
      label: "WhatsApp",
      description: "Fale comigo no WhatsApp",
      href: "https://api.whatsapp.com/send?phone=556192844746&text=Ol%C3%A1!%20Sou%20Luana%20Chaves,%20Consultora%20de%20Vendas%20Agro.%20Como%20posso%20ajudar%20como%20seu%20neg%C3%B3cio%20hoje?%20Se%20preferir,%20j%C3%A1%20deixe%20sua%20d%C3%BAvida%20ou%20pedido%20que%20te%20respondo%20em%20instantes",
      color: "hover:bg-green-50",
      borderColor: "hover:border-green-400",
    },
    {
      id: "instagram",
      icon: Instagram,
      label: "Instagram",
      description: "@sofiltrosbsb",
      href: "https://instagram.com/sofiltrosbsb",
      color: "hover:bg-pink-50",
      borderColor: "hover:border-pink-400",
    },
    {
      id: "email",
      icon: Mail,
      label: "E-mail",
      description: "luannachaves06@gruposofiltros.com.br",
      href: "mailto:luannachaves06@gruposofiltros.com.br",
      color: "hover:bg-blue-50",
      borderColor: "hover:border-blue-400",
    },
    {
      id: "sofiltros",
      icon: ExternalLink,
      label: "Conheça a Só Filtros",
      description: "Visite nosso site oficial",
      href: "http://sofiltros.com.br/",
      color: "hover:bg-red-50",
      borderColor: "hover:border-red-400",
    },
  ];

  const partners = [
    { name: "MotorFix", src: "/images/motorfix.png" },
    { name: "AgroFix", src: "/images/agrofix.png" },
    { name: "Gulf", src: "/images/gulf.png" },
    { name: "Militec", src: "/images/militec.png" },
    { name: "Tecfil", src: "/images/tecfil.png" },
    { name: "Mann Filter", src: "/images/mann-filter.png" },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Background com imagem */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-5"
        style={{
          backgroundImage: "url('/images/banner_agro.jpg')",
        }}
      />

      {/* Conteúdo Principal */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-12">
        <div className="w-full max-w-md">
          {/* Logo da marca */}
          <div className="flex justify-center mb-8">
            <img
              src="/images/logo_luana.png"
              alt="Luana Chaves - Consultora Agro"
              className="h-24 w-24 object-contain"
            />
          </div>

          {/* Informações principais */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Luana Chaves
            </h1>
            <p className="subtitle text-lg text-red-600 mb-4">
              Consultora de Vendas Agro
            </p>
            <div className="w-16 h-1 bg-red-600 mx-auto mb-4" />
            <p className="text-gray-600 text-sm">
              Especialista em soluções de filtros e lubrificantes para o agronegócio
            </p>
          </div>

          {/* Cartão de contato rápido */}
          <div className="bg-gray-50 rounded-lg p-6 mb-8 border-l-4 border-red-600">
            <p className="text-sm text-gray-600 mb-3">
              <span className="font-semibold text-gray-900">Empresa:</span> Só Filtros
            </p>
            <p className="text-sm text-gray-600 mb-3">
              <span className="font-semibold text-gray-900">Telefone:</span>{" "}
              <a
                href="tel:+5561992844746"
                className="text-red-600 hover:text-red-700 font-medium"
              >
                +55 (61) 99284-4746
              </a>
            </p>
            <p className="text-sm text-gray-600">
              <span className="font-semibold text-gray-900">Localização:</span> Brasília - DF
            </p>
          </div>

          {/* Links principais */}
          <div className="space-y-3 mb-8">
            {links.map((link) => {
              const Icon = link.icon;
              const isHovered = hoveredLink === link.id;

              return (
                <a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setHoveredLink(link.id)}
                  onMouseLeave={() => setHoveredLink(null)}
                  className={`
                    flex items-center gap-4 p-4 rounded-lg border-2 border-gray-200
                    transition-all duration-300 ease-out
                    ${isHovered ? `${link.color} ${link.borderColor} shadow-lg translate-y-[-2px]` : "bg-white"}
                  `}
                >
                  <div className="flex-shrink-0">
                    <Icon
                      className={`w-6 h-6 transition-colors duration-300 ${
                        isHovered ? "text-red-600" : "text-gray-600"
                      }`}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900 text-sm">
                      {link.label}
                    </p>
                    <p className="text-xs text-gray-500 truncate">
                      {link.description}
                    </p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-gray-400 flex-shrink-0" />
                </a>
              );
            })}
          </div>

          {/* Divisor */}
          <div className="flex items-center gap-4 my-8">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-xs text-gray-500 uppercase font-semibold">
              Parceiros
            </span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          {/* Logos dos parceiros */}
          <div className="grid grid-cols-3 gap-3 mb-8">
            {partners.map((partner) => (
              <div
                key={partner.name}
                className="flex items-center justify-center p-3 bg-gray-50 rounded-lg border border-gray-200 hover:border-red-600 transition-colors"
              >
                <img
                  src={partner.src}
                  alt={partner.name}
                  className="h-8 object-contain"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
              </div>
            ))}
          </div>

          {/* Rodapé */}
          <div className="text-center py-6 border-t border-gray-200">
            <p className="text-xs text-gray-500 mb-2">
              © 2026 Luana Chaves - Consultora Agro
            </p>
            <p className="text-xs text-gray-400">
              Desenvolvido por Salas Tech Solutions
            </p>
          </div>
        </div>
      </div>

      {/* Animações */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        div:has(> h1) {
          animation: slideInDown 0.6s ease-out;
        }

        a[href^="https://wa.me"],
        a[href^="https://instagram"],
        a[href^="mailto"],
        a[href^="http://sofiltros"] {
          animation: fadeIn 0.5s ease-out;
          animation-fill-mode: both;
        }

        a[href^="https://wa.me"] {
          animation-delay: 0.1s;
        }

        a[href^="https://instagram"] {
          animation-delay: 0.2s;
        }

        a[href^="mailto"] {
          animation-delay: 0.3s;
        }

        a[href^="http://sofiltros"] {
          animation-delay: 0.4s;
        }
      `}</style>
    </div>
  );
}
