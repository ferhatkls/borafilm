import type { Client } from '@/types/content';
import { SectionHeading } from '@/components/common/SectionHeading';

function Logo({ client }: { client: Client }) {
  if (client.logoUrl) {
    return <img src={client.logoUrl} alt={`${client.name} logosu`} loading="lazy" height={40} />;
  }
  return <span className={`wordmark wordmark--${client.style ?? 'sans'}`}>{client.name}</span>;
}

/**
 * Referanslar (Ekran görüntüsü 1): satır satır zıt yönlerde akan sonsuz marquee.
 * `logoUrl` admin panelinden yüklendiğinde otomatik olarak görsel logo gösterilir.
 */
export function ClientsMarquee({ clients }: { clients: Client[] }) {
  const rows = [0, 1, 2].map((r) => clients.filter((_, i) => i % 3 === r));

  return (
    <section className="section clients" aria-labelledby="clients-heading">
      <div className="clients__head">
        <SectionHeading eyebrow="Güven" title="Referanslar" subtitle="Our Clients" />
      </div>
      <div className="clients__rows">
        {rows.map((row, r) => (
          <div key={r} className={`marquee ${r % 2 ? 'marquee--reverse' : ''}`}>
            <ul className="marquee__track" style={{ animationDuration: `${38 + r * 6}s` }}>
              {[...row, ...row, ...row].map((c, i) => (
                <li key={`${c.id}-${i}`} aria-hidden={i >= row.length} data-cursor="hover">
                  <Logo client={c} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
