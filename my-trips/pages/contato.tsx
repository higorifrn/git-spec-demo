import { SiteLayout } from '../components/SiteLayout';

export default function Contato() {
  return (
    <SiteLayout>
      <section className="hero">
        <p style={{ color: '#0f172a', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', margin: 0 }}>Contato</p>
        <h1>Fale comigo sobre viagens</h1>
        <p style={{ maxWidth: '48rem', color: '#475569' }}>
          Entre em contato para saber mais sobre as viagens, pedir dicas ou compartilhar uma rota inesquecível pelo Nordeste do Brasil.
        </p>
      </section>

      <article className="contact-card">
        <div className="contact-card-content">
          <h2 style={{ marginTop: 0 }}>Meus dados</h2>
          <p>Envie um e-mail para:</p>
          <p style={{ fontWeight: 700 }}>contato@mytrips.com</p>
          <p style={{ marginTop: '1rem', color: '#475569' }}>
            Para uma experiência mais rápida, use o email acima ou navegue pela página de viagens para conhecer os destinos já documentados.
          </p>
        </div>
      </article>
    </SiteLayout>
  );
}
