"use client";

/* Raw cutout images preserve the exact crop geometry used by the animation.
   They are local static assets; Next image optimization is disabled in this export. */
/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import "./nandi-motion.css";
import { useEffect, useRef, useState } from "react";
import { createFarmStory, chapters } from "./farm-story.js";
const A = "/nandi-motion/";
const Arrow = () => <span aria-hidden="true">↗</span>;
export default function NandiMotionHome() {
  const root = useRef(null),
    controller = useRef(null);
  const [ready, setReady] = useState(false),
    [loading, setLoading] = useState(0),
    [error, setError] = useState(""),
    [chapter, setChapter] = useState(0),
    [paused, setPaused] = useState(false),
    [basket, setBasket] = useState({}),
    [open, setOpen] = useState(false),
    [notice, setNotice] = useState("");
  useEffect(() => {
    let active = true;
    const story = createFarmStory(root.current, {
      onProgress: (p) => active && setLoading((old) => Math.max(old, p)),
      onReady: () => active && setReady(true),
      onChapter: (i) => active && setChapter(i),
      onError: (e) => active && setError(e),
    });
    controller.current = story;
    return () => {
      active = false;
      story.destroy();
    };
  }, []);
  useEffect(() => {
    if (!open) return;
    const before = document.activeElement,
      previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const panel = root.current.querySelector(".basket-drawer");
    panel?.querySelector("button")?.focus();
    const key = (e) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Tab") {
        const buttons = [...panel.querySelectorAll("button, a[href]")];
        const first = buttons[0],
          last = buttons.at(-1);
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("keydown", key);
      document.body.style.overflow = previousOverflow;
      before?.focus();
    };
  }, [open]);
  const go = (p) => controller.current?.go(p);
  const add = (id, name) => {
    setBasket((old) => ({
      ...old,
      [id]: { name, quantity: (old[id]?.quantity || 0) + 1 },
    }));
    setNotice(`${name} added to your basket`);
    setTimeout(() => setNotice(""), 2500);
  };
  const count = Object.values(basket).reduce((n, p) => n + p.quantity, 0);
  return (
    <div ref={root} className="farm-experience nandi-motion">
      <svg className="asset-filters" aria-hidden="true">
        <defs>
          <filter id="clean-alpha" colorInterpolationFilters="sRGB">
            <feComponentTransfer>
              <feFuncA type="linear" slope="6" intercept="-4" />
            </feComponentTransfer>
          </filter>
        </defs>
      </svg>
      <div
        className={`loading-screen ${ready ? "is-ready" : ""}`}
        aria-hidden={ready}
      >
        <img src={`${A}nandi-logo.png`} alt="Nandi Farms" />
        <p>Good things take a little care.</p>
        <div className="loading-track">
          <i style={{ transform: `scaleX(${loading / 100})` }} />
        </div>
        <span>{Math.round(loading)}%</span>
        {error && <p role="alert">{error}</p>}
      </div>
      <div className="story-stage">
        <div className="world" aria-hidden="true" />
        <header className="site-header">
          <button
            className="brand"
            onClick={() => go(0)}
            aria-label="Nandi Farms home"
          >
            <img src={`${A}nandi-logo.png`} alt="Nandi Farms" />
          </button>
          <nav aria-label="Farm story">
            <button onClick={() => go(0.27)}>The milk</button>
            <button onClick={() => go(0.5)}>The harvest</button>
            <button onClick={() => go(0.75)}>The eggs</button>
            <Link href="/categories">Shop</Link>
          </nav>
          <button className="basket-button" onClick={() => setOpen(true)}>
            Your basket <span>{count.toString().padStart(2, "0")}</span>
          </button>
        </header>
        <div className="scene-word" aria-hidden="true">
          MILK
        </div>
        {["tomato", "carrot", "broccoli", "pepper"].map((item) => (
          <div className={`ingredient-accent ingredient-accent-${item}`} aria-hidden="true" key={item}>
            {Array.from({ length: 6 }, (_, index) => (
              <img key={index} src={`${A}photos/${item}.png`} alt="" />
            ))}
          </div>
        ))}
        <div className="ingredient-word" aria-hidden="true">
          TOMATOES
        </div>
        <section
          className="story-panel panel-hero"
          aria-labelledby="hero-title"
        >
          <p className="eyebrow">GROWN WITH CARE. ROOTED IN NATURE.</p>
          <h1 id="hero-title" className="split-heading">
            Goodness,
            <br />
            <em>from the ground up.</em>
          </h1>
          <p className="panel-description">
            Morning milk. A colourful harvest.
            <br />
            Little things that make every day better.
          </p>
          <button className="primary-button" onClick={() => go(0.12)}>
            Follow our story <Arrow />
          </button>
          <p className="hero-location">A little closer to your food.</p>
        </section>
        <section
          className="story-panel panel-origin"
          aria-labelledby="origin-title"
        >
          <p className="eyebrow">IT ALL BEGINS AT THE FARM</p>
          <h2 id="origin-title" className="split-heading quote-heading">
            Good mornings
            <br />
            have good
            <br />
            <em>beginnings.</em>
          </h2>
          <p className="panel-description">
            A bottle, a basket, a tray.
            <br />
            Each has a story worth following.
          </p>
        </section>
        <section
          className="story-panel panel-milk"
          aria-labelledby="milk-title"
        >
          <p className="eyebrow">01 / THE MORNING RITUAL</p>
          <h2 id="milk-title" className="split-heading">
            A fresh start.
            <br />
            <em>Every morning.</em>
          </h2>
          <p className="panel-description">
            Pour a little farm goodness into your day.
            <br />
            Meet the milk at the heart of Nandi Farms.
          </p>
          <div className="pills">
            <span>Farm milk</span>
            <span>Everyday goodness</span>
            <span>Nandi Farms</span>
          </div>
          <button
            className="text-button"
            onClick={() => add("milk", "Nandi farm milk")}
          >
            Add milk to your basket <Arrow />
          </button>
        </section>
        <aside className="bottle-note">
          <span>THE LITTLE DETAILS</span>
          <p>
            From the first pour
            <br />
            to the last little drop.
          </p>
        </aside>
        <section
          className="story-panel panel-harvest"
          aria-labelledby="harvest-title"
        >
          <p className="eyebrow">02 / THE COLOUR OF THE FARM</p>
          <h2 id="harvest-title" className="split-heading">
            Good earth.
            <br />
            <em>Great things.</em>
          </h2>
          <p className="panel-description">
            A whole spectrum of everyday favourites. <br />
            Follow the vegetables from our harvest <br />
            into your basket.
          </p>
          <div className="pills">
            <span>Vegetables</span>
            <span>Seasonal colour</span>
            <span>A basket of good</span>
          </div>
          <button
            className="text-button"
            onClick={() => add("vegetables", "Seasonal vegetable basket")}
          >
            Add a harvest basket <Arrow />
          </button>
        </section>
        <aside className="harvest-note">
          <span>A CLOSER LOOK AT THE HARVEST</span>
          <p>
            Different colours.
            <br />
            One lovely basket.
          </p>
        </aside>
        <section className="egg-reveal" aria-labelledby="eggs-title">
          <div className="egg-reveal-landscape" aria-hidden="true" />
          <div className="egg-reveal-word" aria-hidden="true">FRESH EGGS</div>
          <img className="egg-reveal-whole" src={`${A}egg-white-body.png`} alt="" />
          <img className="egg-reveal-shell egg-reveal-shell-top" src={`${A}photos/egg-shell-top.png`} alt="" />
          <img className="egg-reveal-shell egg-reveal-shell-bottom" src={`${A}photos/egg-shell-bottom.png`} alt="" />
          <div className="egg-reveal-flock" aria-hidden="true">
            {["white", "brown", "white", "brown", "white", "brown"].map((colour, index) => (
              <img className={`egg-reveal-small egg-reveal-small-${index}`} src={`${A}egg-${colour}-body.png`} alt="" key={index} />
            ))}
          </div>
          <h2 id="eggs-title" className="egg-reveal-title">Farm-Fresh Eggs<br /><em>from Nandi Farms</em></h2>
        </section>
        <div className="egg-process" aria-hidden="true">
          <img className="egg-path" src={`${A}ground-path.png`} alt="" />
          <div className="farm-hen">
            {[0, 1].map((i) => (
              <div className="hen-leg" key={i}>
                <div className={`hen-bone hen-upper-${i}`}>
                  <img src={`${A}leg-segment.png`} alt="" />
                </div>
                <div className={`hen-bone hen-lower-${i}`}>
                  <img src={`${A}leg-segment.png`} alt="" />
                </div>
                <div className={`hen-foot hen-foot-${i}`}>
                  <div className="foot-art">
                    <img src={`${A}foot-left-clean.png`} alt="" />
                  </div>
                </div>
              </div>
            ))}
            <div className="hen-body">
              <img src={`${A}hen-body.png`} alt="" />
            </div>
          </div>
          <div className="flying-egg brown-egg">
            <img src={`${A}egg-brown-body.png`} alt="" />
          </div>
          <div className="flying-egg white-egg">
            <img src={`${A}egg-white-body.png`} alt="" />
          </div>
        </div>
        <section className="tray-scene" aria-labelledby="tray-title">
          <div className="tray-heading">
            <p className="eyebrow">FIND YOUR FAVOURITE</p>
            <h2 id="tray-title" className="split-heading">
              Good mornings,
              <br />
              <em>by the tray.</em>
            </h2>
          </div>
          <div className="tray-grid">
            {[
              ["brown", "Brown shell eggs", "shop-dark-tray.png"],
              ["white", "White shell eggs", "shop-white-tray.png"],
            ].map(([id, name, img]) => (
              <article className={`tray-card ${id}-tray`} key={id}>
                <div className="tray-art">
                  <img
                    className="tray-back"
                    src={`${A}${img}`}
                    alt={`${name}, with one empty space`}
                  />
                  <div className="tray-destination" data-colour={id} />
                  <img
                    className="tray-rim"
                    src={`${A}${img}`}
                    alt=""
                    aria-hidden="true"
                  />
                </div>
                <div className="tray-info">
                  <div>
                    <p>NANDI FARMS</p>
                    <h3>{name}</h3>
                  </div>
                  <button
                    aria-label={`Add ${name} to your basket`}
                    onClick={() => add(id, name)}
                  >
                    Add <span aria-hidden="true">+</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="finale" aria-labelledby="final-title">
          <p className="eyebrow">FROM OUR FARM, WITH CARE</p>
          <h2 id="final-title" className="split-heading">
            A little farm.
            <br />
            <em>In your every day.</em>
          </h2>
          <p>
            Milk, a colourful harvest and good eggs.
            <br />
            Make room for the little things.
          </p>
          <div className="finale-actions">
            <Link className="primary-button" href="/shop">
              Shop the farm <Arrow />
            </Link>
            <button className="text-button" onClick={() => go(0)}>
              Back to the beginning ↑
            </button>
          </div>
        </section>
        <footer className="story-footer">
          <button
            className="motion-button"
            aria-pressed={paused}
            onClick={() => {
              controller.current?.setPaused(!paused);
              setPaused(!paused);
            }}
          >
            {paused ? "Resume floating" : "Pause floating"}
          </button>
          <div className="chapter-rail" aria-label="Story chapters">
            {chapters.map((c, i) => (
              <button
                key={c.name}
                onClick={() => go(c.progress)}
                aria-label={`Go to ${c.name}`}
                aria-current={chapter === i ? "step" : undefined}
              >
                <span className="chapter-index">0{i + 1}</span>
                <span className="chapter-name">{c.name}</span>
              </button>
            ))}
          </div>
          <span className="scroll-cue">
            SCROLL TO DISCOVER <span aria-hidden="true">↓</span>
          </span>
        </footer>
        <div className="progress-track">
          <i />
        </div>
        <p role="status" className={`basket-notice ${notice ? "visible" : ""}`}>
          {notice}
        </p>
      </div>
      <main className="story-scroll" aria-label="Nandi Farms scroll story">
        <div className="story-end" />
      </main>
      {open && (
        <div
          className="drawer-overlay"
          onClick={(e) => e.target === e.currentTarget && setOpen(false)}
        >
          <section
            className="basket-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="basket-title"
          >
            <button
              className="drawer-close"
              onClick={() => setOpen(false)}
              aria-label="Close basket"
            >
              ×
            </button>
            <p className="eyebrow">A LITTLE ROOM FOR GOODNESS</p>
            <h2 id="basket-title">Your basket.</h2>
            {count ? (
              Object.entries(basket)
                .filter(([, item]) => item.quantity > 0)
                .map(([id, item]) => (
                  <div className="basket-line" key={id}>
                    <span>{item.name}</span>
                    <div>
                      <button
                        onClick={() =>
                          setBasket((old) => ({
                            ...old,
                            [id]: {
                              ...item,
                              quantity: Math.max(0, item.quantity - 1),
                            },
                          }))
                        }
                        aria-label={`Remove one ${item.name}`}
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() => add(id, item.name)}
                        aria-label={`Add one ${item.name}`}
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))
            ) : (
              <p className="empty-basket">
                Something good belongs here.
                <br />
                Follow the story and find your favourites.
              </p>
            )}
            <button
              className="primary-button"
              onClick={() => {
                setOpen(false);
                go(0.27);
              }}
            >
              Continue exploring <Arrow />
            </button>
            <p className="basket-caption">
              This story basket is a preview.
              <br />
              <Link href="/shop">
                Browse the farm shop for our full collection ↗
              </Link>
            </p>
          </section>
        </div>
      )}
    </div>
  );
}
