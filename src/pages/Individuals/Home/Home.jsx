import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "../../../components/Navigation/Navbar.jsx";
import styles from "./Home.module.css";
import heroImage from "../../../assets/blu.png";
import img1 from "../../../assets/blu.jpg";
import img2 from "../../../assets/blu.jpg";
import img3 from "../../../assets/blu.jpg";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const imageRef = useRef(null);
  const buttonRef = useRef(null);
  const nextSectionRef = useRef(null);
  const leftContentRef = useRef(null);

  const [content, setContent] = useState({
    title: "Why we do what we do?",
    desc: "Executive metabolic method for high performers and achievers. Performance, discipline and purpose - the new elite code.",
    bg: "#0e3a4a",
  });

  const headlineText =
    "I conduct Blu to help people rebuild themselves—physically, mentally, and morally—so they can live with strength, purpose, and responsibility instead of exhaustion and confusion";

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. ORIGINAL HERO LOGIC
      gsap.set(imageRef.current, {
        position: "absolute",
        bottom: "-10%",
        left: "50%",
        xPercent: -50,
        width: "90vw",
        height: "50%",
        borderRadius: "40px 40px 0 0",
        opacity: 0,
        zIndex: 5,
      });

      gsap.set(buttonRef.current, { opacity: 0, visibility: "hidden", y: 20 });
      gsap.set(nextSectionRef.current, { y: "100%" });

      const paragraphs = nextSectionRef.current.querySelectorAll(
        `.${styles.longText} p`,
      );
      paragraphs.forEach((p) => {
        const words = p.innerText.split(" ");
        p.innerHTML = words
          .map((word) => `<span class="${styles.revealWord}">${word} </span>`)
          .join("");
      });

      const entryTl = gsap.timeline({ defaults: { ease: "power4.out" } });
      entryTl
        .to(imageRef.current, { bottom: 0, opacity: 1, duration: 1.5 })
        .from(
          textRef.current.querySelectorAll(`.${styles.word}`),
          {
            opacity: 0,
            filter: "blur(15px)",
            y: 30,
            duration: 1,
            stagger: 0.02,
          },
          "-=1.0",
        )
        .from(".navbar-anim", { y: -100, opacity: 0, duration: 1.2 }, "-=1.2");

      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=350%",
          scrub: 0.5,
          pin: true,
        },
      });

      scrollTl
        .to(
          textRef.current,
          { y: "-10vh", opacity: 0, filter: "blur(12px)" },
          0,
        )
        .to(
          imageRef.current,
          {
            width: "100vw",
            height: "100vh",
            borderRadius: 0,
            bottom: 0,
            zIndex: 10,
          },
          0,
        )
        .to(buttonRef.current, { opacity: 1, visibility: "visible", y: 0 }, 0.2)
        .to(nextSectionRef.current, { y: "0%" }, 0.5)
        .to(
          `.${styles.revealWord}`,
          {
            opacity: 1,
            stagger: { each: 0.02, from: "start" },
          },
          0.8,
        );

      // 2. SPLIT SECTION LOGIC
      const zones = gsap.utils.toArray(`.${styles.scrollZone}`);
      zones.forEach((zone) => {
        ScrollTrigger.create({
          trigger: zone,
          start: "top center",
          end: "bottom center",
          onEnter: () => updateContent(zone),
          onEnterBack: () => updateContent(zone),
        });
      });

      function updateContent(zone) {
        setContent({
          title: zone.dataset.title,
          desc: zone.dataset.desc,
          bg: zone.dataset.bg,
        });

        gsap.fromTo(
          leftContentRef.current,
          { opacity: 0, filter: "blur(10px)", y: 20 },
          {
            opacity: 1,
            filter: "blur(0px)",
            y: 0,
            duration: 0.6,
            ease: "power2.out",
          },
        );
      }

      ScrollTrigger.refresh();
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <div className={styles.mainWrapper}>
      <div className="navbar-anim">
        <Navbar />
      </div>

      <section ref={sectionRef} className={styles.hero}>
        <div className={styles.page}>
          <h1 ref={textRef} className={styles.headline}>
            {headlineText.split(" ").map((word, i) => (
              <span key={i} className={styles.word}>
                {word}{" "}
              </span>
            ))}
          </h1>
          <div ref={imageRef} className={styles.imageCard}>
            <img src={heroImage} alt="Blu" />
          </div>
          <button ref={buttonRef} className={styles.founderBtn}>
            <div className={styles.yellow}></div>About the founder
          </button>
        </div>

        <section ref={nextSectionRef} className={styles.overlaySection}>
          <span className={styles.smallTitle}>[ PHILOSOPHY ]</span>
          <div className={styles.longText}>
            <p>
              Avec plus de 21 ans d’expérience dans des environnements exigeants
              — dont 15 années à des postes de responsabilités — Redha a
              longtemps évolué à haut niveau tout en faisant face à des
              difficultés personnelles bien réelles : surpoids, énergie faible,
              troubles de la concentration et déséquilibres métaboliques
              multiples.
            </p>
            <p>
              En parcourant son propre chemin de transformation, il a
              progressivement retrouvé une énergie durable, une clarté d’esprit
              profonde et une discipline plus stable et alignée. Aujourd’hui, il
              met cette expérience vécue au service des personnes qui souhaitent
              se reconnecter à elles-mêmes, retrouver leur vitalité, renforcer
              leur mental et avancer avec plus de sens et de cohérence dans leur
              vie.
            </p>
          </div>
        </section>
      </section>

      {/* FIXED SPLIT SECTION */}
      <section className={styles.splitSection}>
        <div
          className={styles.leftSide}
          style={{ backgroundColor: content.bg }}
        >
          <div ref={leftContentRef} className={styles.stickyContent}>
            <span className={styles.miniTitle}>{content.title}</span>
            <p className={styles.description}>{content.desc}</p>
            <button className={styles.testBtn}>take the test</button>
          </div>
        </div>

        <div className={styles.rightSide}>
          <div
            className={styles.scrollZone}
            data-title="Why we do what we do?"
            data-bg="#0e3a4a"
            data-desc="Executive metabolic method for high performers and achievers. Performance, discipline and purpose - the new elite code."
          >
            <div className={styles.rightCard}>
              <div className={styles.imgContainer}>
                <img src={img1} alt="1" />
              </div>
              <p>Deep dive into metabolic efficiency and cellular health.</p>
              <a href="#" className={styles.seeMore}>
                See more
              </a>
            </div>
          </div>

          <div
            className={styles.scrollZone}
            data-title="Why we do what we do?"
            data-bg="#1a4d5e"
            data-desc="High performers and achievers. Performance, discipline and purpose."
          >
            <div className={styles.rightCard}>
              <div className={styles.imgContainer}>
                <img src={img2} alt="2" />
              </div>
              <p>Mastering mental resilience through neurological training.</p>
              <a href="#" className={styles.seeMore}>
                See more
              </a>
            </div>
          </div>

          <div
            className={styles.scrollZone}
            data-title="how we do what we do?"
            data-bg="#072a36"
            data-desc="The new elite code for modern leadership and discipline."
          >
            <div className={styles.rightCard}>
              <div className={styles.imgContainer}>
                <img src={img3} alt="3" />
              </div>
              <p>Alignment of values and executive leadership principles.</p>
              <a href="#" className={styles.seeMore}>
                See more
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
