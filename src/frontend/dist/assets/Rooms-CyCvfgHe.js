import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, B as Button } from "./index-D4w6fuFr.js";
import { R as RoomCard } from "./RoomCard-B3V9R0vv.js";
import { B as Badge } from "./badge-C4w5iFvT.js";
import { S as SAMPLE_ROOMS } from "./backend-CatUUp9Q.js";
import "./wifi-pHupqmWx.js";
import "./users-MXFf7qQ4.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["line", { x1: "21", x2: "14", y1: "4", y2: "4", key: "obuewd" }],
  ["line", { x1: "10", x2: "3", y1: "4", y2: "4", key: "1q6298" }],
  ["line", { x1: "21", x2: "12", y1: "12", y2: "12", key: "1iu8h1" }],
  ["line", { x1: "8", x2: "3", y1: "12", y2: "12", key: "ntss68" }],
  ["line", { x1: "21", x2: "16", y1: "20", y2: "20", key: "14d8ph" }],
  ["line", { x1: "12", x2: "3", y1: "20", y2: "20", key: "m0wm8r" }],
  ["line", { x1: "14", x2: "14", y1: "2", y2: "6", key: "14e1ph" }],
  ["line", { x1: "8", x2: "8", y1: "10", y2: "14", key: "1i6ji0" }],
  ["line", { x1: "16", x2: "16", y1: "18", y2: "22", key: "1lctlv" }]
];
const SlidersHorizontal = createLucideIcon("sliders-horizontal", __iconNode);
const FILTERS = [
  { label: "All Rooms", value: "all" },
  { label: "Standard", value: "standard" },
  { label: "Deluxe", value: "deluxe" },
  { label: "Suite", value: "suite" },
  { label: "Penthouse", value: "penthouse" }
];
const SORT_OPTIONS = [
  { label: "Price: Low to High", value: "price_asc" },
  { label: "Price: High to Low", value: "price_desc" },
  { label: "Name A–Z", value: "name_asc" }
];
function Rooms() {
  const [activeFilter, setActiveFilter] = reactExports.useState("all");
  const [sortBy, setSortBy] = reactExports.useState("price_asc");
  const [showAvailableOnly, setShowAvailableOnly] = reactExports.useState(false);
  const filtered = SAMPLE_ROOMS.filter(
    (r) => activeFilter === "all" || r.type === activeFilter
  ).filter((r) => !showAvailableOnly || r.available).sort((a, b) => {
    if (sortBy === "price_asc") return a.pricePerNight - b.pricePerNight;
    if (sortBy === "price_desc") return b.pricePerNight - a.pricePerNight;
    return a.name.localeCompare(b.name);
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "rooms.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card border-b border-border py-14", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-[0.25em] text-primary font-body mb-2", children: "Accommodations" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl sm:text-5xl font-bold text-foreground mb-4", children: "Rooms & Suites" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body max-w-xl mx-auto leading-relaxed", children: "Choose from our collection of thoughtfully designed rooms and suites — each a sanctuary of comfort, style, and impeccable service." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "sticky top-16 z-40 bg-card/90 backdrop-blur-sm border-b border-border py-4 shadow-welcome",
        "data-ocid": "rooms.filters.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "fieldset",
            {
              className: "flex flex-wrap gap-2 border-0 p-0 m-0",
              "aria-label": "Filter rooms by type",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("legend", { className: "sr-only", children: "Filter rooms by type" }),
                FILTERS.map(({ label, value }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: activeFilter === value ? "default" : "outline",
                    size: "sm",
                    className: `font-body text-xs tracking-wide transition-smooth ${activeFilter === value ? "gradient-warm text-primary-foreground border-0" : "border-border hover:border-primary hover:text-primary"}`,
                    onClick: () => setActiveFilter(value),
                    "data-ocid": `rooms.filter.${value}.tab`,
                    children: label
                  },
                  value
                ))
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2 text-sm text-muted-foreground font-body cursor-pointer", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "checkbox",
                  checked: showAvailableOnly,
                  onChange: (e) => setShowAvailableOnly(e.target.checked),
                  className: "accent-primary",
                  "data-ocid": "rooms.available_only.checkbox"
                }
              ),
              "Available only"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SlidersHorizontal, { className: "w-4 h-4 text-muted-foreground" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "select",
                {
                  value: sortBy,
                  onChange: (e) => setSortBy(e.target.value),
                  className: "text-sm font-body bg-card border border-border rounded-md px-3 py-1.5 text-foreground focus:outline-none focus:ring-1 focus:ring-primary",
                  "data-ocid": "rooms.sort.select",
                  children: SORT_OPTIONS.map(({ label, value }) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value, children: label }, value))
                }
              )
            ] })
          ] })
        ] }) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-12 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground font-body", children: [
          "Showing",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-semibold", children: filtered.length }),
          " ",
          "of",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-semibold", children: SAMPLE_ROOMS.length }),
          " ",
          "accommodations"
        ] }),
        activeFilter !== "all" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Badge,
          {
            variant: "secondary",
            className: "font-body text-xs capitalize",
            children: [
              activeFilter,
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setActiveFilter("all"),
                  className: "ml-2 hover:text-destructive transition-colors",
                  "aria-label": "Clear filter",
                  children: "×"
                }
              )
            ]
          }
        )
      ] }),
      filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-20", "data-ocid": "rooms.empty_state", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-xl text-foreground mb-2", children: "No rooms match your filters" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body mb-6", children: "Try adjusting your filters to see more options." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: () => {
              setActiveFilter("all");
              setShowAvailableOnly(false);
            },
            variant: "outline",
            className: "font-body",
            children: "Clear Filters"
          }
        )
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8",
          "data-ocid": "rooms.list",
          children: filtered.map((room, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(RoomCard, { room, index: i + 1 }, room.id))
        }
      )
    ] }) })
  ] });
}
export {
  Rooms as default
};
