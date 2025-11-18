import React from 'react';

const projects = [
  {
    title: 'E-commerce de Moda',
    description: 'Plataforma completa de vendas online com painel administrativo, integração de pagamentos e design responsivo.',
    imageUrl: 'https://images.unsplash.com/photo-1522199755839-a2bacb67c546?q=80&w=500&h=400&auto=format&fit=crop',
    tags: ['React', 'Node.js', 'PostgreSQL']
  },
  {
    title: 'Sistema de Agendamentos',
    description: 'Solução para clínicas e profissionais autônomos gerenciarem seus horários e clientes de forma eficiente.',
    imageUrl: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?q=80&w=500&h=400&auto=format&fit=crop',
    tags: ['Next.js', 'TypeScript', 'Firebase']
  },
  {
    title: 'Landing Page para Startup',
    description: 'Página de captura de leads com alto poder de conversão, otimizada para performance e SEO.',
    imageUrl: 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?q=80&w=500&h=400&auto=format&fit=crop',
    tags: ['HTML5', 'Tailwind CSS', 'JavaScript']
  }
];


const ProjectCard: React.FC<typeof projects[0]> = ({ title, description, imageUrl, tags }) => {
  return (
    <div className="group relative overflow-hidden rounded-lg shadow-lg bg-slate-900 border border-slate-800 transform transition-transform duration-300 hover:-translate-y-2">
      <img src={imageUrl} alt={title} className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105" />
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
        <p className="text-gray-400 mb-4">{description}</p>
        <div className="flex flex-wrap gap-2">
          {tags.map(tag => (
            <span key={tag} className="px-2 py-1 text-xs font-semibold text-purple-300 bg-purple-900/60 rounded-full">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Construa seu portfólio com projetos de mercado
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-400">
            Exemplos de soluções que posso desenvolver para o seu negócio.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map(project => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;