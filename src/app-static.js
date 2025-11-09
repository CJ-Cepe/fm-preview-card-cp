const { createElement } = React;
const { createRoot } = ReactDOM;

/*
- not truly reusable React components, but rather static React Elements created once when the file loads


*/

// image
const CardImage = createElement(
  "picture",
  { className: "card-visual", "aria-hidden": "true" },
  createElement("source", {
    srcSet: "./images/image-header-desktop.jpg",
    media: "(min-width: 820px)",
  }),
  createElement("img", {
    src: "./images/image-header-mobile.jpg",
    alt: "Business team working with data analytics",
    className: "card-image",
  })
);

// header
const CardHeader = createElement(
  "header",
  { className: "card-header" },
  createElement(
    "h1",
    { className: "card-title" },
    "Get insights that help your business grow."
  ),
  createElement(
    "p",
    { className: "card-desc" },
    "Discover the benefits of data analytics and make better decisions regarding revenue, customer experience, and overall efficiency."
  )
);

// footer
const StatItem = ({ value, label }) =>
  createElement(
    "li",
    { className: "stat-item" },
    createElement("span", { className: "stat-value" }, value),
    createElement("span", { className: "stat-label" }, label)
  );

const CardFooter = createElement(
  "footer",
  { className: "card-stats" },
  createElement(
    "ul",
    { className: "stats-list" },
    createElement(StatItem, { value: "10k+", label: "Companies" }),
    createElement(StatItem, { value: "314", label: "Templates" }),
    createElement(StatItem, { value: "12m+", label: "Queries" })
  )
);

// root
const root = createRoot(document.getElementById("root"));
root.render(
  createElement(
    "section",
    { className: "previewCard" },
    CardImage,
    CardHeader,
    CardFooter
  )
);
