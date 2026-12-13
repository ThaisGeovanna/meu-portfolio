import { useState, useEffect } from "react";
import "./App.css";
import certificado1 from "./certificados/certificado1.jpg";
import certificado2 from "./certificados/certificado2.jpg";
import foto from "./foto.jpg";

/* ============================================================
   1) DADOS FIXOS: links e nome (não mudam com o idioma)
   ============================================================ */
const nome = "Thaís Oliveira";

const links = {
  email: "thaisgeovanna001@gmail.com",
  github: "https://github.com/ThaisGeovanna",
  linkedin: "https://www.linkedin.com/in/tha%C3%ADs-geovanna/",
  instagram: "https://www.instagram.com/thais_.gfo",
  certificados: "https://github.com/ThaisGeovanna/certificados-certificates",
  movimentoLeve: "https://github.com/Thiago2202/Sebrae_Supernova",
};

const habilidades = ["Python", "HTML", "JavaScript", "React", "CSS", "Git"];

const certificadosDestaque = [
  {
    id: 1,
    titulo: "Introduction to HTML, CSS, and JavaScript",
    instituicao: "Coursera",
    ano: "2026",
    imagem: certificado1,
  },
  {
    id: 2,
    titulo: "Data Collection and Processing with Python",
    instituicao: "Coursera",
    ano: "2026",
    imagem: certificado2,
  },
];

/* ============================================================
   2) TEXTOS NOS DOIS IDIOMAS: o site lê daqui conforme o idioma
   ============================================================ */
const textos = {
  pt: {
    menu: { sobre: "Sobre", projetos: "Projetos", habilidades: "Habilidades", certificados: "Certificados", contato: "Contato" },
    titulo: "Desenvolvedora front-end",
    fotoAlt: "Foto de Thaís Oliveira",
    frase: "Transformo ideias em interfaces claras, acessíveis e feitas com cuidado.",
    botaoProjetos: "Ver projetos",
    sobreTitulo: "Sobre mim",
    sobre: [
      "Sou estudante de Engenharia de Software e de Análise e Desenvolvimento de Sistemas (ADS) na Universidade Ceuma. Estou no início da minha jornada em tecnologia, estudando Python e HTML na prática, com projetos.",
      "Busco construir uma base sólida em lógica de programação, estruturas de dados, algoritmos e bancos de dados, além de desenvolver colaboração e comunicação por meio de trabalho em equipe e métodos ágeis.",
      "Estou aberta a colaborar em projetos, trabalhos acadêmicos e contribuições open source.",
    ],
    projetosTitulo: "Projetos",
    verCodigo: "Ver código no GitHub",
    projetos: [
      {
        id: 1,
        titulo: "Movimento Leve",
        descricao:
          "Painel para profissionais de saúde (fisioterapeutas, terapeutas ocupacionais e cuidadores) acompanharem o desempenho de cada paciente na atividade “Segure o bonequinho”.",
        tecnologias: ["JavaScript", "React", "HTML", "CSS"],
        link: links.movimentoLeve,
      },
    ],
    habilidadesTitulo: "Habilidades",
    certTitulo: "Certificados",
    certAlt: "Certificado",
    certTexto: "Reuni meus certificados de cursos e formações em tecnologia em um repositório no GitHub.",
    certBotao: "Ver todos os certificados",
    contatoTitulo: "Contato",
    contatoTexto: "Quer conversar sobre uma vaga, um projeto ou uma colaboração? Me escreva.",
  },
  en: {
    menu: { sobre: "About", projetos: "Projects", habilidades: "Skills", certificados: "Certificates", contato: "Contact" },
    titulo: "Front-end developer",
    fotoAlt: "Photo of Thaís Oliveira",
    frase: "I turn ideas into clear, accessible and carefully crafted interfaces.",
    botaoProjetos: "View projects",
    sobreTitulo: "About me",
    sobre: [
      "I’m a Software Engineering and Systems Analysis and Development (ADS) student at Universidade Ceuma. I’m at the beginning of my journey in technology, learning Python and HTML through hands-on projects.",
      "I’m building a solid foundation in programming logic, data structures, algorithms and databases, while developing collaboration and communication skills through teamwork and agile practices.",
      "I’m open to collaborating on projects, academic work and open source contributions.",
    ],
    projetosTitulo: "Projects",
    verCodigo: "View code on GitHub",
    projetos: [
      {
        id: 1,
        titulo: "Movimento Leve",
        descricao:
          "Dashboard for healthcare professionals (physical therapists, occupational therapists and caregivers) to track each patient’s performance in the “Hold the little character” activity.",
        tecnologias: ["JavaScript", "React", "HTML", "CSS"],
        link: links.movimentoLeve,
      },
    ],
    habilidadesTitulo: "Skills",
    certTitulo: "Certificates",
    certAlt: "Certificate",
    certTexto: "I keep my technology course and training certificates together in a GitHub repository.",
    certBotao: "View all certificates",
    contatoTitulo: "Contact",
    contatoTexto: "Want to talk about a job, a project or a collaboration? Get in touch.",
  },
};

/* ============================================================
   3) COMPONENTES: cada um recebe "t" (os textos do idioma atual)
   ============================================================ */
function Cabecalho({ t, idioma, setIdioma }) {
  return (
    <header className="cabecalho">
      <a href="#inicio" className="logo">{nome}</a>
      <nav aria-label="Menu">
        <a href="#sobre">{t.menu.sobre}</a>
        <a href="#projetos">{t.menu.projetos}</a>
        <a href="#habilidades">{t.menu.habilidades}</a>
        <a href="#certificados">{t.menu.certificados}</a>
        <a href="#contato">{t.menu.contato}</a>
      </nav>
      <div className="idiomas" role="group" aria-label="Idioma / Language">
        <button onClick={() => setIdioma("pt")} className={idioma === "pt" ? "ativo" : ""} aria-pressed={idioma === "pt"}>PT</button>
        <button onClick={() => setIdioma("en")} className={idioma === "en" ? "ativo" : ""} aria-pressed={idioma === "en"}>EN</button>
      </div>
    </header>
  );
}

function Inicio({ t }) {
  return (
    <section id="inicio" className="inicio">
      <div className="container inicio-grade">
        <div>
          <h1>{nome}</h1>
          <p className="cargo">{t.titulo}</p>
          <p className="frase">{t.frase}</p>
          <a className="botao" href="#projetos">{t.botaoProjetos}</a>
        </div>
        <div className="foto-moldura">
  <img className="foto" src={foto} alt={t.fotoAlt} />
</div>
      </div>
    </section>
  );
}

function Sobre({ t }) {
  return (
    <section id="sobre" className="secao">
      <div className="container">
        <h2>{t.sobreTitulo}</h2>
        {t.sobre.map((paragrafo) => (
          <p className="texto" key={paragrafo}>{paragrafo}</p>
        ))}
      </div>
    </section>
  );
}

/* Props: o CartaoProjeto recebe um projeto e o texto do link */
function CartaoProjeto({ projeto, verCodigo }) {
  return (
    <article className="cartao">
      <h3>{projeto.titulo}</h3>
      <p>{projeto.descricao}</p>
      <ul className="tags">
        {projeto.tecnologias.map((tec) => (
          <li key={tec}>{tec}</li>
        ))}
      </ul>
      <a href={projeto.link} target="_blank" rel="noreferrer">{verCodigo}</a>
    </article>
  );
}

function Projetos({ t }) {
  return (
    <section id="projetos" className="secao rosa">
      <div className="container">
        <h2>{t.projetosTitulo}</h2>
        <div className="grade">
          {t.projetos.map((p) => (
            <CartaoProjeto key={p.id} projeto={p} verCodigo={t.verCodigo} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Habilidades({ t }) {
  return (
    <section id="habilidades" className="secao">
      <div className="container">
        <h2>{t.habilidadesTitulo}</h2>
        <ul className="tags grandes">
          {habilidades.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Certificados({ t }) {
  return (
    <section id="certificados" className="secao rosa">
      <div className="container">
        <h2>{t.certTitulo}</h2>
        <p className="texto">{t.certTexto}</p>

        <div className="certificados-grade">
          {certificadosDestaque.map((c) => (
            <figure className="certificado" key={c.id}>
              <a href={c.imagem} target="_blank" rel="noreferrer">
                <img src={c.imagem} alt={`${t.certAlt}: ${c.titulo}`} loading="lazy" />
              </a>
              <figcaption>
                <strong>{c.titulo}</strong>
                <span>{c.instituicao} · {c.ano}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <a className="botao" href={links.certificados} target="_blank" rel="noreferrer">
          {t.certBotao}
        </a>
      </div>
    </section>
  );
}

function Contato({ t }) {
  return (
    <section id="contato" className="secao">
      <div className="container">
        <h2>{t.contatoTitulo}</h2>
        <p className="texto">{t.contatoTexto}</p>
        <ul className="links">
          <li><a href={`mailto:${links.email}`}>{links.email}</a></li>
          <li><a href={links.github} target="_blank" rel="noreferrer">GitHub</a></li>
          <li><a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
          <li><a href={links.instagram} target="_blank" rel="noreferrer">Instagram</a></li>
        </ul>
      </div>
    </section>
  );
}

/* ============================================================
   4) APP: guarda o idioma em um estado e escolhe os textos
   ============================================================ */
export default function App() {
  const [idioma, setIdioma] = useState("pt");
  const t = textos[idioma];

  /* useEffect: avisa o navegador qual é o idioma da página (acessibilidade) */
  useEffect(() => {
    document.documentElement.lang = idioma === "pt" ? "pt-BR" : "en";
  }, [idioma]);

  return (
    <>
      <Cabecalho t={t} idioma={idioma} setIdioma={setIdioma} />
      <main>
        <Inicio t={t} />
        <Sobre t={t} />
        <Projetos t={t} />
        <Habilidades t={t} />
        <Certificados t={t} />
        <Contato t={t} />
      </main>
      <footer className="rodape">
        © {new Date().getFullYear()} {nome}
      </footer>
    </>
  );
}