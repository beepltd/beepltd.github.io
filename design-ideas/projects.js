/*
 * Beep Ltd — Projects / Case studies
 * ----------------------------------
 * Every design idea in this folder reads its project list from here, so you
 * only need to edit this one file. Add, remove or reorder entries freely.
 *
 * Fields (all optional except title):
 *   title       Project / app name
 *   tagline     One-line description
 *   client      Who it was for
 *   year        e.g. "2021"
 *   tags        Short labels, e.g. ["iOS", "NFC"]
 *   problem     Case-study: the challenge
 *   solution    Case-study: what you built
 *   outcome     Case-study: the result
 *   link        URL (App Store, website…)
 *   linkLabel   Text for the link
 *   colour      Accent colour used by some designs
 *   icon        Path to an app icon / logo image, e.g. "icons/beeply.png"
 *               (square PNG, 512×512 works well). Leave empty for a
 *               coloured placeholder with the project's initial.
 *   placeholder true = an example slot that you should replace
 */
window.BEEP_PROJECTS = [
  {
    title: "Beep Scholars",
    tagline: "Passenger counting for school transport using ITSO smartcards",
    client: "Local Authorities",
    year: "",
    tags: ["ITSO", "Smartcards", "Data"],
    problem: "Local Authorities need to know who is actually travelling on closed-contract school services, but a full ITSO ticketing scheme is expensive to roll out.",
    solution: "Beep Scholars reads pupils' existing ITSO cards on board and reports passenger numbers back to the authority.",
    outcome: "Accurate ridership data for school services at a fraction of the cost of a full ITSO scheme.",
    link: "mailto:contact@beepltd.com?subject=Beep%20Scholars",
    linkLabel: "Ask about Beep Scholars",
    colour: "#f2b705",
    icon: ""
  },
  {
    title: "Beeply",
    tagline: "Check your UK travel pass with your phone",
    client: "Public app",
    year: "",
    tags: ["iOS", "NFC", "Consumer"],
    problem: "Passengers can't easily see what's loaded on their smartcard travel pass without finding a ticket machine or asking the driver.",
    solution: "An iPhone app that reads UK transit smartcard passes over NFC and shows what's on them.",
    outcome: "Passengers can check their pass from their pocket. It works with most UK smartcard passes.",
    link: "https://apps.apple.com/gb/app/beeply/id1544052023",
    linkLabel: "View on the App Store",
    colour: "#2a9d8f",
    icon: ""
  },
  {
    title: "Your next project",
    tagline: "Placeholder: replace with a real app or project",
    client: "Client name",
    year: "",
    tags: ["Tag", "Tag"],
    problem: "What problem did the client have?",
    solution: "What did Beep build?",
    outcome: "What changed as a result? Numbers work best here.",
    link: "",
    linkLabel: "",
    colour: "#e76f51",
    placeholder: true
  },
  {
    title: "Another project",
    tagline: "Placeholder: replace with a real app or project",
    client: "Client name",
    year: "",
    tags: ["Tag"],
    problem: "What problem did the client have?",
    solution: "What did Beep build?",
    outcome: "What changed as a result?",
    link: "",
    linkLabel: "",
    colour: "#6c63ff",
    placeholder: true
  }
];

/* Helper: render each project through a template function into an element. */
/*
 * Clients / partners logo strip (used by some designs).
 * logo: path to an image (SVG or transparent PNG works best). Leave it
 * empty to show a placeholder slot.
 */
window.BEEP_CLIENTS = [
  { name: "Client logo", logo: "", placeholder: true },
  { name: "Client logo", logo: "", placeholder: true },
  { name: "Client logo", logo: "", placeholder: true },
  { name: "Client logo", logo: "", placeholder: true },
  { name: "Client logo", logo: "", placeholder: true }
];

window.renderProjects = function (selector, template) {
  var el = document.querySelector(selector);
  if (!el) return;
  el.innerHTML = window.BEEP_PROJECTS.map(function (p, i) {
    p.tags = p.tags || [];
    return template(p, i);
  }).join("");
};

/* Helper: the 3×3 Beep dot logo as inline SVG in any colour. */
window.beepLogo = function (colour, size) {
  var c = [[8,8,7.17,.97],[25,8,5.9,.86],[42,8,4.95,.78],[8,25,4.6,.75],[25,25,5.7,.84],[42,25,6.86,.94],[8,42,5.33,.73],[25,42,4.03,.7],[42,42,5.14,.8]];
  return '<svg width="' + (size || 40) + '" height="' + (size || 40) + '" viewBox="0 0 50 50" aria-label="Beep">' +
    c.map(function (d) { return '<circle cx="' + d[0] + '" cy="' + d[1] + '" r="' + d[2] + '" fill="' + (colour || "#fff") + '" opacity="' + d[3] + '"/>'; }).join("") + "</svg>";
};
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll("[data-logo]").forEach(function (el) {
    el.innerHTML = window.beepLogo(el.getAttribute("data-logo"), el.getAttribute("data-size"));
  });
});
