import Image from "next/image";

const confirmed = {
  name: "Igreja Antiokya",
  instagramHandle: "@igrejaantiokya",
  instagramUrl: "https://www.instagram.com/igrejaantiokya",
};

const pending = {
  description:
    "Comunidade Cristã na cidade de Porto Alegre-RS",
  address: "Rua Mario de Artagão, 190 - Partenon, Porto Alegre-RS",
  schedule: "cultos  aos Domingos 18h.",
  contact_email: "igrejaantiokya@gmail.com",
  contact_whatsApp: "(51) 99999-9999",
  ministries: "Ministério de casais, Adolescentes e Crianças.",
  visit:
    "Orientações para primeira visita a confirmar (acessibilidade, estacionamento, crianças, etc.).",
};

function Pending({ value }: { value: string }) {
  return (
    <span className="placeholder">
      {value}
    </span>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>

      <header className="site-header">
        <div className="shell header-inner">
          <a className="brand" href="#inicio" aria-label="Igreja Antiokya, início">
            <Image
              className="brand-mark"
              src="/logo-antiokya.jpg"
              alt="Logo da Igreja Antiokya"
              width={56}
              height={56}
              priority
            />
            <span>
              <span className="brand-name">{confirmed.name}</span>
              <span className="brand-note">Comunidade cristã</span>
            </span>
          </a>

          <nav aria-label="Navegação principal">
            <ul className="nav">
              <li><a href="#sobre">Sobre</a></li>
              <li><a href="#somos-cremos-fazemos">Somos, cremos e fazemos</a></li>
              <li><a href="#atividades">Atividades</a></li>
              <li><a href="#novidades">Novidades</a></li>
              <li><a href="#contato">Contato</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <main id="conteudo">
        <section className="hero" id="inicio">
          <Image
            className="hero-image"
            src="/image/Imagem_Culto_Sal_Terra.avif"
            alt=""
            fill
            preload
            sizes="100vw"
            aria-hidden="true"
          />
          <div className="shell hero-grid">
            <div>
              <h1>{confirmed.name}</h1>
              <p className="lead">
                Este site está sendo preparado para ajudar você a conhecer a comunidade,
                planejar sua visita e encontrar os canais oficiais da igreja. Os dados
                abaixo só serão publicados como oficiais após confirmação.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#somos-cremos-fazemos">
                  Conheça a igreja
                </a>
                <a
                  className="button button-secondary"
                  href={confirmed.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram {confirmed.instagramHandle}
                </a>
              </div>
            </div>

            <aside className="hero-panel" aria-labelledby="info-pratica">
              <h2 id="info-pratica">Informações práticas</h2>
              <ul className="info-list">
                <li>
                  <span className="info-label">Endereço</span>
                  <span className="info-value"><Pending value={pending.address} /></span>
                </li>
                <li>
                  <span className="info-label">Horários</span>
                  <span className="info-value"><Pending value={pending.schedule} /></span>
                </li>
                <li>
                  <span className="info-label">Contato</span>
                  <span className="info-value"><Pending value={pending.contact_email} /></span>
                </li>
              </ul>
            </aside>
          </div>
        </section>

        <section className="section" id="sobre">
          <div className="shell section-grid">
            <div>
              <p className="eyebrow">Sobre a igreja</p>
              <h2>Identidade com base no que for confirmado.</h2>
            </div>
            <div>
              <p className="section-intro">
                A apresentação da Igreja Antiokya deve refletir sua própria história,
                fé e forma de acolher pessoas. Enquanto os textos oficiais não são
                fornecidos, esta área permanece como estrutura pronta para receber
                conteúdo validado pela igreja.
              </p>
              <div className="detail-grid">
                <article className="detail-card">
                  <h3>Quem somos</h3>
                  <p><Pending value={pending.description} /></p>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section className="section identity-section" id="somos-cremos-fazemos">
          <div className="shell">
            <p className="eyebrow">Identidade</p>
            <h2>Somos, cremos e fazemos</h2>
            <div className="belief-grid">
              <article className="belief-card">
                <h3>Somos</h3>
                <p>
                  Jesus usa a imagem do sal da terra ao falar de seus discípulos.
                </p>
                <p className="scripture-reference">Mateus 5:13</p>
              </article>
              <article className="belief-card">
                <h3>Cremos</h3>
                <p>
                  A justiça de Deus é revelada pela fé; somos chamados a viver pela fé.
                </p>
                <p className="scripture-reference">Romanos 1:17</p>
              </article>
              <article className="belief-card">
                <h3>Fazemos</h3>
                <p>
                  Somos criação de Deus em Cristo, preparados para praticar boas obras.
                </p>
                <p className="scripture-reference">Efésios 2:10</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section news-section" id="novidades">
          <div className="shell section-grid">
            <div>
              <p className="eyebrow">Novidades</p>
              <h2>Acompanhe as publicações da igreja.</h2>
            </div>

            <div className="news-callout">
              <div>
                <p className="news-channel">Instagram</p>
                <p>
                  As novidades e publicações da Igreja Antiokya estão no perfil{" "}
                  {confirmed.instagramHandle}.
                </p>
              </div>
              <a href={confirmed.instagramUrl} target="_blank" rel="noopener noreferrer">
                Acompanhe no Instagram <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

        <section className="section" id="atividades">
          <div className="shell section-grid">
            <div>
              <p className="eyebrow">Atividades</p>
              <h2>Espaço pronto para a vida da comunidade.</h2>
            </div>
            <div>
              <p className="section-intro">
                Ministérios, encontros, mensagens e ações da comunidade devem aparecer
                aqui com nomes e informações oficiais. A estrutura evita inventar
                programações antes da validação.
              </p>
              <div className="detail-grid">
                <article className="detail-card">
                  <h3>Ministérios e encontros</h3>
                  <p><Pending value={pending.ministries} /></p>
                </article>
                <article className="detail-card">
                  <h3>Mensagens e atualizações</h3>
                  <p>
                    <Pending value="Canal de mensagens, cultos gravados ou agenda pública a confirmar." />
                  </p>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="contato">
          <div className="shell">
            <p className="eyebrow">Contato</p>
            <h2>Canais oficiais</h2>
            <p className="section-intro">
              Inclua aqui apenas canais confirmados pela Igreja Antiokya. No momento,
              o Instagram fornecido foi usado como ponto de contato público visível.
            </p>

            <div className="contact-grid">
              <article className="contact-card">
                <h3>Instagram</h3>
                <p>
                  <a href={confirmed.instagramUrl} target="_blank" rel="noopener noreferrer">
                    {confirmed.instagramHandle}
                  </a>
                </p>
              </article>
              <article className="contact-card">
                <h3>Telefone / WhatsApp</h3>
                <p><Pending value={pending.contact_whatsApp} /></p>
              </article>
              <article className="contact-card">
                <h3>Endereço</h3>
                <p><Pending value={pending.address} /></p>
              </article>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell footer-inner">
          <p>
            © 2026 {confirmed.name}. Conteúdo institucional sujeito
            à confirmação da igreja.
          </p>
          <a className="button button-secondary" href="#inicio">
            Voltar ao topo <span aria-hidden="true">↑</span>
          </a>
        </div>
      </footer>
    </>
  );
}
