import EmailCopy from "@/components/ui/EmailCopy";
import Reveal from "@/components/ui/Reveal";
import { site } from "@/data/site";

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <Reveal>
        <div className="eyebrow mono">{"// 04 contact"}</div>
        <h2>
          Let&apos;s build something{" "}
          <span className="grad">extraordinary.</span>
        </h2>
        <p className="contact-sub">
          Currently available for new opportunities and interesting projects.
          Feel free to reach out through any of these channels.
        </p>
        <div className="btns contact-btns">
        <a href={`mailto:${site.email}`} className="btn p">
          Say Hello
        </a>
        <a
          href={site.linkedin}
          className="btn g"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
        <a
          href={site.github}
          className="btn g"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
        <a
          href={site.leetcode}
          className="btn g"
          target="_blank"
          rel="noopener noreferrer"
        >
          LeetCode
        </a>
        <a
          href={site.facebook}
          className="btn g"
          target="_blank"
          rel="noopener noreferrer"
        >
          Facebook
        </a>
      </div>
      <div className="contact-meta mono">
        <EmailCopy email={site.email} />
        <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}>{site.phone}</a>
      </div>
      </Reveal>
    </section>
  );
}
