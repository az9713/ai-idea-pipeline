import Image from "next/image";

const products = [
  { slug: "dual", code: "DUAL/01", category: "Reversible botanical vessel", name: "Two openings. One quiet object.", description: "A weighted ceramic vase that flips between a single-stem neck and a wide bouquet opening.", gesture: "Flip", hero: "/assets/stills/dual_hero.webp", alt: "Ivory reversible ceramic vase with a cobalt ring at its waist" },
  { slug: "pinch", code: "PINCH/02", category: "Adaptive pouring vessel", name: "Precision, at a fingertip.", description: "A glass pitcher with a soft bonded collar that narrows its stream under gentle pressure.", gesture: "Narrow", hero: "/assets/stills/pinch_hero.webp", alt: "Clear glass pitcher with a terracotta flexible pouring collar" },
  { slug: "fold", code: "FOLD/03", category: "Magnetic desktop catchall", name: "Flat for travel. Formed for arrival.", description: "A travel-flat valet surface whose concealed magnetic corners rise into a structured tray.", gesture: "Rise", hero: "/assets/stills/fold_hero.webp", alt: "Oat felt and dark leather magnetic valet tray holding a key and watch" },
  { slug: "tide", code: "TIDE/04", category: "Liquid interval timer", name: "Mark time with a wave.", description: "A silent desk timer that marks a short interval through one slow, sculptural wave of colored liquid.", gesture: "Travel", hero: "/assets/stills/tide_hero.webp", alt: "Upright glass liquid timer with cobalt liquid and brushed aluminum base" },
  { slug: "halo", code: "HALO/05", category: "Circular shower steamer", name: "A ritual with an open center.", description: "A mineral ring designed to activate gradually in shower spray while keeping its silhouette legible.", gesture: "Dissolve", hero: "/assets/stills/halo_hero.webp", alt: "Sage green ring-shaped shower steamer in a travertine dish" },
  { slug: "step", code: "STEP/06", category: "Responsive walking sneaker", name: "Let the sole show the step.", description: "A low-profile sneaker whose separated outsole ribs visibly flex through each phase of contact.", gesture: "Compress", hero: "/assets/stills/step_hero.webp", alt: "Bone white sneaker with a translucent amber ribbed outsole" },
  { slug: "prism", code: "PRISM/07", category: "Pleated utility overshirt", name: "Color held inside movement.", description: "A structured overshirt with engineered pleats that open for movement and disappear again at rest.", gesture: "Open", hero: "/assets/stills/prism_hero.webp", alt: "Charcoal overshirt with narrow cobalt and saffron side pleats" },
];

const lenses = [
  ["Recognition", "Can the object be understood immediately?"],
  ["Difference", "Is its defining feature visible without explanation?"],
  ["Plausibility", "Could its form and behavior be responsibly prototyped?"],
  ["Motion", "Can its value be communicated in one short sequence?"],
];

export default function Home() {
  return (
    <main>
      <nav className="nav" aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="FORM 447 home">FORM<span>/447</span></a>
        <div className="navLinks"><a href="#objects">Objects</a><a href="#method">Method</a></div>
        <span className="status">Fictional · Not for sale</span>
      </nav>

      <header className="hero" id="top">
        <div className="heroCopy">
          <p className="eyebrow">Seven fictional object studies · Edition 01</p>
          <h1>Useful forms,<br /><em>imagined forward.</em></h1>
          <p className="dek">FORM/447 explores how one distinctive physical gesture can turn an everyday object into a memorable product.</p>
          <div className="actions"><a className="primary" href="#objects">Explore the objects</a><a href="#method">Read the methodology</a></div>
        </div>
        <figure className="heroPlate"><Image unoptimized priority src="/assets/stills/tide_hero.webp" alt="TIDE 04 fictional cobalt liquid timer" width={1744} height={2336} sizes="(max-width: 900px) 100vw, 42vw" /><figcaption><span>TIDE/04</span><span>Concept render 01</span></figcaption></figure>
      </header>

      <section className="index" id="objects" aria-labelledby="objects-title">
        <div className="sectionHead"><p className="eyebrow">Object index</p><h2 id="objects-title">Seven gestures.<br />Seven hypotheses.</h2></div>
        <ol>{products.map((p) => <li key={p.slug}><a href={`#${p.slug}`}><span>{p.code}</span><span>{p.category}</span><span aria-hidden="true">↘</span></a></li>)}</ol>
      </section>

      <section className="objects" aria-label="Fictional product concepts">
        {products.map((p, index) => (
          <article className={`object ${index % 2 ? "reverse" : ""}`} id={p.slug} key={p.slug}>
            <div className="objectVisual"><Image unoptimized src={p.hero} alt={p.alt} width={1744} height={2336} sizes="(max-width: 900px) 100vw, 58vw" /><span className="proof">Reference render · {String(index + 1).padStart(2, "0")}</span></div>
            <div className="objectCopy">
              <div className="objectMeta"><span>{p.code}</span><span>{p.category}</span></div>
              <h3>{p.name}</h3><p>{p.description}</p>
              <dl><div><dt>Signature action</dt><dd>{p.gesture}</dd></div><div><dt>Status</dt><dd>Concept only</dd></div></dl>
              <span className="objectStatus">Fictional · Not for sale</span>
            </div>
            <div className="films" aria-label={`${p.code} motion studies`}>
              {["a", "b"].map((spot, i) => (
                <figure key={spot}>
                  <video controls muted playsInline preload="metadata" poster={p.hero} aria-label={`${p.code} motion study ${i + 1}`}>
                    <source src={`/assets/videos/${p.slug}_${spot}.mp4`} type="video/mp4" />
                  </video>
                  <figcaption><span>Motion study {String(i + 1).padStart(2, "0")}</span><span>00:10</span></figcaption>
                </figure>
              ))}
            </div>
          </article>
        ))}
      </section>

      <section className="method" id="method" aria-labelledby="method-title">
        <p className="eyebrow">Methodology</p>
        <div className="methodIntro"><h2 id="method-title">One gesture.<br />One object.<br /><em>One frame.</em></h2><p>Each study begins with an ordinary action: arranging, pouring, collecting, waiting, showering, walking, or reaching. We isolate that action, introduce one legible physical gesture, and remove anything that does not support it.</p></div>
        <div className="lenses">{lenses.map(([title, copy], i) => <article key={title}><span>0{i + 1}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
        <p className="methodNote">FORM/447 presents design hypotheses, not finished engineering. Materials, mechanisms, dimensions, durability, and manufacturing methods require validation before real-world production.</p>
      </section>

      <footer>
        <div><p className="eyebrow">Concept status</p><h2>Nothing here<br />is for sale.</h2></div>
        <p>Every object shown on FORM/447 is fictional. These are speculative design studies only. No products are manufactured, tested, certified, endorsed, or offered for sale. Product names, imagery, specifications, and demonstrations are invented for this showcase.</p>
        <p className="footerMark">FORM/447 <span>· Edition 01</span></p>
      </footer>
    </main>
  );
}