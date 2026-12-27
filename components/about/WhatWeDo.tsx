import Image from "next/image";

const WORK = [
  { photo: "operations", title: "We build it.", body: "Odoo ERP implementation for sales, projects, finance and staff.", href: "/services/odoo-implementation-uae", link: "See Odoo implementation" },
  { photo: "compliance", title: "We balance it.", body: "Accounting services for UAE companies. Books, VAT and corporate tax, in order all year.", href: "/accounting", link: "See accounting services" },
  { photo: "ai", title: "We speed it up.", body: "AI automation drafts the routine work. A person checks it and says yes.", href: "/services/ai-automation-finance", link: "See AI automation" },
];

export default function WhatWeDo() {
  return (
    <section className="tm-home tm-section tm-tint" aria-labelledby="do-heading">
      <div className="tm-wrap">
        <div className="tm-head">
          <h2 id="do-heading">Systems. Books. AI. One team.</h2>
          <p>So nobody ever tells you, “That is not our part.”</p>
        </div>
        <div className="wd">
          {WORK.map((w) => (
            <a key={w.photo} href={w.href} className="wd-card over-dark">
              <span className="wd-photo">
                <Image src={`/images/building/${w.photo}.webp`} alt="" fill sizes="(max-width: 1023px) 160vw, 70vw" className={`wd-${w.photo}`} />
              </span>
              <h3>{w.title}</h3>
              <p>{w.body}</p>
              <span className="wd-link">{w.link}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
