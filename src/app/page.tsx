import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowUp,
  Download,
  Plus,
  ChevronRight,
  Mouse,
  Globe,
  ShoppingBag,
  Settings,
} from "lucide-react";
import { site, projects, services, experience } from "@/content/site";
import Navigation from "@/components/navigation";
import Scene from "@/components/scene";
import Interactions from "@/components/interactions";

const icons = [Globe, ShoppingBag, Settings];
function Socials({ showEmail = false }: { showEmail?: boolean }) {
  return (
    <div className="social">
      {[
        ["LinkedIn", site.linkedin],
        ["WhatsApp", site.whatsapp],
        ...(showEmail ? [["Email", "mailto:" + site.email]] : []),
      ].map(([name, url]) => (
        <a key={name} href={url}>
          {name}
          <ArrowUpRight size={15} />
        </a>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Bhagirath Halder",
            jobTitle: "Frontend Developer",
            url: site.url,
            image: new URL("/profile.webp", site.url),
            sameAs: [site.linkedin],
          }).replace(/</g, "\\u003c"),
        }}
      />
      <Interactions />
      <Navigation />
      <main>
        <section id="home">
          <div className="wrap intro">
            <div className="hero">
              <div className="copy">
                <p className="status mono">
                  <span />
                  Available for freelance
                </p>
                <h1>
                  Bhagirath
                  <br />
                  <span>Halder.</span>
                </h1>
                <p className="role">
                  <ChevronRight aria-hidden="true" strokeWidth={3} />
                  <span>Frontend Developer</span>
                </p>
                <p className="lead">
                  I turn Figma designs into fast, responsive websites with
                  React, WordPress and clean, accessible code.
                </p>
                <div className="actions">
                  <a className="primary" href="#projects">
                    View projects <ArrowDown size={19} />
                  </a>
                  <a
                    className="secondary"
                    href="/resume.pdf"
                    download="Bhagirath-Halder.pdf"
                  >
                    <Download size={18} /> Resume
                  </a>
                </div>
              </div>
              <Scene />
            </div>
            <div className="baseline">
              <a className="scroll mono" href="#projects">
                <Mouse size={19} /> Scroll to explore
              </a>
              <Socials showEmail />
            </div>
          </div>
        </section>
        <section className="wrap blockSection" id="projects">
          <p className="index mono">{"//"} 01 — Projects</p>
          <h2>
            Selected work<span>.</span>
          </h2>
          {projects.map(({ name, tech, text, url }, i) => {
            const Icon = icons[i];
            return (
              <article className="project" key={name}>
                <Icon size={36} strokeWidth={1.3} aria-hidden="true" />
                <div>
                  <h3>{name}</h3>
                  <p className="mono">{tech}</p>
                </div>
                <div>
                  <p>{text}</p>
                  {url && (
                    <a className="external" href={url}>
                      Visit site <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </section>
        <section id="about" className="wrap blockSection about">
          <Image
            src="/profile.webp"
            width={650}
            height={650}
            unoptimized
            alt="Bhagirath Halder"
          />
          <div>
            <p className="index mono">{"//"} 02 — About</p>
            <h2>
              Behind the code<span>.</span>
            </h2>
            <p>
              I’m Bhagirath, a frontend developer with 3+ years of experience. I
              work with startups, agencies and businesses across the UK, the US
              and beyond. I care as much about how a page feels on a phone as
              how it looks in Figma.
            </p>
            {experience.map(([date, company, job]) => (
              <div className="job" key={company}>
                <div>
                  <h3>{company}</h3>
                  <p>{job}</p>
                </div>
                <span className="mono dates">{date}</span>
              </div>
            ))}
          </div>
        </section>
        <section id="services" className="wrap blockSection">
          <p className="index mono">{"//"} 03 — Services</p>
          <h2>
            What I do<span>.</span>
          </h2>
          {services.map(([service, detail]) => (
            <details name="services" key={service}>
              <summary>
                {service}
                <Plus aria-hidden="true" />
              </summary>
              <p>{detail}</p>
            </details>
          ))}
        </section>
        <section id="contact" className="wrap blockSection">
          <p className="index mono">{"//"} 04 — Contact</p>
          <h2>
            Let’s talk<span>.</span>
          </h2>
          <a className="email" href={"mailto:" + site.email}>
            {site.email}
            <ArrowUpRight />
          </a>
          <div className="baseline">
            <Socials />
            <a className="scroll mono" href="#home">
              Back to top <ArrowUp size={18} />
            </a>
          </div>
        </section>
      </main>
    </>
  );
}
