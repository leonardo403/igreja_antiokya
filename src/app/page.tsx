import Image from "next/image";

const confirmed = {
  name: "Igreja Antiokya",
  instagramHandle: "@igrejaantiokya",
  instagramUrl: "https://www.instagram.com/igrejaantiokya",
};

const pending = {
  description:
    "Descrição institucional a confirmar com a igreja (missão, visão ou apresentação oficial).",
  address: "Endereço a confirmar com a igreja.",
  schedule: "Horários de cultos e atividades a confirmar com a igreja.",
  contact: "Telefone, WhatsApp ou e-mail oficial a confirmar.",
  ministries: "Ministérios e atividades a confirmar com a igreja.",
  visit:
    "Orientações para primeira visita a confirmar (acessibilidade, estacionamento, crianças, etc.).",
};

function Pending({ value }: { value: string }) {
  return (
    <span className="placeholder">
      Pendente de confirmação: {value}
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
              <li><a href="#visite">Primeira visita</a></li>
              <li><a href="#atividades">Atividades</a></li>
              <li><a href="#contato">Contato</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <main id="conteudo">
        <section className="hero" id="inicio">
          <div className="shell hero-grid">
            <div>
              <p className="eyebrow">Igreja local · Informações em confirmação</p>
              <h1>Um lugar para conhecer a {confirmed.name}.</h1>
              <p className="lead">
                Este site está sendo preparado para ajudar você a conhecer a comunidade,
                planejar sua visita e encontrar os canais oficiais da igreja. Os dados
                abaixo só serão publicados como oficiais após confirmação.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#visite">
                  Planejar visita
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
                  <span className="info-value"><Pending value={pending.contact} /></span>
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
                <article className="detail-card">
                  <h3>Como nos comunicamos</h3>
                  <p>
                    Canal público identificado até o momento:{" "}
                    <a href={confirmed.instagramUrl} target="_blank" rel="noopener noreferrer">
                      Instagram {confirmed.instagramHandle}
                    </a>. Outros canais oficiais devem ser adicionados somente após confirmação.
                  </p>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section className="section visit-band" id="visite">
          <div className="shell visit-grid">
            <div>
              <p className="eyebrow">Primeira visita</p>
              <h2>Chegar pela primeira vez deve ser simples.</h2>
              <p className="section-intro">
                Quando as informações forem confirmadas, esta seção vai orientar quem
                deseja visitar a igreja com clareza: onde chegar, quando acontecerá,
                com quem falar e o que esperar.
              </p>
              <p className="status-note">
                <strong>Nota de conteúdo:</strong> endereço, horários, acessibilidade,
                estacionamento e orientação para famílias/crianças não foram publicados
                como oficiais porque ainda precisam de confirmação.
              </p>
            </div>

            <ol className="steps" aria-label="Passos para planejar a visita">
              <li>
                <h3>Confirme horário e local</h3>
                <p><Pending value={`${pending.schedule} ${pending.address}`} /></p>
              </li>
              <li>
                <h3>Saiba como participar</h3>
                <p><Pending value={pending.visit} /></p>
              </li>
              <li>
                <h3>Fale com a igreja</h3>
                <p><Pending value={pending.contact} /></p>
              </li>
            </ol>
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
                <p><Pending value={pending.contact} /></p>
              </article>
              <article className="contact-card">
                <h3>Endereço</h3>
                <p><Pending value={pending.address} /></p>
              </article>
            </div>

            <p className="status-note">
              <strong>Antes de publicar:</strong> confirmar grafia oficial “Antiokya”,
              uso da logo como marca oficial, endereço, horários, contatos, ministérios,
              textos e autorização de fotos/pessoas.
            </p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell footer-inner">
          <p>
            © 2026 {confirmed.name}. Conteúdo institucional sujeito
            à confirmação da igreja.
          </p>
          <p>
            <a href={confirmed.instagramUrl} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          </p>
        </div>
      </footer>
    </>
  );
}
