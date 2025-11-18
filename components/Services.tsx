"use client";
import React from "react";
import {
  CodeBracketIcon,
  LayoutIcon,
  RocketIcon,
  UserGroupIcon,
} from "./Icons";
import Box from "./SlideIn";

interface ServiceItemProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  imageUrl: string;
  reverse?: boolean;
}

const ServiceItem: React.FC<ServiceItemProps> = ({
  icon,
  title,
  description,
  imageUrl,
  reverse = false,
}) => {
  const direction = reverse ? "md:flex-row-reverse" : "md:flex-row";
  return (
    <div
      className={`flex flex-col ${direction} items-center gap-8 md:gap-12 lg:gap-16`}
    >
      <div className="md:w-1/2">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 bg-purple-900/50 text-purple-400 rounded-lg flex items-center justify-center">
            {icon}
          </div>
          <h3 className="text-2xl font-bold text-white">{title}</h3>
        </div>
        <p className="text-gray-300 leading-relaxed">{description}</p>
      </div>
      <div className="md:w-1/2 w-full">
        <div className="rounded-lg overflow-hidden shadow-2xl shadow-slate-900 border border-slate-800">
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-auto object-cover aspect-video"
          />
        </div>
      </div>
    </div>
  );
};

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 sm:py-24 bg-slate-950/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            O jeito Robert Luiz para ganhar destaque mais rápido no mercado.
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-400">
            Soluções completas para levar sua presença online para o próximo
            nível.
          </p>
        </div>

        <div className="space-y-20">
          <Box delay={0.1} from="left">
            <ServiceItem
              icon={<LayoutIcon />}
              title="Websites Sob Medida"
              description="Desenvolvo projetos inovadores e crio soluções em conjunto com especialistas do mercado. Aplico todos os conceitos e tecnologias aprendidas, criando um grande diferencial para os seus processos seletivos."
              imageUrl="https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=800&h=450&auto=format&fit=crop"
            />
          </Box>
          <Box delay={0.2} from="right">
            <ServiceItem
              icon={<CodeBracketIcon />}
              title="Sistemas Web e APIs"
              description="Potencializamos o seu talento e aprimoramos as suas habilidades de pensamento computacional e resolução de problemas. Acelere seu aprendizado com a prática de codificação em nossa plataforma personalizada e exclusiva."
              imageUrl="https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?q=80&w=800&h=450&auto=format&fit=crop"
              reverse={true}
            />
          </Box>
          <Box delay={0.3} from="left">
            <ServiceItem
              icon={<RocketIcon />}
              title="Performance e SEO"
              description="Nossos cursos e programas de formação são criados em corpo técnico com alguns dos profissionais mais inovadores do mundo, aplicando uma metodologia para que você domine as tecnologias utilizadas no mercado e também mergulhe em novos e desafiadores conceitos que impactarão o futuro dos negócios digitais."
              imageUrl="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&h=450&auto=format&fit=crop"
            />
          </Box>
          <Box delay={0.4} from="right">
            <ServiceItem
              icon={<UserGroupIcon />}
              title="Consultoria e Estratégia"
              description="Todas os dias dezenas de empresas acessam a nossa plataforma em busca dos talentos mais criativos, dinâmicos e colaborativos, além do conhecimento técnico. A nossa missão é te preparar para que você conecte-se com as melhores oportunidades."
              imageUrl="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&h=450&auto=format&fit=crop"
              reverse={true}
            />
          </Box>
        </div>
      </div>
    </section>
  );
};

export default Services;
