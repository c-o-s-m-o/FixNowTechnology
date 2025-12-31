"use client";
import React, { useState, useEffect } from "react";
import {
  Wrench,
  ShieldCheck,
  Cpu,
  MapPin,
  Phone,
  Menu,
  X,
  CheckCircle2,
  ArrowRight,
  Instagram,
  Mail,
  Building2,
  Users,
  Target,
  Rocket,
  Lightbulb,
  Zap,
  PlayCircle,
  Briefcase,
  ShoppingBag,
  HandHeart,
  TrendingUp,
  FileText,
  Landmark,
  GraduationCap,
  Camera,
  Play,
} from "lucide-react";

// --- ÍCONES PERSONALIZADOS ---
const DroneIcon = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <rect x="9" y="9" width="6" height="6" rx="1" />
    <path d="M9 9L5 5" />
    <path d="M15 9l4-4" />
    <path d="M9 15l-4 4" />
    <path d="M15 15l4 4" />
    <circle cx="4" cy="4" r="2" />
    <circle cx="20" cy="4" r="2" />
    <circle cx="4" cy="20" r="2" />
    <circle cx="20" cy="20" r="2" />
  </svg>
);

export default function FixNowLandingPage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Controle de Modais (Subpáginas)
  // 'governo', 'investidores', 'historia', 'cursos'
  const [activeModal, setActiveModal] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Bloquear scroll quando modal está aberto
  useEffect(() => {
    if (activeModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [activeModal]);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    setActiveModal(null);
    const element = document.getElementById(id);
    if (element) {
      setTimeout(() => {
        element.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  };

  // --- COMPONENTE DE MODAL ---
  const Modal = ({ title, onClose, children, theme = "blue" }: any) => (
    <div className="fixed inset-0 z-[100] bg-slate-900/90 backdrop-blur-md flex justify-end animate-in fade-in duration-300">
      <div className="w-full lg:w-2/3 bg-white h-full overflow-y-auto shadow-2xl relative animate-in slide-in-from-right duration-300">
        {/* Header Modal */}
        <div
          className={`sticky top-0 z-50 px-6 lg:px-12 py-6 flex justify-between items-center bg-white/95 backdrop-blur border-b border-slate-100`}
        >
          <div className="flex items-center gap-3">
            <div
              className={`p-2 rounded-lg ${
                theme === "gov"
                  ? "bg-slate-800"
                  : theme === "invest"
                  ? "bg-emerald-600"
                  : theme === "academy"
                  ? "bg-indigo-600"
                  : "bg-blue-600"
              }`}
            >
              {theme === "gov" ? (
                <Landmark className="text-white w-6 h-6" />
              ) : theme === "invest" ? (
                <TrendingUp className="text-white w-6 h-6" />
              ) : theme === "academy" ? (
                <GraduationCap className="text-white w-6 h-6" />
              ) : (
                <DroneIcon className="text-white w-6 h-6" />
              )}
            </div>
            <h2 className="text-lg lg:text-2xl font-black text-slate-900 uppercase tracking-tight leading-none">
              {title}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-full transition-colors"
          >
            <X className="w-8 h-8 text-slate-500" />
          </button>
        </div>

        {/* Content Modal */}
        <div className="p-6 lg:p-12 pb-24">{children}</div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 antialiased overflow-x-hidden">
      {/* ================= MODAIS DE CONTEÚDO PROFUNDO ================= */}

      {/* 1. Modal Governo / Editais (Texto Completo) */}
      {activeModal === "governo" && (
        <Modal
          title="Institucional & Governo"
          onClose={() => setActiveModal(null)}
          theme="gov"
        >
          <div className="prose prose-slate max-w-none prose-headings:font-black prose-a:text-blue-600">
            <div className="bg-slate-50 border-l-4 border-slate-800 p-6 mb-8 rounded-r-xl">
              <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-1">
                Documentação Oficial
              </p>
              <p className="text-lg text-slate-800 font-medium">
                Informações técnicas e institucionais para editais, licitações e
                convênios públicos.
              </p>
            </div>

            <h3>Apresentação Institucional</h3>
            <p>
              A Fix Now Tecnologia é uma empresa brasileira especializada em
              soluções tecnológicas com foco em drones, atuando nas áreas de
              comercialização, manutenção, capacitação técnica, desenvolvimento
              de projetos e suporte especializado. A empresa tem como princípio
              a inovação responsável, a qualificação técnica contínua e o
              compromisso com o desenvolvimento social e tecnológico.
            </p>

            <h3>Histórico e Experiência</h3>
            <p>
              A Fix Now Tecnologia surgiu a partir da sólida trajetória técnica
              e empreendedora de seu fundador, André, profissional com ampla
              experiência no setor de tecnologia. Desde cedo inserido no mercado
              de trabalho, desenvolveu sua atuação em diferentes segmentos até
              consolidar sua expertise na manutenção, venda e suporte de
              equipamentos tecnológicos, especialmente computadores, notebooks e
              dispositivos de alto valor agregado.
            </p>
            <p>
              Ao longo de vários anos, a empresa e seus fundadores atuaram na
              Feira dos Importados, onde adquiriram experiência prática no
              atendimento ao público, diagnóstico técnico, reparo especializado
              e gestão de operações comerciais. Esse histórico consolidou uma
              base técnica consistente e uma visão estratégica orientada à
              eficiência e à solução de problemas reais.
            </p>

            <h3>Especialização no Mercado de Drones</h3>
            <p>
              Com o avanço do mercado de drones no Brasil, a Fix Now Tecnologia
              identificou o potencial estratégico dessa tecnologia para
              aplicações técnicas, profissionais e institucionais. A empresa
              passou a investir de forma contínua em capacitação técnica,
              estudos aplicados, certificações, cursos especializados e
              relacionamento com usuários e fabricantes, com ênfase nas soluções
              da DJI, referência global no setor.
            </p>

            <h3>Capacidade Técnica e Operacional</h3>
            <p>
              A Fix Now Tecnologia possui capacidade técnica para atuar em
              projetos de diferentes níveis de complexidade, oferecendo soluções
              estruturadas, suporte especializado e atendimento conforme as
              necessidades específicas de cada cliente ou instituição. A empresa
              preza por:
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 not-prose my-6">
              {[
                "Qualificação técnica permanente",
                "Atualização constante sobre normas",
                "Atendimento ético e responsável",
                "Foco em segurança operacional",
                "Parcerias institucionais",
              ].map((item, i) => (
                <li
                  key={i}
                  className="flex items-center gap-2 bg-slate-100 p-3 rounded-lg"
                >
                  <CheckCircle2 className="w-4 h-4 text-slate-700" /> {item}
                </li>
              ))}
            </ul>

            <h3>Área de Atuação e Portfólio</h3>
            <p>
              Atuamos com drones da marca DJI, atendendo tanto a linha consumer
              quanto a linha profissional e industrial, incluindo:
            </p>
            <ul>
              <li>Drones da linha DJI Neo, Neo 2, Mini, Mavic.</li>
              <li>Drones profissionais da linha DJI Matrice.</li>
              <li>Desenvolvimento de projetos técnicos personalizados.</li>
              <li>Venda de equipamentos e acessórios.</li>
              <li>Manutenção especializada e suporte técnico.</li>
              <li>Cursos de pilotagem e manutenção de drones.</li>
            </ul>
            <p>
              A empresa é representante da linha DJI Matrice, desenvolvendo
              projetos completos, fornecendo equipamentos e oferecendo suporte
              técnico integral ao cliente, desde a concepção até a operação.
            </p>

            <div className="mt-12 pt-8 border-t border-slate-200">
              <h4 className="text-slate-900 font-bold mb-4">
                Dados Cadastrais
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                <div className="bg-slate-50 p-4 rounded border border-slate-100">
                  <span className="block text-xs font-bold text-slate-500 uppercase">
                    Razão Social
                  </span>
                  FIXNOW EQUIPAMENTOS E SERVIÇOS EM TECNOLOGIA DE DRONES E
                  INFORMÁTICA LTDA
                </div>
                <div className="bg-slate-50 p-4 rounded border border-slate-100">
                  <span className="block text-xs font-bold text-slate-500 uppercase">
                    CNPJ
                  </span>
                  56.114.053/0001-98
                </div>
              </div>
            </div>
          </div>
        </Modal>
      )}

      {/* 2. Modal Investidores / Parceiros (Texto Completo) */}
      {activeModal === "investidores" && (
        <Modal
          title="Investidores & Parcerias"
          onClose={() => setActiveModal(null)}
          theme="invest"
        >
          <div className="prose prose-slate max-w-none prose-headings:font-black">
            <div className="bg-emerald-50 border-l-4 border-emerald-600 p-6 mb-8 rounded-r-xl">
              <p className="text-sm font-bold text-emerald-600 uppercase tracking-widest mb-1">
                Visão de Crescimento
              </p>
              <p className="text-lg text-emerald-950 font-medium">
                Apresentação para investidores e parceiros estratégicos: escala,
                mercado e impacto.
              </p>
            </div>

            <h3>Quem Somos</h3>
            <p>
              A Fix Now Tecnologia é uma empresa especializada em soluções com
              drones, posicionada em um dos mercados de maior crescimento no
              Brasil e no mundo. Atuamos na comercialização, manutenção
              especializada, capacitação técnica e desenvolvimento de projetos
              com drones, conectando tecnologia de ponta a aplicações reais e de
              alto impacto econômico e social.
            </p>

            <h3>Visão de Mercado</h3>
            <p>
              O mercado de drones evoluiu rapidamente de uma inovação emergente
              para uma infraestrutura estratégica, presente em setores como
              agricultura, engenharia, segurança, marketing, inspeções técnicas,
              mapeamento, logística e serviços públicos. A Fix Now nasceu com
              uma leitura antecipada desse movimento, posicionando-se desde cedo
              como uma empresa preparada para atender demandas técnicas,
              profissionais e institucionais.
            </p>

            <h3>Diferencial Competitivo</h3>
            <p>
              Nosso principal diferencial está na combinação entre profundidade
              técnica e visão prática de mercado. A Fix Now não atua apenas como
              revendedora ou prestadora de serviços, mas como uma parceira
              tecnológica, capaz de entender a operação do cliente e entregar
              soluções completas.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 not-prose my-6">
              <div className="p-4 bg-white shadow-sm border border-slate-100 rounded-xl">
                <h4 className="font-bold text-slate-900 mb-2">
                  Especialização Técnica
                </h4>
                <p className="text-sm text-slate-600">
                  Domínio completo do ecossistema DJI e linha Matrice.
                </p>
              </div>
              <div className="p-4 bg-white shadow-sm border border-slate-100 rounded-xl">
                <h4 className="font-bold text-slate-900 mb-2">
                  Atuação Integrada
                </h4>
                <p className="text-sm text-slate-600">
                  Venda, projeto, manutenção e suporte em um só lugar.
                </p>
              </div>
              <div className="p-4 bg-white shadow-sm border border-slate-100 rounded-xl">
                <h4 className="font-bold text-slate-900 mb-2">
                  Relacionamento Real
                </h4>
                <p className="text-sm text-slate-600">
                  Conexão direta com usuários finais e aplicações de campo.
                </p>
              </div>
              <div className="p-4 bg-white shadow-sm border border-slate-100 rounded-xl">
                <h4 className="font-bold text-slate-900 mb-2">
                  Capacidade Institucional
                </h4>
                <p className="text-sm text-slate-600">
                  Prontidão para atender clientes privados e setor público.
                </p>
              </div>
            </div>

            <h3>Modelo de Crescimento e Escala</h3>
            <p>
              A estratégia de crescimento da Fix Now está baseada em três
              pilares principais:
            </p>
            <ol>
              <li>
                <strong>Expansão do portfólio profissional:</strong> Foco em
                drones industriais e projetos de maior valor agregado.
              </li>
              <li>
                <strong>Capacitação e formação:</strong> Por meio de cursos
                técnicos e programas educacionais.
              </li>
              <li>
                <strong>Parcerias estratégicas:</strong> Com empresas,
                integradores, instituições e setor público.
              </li>
            </ol>

            <h3>Impacto Social como Vetor Estratégico</h3>
            <p>
              A Fix Now entende que impacto social e crescimento econômico não
              são opostos, mas complementares. A empresa está estruturando
              projetos educacionais e parcerias institucionais para formação de
              jovens em tecnologia de drones, inclusive em regiões com menor
              acesso, como áreas rurais e remotas. Essas iniciativas fortalecem
              o ecossistema, formam mão de obra qualificada e ampliam o alcance
              da tecnologia.
            </p>

            <h3>Oportunidade de Parceria</h3>
            <p>
              A Fix Now Tecnologia busca investidores e parceiros estratégicos
              que compartilhem da visão de crescimento, inovação e impacto. As
              oportunidades incluem:
            </p>
            <ul>
              <li>Expansão territorial e operacional.</li>
              <li>Desenvolvimento de novos produtos e serviços.</li>
              <li>Projetos conjuntos em setores estratégicos.</li>
              <li>Programas educacionais e sociais escaláveis.</li>
            </ul>

            <div className="mt-8 bg-emerald-900 text-white p-8 rounded-2xl text-center">
              <h4 className="text-xl font-bold mb-4">
                Vamos construir o futuro juntos?
              </h4>
              <button
                onClick={() =>
                  window.open("https://wa.me/5561985404349", "_blank")
                }
                className="bg-white text-emerald-900 px-8 py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-emerald-100 transition-colors shadow-lg"
              >
                Falar com Diretoria
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* 3. Modal Quem Somos (Texto Completo - História) */}
      {activeModal === "historia" && (
        <Modal
          title="Nossa Jornada"
          onClose={() => setActiveModal(null)}
          theme="blue"
        >
          <div className="space-y-8">
            {/* Hero do Modal */}
            <div className="relative rounded-2xl overflow-hidden h-64 md:h-96 mb-8 shadow-xl">
              <img
                src="https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1260"
                className="w-full h-full object-cover"
                alt="Equipe Fix Now"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent flex items-end p-8">
                <h3 className="text-3xl lg:text-4xl font-black text-white">
                  Paixão, Resiliência e Tecnologia
                </h3>
              </div>
            </div>

            <div className="prose prose-lg prose-slate max-w-none prose-p:leading-relaxed text-justify">
              <p className="lead font-medium text-slate-900">
                A Fix Now Tecnologia nasceu da convergência entre paixão,
                resiliência e visão de futuro. Mais do que uma empresa, somos o
                resultado de uma trajetória construída com curiosidade, trabalho
                árduo e compromisso com a transformação por meio da tecnologia.
              </p>

              <h4 className="text-blue-600 font-bold uppercase tracking-widest text-sm mt-8 mb-4">
                A Origem e a Curiosidade
              </h4>
              <p>
                Desde muito cedo, <strong>André</strong>, fundador da empresa,
                sempre teve curiosidade em entender como as coisas funcionavam —
                desmontando, montando e explorando equipamentos eletrônicos.
                Essa curiosidade se transformou em conhecimento técnico e, mais
                tarde, em profissão. Vindo de uma família simples, André
                ingressou cedo no mercado de trabalho e passou por diversos
                setores até consolidar sua trajetória na área de tecnologia.
              </p>
              <p>
                Sua experiência se fortaleceu na região onde hoje está
                localizada a <strong>Feira dos Importados</strong>, onde, ao
                lado de sua esposa <strong>Juliana</strong>, administrou bancas
                voltadas à manutenção e venda de equipamentos Apple, PCs e
                notebooks, sempre prezando pela qualidade do serviço e pela
                confiança dos clientes. Esse período foi fundamental para o
                desenvolvimento de uma base técnica sólida e uma visão
                estratégica de mercado centrada no cliente.
              </p>

              <h4 className="text-blue-600 font-bold uppercase tracking-widest text-sm mt-8 mb-4">
                A Entrada no Mercado de Drones
              </h4>
              <p>
                Com o avanço da tecnologia, surgiu uma nova oportunidade: o
                mercado de drones. Ainda no início dessa inovação no Brasil, foi
                possível identificar um grande potencial de crescimento e
                aplicação prática em diversas áreas. A partir dessa visão,
                iniciou-se um processo contínuo de estudo e especialização.
              </p>
              <p>
                Rapidamente ficou evidente que os drones deixaram de ser apenas
                uma novidade e passaram a ser ferramentas essenciais para
                diferentes segmentos, como engenharia, marketing digital,
                fotografia, segurança pública e monitoramento. Buscando
                excelência, André realizou cursos, treinamentos técnicos e
                aprofundamento prático, conhecendo de perto a DJI, marca
                referência mundial em drones.
              </p>

              <h4 className="text-blue-600 font-bold uppercase tracking-widest text-sm mt-8 mb-4">
                Fix Now Tecnologia Hoje
              </h4>
              <p>
                Atualmente, a Fix Now Tecnologia atua de forma sólida e
                especializada no mercado de drones profissionais, oferecendo
                soluções completas que incluem venda, manutenção, suporte
                técnico e projetos personalizados. Somos representantes da linha
                DJI Matrice, desenvolvendo projetos, realizando vendas e
                oferecendo suporte técnico completo, acompanhando o cliente
                desde a definição da solução até o pós-venda.
              </p>

              <h4 className="text-blue-600 font-bold uppercase tracking-widest text-sm mt-8 mb-4">
                Compromisso com o Futuro
              </h4>
              <p>
                Além da atuação comercial, acreditamos no poder transformador da
                tecnologia. Por isso, a Fix Now Tecnologia está voltada ao
                desenvolvimento de projetos educacionais e parcerias sociais,
                com o objetivo de incentivar o aprendizado, a capacitação
                técnica e o desenvolvimento de novos jovens nesse universo
                tecnológico, criando oportunidades e fortalecendo o futuro do
                setor, inclusive em regiões remotas do Brasil.
              </p>

              <div className="bg-slate-100 p-8 rounded-2xl mt-12 text-center border border-slate-200">
                <p className="text-xl font-serif italic text-slate-700">
                  "Mais do que vender drones ou realizar manutenções, a Fix Now
                  Tecnologia existe para entregar soluções, confiança e parceria
                  de longo prazo, conectando pessoas, empresas e instituições ao
                  que há de mais avançado na tecnologia de drones."
                </p>
              </div>
            </div>
          </div>
        </Modal>
      )}

      {/* 4. Modal Cursos (Fix Now Academy) */}
      {activeModal === "cursos" && (
        <Modal
          title="Fix Now Academy"
          onClose={() => setActiveModal(null)}
          theme="academy"
        >
          <div className="space-y-8">
            <div className="bg-indigo-600 rounded-2xl p-8 lg:p-12 text-center text-white mb-10">
              <GraduationCap className="w-16 h-16 mx-auto mb-4 text-indigo-200" />
              <h3 className="text-3xl lg:text-4xl font-black mb-4">
                Domine a Tecnologia Aérea
              </h3>
              <p className="text-indigo-100 max-w-2xl mx-auto">
                Cursos práticos e teóricos para quem deseja se profissionalizar
                no mercado de drones. Do básico ao avançado, com certificação
                Fix Now.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Curso 1 */}
              <div className="border border-slate-200 rounded-2xl p-6 hover:shadow-lg transition-all">
                <div className="bg-indigo-50 w-fit px-3 py-1 rounded-full text-indigo-700 text-xs font-bold uppercase tracking-widest mb-4">
                  Iniciante
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-2">
                  Pilotagem Básica & Segurança
                </h4>
                <p className="text-slate-600 text-sm mb-6">
                  Aprenda a operar seu drone com segurança, conheça a legislação
                  vigente (ANAC/DECEA) e realize seus primeiros voos com
                  confiança.
                </p>
                <button
                  onClick={() =>
                    window.open(
                      "https://wa.me/5561985404349?text=Interesse no curso de Pilotagem Basica",
                      "_blank"
                    )
                  }
                  className="w-full py-3 border border-indigo-600 text-indigo-600 font-bold rounded-lg hover:bg-indigo-600 hover:text-white transition-colors"
                >
                  Consultar Próxima Turma
                </button>
              </div>

              {/* Curso 2 */}
              <div className="border border-slate-200 rounded-2xl p-6 hover:shadow-lg transition-all">
                <div className="bg-purple-50 w-fit px-3 py-1 rounded-full text-purple-700 text-xs font-bold uppercase tracking-widest mb-4">
                  Profissional
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-2">
                  Mapeamento & Fotogrametria
                </h4>
                <p className="text-slate-600 text-sm mb-6">
                  Domine o uso de drones para topografia, agricultura e
                  engenharia. Planejamento de missão, captura de dados e
                  processamento.
                </p>
                <button
                  onClick={() =>
                    window.open(
                      "https://wa.me/5561985404349?text=Interesse no curso de Mapeamento",
                      "_blank"
                    )
                  }
                  className="w-full py-3 border border-purple-600 text-purple-600 font-bold rounded-lg hover:bg-purple-600 hover:text-white transition-colors"
                >
                  Ver Ementa
                </button>
              </div>

              {/* Curso 3 */}
              <div className="border border-slate-200 rounded-2xl p-6 hover:shadow-lg transition-all">
                <div className="bg-blue-50 w-fit px-3 py-1 rounded-full text-blue-700 text-xs font-bold uppercase tracking-widest mb-4">
                  Técnico
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-2">
                  Manutenção Preventiva
                </h4>
                <p className="text-slate-600 text-sm mb-6">
                  Conheça a estrutura do seu equipamento, aprenda a identificar
                  falhas, realizar limpezas técnicas e aumentar a vida útil do
                  drone.
                </p>
                <button
                  onClick={() =>
                    window.open(
                      "https://wa.me/5561985404349?text=Interesse no curso de Manutenção",
                      "_blank"
                    )
                  }
                  className="w-full py-3 border border-blue-600 text-blue-600 font-bold rounded-lg hover:bg-blue-600 hover:text-white transition-colors"
                >
                  Lista de Espera
                </button>
              </div>

              {/* Curso 4 */}
              <div className="border border-slate-200 rounded-2xl p-6 hover:shadow-lg transition-all bg-slate-50">
                <div className="bg-slate-200 w-fit px-3 py-1 rounded-full text-slate-700 text-xs font-bold uppercase tracking-widest mb-4">
                  Corporativo
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-2">
                  Treinamento In-Company
                </h4>
                <p className="text-slate-600 text-sm mb-6">
                  Capacitação personalizada para equipes de empresas e órgãos
                  públicos. Treinamento focado na necessidade da sua operação
                  (Segurança, Agro, Inspeção).
                </p>
                <button
                  onClick={() =>
                    window.open(
                      "https://wa.me/5561985404349?text=Interesse em treinamento corporativo",
                      "_blank"
                    )
                  }
                  className="w-full py-3 bg-slate-900 text-white font-bold rounded-lg hover:bg-slate-700 transition-colors"
                >
                  Solicitar Proposta
                </button>
              </div>
            </div>
          </div>
        </Modal>
      )}

      {/* --- HEADER PRINCIPAL --- */}
      <header
        className={`fixed w-full z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg py-2"
            : "bg-transparent py-4 lg:py-5"
        }`}
      >
        <div className="container mx-auto px-4 lg:px-6 flex justify-between items-center">
          {/* Logo Area */}
          <div
            className="flex items-center gap-3 relative z-50 cursor-pointer"
            onClick={() => window.scrollTo(0, 0)}
          >
            <div className="bg-blue-600 p-2 rounded-xl shadow-blue-500/20 shadow-lg">
              <DroneIcon className="w-6 h-6 lg:w-7 lg:h-7 text-white" />
            </div>
            <div>
              <h1
                className={`text-xl lg:text-2xl font-black tracking-tighter leading-none ${
                  isScrolled || isMobileMenuOpen
                    ? "text-slate-900"
                    : "text-white"
                }`}
              >
                FIX NOW
              </h1>
              <p
                className={`text-[9px] lg:text-[10px] uppercase tracking-[0.2em] font-bold ${
                  isScrolled || isMobileMenuOpen
                    ? "text-blue-600"
                    : "text-blue-400"
                }`}
              >
                Tecnologia Aérea
              </p>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex gap-8 xl:gap-10 items-center">
            {[
              {
                label: "O Que Fazemos",
                action: () => scrollToSection("servicos"),
              },
              {
                label: "Nossos Cursos",
                action: () => setActiveModal("cursos"),
              },
              {
                label: "Portfólio",
                action: () => scrollToSection("portfolio"),
              },
              { label: "Sobre Nós", action: () => setActiveModal("historia") },
            ].map((item, idx) => (
              <button
                key={idx}
                onClick={item.action}
                className={`text-sm font-semibold hover:text-blue-500 transition-colors uppercase tracking-wider ${
                  isScrolled ? "text-slate-600" : "text-slate-200"
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => scrollToSection("contato")}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all shadow-xl hover:shadow-blue-500/40 hover:-translate-y-1"
            >
              Falar com Especialista
            </button>
          </nav>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden relative z-50 p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="w-8 h-8 text-slate-900" />
            ) : (
              <Menu
                className={`w-8 h-8 ${
                  isScrolled ? "text-slate-900" : "text-white"
                }`}
              />
            )}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <div
          className={`fixed inset-0 bg-white/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center transition-all duration-300 lg:hidden ${
            isMobileMenuOpen
              ? "opacity-100 translate-x-0"
              : "opacity-0 translate-x-full pointer-events-none"
          }`}
        >
          <div className="flex flex-col gap-8 text-center">
            <button
              onClick={() => {
                scrollToSection("servicos");
                setIsMobileMenuOpen(false);
              }}
              className="text-2xl font-bold text-slate-800"
            >
              O Que Fazemos
            </button>
            <button
              onClick={() => {
                setActiveModal("cursos");
                setIsMobileMenuOpen(false);
              }}
              className="text-2xl font-bold text-slate-800"
            >
              Nossos Cursos
            </button>
            <button
              onClick={() => {
                scrollToSection("portfolio");
                setIsMobileMenuOpen(false);
              }}
              className="text-2xl font-bold text-slate-800"
            >
              Portfólio
            </button>
            <button
              onClick={() => {
                setActiveModal("historia");
                setIsMobileMenuOpen(false);
              }}
              className="text-2xl font-bold text-slate-800"
            >
              Sobre Nós
            </button>
            <button
              onClick={() => {
                scrollToSection("contato");
                setIsMobileMenuOpen(false);
              }}
              className="bg-blue-600 text-white px-8 py-4 rounded-full text-sm font-bold uppercase tracking-widest shadow-xl mt-4"
            >
              Falar com Especialista
            </button>
          </div>
        </div>
      </header>

      {/* --- HERO SECTION --- */}
      <section className="relative min-h-[95dvh] flex items-center justify-center overflow-hidden bg-slate-950 py-20 lg:py-0">
        <div className="absolute inset-0 z-0 opacity-50">
          <div className="absolute top-[-10%] left-[-20%] w-[500px] h-[500px] bg-blue-600 rounded-full blur-[150px] animate-pulse" />
          <div className="absolute bottom-[-10%] right-[-20%] w-[500px] h-[500px] bg-indigo-900 rounded-full blur-[150px]" />
        </div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 z-0"></div>

        <div className="container mx-auto px-4 lg:px-6 relative z-10 pt-10">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
            <div className="w-full lg:w-3/5 space-y-8 text-center lg:text-left">
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-bold tracking-[0.2em] uppercase">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
                </span>
                Soluções Avançadas em Drones
              </div>

              <h1 className="text-5xl lg:text-7xl font-black text-white leading-[1.1] tracking-tight">
                Fix Now <br /> Tecnologia
              </h1>

              <p className="text-lg lg:text-xl text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light">
                Conectamos projetos, empresas e instituições públicas ao futuro
                da tecnologia aérea. Venda, manutenção e inteligência
                estratégica com drones DJI.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
                <button
                  onClick={() => scrollToSection("portfolio")}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-black uppercase tracking-widest transition-all shadow-2xl hover:-translate-y-1"
                >
                  Ver Portfólio
                </button>
                <button
                  onClick={() => setActiveModal("investidores")}
                  className="bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-xl font-black uppercase tracking-widest transition-all"
                >
                  Parcerias
                </button>
              </div>
            </div>

            <div className="w-full lg:w-2/5 flex justify-center mt-10 lg:mt-0">
              <div className="relative animate-float">
                <div className="absolute inset-0 bg-blue-500/30 blur-3xl rounded-full"></div>
                <DroneIcon
                  className="w-64 h-64 lg:w-96 lg:h-96 text-white relative z-10 drop-shadow-[0_0_60px_rgba(59,130,246,0.5)]"
                  strokeWidth={0.5}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- ÁREA ESTRATÉGICA (SUBPÁGINAS) --- */}
      <section className="relative z-20 -mt-16 px-4 lg:px-6 mb-20">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* Card Governo */}
            <div
              onClick={() => setActiveModal("governo")}
              className="bg-slate-900 p-8 rounded-3xl shadow-2xl border border-slate-800 hover:-translate-y-2 transition-transform cursor-pointer group flex items-center justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <Building2 className="text-blue-400" />
                  <h3 className="text-white font-bold uppercase tracking-wider text-sm">
                    Governo & Editais
                  </h3>
                </div>
                <p className="text-slate-400 text-sm max-w-xs">
                  Documentação técnica, certificações e capacidade operacional
                  para setor público.
                </p>
              </div>
              <ArrowRight className="text-white w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </div>

            {/* Card Investidores */}
            <div
              onClick={() => setActiveModal("investidores")}
              className="bg-white p-8 rounded-3xl shadow-2xl border border-slate-100 hover:-translate-y-2 transition-transform cursor-pointer group flex items-center justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <TrendingUp className="text-emerald-600" />
                  <h3 className="text-slate-900 font-bold uppercase tracking-wider text-sm">
                    Investidores & Sócios
                  </h3>
                </div>
                <p className="text-slate-500 text-sm max-w-xs">
                  Visão de mercado, escalabilidade e oportunidades de parceria
                  estratégica.
                </p>
              </div>
              <ArrowRight className="text-slate-900 w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </div>
          </div>
        </div>
      </section>

      {/* --- QUEM SOMOS (RESUMO) --- */}
      <section id="sobre-resumo" className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <span className="text-blue-600 font-black tracking-widest uppercase text-xs mb-2 block">
                Nossa Essência
              </span>
              <h2 className="text-4xl lg:text-5xl font-black text-slate-900 mb-6">
                Tecnologia com <br />
                <span className="text-blue-600">Propósito Humano</span>
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-8">
                A Fix Now Tecnologia é especializada em soluções com drones,
                unindo conhecimento técnico profundo, visão estratégica de
                mercado e impacto social real.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed mb-8">
                Nascemos da resiliência e da curiosidade técnica. Atuamos com
                venda, manutenção, projetos e capacitação, atendendo desde
                aplicações profissionais até demandas institucionais.
              </p>
              <button
                onClick={() => setActiveModal("historia")}
                className="group flex items-center gap-3 text-slate-900 font-bold uppercase tracking-widest text-sm hover:text-blue-600 transition-colors"
              >
                Conheça nossa história completa{" "}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </button>
            </div>
            <div className="lg:w-1/2 grid grid-cols-2 gap-4">
              <div className="space-y-4 translate-y-8">
                <div className="bg-slate-50 p-6 rounded-2xl text-center">
                  <h4 className="text-3xl font-black text-blue-600 mb-1">
                    100%
                  </h4>
                  <p className="text-xs uppercase font-bold text-slate-500">
                    Foco DJI
                  </p>
                </div>
                <div className="bg-slate-900 p-6 rounded-2xl text-center">
                  <h4 className="text-3xl font-black text-white mb-1">HQ</h4>
                  <p className="text-xs uppercase font-bold text-slate-400">
                    Brasília-DF
                  </p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-blue-600 p-6 rounded-2xl text-center">
                  <h4 className="text-3xl font-black text-white mb-1">+10k</h4>
                  <p className="text-xs uppercase font-bold text-blue-200">
                    Serviços
                  </p>
                </div>
                <div className="bg-slate-50 p-6 rounded-2xl text-center">
                  <h4 className="text-3xl font-black text-slate-900 mb-1">
                    Social
                  </h4>
                  <p className="text-xs uppercase font-bold text-slate-500">
                    Projetos
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- O QUE FAZEMOS (SERVIÇOS) --- */}
      <section id="servicos" className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-5xl font-black text-slate-900 mb-4">
              Ecossistema Completo
            </h2>
            <p className="text-slate-600">
              Da aquisição ao suporte avançado, cobrimos todo o ciclo de vida da
              tecnologia.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white p-8 rounded-3xl border border-slate-100 hover:shadow-xl transition-all group">
              <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <DroneIcon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Drones DJI
              </h3>
              <p className="text-slate-500 text-sm mb-4">
                Linha Consumer (Mini, Mavic) e Enterprise (Matrice) para
                aplicações profissionais.
              </p>
              <ul className="text-sm text-slate-600 space-y-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-500" /> Revenda
                  Autorizada
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-500" /> Consultoria
                  Técnica
                </li>
              </ul>
            </div>

            {/* Card 2 */}
            <div className="bg-slate-900 p-8 rounded-3xl shadow-xl hover:-translate-y-1 transition-transform">
              <div className="w-14 h-14 bg-slate-800 rounded-2xl flex items-center justify-center mb-6 text-white">
                <Wrench className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                Manutenção Expert
              </h3>
              <p className="text-slate-400 text-sm mb-4">
                Laboratório próprio especializado em diagnósticos complexos e
                reparos de precisão.
              </p>
              <ul className="text-sm text-slate-300 space-y-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-400" /> Peças
                  Originais
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-400" /> Garantia de
                  Serviço
                </li>
              </ul>
            </div>

            {/* Card 3 */}
            <div
              className="bg-white p-8 rounded-3xl border border-slate-100 hover:shadow-xl transition-all group cursor-pointer"
              onClick={() => setActiveModal("cursos")}
            >
              <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <GraduationCap className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Academy & Cursos
              </h3>
              <p className="text-slate-500 text-sm mb-4">
                Treinamentos operacionais e capacitação técnica para pilotos e
                empresas.
              </p>
              <ul className="text-sm text-slate-600 space-y-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-500" /> Cursos de
                  Pilotagem
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-500" /> Projetos
                  Sociais
                </li>
              </ul>
              <p className="text-blue-600 text-xs font-bold uppercase mt-4 flex items-center gap-1">
                Ver Cursos <ArrowRight className="w-3 h-3" />
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- PORTFÓLIO VISUAL (EXPANDIDO) --- */}
      <section
        id="portfolio"
        className="py-20 bg-slate-900 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
        <div className="container mx-auto px-4 lg:px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <span className="text-blue-400 font-bold uppercase tracking-widest text-xs mb-2 block">
                Nosso Trabalho
              </span>
              <h2 className="text-3xl lg:text-5xl font-black text-white">
                Galeria de Projetos
              </h2>
            </div>
            <button className="hidden lg:flex items-center gap-2 text-white border border-white/20 px-6 py-3 rounded-full hover:bg-white hover:text-slate-900 transition-all uppercase text-xs font-bold tracking-widest mt-4 md:mt-0">
              Ver Instagram <Instagram className="w-4 h-4" />
            </button>
          </div>

          {/* Grid Portfólio Expandido */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Vídeo Principal */}
            <div className="lg:col-span-2 group relative aspect-video bg-slate-800 rounded-2xl overflow-hidden cursor-pointer shadow-2xl">
              <img
                src="https://images.pexels.com/photos/4144179/pexels-photo-4144179.jpeg?auto=compress&cs=tinysrgb&w=1260"
                className="w-full h-full object-cover opacity-70 group-hover:opacity-50 transition-all"
                alt="Video Cover"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <PlayCircle className="w-20 h-20 text-white fill-blue-600 group-hover:scale-110 transition-transform" />
              </div>
              <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/90 to-transparent">
                <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded uppercase mb-2 inline-block">
                  Vídeo
                </span>
                <h4 className="text-white font-bold text-lg">
                  Fix Now Institucional
                </h4>
                <p className="text-slate-300 text-sm">
                  Tour pelo nosso laboratório e estrutura de atendimento.
                </p>
              </div>
            </div>

            {/* Imagem Vertical */}
            <div className="relative bg-slate-800 rounded-2xl overflow-hidden group cursor-pointer min-h-[300px]">
              <img
                src="https://images.pexels.com/photos/2050718/pexels-photo-2050718.jpeg?auto=compress&cs=tinysrgb&w=1260"
                className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-700"
                alt="Projeto 1"
              />
              <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/90 to-transparent">
                <span className="bg-blue-600 text-white text-[10px] font-bold px-2 py-1 rounded uppercase mb-2 inline-block">
                  Social
                </span>
                <h4 className="text-white font-bold">Capacitação Jovem</h4>
                <p className="text-slate-400 text-xs">
                  Projeto piloto no Nordeste.
                </p>
              </div>
            </div>

            {/* Imagens Menores (Grid Inferior) */}
            <div className="relative bg-slate-800 rounded-2xl overflow-hidden group cursor-pointer aspect-video lg:aspect-auto">
              <img
                src="https://images.pexels.com/photos/724925/pexels-photo-724925.jpeg?auto=compress&cs=tinysrgb&w=1260"
                className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-700"
                alt="Projeto 2"
              />
              <div className="absolute bottom-4 left-4">
                <span className="bg-emerald-600 text-white text-[10px] font-bold px-2 py-1 rounded uppercase">
                  Agronegócio
                </span>
              </div>
            </div>

            <div className="relative bg-slate-800 rounded-2xl overflow-hidden group cursor-pointer aspect-video lg:aspect-auto">
              <img
                src="https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg?auto=compress&cs=tinysrgb&w=1260"
                className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-700"
                alt="Projeto 3"
              />
              <div className="absolute bottom-4 left-4">
                <span className="bg-slate-700 text-white text-[10px] font-bold px-2 py-1 rounded uppercase">
                  Matrice 30T
                </span>
              </div>
            </div>

            <div className="relative bg-slate-800 rounded-2xl overflow-hidden group cursor-pointer aspect-video lg:aspect-auto">
              <img
                src="https://images.pexels.com/photos/1034812/pexels-photo-1034812.jpeg?auto=compress&cs=tinysrgb&w=1260"
                className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-700"
                alt="Projeto 4"
              />
              <div className="absolute bottom-4 left-4">
                <span className="bg-indigo-600 text-white text-[10px] font-bold px-2 py-1 rounded uppercase">
                  Cinema
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- CTA FINAL --- */}
      <section id="contato" className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="bg-slate-900 rounded-[3rem] p-10 lg:p-20 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-blue-600/10 opacity-50">
              <div className="absolute top-[-50%] right-[-10%] w-[600px] h-[600px] bg-blue-600/30 rounded-full blur-[120px]"></div>
            </div>

            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-3xl lg:text-5xl font-black text-white mb-6">
                Pronto para decolar seu projeto?
              </h2>
              <p className="text-slate-400 text-lg mb-10">
                Seja para adquirir seu drone, realizar uma manutenção crítica ou
                estruturar uma parceria estratégica, a Fix Now é o seu porto
                seguro.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <a
                  href="https://wa.me/5561985404349"
                  className="bg-blue-600 hover:bg-blue-500 text-white px-10 py-5 rounded-xl font-bold uppercase tracking-widest shadow-2xl hover:-translate-y-1 transition-all flex items-center justify-center gap-3"
                >
                  <Phone className="w-5 h-5" /> Falar no WhatsApp
                </a>
                <button
                  onClick={() => setActiveModal("governo")}
                  className="bg-transparent border border-slate-700 hover:bg-white/5 text-white px-10 py-5 rounded-xl font-bold uppercase tracking-widest transition-all"
                >
                  Área Governamental
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-slate-950 text-slate-500 py-12 border-t border-slate-900">
        <div className="container mx-auto px-4 lg:px-6 text-center">
          <div className="flex justify-center items-center gap-3 mb-8">
            <div className="bg-blue-600 p-2 rounded-lg">
              <DroneIcon className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-black text-white">FIX NOW</span>
          </div>
          <p className="text-xs uppercase tracking-widest mb-4">
            Brasília - DF • CNPJ 56.114.053/0001-98
          </p>
          <p className="text-xs text-slate-600">
            © {new Date().getFullYear()} Fix Now Tecnologia. Todos os direitos
            reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
