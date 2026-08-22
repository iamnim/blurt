/* @ds-bundle: {"format":4,"namespace":"BlurtDesignSystem_3527c4","components":[{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Icon","sourcePath":"components/core/Icon.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"CountdownBar","sourcePath":"components/feedback/CountdownBar.jsx"},{"name":"Dialog","sourcePath":"components/feedback/Dialog.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Tooltip","sourcePath":"components/feedback/Tooltip.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Radio","sourcePath":"components/forms/Radio.jsx"},{"name":"SegmentedControl","sourcePath":"components/forms/SegmentedControl.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Slider","sourcePath":"components/forms/Slider.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"CategoryTile","sourcePath":"components/game/CategoryTile.jsx"},{"name":"ScoreRow","sourcePath":"components/game/ScoreRow.jsx"},{"name":"WordCard","sourcePath":"components/game/WordCard.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"},{"name":"TopBar","sourcePath":"components/navigation/TopBar.jsx"}],"sourceHashes":{"components/core/Badge.jsx":"823fffc79294","components/core/Button.jsx":"e08dc1fcc756","components/core/Card.jsx":"f19f1a93f5ee","components/core/Icon.jsx":"8ff12d3e9ece","components/core/IconButton.jsx":"bd929d298ceb","components/core/Tag.jsx":"75e80a371015","components/feedback/CountdownBar.jsx":"8bb0464e77a6","components/feedback/Dialog.jsx":"b040b3f891c0","components/feedback/Toast.jsx":"bfbff32e4e45","components/feedback/Tooltip.jsx":"53eab98cb2af","components/forms/Checkbox.jsx":"3a818fee649d","components/forms/Input.jsx":"b61648430024","components/forms/Radio.jsx":"cf526619fa90","components/forms/SegmentedControl.jsx":"58dc2e33a3ec","components/forms/Select.jsx":"f88c5db84fa5","components/forms/Slider.jsx":"3a9a5f485c5c","components/forms/Switch.jsx":"dbbba8339f18","components/game/CategoryTile.jsx":"7ce807238b90","components/game/ScoreRow.jsx":"166a67fa4962","components/game/WordCard.jsx":"c30c2b462af1","components/navigation/Tabs.jsx":"11910119ab0a","components/navigation/TopBar.jsx":"db083444d786","deploy/ai.js":"9d2f3f35d57b","deploy/app.js":"263a3769ae2d","deploy/config.js":"c25df144c5ef","deploy/proxy/src/index.js":"29e14732b42b","deploy/words.js":"b17734cacf47","ui_kits/game/App.jsx":"7a3a66c5c419","ui_kits/game/Home.jsx":"0c26ea3439b5","ui_kits/game/Play.jsx":"61c2fa1f13d8","ui_kits/game/Recap.jsx":"4afed4b38b14","ui_kits/game/Rules.jsx":"b8d011bbc6df","ui_kits/game/Setup.jsx":"0493060d9522","ui_kits/game/ai.js":"656aae4f5886","ui_kits/game/words.js":"b17734cacf47"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.BlurtDesignSystem_3527c4 = window.BlurtDesignSystem_3527c4 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Badge({
  children,
  tone = "neutral",
  style,
  ...rest
}) {
  const map = {
    neutral: ["var(--paper-2)", "var(--text-strong)"],
    go: ["var(--green-100)", "var(--ink-900)"],
    warn: ["var(--amber-100)", "var(--ink-900)"],
    stop: ["var(--coral-100)", "var(--coral-700)"],
    accent: ["var(--accent)", "var(--text-on-accent)"]
  };
  const [bg, fg] = map[tone] || map.neutral;
  return /*#__PURE__*/React.createElement("span", _extends({}, rest, {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "var(--s-1)",
      padding: "5px 10px",
      background: bg,
      color: fg,
      border: "2px solid var(--ink-900)",
      borderRadius: "var(--r-pill)",
      font: "var(--fw-bold) var(--text-caption)/1 var(--font-body)",
      letterSpacing: "var(--ls-caps)",
      textTransform: "uppercase",
      ...style
    }
  }), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Card({
  children,
  tone = "paper",
  flat,
  style,
  ...rest
}) {
  const bg = tone === "sunken" ? "var(--surface-sunken)" : tone === "inverse" ? "var(--surface-inverse)" : tone === "accent" ? "var(--accent-soft)" : "var(--surface-card)";
  return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    style: {
      background: bg,
      color: tone === "inverse" ? "var(--text-on-dark)" : "var(--text-body)",
      border: "var(--border-w) solid var(--ink-900)",
      borderRadius: "var(--r-lg)",
      boxShadow: flat ? "none" : "var(--shadow-block)",
      padding: "var(--s-5)",
      ...style
    }
  }), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Lucide (lucide-static via CDN) rendered as a currentColor mask — no hand-drawn SVG. */
function Icon({
  name,
  size = 20,
  style,
  ...rest
}) {
  const url = `https://unpkg.com/lucide-static@0.428.0/icons/${name}.svg`;
  return /*#__PURE__*/React.createElement("span", _extends({
    "aria-hidden": "true"
  }, rest, {
    style: {
      display: "inline-block",
      width: size,
      height: size,
      flex: "0 0 auto",
      background: "currentColor",
      WebkitMaskImage: `url(${url})`,
      maskImage: `url(${url})`,
      WebkitMaskSize: "contain",
      maskSize: "contain",
      WebkitMaskRepeat: "no-repeat",
      maskRepeat: "no-repeat",
      WebkitMaskPosition: "center",
      maskPosition: "center",
      ...style
    }
  }));
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Icon.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const SIZES = {
  sm: {
    padding: "8px 14px",
    font: "var(--fw-semibold) var(--text-label)/1 var(--font-body)",
    minHeight: 40,
    radius: "var(--r-sm)"
  },
  md: {
    padding: "13px 22px",
    font: "var(--fw-semibold) var(--text-body-md)/1 var(--font-body)",
    minHeight: 48,
    radius: "var(--r-md)"
  },
  lg: {
    padding: "18px 30px",
    font: "var(--fw-black) var(--text-heading)/1 var(--font-display)",
    minHeight: 64,
    radius: "var(--r-md)"
  },
  xl: {
    padding: "24px 40px",
    font: "var(--fw-black) var(--text-display)/1 var(--font-display)",
    minHeight: 84,
    radius: "var(--r-lg)"
  }
};
const TONES = {
  primary: {
    background: "var(--accent)",
    color: "var(--text-on-accent)",
    border: "var(--border-w) solid var(--ink-900)",
    shadow: "var(--shadow-block)"
  },
  secondary: {
    background: "var(--accent-2)",
    color: "var(--text-on-accent)",
    border: "var(--border-w) solid var(--ink-900)",
    shadow: "var(--shadow-block)"
  },
  neutral: {
    background: "var(--white)",
    color: "var(--text-strong)",
    border: "var(--border-w) solid var(--ink-900)",
    shadow: "var(--shadow-block)"
  },
  ghost: {
    background: "transparent",
    color: "var(--text-strong)",
    border: "var(--border-w) solid transparent",
    shadow: "none"
  }
};
function Button({
  children,
  tone = "primary",
  size = "md",
  icon,
  iconAfter,
  block,
  disabled,
  style,
  ...rest
}) {
  const s = SIZES[size] || SIZES.md,
    t = TONES[tone] || TONES.primary;
  return /*#__PURE__*/React.createElement("button", _extends({
    disabled: disabled
  }, rest, {
    style: {
      display: block ? "flex" : "inline-flex",
      width: block ? "100%" : undefined,
      alignItems: "center",
      justifyContent: "center",
      gap: "var(--s-2)",
      padding: s.padding,
      minHeight: s.minHeight,
      font: s.font,
      letterSpacing: size === "lg" || size === "xl" ? "var(--ls-display)" : "var(--ls-body)",
      background: t.background,
      color: t.color,
      border: t.border,
      borderRadius: s.radius,
      boxShadow: t.shadow,
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.4 : 1,
      transition: "transform var(--dur-fast) var(--ease-snap), box-shadow var(--dur-fast) var(--ease-snap), background var(--dur-fast) linear",
      ...style
    },
    onMouseDown: e => {
      if (!disabled && t.shadow !== "none") {
        e.currentTarget.style.transform = "translate(3px,3px)";
        e.currentTarget.style.boxShadow = "var(--shadow-press)";
      }
    },
    onMouseUp: e => {
      e.currentTarget.style.transform = "";
      e.currentTarget.style.boxShadow = t.shadow;
    },
    onMouseLeave: e => {
      e.currentTarget.style.transform = "";
      e.currentTarget.style.boxShadow = t.shadow;
    }
  }), icon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: size === "sm" ? 16 : size === "xl" ? 32 : 22
  }), children, iconAfter && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: iconAfter,
    size: size === "sm" ? 16 : size === "xl" ? 32 : 22
  }));
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function IconButton({
  name,
  label,
  tone = "neutral",
  size = 48,
  style,
  ...rest
}) {
  const bg = tone === "primary" ? "var(--accent)" : tone === "secondary" ? "var(--accent-2)" : tone === "ghost" ? "transparent" : "var(--white)";
  const fg = tone === "primary" || tone === "secondary" ? "var(--text-on-accent)" : "var(--text-strong)";
  return /*#__PURE__*/React.createElement("button", _extends({
    "aria-label": label,
    title: label
  }, rest, {
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: size,
      height: size,
      background: bg,
      color: fg,
      border: `var(--border-w) solid ${tone === "ghost" ? "transparent" : "var(--ink-900)"}`,
      borderRadius: "var(--r-pill)",
      boxShadow: tone === "ghost" ? "none" : "var(--shadow-block)",
      cursor: "pointer",
      transition: "transform var(--dur-fast) var(--ease-snap)",
      ...style
    }
  }), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: name,
    size: Math.round(size * 0.45)
  }));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Tag({
  children,
  selected,
  onClick,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    onClick: onClick,
    "aria-pressed": !!selected
  }, rest, {
    style: {
      padding: "10px 18px",
      minHeight: "var(--tap-min)",
      background: selected ? "var(--ink-900)" : "var(--white)",
      color: selected ? "var(--lime-500)" : "var(--text-strong)",
      border: "var(--border-w) solid var(--ink-900)",
      borderRadius: "var(--r-pill)",
      font: "var(--fw-semibold) var(--text-body-md)/1 var(--font-body)",
      cursor: "pointer",
      boxShadow: selected ? "var(--shadow-press)" : "var(--shadow-block)",
      transform: selected ? "translate(3px,3px)" : "none",
      transition: "all var(--dur-fast) var(--ease-snap)",
      ...style
    }
  }), children);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/feedback/CountdownBar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function CountdownBar({
  remaining = 30,
  total = 60,
  height = 18,
  style,
  ...rest
}) {
  const pct = Math.max(0, Math.min(1, remaining / total));
  const fill = pct > .5 ? "var(--status-go)" : pct > .2 ? "var(--status-warn)" : "var(--status-stop)";
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "progressbar",
    "aria-valuenow": remaining,
    "aria-valuemax": total
  }, rest, {
    style: {
      height,
      background: "var(--paper-3)",
      border: "var(--border-w) solid var(--ink-900)",
      borderRadius: "var(--r-pill)",
      overflow: "hidden",
      ...style
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      width: `${pct * 100}%`,
      height: "100%",
      background: fill,
      transition: "width 1s linear, background var(--dur-med) linear"
    }
  }));
}
Object.assign(__ds_scope, { CountdownBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/CountdownBar.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Dialog.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Dialog({
  open = true,
  title,
  children,
  footer,
  onClose,
  style,
  ...rest
}) {
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    role: "presentation",
    style: {
      position: "absolute",
      inset: 0,
      display: "grid",
      placeItems: "center",
      background: "rgba(16,16,20,.6)",
      backdropFilter: "blur(3px)",
      padding: "var(--s-5)",
      zIndex: 40
    }
  }, /*#__PURE__*/React.createElement("div", _extends({
    role: "dialog",
    "aria-modal": "true",
    "aria-label": title
  }, rest, {
    style: {
      width: "min(560px,100%)",
      maxHeight: "100%",
      overflow: "auto",
      background: "var(--surface-card)",
      border: "var(--border-w-thick) solid var(--ink-900)",
      borderRadius: "var(--r-lg)",
      boxShadow: "var(--shadow-block-lg)",
      padding: "var(--s-5)",
      ...style
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "flex-start",
      gap: "var(--s-4)",
      marginBottom: "var(--s-4)"
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      font: "var(--type-title)",
      flex: 1
    }
  }, title), onClose && /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    name: "x",
    label: "Close",
    size: 40,
    onClick: onClose
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      font: "var(--type-body)"
    }
  }, children), footer && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--s-3)",
      justifyContent: "flex-end",
      marginTop: "var(--s-5)"
    }
  }, footer)));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Toast({
  children,
  tone = "neutral",
  icon,
  style,
  ...rest
}) {
  const bg = tone === "go" ? "var(--green-500)" : tone === "stop" ? "var(--coral-500)" : "var(--ink-900)";
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "status"
  }, rest, {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "var(--s-3)",
      padding: "12px 18px",
      background: bg,
      color: "var(--white)",
      border: "var(--border-w) solid var(--ink-900)",
      borderRadius: "var(--r-pill)",
      boxShadow: "var(--shadow-lift)",
      font: "var(--type-label)",
      ...style
    }
  }), icon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 18
  }), children);
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tooltip.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Tooltip({
  children,
  label,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({}, rest, {
    style: {
      position: "relative",
      display: "inline-flex",
      ...style
    },
    onMouseEnter: e => {
      const t = e.currentTarget.querySelector("[data-tip]");
      if (t) t.style.opacity = 1;
    },
    onMouseLeave: e => {
      const t = e.currentTarget.querySelector("[data-tip]");
      if (t) t.style.opacity = 0;
    }
  }), children, /*#__PURE__*/React.createElement("span", {
    "data-tip": true,
    style: {
      position: "absolute",
      bottom: "calc(100% + 8px)",
      left: "50%",
      transform: "translateX(-50%)",
      whiteSpace: "nowrap",
      padding: "6px 10px",
      background: "var(--ink-900)",
      color: "var(--paper)",
      borderRadius: "var(--r-sm)",
      font: "var(--fw-medium) var(--text-caption)/1 var(--font-body)",
      opacity: 0,
      transition: "opacity var(--dur-fast) linear",
      pointerEvents: "none"
    }
  }, label));
}
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tooltip.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Checkbox({
  label,
  checked,
  onChange,
  disabled,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "var(--s-3)",
      minHeight: "var(--tap-min)",
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? .4 : 1,
      ...style
    }
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "checkbox",
    checked: checked,
    onChange: onChange,
    disabled: disabled
  }, rest, {
    style: {
      position: "absolute",
      opacity: 0,
      width: 0,
      height: 0
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "grid",
      placeItems: "center",
      width: 28,
      height: 28,
      background: checked ? "var(--ink-900)" : "var(--white)",
      color: "var(--lime-500)",
      border: "var(--border-w) solid var(--ink-900)",
      borderRadius: "var(--r-sm)"
    }
  }, checked && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "check",
    size: 18
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      font: "var(--type-body)",
      color: "var(--text-strong)"
    }
  }, label));
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Input({
  label,
  hint,
  invalid,
  style,
  id,
  ...rest
}) {
  const inputId = id || rest.name;
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: inputId,
    style: {
      display: "grid",
      gap: "var(--s-2)"
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      font: "var(--type-label)",
      color: "var(--text-strong)"
    }
  }, label), /*#__PURE__*/React.createElement("input", _extends({
    id: inputId
  }, rest, {
    style: {
      minHeight: "var(--tap-min)",
      padding: "12px 14px",
      background: "var(--white)",
      color: "var(--text-strong)",
      border: `var(--border-w) solid ${invalid ? "var(--coral-600)" : "var(--ink-900)"}`,
      borderRadius: "var(--r-sm)",
      font: "var(--type-body)",
      ...style
    }
  })), hint && /*#__PURE__*/React.createElement("span", {
    style: {
      font: "var(--fw-regular) var(--text-caption)/1.3 var(--font-body)",
      color: invalid ? "var(--coral-700)" : "var(--text-muted)"
    }
  }, hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Radio.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Radio({
  label,
  checked,
  name,
  onChange,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "var(--s-3)",
      minHeight: "var(--tap-min)",
      cursor: "pointer",
      ...style
    }
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "radio",
    name: name,
    checked: checked,
    onChange: onChange
  }, rest, {
    style: {
      position: "absolute",
      opacity: 0,
      width: 0,
      height: 0
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "grid",
      placeItems: "center",
      width: 28,
      height: 28,
      background: "var(--white)",
      border: "var(--border-w) solid var(--ink-900)",
      borderRadius: "var(--r-pill)"
    }
  }, checked && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 12,
      height: 12,
      borderRadius: "var(--r-pill)",
      background: "var(--accent)"
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      font: "var(--type-body)",
      color: "var(--text-strong)"
    }
  }, label));
}
Object.assign(__ds_scope, { Radio });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Radio.jsx", error: String((e && e.message) || e) }); }

// components/forms/SegmentedControl.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function SegmentedControl({
  options = [],
  value,
  onChange,
  size = "md",
  style,
  ...rest
}) {
  const pad = size === "lg" ? "0 26px" : "0 18px";
  const font = size === "lg" ? "var(--fw-black) var(--text-heading) var(--font-display)" : "var(--fw-semibold) var(--text-body-md) var(--font-body)";
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "tablist"
  }, rest, {
    style: {
      display: "flex",
      gap: 0,
      border: "var(--border-w) solid var(--ink-900)",
      borderRadius: "var(--r-md)",
      boxShadow: "var(--shadow-block)",
      background: "var(--white)",
      overflow: "hidden",
      alignItems: "stretch",
      flexShrink: 0,
      minHeight: "var(--tap-min)",
      ...style
    }
  }), options.map((o, i) => {
    const val = typeof o === "string" ? o : o.value,
      lab = typeof o === "string" ? o : o.label,
      on = val === value;
    return /*#__PURE__*/React.createElement("button", {
      key: val,
      role: "tab",
      "aria-selected": on,
      onClick: () => onChange && onChange(val),
      style: {
        flex: 1,
        display: "grid",
        placeItems: "center",
        textAlign: "center",
        whiteSpace: "nowrap",
        alignSelf: "stretch",
        padding: pad,
        minHeight: "var(--tap-min)",
        font,
        lineHeight: 1,
        letterSpacing: size === "lg" ? "var(--ls-display)" : undefined,
        background: on ? "var(--ink-900)" : "transparent",
        color: on ? "var(--lime-500)" : "var(--text-strong)",
        border: "none",
        borderLeft: i ? "var(--border-w) solid var(--ink-900)" : "none",
        cursor: "pointer",
        transition: "background var(--dur-fast) linear"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        display: "block",
        lineHeight: 1
      }
    }, lab));
  }));
}
Object.assign(__ds_scope, { SegmentedControl });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/SegmentedControl.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Select({
  label,
  options = [],
  style,
  id,
  ...rest
}) {
  const selId = id || rest.name;
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: selId,
    style: {
      display: "grid",
      gap: "var(--s-2)"
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      font: "var(--type-label)",
      color: "var(--text-strong)"
    }
  }, label), /*#__PURE__*/React.createElement("select", _extends({
    id: selId
  }, rest, {
    style: {
      minHeight: "var(--tap-min)",
      padding: "12px 14px",
      background: "var(--white)",
      color: "var(--text-strong)",
      border: "var(--border-w) solid var(--ink-900)",
      borderRadius: "var(--r-sm)",
      font: "var(--type-body)",
      appearance: "none",
      ...style
    }
  }), options.map(o => typeof o === "string" ? /*#__PURE__*/React.createElement("option", {
    key: o,
    value: o
  }, o) : /*#__PURE__*/React.createElement("option", {
    key: o.value,
    value: o.value
  }, o.label))));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Slider.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Slider({
  label,
  value = 1,
  min = 0,
  max = 2,
  step = 1,
  ticks,
  onChange,
  style,
  ...rest
}) {
  const pct = (value - min) / (max - min) * 100;
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: "grid",
      gap: "var(--s-2)",
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      font: "var(--type-label)",
      color: "var(--text-strong)"
    }
  }, /*#__PURE__*/React.createElement("span", null, label), ticks && /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--coral-600)"
    }
  }, ticks[value])), /*#__PURE__*/React.createElement("input", _extends({
    type: "range",
    min: min,
    max: max,
    step: step,
    value: value,
    onChange: e => onChange && onChange(Number(e.target.value))
  }, rest, {
    style: {
      appearance: "none",
      WebkitAppearance: "none",
      width: "100%",
      height: 22,
      margin: 0,
      background: "transparent",
      cursor: "pointer",
      backgroundImage: `linear-gradient(var(--coral-500),var(--coral-500))`,
      backgroundSize: `${pct}% 100%`,
      backgroundRepeat: "no-repeat",
      border: "var(--border-w) solid var(--ink-900)",
      borderRadius: "var(--r-pill)",
      boxSizing: "border-box"
    }
  })), ticks && /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      font: "500 11px/1 var(--font-mono)",
      color: "var(--text-muted)"
    }
  }, ticks.map(t => /*#__PURE__*/React.createElement("span", {
    key: t
  }, t))));
}
Object.assign(__ds_scope, { Slider });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Slider.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Switch({
  label,
  checked,
  onChange,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "var(--s-3)",
      minHeight: "var(--tap-min)",
      cursor: "pointer",
      ...style
    }
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "checkbox",
    role: "switch",
    checked: checked,
    onChange: onChange
  }, rest, {
    style: {
      position: "absolute",
      opacity: 0,
      width: 0,
      height: 0
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      alignItems: "center",
      width: 60,
      height: 34,
      padding: 3,
      background: checked ? "var(--accent)" : "var(--paper-3)",
      border: "var(--border-w) solid var(--ink-900)",
      borderRadius: "var(--r-pill)",
      transition: "background var(--dur-med) var(--ease-snap)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 22,
      height: 22,
      borderRadius: "var(--r-pill)",
      background: "var(--white)",
      border: "2px solid var(--ink-900)",
      transform: checked ? "translateX(22px)" : "none",
      transition: "transform var(--dur-med) var(--ease-bounce)"
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      font: "var(--type-body)",
      color: "var(--text-strong)"
    }
  }, label));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/game/CategoryTile.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function CategoryTile({
  name,
  count,
  icon = "shuffle",
  selected,
  onClick,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    onClick: onClick,
    "aria-pressed": !!selected
  }, rest, {
    style: {
      display: "grid",
      gap: "var(--s-2)",
      justifyItems: "start",
      textAlign: "left",
      padding: "var(--s-4)",
      minWidth: 150,
      background: selected ? "var(--accent)" : "var(--white)",
      color: selected ? "var(--white)" : "var(--text-strong)",
      border: "var(--border-w) solid var(--ink-900)",
      borderRadius: "var(--r-lg)",
      boxShadow: selected ? "var(--shadow-press)" : "var(--shadow-block)",
      transform: selected ? "translate(3px,3px)" : "none",
      cursor: "pointer",
      transition: "all var(--dur-fast) var(--ease-snap)",
      ...style
    }
  }), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 22
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      font: "var(--fw-black) var(--text-body-md)/1.05 var(--font-display)",
      letterSpacing: "var(--ls-display)"
    }
  }, name), count != null && /*#__PURE__*/React.createElement("span", {
    style: {
      font: "var(--fw-medium) var(--text-caption)/1 var(--font-body)",
      opacity: .75
    }
  }, count, " words"));
}
Object.assign(__ds_scope, { CategoryTile });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/game/CategoryTile.jsx", error: String((e && e.message) || e) }); }

// components/game/ScoreRow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function ScoreRow({
  word,
  got,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--s-3)",
      padding: "10px var(--s-4)",
      background: got ? "var(--green-100)" : "var(--paper-2)",
      border: "2px solid var(--ink-900)",
      borderRadius: "var(--r-sm)",
      font: "var(--type-body)",
      color: "var(--text-strong)",
      ...style
    }
  }), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: got ? "check" : "x",
    size: 18,
    style: {
      color: got ? "var(--green-500)" : "var(--coral-600)"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      textDecoration: got ? "none" : "line-through",
      opacity: got ? 1 : .6
    }
  }, word));
}
Object.assign(__ds_scope, { ScoreRow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/game/ScoreRow.jsx", error: String((e && e.message) || e) }); }

// components/game/WordCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function WordCard({
  word,
  tone = "paper",
  style,
  ...rest
}) {
  const box = React.useRef(null),
    txt = React.useRef(null);
  const dark = tone === "inverse";
  const fit = React.useCallback(() => {
    const b = box.current,
      t = txt.current;
    if (!b || !t) return;
    const availW = b.clientWidth - 32,
      availH = b.clientHeight - 24;
    if (availW <= 0 || availH <= 0) return;
    const fits = s => {
      t.style.fontSize = s + "px";
      return t.scrollWidth <= availW && t.scrollHeight <= availH;
    };
    let lo = 16,
      hi = 140,
      best = 16;
    while (hi - lo > 1) {
      const mid = Math.floor((lo + hi) / 2);
      if (fits(mid)) {
        best = mid;
        lo = mid;
      } else hi = mid;
    }
    if (fits(hi)) best = hi;
    t.style.fontSize = best + "px";
  }, []);
  React.useLayoutEffect(() => {
    fit();
    const raf = requestAnimationFrame(fit);
    const b = box.current;
    const ro = b ? new ResizeObserver(fit) : null;
    if (ro && b) ro.observe(b);
    return () => {
      cancelAnimationFrame(raf);
      if (ro) ro.disconnect();
    };
  }, [word, fit]);
  return /*#__PURE__*/React.createElement("div", _extends({
    ref: box
  }, rest, {
    style: {
      display: "grid",
      placeItems: "center",
      width: "100%",
      height: "100%",
      padding: "var(--s-3)",
      background: dark ? "var(--ink-900)" : tone === "accent" ? "var(--accent)" : "var(--white)",
      color: dark ? "var(--paper)" : tone === "accent" ? "var(--white)" : "var(--text-strong)",
      border: "var(--border-w-thick) solid var(--ink-900)",
      borderRadius: "var(--r-xl)",
      boxShadow: "var(--shadow-block-lg)",
      textAlign: "center",
      userSelect: "none",
      overflow: "hidden",
      ...style
    }
  }), /*#__PURE__*/React.createElement("span", {
    ref: txt,
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-black)",
      lineHeight: 0.95,
      letterSpacing: "-.03em",
      textWrap: "balance",
      maxWidth: "100%"
    }
  }, word));
}
Object.assign(__ds_scope, { WordCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/game/WordCard.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Tabs({
  tabs = [],
  value,
  onChange,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "tablist"
  }, rest, {
    style: {
      display: "flex",
      gap: "var(--s-5)",
      borderBottom: "var(--border-w) solid var(--ink-900)",
      ...style
    }
  }), tabs.map(t => {
    const val = typeof t === "string" ? t : t.value,
      lab = typeof t === "string" ? t : t.label,
      on = val === value;
    return /*#__PURE__*/React.createElement("button", {
      key: val,
      role: "tab",
      "aria-selected": on,
      onClick: () => onChange && onChange(val),
      style: {
        padding: "var(--s-3) 0",
        marginBottom: "calc(-1 * var(--border-w))",
        background: "none",
        border: "none",
        borderBottom: `var(--border-w-thick) solid ${on ? "var(--accent)" : "transparent"}`,
        font: "var(--fw-black) var(--text-body-lg)/1 var(--font-display)",
        letterSpacing: "var(--ls-display)",
        color: on ? "var(--text-strong)" : "var(--text-muted)",
        cursor: "pointer"
      }
    }, lab);
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// components/navigation/TopBar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function TopBar({
  title,
  onBack,
  right,
  tone = "paper",
  style,
  ...rest
}) {
  const dark = tone === "inverse";
  return /*#__PURE__*/React.createElement("header", _extends({}, rest, {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--s-3)",
      padding: "var(--s-2) var(--gutter-landscape)",
      background: dark ? "var(--surface-inverse)" : "transparent",
      color: dark ? "var(--text-on-dark)" : "var(--text-strong)",
      ...style
    }
  }), onBack && /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    name: "arrow-left",
    label: "Back",
    tone: dark ? "ghost" : "neutral",
    size: 38,
    onClick: onBack
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      font: "var(--fw-black) var(--text-body-lg)/1 var(--font-display)",
      letterSpacing: "var(--ls-display)"
    }
  }, title), /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: "auto",
      display: "flex",
      alignItems: "center",
      gap: "var(--s-2)"
    }
  }, right));
}
Object.assign(__ds_scope, { TopBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/TopBar.jsx", error: String((e && e.message) || e) }); }

// deploy/ai.js
try { (() => {
/* Blurt AI adapter — three ways to get random words, in order of preference.
   1) proxy   : a tiny serverless function you host (recommended for public sites; key stays server-side)
   2) direct  : OpenAI-compatible provider called straight from the browser with the player's own key
                (Groq, OpenRouter, Together, Ollama on localhost). The key is stored in this browser only.
   3) bundled : words.js, always available offline.
   Configure defaults below, or let players set it in the app's AI dialog. */
window.BlurtAI = (() => {
  const LS = "blurt.ai.config";
  const SITE = window.BLURT_CONFIG || {};
  const DEFAULTS = {
    mode: SITE.proxyUrl ? "proxy" : "bundled",
    // "proxy" | "direct" | "bundled"
    proxyUrl: SITE.proxyUrl || "",
    // set in config.js, or per-player in the AI dialog
    baseUrl: "https://api.groq.com/openai/v1",
    // any OpenAI-compatible endpoint
    model: "llama-3.3-70b-versatile",
    apiKey: ""
  };
  const load = () => {
    let saved = {};
    try {
      saved = JSON.parse(localStorage.getItem(LS) || "{}");
    } catch {}
    const cfg = {
      ...DEFAULTS,
      ...saved
    };
    // a proxy configured in config.js always wins over a stale saved one
    if (SITE.proxyUrl) {
      cfg.proxyUrl = SITE.proxyUrl;
      if (cfg.mode === "bundled") cfg.mode = "proxy";
    }
    return cfg;
  };
  const save = c => localStorage.setItem(LS, JSON.stringify(c));
  const TIERS = ["household names everyone knows", "moderately well known", "deeper cuts for enthusiasts"];
  const promptFor = (category, level, count, avoid) => "You generate charades words for a party game.\nCategory: " + category + "\nDifficulty: " + TIERS[level] + (avoid && avoid.length ? "\nAlready used, do not repeat any of these: " + avoid.join(", ") : "") + "\nReturn exactly " + count + " items as a JSON array of strings and nothing else. " + "Each item is 1-3 words, actable or describable, no duplicates, no numbering, no explanation. " + "Vary your picks widely across the category — do not return the obvious few every time.";
  const parse = raw => {
    const m = String(raw).match(/\[[\s\S]*\]/);
    const list = JSON.parse(m ? m[0] : raw);
    if (!Array.isArray(list) || !list.length) throw new Error("empty list");
    return list.map(String).map(s => s.trim()).filter(Boolean);
  };
  async function chat(cfg, prompt) {
    if (cfg.mode === "proxy") {
      const r = await fetch(cfg.proxyUrl, {
        method: "POST",
        headers: {
          "content-type": "application/json"
        },
        body: JSON.stringify({
          prompt
        })
      });
      if (!r.ok) throw new Error("proxy " + r.status);
      const d = await r.json();
      return d.text ?? d.choices?.[0]?.message?.content ?? "";
    }
    const r = await fetch(cfg.baseUrl.replace(/\/$/, "") + "/chat/completions", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: "Bearer " + cfg.apiKey
      },
      body: JSON.stringify({
        model: cfg.model,
        temperature: 1,
        messages: [{
          role: "user",
          content: prompt
        }]
      })
    });
    if (!r.ok) throw new Error("provider " + r.status);
    const d = await r.json();
    return d.choices?.[0]?.message?.content ?? "";
  }
  return {
    config: load,
    setConfig: c => save({
      ...load(),
      ...c
    }),
    enabled() {
      const c = load();
      return c.mode === "proxy" ? !!c.proxyUrl : c.mode === "direct" ? !!c.apiKey : false;
    },
    async words({
      category,
      level,
      count = 14,
      avoid = []
    }) {
      const cfg = load();
      if (!this.enabled()) throw new Error("AI not configured");
      return parse(await chat(cfg, promptFor(category, level, count, avoid.slice(-40))));
    }
  };
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "deploy/ai.js", error: String((e && e.message) || e) }); }

// deploy/app.js
try { (() => {
const LEVELS = ["Famous", "Tricky", "Deep cuts"];
const CATS = [["Movies", 220], ["Celebs", 260], ["Animals", 180], ["Actions", 140], ["Food", 160], ["Songs", 130]];
const S = {
  category: "Movies",
  mode: "Timed",
  duration: 60,
  level: 0,
  tilt: true
};
const $ = s => document.querySelector(s);
const shuffle = a => {
  const x = a.slice();
  for (let i = x.length - 1; i > 0; i--) {
    const j = 0 | Math.random() * (i + 1);
    [x[i], x[j]] = [x[j], x[i]];
  }
  return x;
};
const bundled = () => {
  const c = window.BlurtDeck[S.category] || window.BlurtDeck.Movies;
  return shuffle(c[Math.min(S.level, c.length - 1)]);
};
let queue = [],
  used = [],
  fetching = false,
  left = 0,
  timer = null,
  log = [];
function show(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.toggle("on", s.id === id));
}

/* ---- setup ---- */
function renderSetup() {
  $("#tiles").innerHTML = CATS.map(([n, c]) => `<button class="tile" aria-pressed="${S.category === n}" data-cat="${n}"><b>${n}</b><span>${c} words</span></button>`).join("");
  $("#mode").innerHTML = ["Timed", "No timer"].map(m => `<button aria-pressed="${S.mode === m}" data-mode="${m}">${m}</button>`).join("");
  $("#dur").innerHTML = [30, 60, 90].map(d => `<button aria-pressed="${S.duration === d}" data-dur="${d}">${d}s</button>`).join("");
  $("#dur").style.display = S.mode === "Timed" ? "" : "none";
  $("#level").value = S.level;
  $("#levelName").textContent = LEVELS[S.level];
  $("#tilt").checked = S.tilt;
  $("#aiState").textContent = window.BlurtAI.enabled() ? "on" : "not set up";
}
$("#tiles").onclick = e => {
  const b = e.target.closest("[data-cat]");
  if (b) {
    S.category = b.dataset.cat;
    renderSetup();
  }
};
$("#mode").onclick = e => {
  const b = e.target.closest("[data-mode]");
  if (b) {
    S.mode = b.dataset.mode;
    renderSetup();
  }
};
$("#dur").onclick = e => {
  const b = e.target.closest("[data-dur]");
  if (b) {
    S.duration = +b.dataset.dur;
    renderSetup();
  }
};
$("#level").oninput = e => {
  S.level = +e.target.value;
  $("#levelName").textContent = LEVELS[S.level];
};
$("#tilt").onchange = e => {
  S.tilt = e.target.checked;
};

/* ---- word fitting ---- */
function fitWord(box) {
  const t = box.querySelector("span"),
    aw = box.clientWidth - 32,
    ah = box.clientHeight - 24;
  if (aw <= 0 || ah <= 0) return;
  const fits = s => {
    t.style.fontSize = s + "px";
    return t.scrollWidth <= aw && t.scrollHeight <= ah;
  };
  let lo = 16,
    hi = 160,
    best = 16;
  while (hi - lo > 1) {
    const m = lo + hi >> 1;
    if (fits(m)) {
      best = m;
      lo = m;
    } else hi = m;
  }
  if (fits(hi)) best = hi;
  t.style.fontSize = best + "px";
}
addEventListener("resize", () => document.querySelectorAll(".word").forEach(fitWord));
function paintWord(box, w) {
  box.querySelector("span").textContent = w;
  fitWord(box);
}

/* ---- word queue: never repeats; AI tops it up in the background, always on ---- */
function badge(state) {
  const b = $("#aiBadge");
  if (!b) return;
  b.className = "badge" + (state === "ai" ? " ai" : "");
  b.textContent = state === "ai" ? "AI" : state === "loading" ? "AI…" : "deck";
}
function currentBox() {
  return S.mode === "Timed" ? $("#playWord") : $("#freeWord");
}
async function topUp() {
  if (fetching || !window.BlurtAI.enabled()) return;
  fetching = true;
  if (!queue.length || badgeState !== "ai") badge(badgeState === "ai" ? "ai" : "loading");
  try {
    const list = await window.BlurtAI.words({
      category: S.category,
      level: S.level,
      avoid: used
    });
    const seen = new Set([...used, ...queue].map(w => w.toLowerCase()));
    const fresh = shuffle(list).filter(w => !seen.has(w.toLowerCase()));
    if (fresh.length) {
      queue = queue.concat(fresh);
      badgeState = "ai";
      badge("ai");
    }
  } catch (e) {
    badge(badgeState === "ai" ? "ai" : "deck");
    console.warn("AI words unavailable:", e.message);
  } finally {
    fetching = false;
  }
}
let badgeState = "deck";
function advance() {
  if (queue.length) used.push(queue.shift());
  if (queue.length <= 3) topUp();
  if (!queue.length) queue = shuffle(used.splice(0, Math.max(1, used.length - 3)));
  paintWord(currentBox(), queue[0]);
}

/* ---- play ---- */
async function startRound() {
  queue = bundled();
  used = [];
  log = [];
  badgeState = "deck";
  if (S.mode === "Timed") {
    left = S.duration;
    show("play");
    badge(window.BlurtAI.enabled() ? "loading" : "deck");
    paintWord($("#playWord"), queue[0]);
    tick();
    step();
  } else {
    show("free");
    paintWord($("#freeWord"), queue[0]);
  }
  topUp();
}
function step() {
  $("#clock").textContent = "0:" + String(left).padStart(2, "0");
  const pct = Math.max(0, left / S.duration) * 100;
  const fill = $("#fill");
  fill.style.width = pct + "%";
  fill.style.background = pct > 50 ? "var(--green-500)" : pct > 20 ? "var(--amber-500)" : "var(--coral-600)";
  $("#got").textContent = log.filter(l => l.got).length + " got";
}
function tick() {
  clearInterval(timer);
  timer = setInterval(() => {
    left--;
    step();
    if (left <= 0) endRound();
  }, 1000);
}
function next(got) {
  log.push({
    word: queue[0],
    got
  });
  const box = $("#playWord");
  box.classList.toggle("hit", got);
  setTimeout(() => box.classList.remove("hit"), 300);
  advance();
}
function endRound() {
  clearInterval(timer);
  const got = log.filter(l => l.got).length;
  $("#score").textContent = got;
  $("#outOf").textContent = "guessed out of " + log.length;
  $("#recapList").innerHTML = log.slice(0, 5).map(l => `<div class="${l.got ? "got" : "miss"}"><span>${l.word}</span></div>`).join("") + (log.length > 5 ? `<em style="font-size:13px;color:var(--ink-500)">+${log.length - 5} more</em>` : "");
  show("recap");
}
$("#playWord").onclick = () => next(true);
$("#skip").onclick = () => next(false);
$("#gotit").onclick = () => next(true);
$("#endRound").onclick = endRound;

/* tilt to skip */
addEventListener("deviceorientation", e => {
  if (!S.tilt || !$("#play").classList.contains("on")) return;
  const b = e.beta;
  if (b == null) return;
  if (b < -35 && !window.__tilted) {
    window.__tilted = true;
    next(false);
  }
  if (b > -15) window.__tilted = false;
});

/* ---- nav ---- */
$("#play-btn").onclick = () => {
  renderSetup();
  show("setup");
};
$("#rules-btn").onclick = () => show("rules");
document.querySelectorAll("[data-home]").forEach(b => b.onclick = () => {
  clearInterval(timer);
  show("home");
});
$("#start").onclick = startRound;
$("#again").onclick = () => {
  renderSetup();
  show("setup");
};
$("#exitFree").onclick = () => {
  show("home");
};

/* ---- AI dialog ---- */
const sheet = $("#aiSheet");
$("#aiOpen").onclick = () => {
  const c = window.BlurtAI.config();
  $("#aiMode").value = c.mode;
  $("#aiProxy").value = c.proxyUrl;
  $("#aiBase").value = c.baseUrl;
  $("#aiModel").value = c.model;
  $("#aiKey").value = c.apiKey;
  sheet.classList.add("on");
};
$("#aiSave").onclick = () => {
  window.BlurtAI.setConfig({
    mode: $("#aiMode").value,
    proxyUrl: $("#aiProxy").value.trim(),
    baseUrl: $("#aiBase").value.trim(),
    model: $("#aiModel").value.trim(),
    apiKey: $("#aiKey").value.trim()
  });
  sheet.classList.remove("on");
  renderSetup();
};
$("#aiCancel").onclick = () => sheet.classList.remove("on");
renderSetup();
})(); } catch (e) { __ds_ns.__errors.push({ path: "deploy/app.js", error: String((e && e.message) || e) }); }

// deploy/config.js
try { (() => {
/* Edit this one line after you deploy the proxy, then the game uses AI for everyone
   who opens your site — no per-player setup, no key in the browser. */
window.BLURT_CONFIG = {
  proxyUrl: "" // e.g. "https://blurt-ai.yourname.workers.dev"
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "deploy/config.js", error: String((e && e.message) || e) }); }

// deploy/proxy/src/index.js
try { (() => {
/* Cloudflare Worker proxy for Blurt AI words.
   Deploy: wrangler deploy (or paste into the Workers dashboard editor).
   Secrets: wrangler secret put PROVIDER_KEY
   Vars:    PROVIDER_URL (default Groq), MODEL, ALLOW_ORIGIN (your Pages origin)
   Then in the game's AI dialog: mode = proxy, proxy URL = this worker's URL. */
let __ds_default_deploy_proxy_src_ugfq2;
try {
  __ds_default_deploy_proxy_src_ugfq2 = {
    async fetch(req, env) {
      const origin = env.ALLOW_ORIGIN || "*";
      const cors = {
        "access-control-allow-origin": origin,
        "access-control-allow-headers": "content-type"
      };
      if (req.method === "OPTIONS") return new Response(null, {
        headers: cors
      });
      if (req.method !== "POST") return new Response("POST only", {
        status: 405,
        headers: cors
      });
      const {
        prompt
      } = await req.json();
      if (typeof prompt !== "string" || prompt.length > 2000) return new Response("bad prompt", {
        status: 400,
        headers: cors
      });
      const r = await fetch((env.PROVIDER_URL || "https://api.groq.com/openai/v1") + "/chat/completions", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          authorization: "Bearer " + env.PROVIDER_KEY
        },
        body: JSON.stringify({
          model: env.MODEL || "llama-3.3-70b-versatile",
          temperature: 1,
          messages: [{
            role: "user",
            content: prompt
          }]
        })
      });
      const d = await r.json();
      return new Response(JSON.stringify({
        text: d.choices?.[0]?.message?.content ?? ""
      }), {
        status: r.ok ? 200 : 502,
        headers: {
          ...cors,
          "content-type": "application/json"
        }
      });
    }
  };
} catch {}
Object.assign(__ds_scope, { __ds_default_deploy_proxy_src_ugfq2 });
})(); } catch (e) { __ds_ns.__errors.push({ path: "deploy/proxy/src/index.js", error: String((e && e.message) || e) }); }

// deploy/words.js
try { (() => {
// Curated deck: tier 0 = famous, 1 = tricky, 2 = deep cuts.
window.BlurtDeck = {
  Movies: [["Titanic", "Jurassic Park", "The Lion King", "Star Wars", "Finding Nemo", "Jaws"], ["The Matrix", "Inception", "Gladiator", "Home Alone", "Shrek"], ["Fargo", "Whiplash", "Amélie", "Parasite"]],
  Celebs: [["Beyoncé", "Lionel Messi", "Taylor Swift", "Dwayne Johnson", "Oprah Winfrey"], ["Serena Williams", "Keanu Reeves", "Adele", "David Attenborough"], ["Cleopatra", "Frida Kahlo", "Nikola Tesla"]],
  Animals: [["Elephant", "Penguin", "Kangaroo", "Giraffe", "Octopus"], ["Flamingo", "Sloth", "Hedgehog", "Chameleon"], ["Platypus", "Axolotl", "Pangolin"]],
  Actions: [["Sneezing", "Swimming", "Dancing", "Brushing teeth"], ["Parallel parking", "Juggling", "Tying a tie"], ["Threading a needle", "Conducting an orchestra"]],
  Food: [["Pizza", "Spaghetti", "Ice cream", "Popcorn"], ["Ramen", "Guacamole", "Croissant"], ["Pavlova", "Baklava", "Kimchi"]],
  Songs: [["Happy Birthday", "Jingle Bells", "Baby Shark"], ["Bohemian Rhapsody", "Yesterday", "Africa"], ["Take Five", "Clair de Lune"]]
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "deploy/words.js", error: String((e && e.message) || e) }); }

// ui_kits/game/App.jsx
try { (() => {
function App() {
  const [screen, setScreen] = React.useState("home");
  const [log, setLog] = React.useState([]);
  const [state, setState] = React.useState({
    category: "Movies",
    mode: "Timed",
    duration: "60s",
    level: 0,
    tilt: true
  });
  const set = p => setState(s => ({
    ...s,
    ...p
  }));
  const endRound = l => {
    setLog(l || []);
    setScreen("recap");
  };
  return /*#__PURE__*/React.createElement(React.Fragment, null, screen === "home" && /*#__PURE__*/React.createElement(window.BlurtHome, {
    onStart: () => setScreen("setup"),
    onRules: () => setScreen("rules")
  }), screen === "setup" && /*#__PURE__*/React.createElement(window.BlurtSetup, {
    state: state,
    set: set,
    onBack: () => setScreen("home"),
    onGo: () => setScreen("play")
  }), screen === "play" && (state.mode === "Timed" ? /*#__PURE__*/React.createElement(window.BlurtTimedPlay, {
    state: state,
    onEnd: endRound
  }) : /*#__PURE__*/React.createElement(window.BlurtFreePlay, {
    state: state,
    onEnd: () => setScreen("home")
  })), screen === "recap" && /*#__PURE__*/React.createElement(window.BlurtRecap, {
    log: log,
    onAgain: () => setScreen("setup"),
    onHome: () => setScreen("home")
  }), screen === "rules" && /*#__PURE__*/React.createElement(window.BlurtRules, {
    onBack: () => setScreen("home")
  }));
}
window.BlurtApp = App;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/game/App.jsx", error: String((e && e.message) || e) }); }

// ui_kits/game/Home.jsx
try { (() => {
const {
  Button,
  Badge,
  Icon
} = window.BlurtDesignSystem_3527c4;
function Home({
  onStart,
  onRules
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: "100%",
      display: "grid",
      gridTemplateColumns: "1.15fr 1fr",
      background: "var(--paper)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      alignContent: "center",
      gap: "var(--s-4)",
      padding: "var(--s-6) var(--gutter-landscape)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "bl-caps",
    style: {
      color: "var(--coral-600)"
    }
  }, "Charades, no box required"), /*#__PURE__*/React.createElement("h1", {
    style: {
      font: "800 var(--text-hero)/0.9 var(--font-display)",
      letterSpacing: "-.05em"
    }
  }, "Blurt"), /*#__PURE__*/React.createElement("p", {
    style: {
      font: "400 var(--text-body-lg)/1.4 var(--font-body)",
      maxWidth: 340,
      margin: 0
    }
  }, "Pick a category, hold the phone up, and let your friends shout."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--s-3)",
      marginTop: "var(--s-2)"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    tone: "primary",
    size: "lg",
    icon: "play",
    onClick: onStart
  }, "Play"), /*#__PURE__*/React.createElement(Button, {
    tone: "neutral",
    size: "lg",
    onClick: onRules
  }, "Rules"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      placeItems: "center",
      background: "var(--ink-900)",
      position: "relative",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      background: "repeating-linear-gradient(135deg,transparent 0 22px,rgba(250,250,247,.05) 22px 24px)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "grid",
      gap: "var(--s-3)",
      justifyItems: "center"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "smartphone",
    size: 44,
    style: {
      color: "var(--lime-500)",
      transform: "rotate(90deg)"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      font: "800 26px/1.1 var(--font-display)",
      letterSpacing: "-.03em",
      color: "var(--paper)",
      textAlign: "center",
      maxWidth: 220
    }
  }, "Keep the phone sideways"), /*#__PURE__*/React.createElement(Badge, {
    tone: "accent"
  }, "2+ players"))));
}
window.BlurtHome = Home;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/game/Home.jsx", error: String((e && e.message) || e) }); }

// ui_kits/game/Play.jsx
try { (() => {
const {
  WordCard,
  CountdownBar,
  Button,
  Toast,
  IconButton,
  Badge
} = window.BlurtDesignSystem_3527c4;
function pickDeck(category, level) {
  const c = (window.BlurtDeck || {})[category] || (window.BlurtDeck || {}).Movies || [["Charades"]];
  return c[Math.min(level, c.length - 1)] || c[0];
}
function shuffle(a) {
  const x = a.slice();
  for (let i = x.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [x[i], x[j]] = [x[j], x[i]];
  }
  return x;
}

/* A queue that never repeats a word: bundled deck plays instantly, AI words are fetched
   in the background (always on) and appended, with used words sent as an avoid-list. */
function useWordQueue(state) {
  const [queue, setQueue] = React.useState(() => shuffle(pickDeck(state.category, state.level)));
  const [source, setSource] = React.useState("deck");
  const used = React.useRef([]);
  const fetching = React.useRef(false);
  const topUp = React.useCallback(() => {
    if (fetching.current || !window.BlurtAI || !window.BlurtAI.available()) return;
    fetching.current = true;
    setSource(s => s === "ai" ? "ai" : "loading");
    window.BlurtAI.words({
      category: state.category,
      level: state.level,
      avoid: used.current.slice(-40)
    }).then(list => {
      setQueue(q => {
        const seen = new Set([...used.current, ...q].map(w => w.toLowerCase()));
        const fresh = shuffle(list).filter(w => !seen.has(w.toLowerCase()));
        return fresh.length ? [...q, ...fresh] : q;
      });
      setSource("ai");
    }).catch(() => setSource(s => s === "ai" ? "ai" : "deck")).finally(() => {
      fetching.current = false;
    });
  }, [state.category, state.level]);
  React.useEffect(() => {
    used.current = [];
    setQueue(shuffle(pickDeck(state.category, state.level)));
    setSource("deck");
    topUp();
  }, [state.category, state.level, topUp]);
  const word = queue[0];
  const advance = React.useCallback(() => {
    setQueue(q => {
      if (q.length) used.current.push(q[0]);
      const rest = q.slice(1);
      if (rest.length <= 3) topUp();
      // never strand the player: recycle the least-recently-used words if nothing is left
      return rest.length ? rest : shuffle(used.current.slice(0, Math.max(1, used.current.length - 3)));
    });
  }, [topUp]);
  return [word, advance, source];
}
function TimedPlay({
  state,
  onEnd
}) {
  const [word, advance, source] = useWordQueue(state);
  const total = parseInt(state.duration, 10);
  const [left, setLeft] = React.useState(total);
  const [flash, setFlash] = React.useState(null);
  const [log, setLog] = React.useState([]);
  React.useEffect(() => {
    if (left <= 0) {
      onEnd(log);
      return;
    }
    const t = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(t);
  }, [left]);
  const next = got => {
    setFlash(got ? "go" : "stop");
    setTimeout(() => setFlash(null), 700);
    setLog(l => [...l, {
      word,
      got
    }]);
    advance();
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: "100%",
      display: "grid",
      gridTemplateRows: "auto 1fr auto",
      gap: "var(--s-2)",
      padding: "var(--s-2) var(--gutter-landscape)",
      background: "var(--paper)",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--s-3)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: "500 26px/1 var(--font-mono)",
      color: left <= 10 ? "var(--coral-600)" : "var(--ink-900)"
    }
  }, "0:", String(left).padStart(2, "0")), /*#__PURE__*/React.createElement(CountdownBar, {
    remaining: left,
    total: total,
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement(Badge, {
    tone: source === "ai" ? "accent" : "neutral"
  }, source === "loading" ? "AI…" : source === "ai" ? "AI" : "deck"), /*#__PURE__*/React.createElement(Badge, {
    tone: "go"
  }, log.filter(l => l.got).length, " got"), /*#__PURE__*/React.createElement(IconButton, {
    name: "x",
    label: "End round",
    size: 38,
    onClick: () => onEnd(log)
  })), /*#__PURE__*/React.createElement("div", {
    onClick: () => next(true),
    style: {
      cursor: "pointer",
      minHeight: 0
    }
  }, /*#__PURE__*/React.createElement(WordCard, {
    word: word,
    tone: flash === "go" ? "accent" : "paper"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--s-3)"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    tone: "neutral",
    size: "sm",
    icon: "x",
    onClick: () => next(false)
  }, "Skip"), /*#__PURE__*/React.createElement(Button, {
    tone: "primary",
    size: "sm",
    icon: "check",
    block: true,
    onClick: () => next(true)
  }, "Got it")), flash && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: "50%",
      bottom: 62,
      transform: "translateX(-50%)"
    }
  }, /*#__PURE__*/React.createElement(Toast, {
    tone: flash,
    icon: flash === "go" ? "check" : "x"
  }, flash === "go" ? "Got it" : "Skipped")));
}
function FreePlay({
  state,
  onEnd
}) {
  const [w,, source] = useWordQueue(state);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: "100%",
      display: "grid",
      gridTemplateRows: "auto 1fr auto",
      gap: "var(--s-2)",
      padding: "var(--s-2) var(--gutter-landscape)",
      background: "var(--ink-900)",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--s-3)",
      color: "var(--paper)"
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "neutral"
  }, "No timer"), /*#__PURE__*/React.createElement(Badge, {
    tone: source === "ai" ? "accent" : "neutral"
  }, source === "loading" ? "AI…" : source === "ai" ? "AI" : "deck"), /*#__PURE__*/React.createElement("span", {
    style: {
      font: "var(--type-label)",
      color: "var(--ink-300)"
    }
  }, "Ask yes/no questions until you hear a no."), /*#__PURE__*/React.createElement(IconButton, {
    name: "x",
    label: "Exit",
    tone: "ghost",
    size: 38,
    style: {
      marginLeft: "auto",
      color: "var(--paper)"
    },
    onClick: onEnd
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: 0
    }
  }, /*#__PURE__*/React.createElement(WordCard, {
    word: w,
    tone: "inverse"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    tone: "ghost",
    size: "sm",
    style: {
      color: "var(--paper)"
    },
    onClick: onEnd
  }, "Exit to menu")));
}
window.BlurtTimedPlay = TimedPlay;
window.BlurtFreePlay = FreePlay;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/game/Play.jsx", error: String((e && e.message) || e) }); }

// ui_kits/game/Recap.jsx
try { (() => {
const {
  ScoreRow,
  Button,
  Card,
  Icon
} = window.BlurtDesignSystem_3527c4;
function Recap({
  log = [],
  onAgain,
  onHome
}) {
  const got = log.filter(l => l.got).length;
  const shown = log.slice(0, 5),
    rest = log.length - shown.length;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: "100%",
      display: "grid",
      gridTemplateColumns: "0.9fr 1.1fr",
      background: "var(--paper)",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      alignContent: "center",
      justifyItems: "start",
      gap: "var(--s-2)",
      padding: "var(--s-4) var(--gutter-landscape)"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "trophy",
    size: 30,
    style: {
      color: "var(--coral-500)"
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "bl-caps"
  }, "Round over"), /*#__PURE__*/React.createElement("div", {
    style: {
      font: "800 82px/0.9 var(--font-display)",
      letterSpacing: "-.05em",
      color: "var(--ink-900)"
    }
  }, got), /*#__PURE__*/React.createElement("span", {
    style: {
      font: "var(--type-body)"
    }
  }, "guessed out of ", log.length), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--s-3)",
      marginTop: "var(--s-2)"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    tone: "primary",
    size: "sm",
    icon: "rotate-ccw",
    onClick: onAgain
  }, "Play again"), /*#__PURE__*/React.createElement(Button, {
    tone: "ghost",
    size: "sm",
    onClick: onHome
  }, "Menu"))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "var(--s-4) var(--gutter-landscape)",
      background: "var(--paper-2)",
      borderLeft: "3px solid var(--ink-900)",
      display: "grid",
      alignContent: "start",
      gap: "var(--s-2)",
      overflow: "hidden"
    }
  }, log.length === 0 && /*#__PURE__*/React.createElement(Card, {
    flat: true
  }, "No words played."), shown.map((l, i) => /*#__PURE__*/React.createElement(ScoreRow, {
    key: i,
    word: l.word,
    got: l.got
  })), rest > 0 && /*#__PURE__*/React.createElement("span", {
    style: {
      font: "var(--type-label)",
      color: "var(--text-muted)"
    }
  }, "+", rest, " more")));
}
window.BlurtRecap = Recap;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/game/Recap.jsx", error: String((e && e.message) || e) }); }

// ui_kits/game/Rules.jsx
try { (() => {
const {
  TopBar,
  Tabs,
  Card,
  Badge
} = window.BlurtDesignSystem_3527c4;
function Rules({
  onBack
}) {
  const [tab, setTab] = React.useState("Timed");
  const beat = (t, b) => /*#__PURE__*/React.createElement(Card, {
    key: t,
    style: {
      padding: "var(--s-3)",
      borderRadius: "var(--r-md)"
    }
  }, /*#__PURE__*/React.createElement("b", {
    style: {
      font: "800 15px/1.1 var(--font-display)"
    }
  }, t), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "4px 0 0",
      font: "400 13px/1.35 var(--font-body)"
    }
  }, b));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: "100%",
      display: "grid",
      gridTemplateRows: "auto auto 1fr",
      background: "var(--paper)",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement(TopBar, {
    title: "Rules",
    onBack: onBack,
    right: /*#__PURE__*/React.createElement(Badge, null, "2+ players"),
    style: {
      padding: "var(--s-2) var(--gutter-landscape)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "0 var(--gutter-landscape)"
    }
  }, /*#__PURE__*/React.createElement(Tabs, {
    tabs: ["Timed", "No timer"],
    value: tab,
    onChange: setTab
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "var(--s-3) var(--gutter-landscape)",
      display: "grid",
      gap: "var(--s-2)",
      gridTemplateColumns: "1fr 1fr",
      alignContent: "start",
      overflow: "hidden"
    }
  }, tab === "Timed" ? [beat("1 · Hold it up", "Phone sideways on your forehead, screen facing your team."), beat("2 · Shout clues", "Your team acts or describes. No saying the word."), beat("3 · Tap or tilt", "Tap for got it, tilt down to skip. Next word appears."), beat("4 · Beat the clock", "Guess as many as you can before time runs out.")] : [beat("1 · One word", "A single word stays on screen until you exit."), beat("2 · Yes or no only", "Ask yes/no questions. Keep going while the answer is yes."), beat("3 · Hear a no", "Your turn ends. Pass the phone and wait your turn."), beat("4 · No clock", "Play as long as you like — exit when everyone's done.")]));
}
window.BlurtRules = Rules;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/game/Rules.jsx", error: String((e && e.message) || e) }); }

// ui_kits/game/Setup.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  CategoryTile,
  SegmentedControl,
  Button,
  Switch,
  Slider,
  TopBar,
  Badge
} = window.BlurtDesignSystem_3527c4;
const CATEGORIES = [{
  name: "Movies",
  icon: "clapperboard",
  count: 220
}, {
  name: "Celebs",
  icon: "users",
  count: 260
}, {
  name: "Animals",
  icon: "rabbit",
  count: 180
}, {
  name: "Actions",
  icon: "person-standing",
  count: 140
}, {
  name: "Food",
  icon: "utensils",
  count: 160
}, {
  name: "Songs",
  icon: "music",
  count: 130
}];
const LEVELS = ["Famous", "Tricky", "Deep cuts"];
function Setup({
  state,
  set,
  onBack,
  onGo
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: "100%",
      display: "grid",
      gridTemplateRows: "auto 1fr auto",
      background: "var(--paper)",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement(TopBar, {
    title: "New game",
    onBack: onBack,
    right: /*#__PURE__*/React.createElement(Badge, null, LEVELS[state.level]),
    style: {
      padding: "var(--s-1) var(--gutter-landscape)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1.25fr 1fr",
      gap: "var(--s-4)",
      padding: "0 var(--gutter-landscape) var(--s-2)",
      minHeight: 0,
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3,1fr)",
      gridTemplateRows: "1fr 1fr",
      gap: "var(--s-2)",
      minHeight: 0
    }
  }, CATEGORIES.map(c => /*#__PURE__*/React.createElement(CategoryTile, _extends({
    key: c.name
  }, c, {
    selected: state.category === c.name,
    onClick: () => set({
      category: c.name
    }),
    style: {
      minWidth: 0,
      minHeight: 0,
      height: "100%",
      alignContent: "center",
      padding: "var(--s-2) var(--s-3)",
      gap: 0,
      borderRadius: "var(--r-md)",
      overflow: "hidden"
    }
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      alignContent: "start",
      gap: "var(--s-2)"
    }
  }, /*#__PURE__*/React.createElement(SegmentedControl, {
    options: ["Timed", "No timer"],
    value: state.mode,
    onChange: m => set({
      mode: m
    }),
    style: {
      width: "100%"
    }
  }), state.mode === "Timed" ? /*#__PURE__*/React.createElement(SegmentedControl, {
    options: ["30s", "60s", "90s"],
    value: state.duration,
    onChange: d => set({
      duration: d
    }),
    style: {
      width: "100%"
    }
  }) : /*#__PURE__*/React.createElement("span", {
    style: {
      font: "var(--type-body)",
      color: "var(--text-muted)"
    }
  }, "One word stays up until you exit."), /*#__PURE__*/React.createElement(Slider, {
    label: "Difficulty",
    value: state.level,
    onChange: v => set({
      level: v
    }),
    ticks: LEVELS
  }), /*#__PURE__*/React.createElement(Switch, {
    label: "Tilt to skip",
    checked: state.tilt,
    onChange: () => set({
      tilt: !state.tilt
    })
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--s-4)",
      padding: "0 var(--gutter-landscape) var(--s-2)"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    tone: "primary",
    size: "sm",
    icon: "play",
    style: {
      marginLeft: "auto"
    },
    onClick: onGo
  }, "Start")));
}
window.BlurtSetup = Setup;
window.BlurtCategories = CATEGORIES;
window.BlurtLevels = LEVELS;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/game/Setup.jsx", error: String((e && e.message) || e) }); }

// ui_kits/game/ai.js
try { (() => {
// AI word generation. Uses the built-in Claude helper (no key, no SDK); falls back to the bundled deck.
window.BlurtAI = {
  available: () => !!(window.claude && window.claude.complete),
  async words({
    category,
    level,
    count = 12,
    avoid = []
  }) {
    const tiers = ["household names everyone knows", "moderately well known", "deeper cuts for enthusiasts"];
    const prompt = "You generate charades words for a party game.\n" + "Category: " + category + "\nDifficulty: " + tiers[level] + "\n" + (avoid.length ? "Already used, do not repeat any of these: " + avoid.join(", ") + "\n" : "") + "Return exactly " + count + " items as a JSON array of strings, nothing else. " + "Each item is 1-3 words, actable or describable, no explanations, no numbering, no duplicates. " + "Vary your picks widely across the category — do not return the obvious few every time.";
    const raw = await window.claude.complete({
      messages: [{
        role: "user",
        content: prompt
      }],
      max_tokens: 400
    });
    const m = raw.match(/\[[\s\S]*\]/);
    const list = JSON.parse(m ? m[0] : raw);
    if (!Array.isArray(list) || !list.length) throw new Error("bad response");
    return list.map(String).filter(Boolean);
  }
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/game/ai.js", error: String((e && e.message) || e) }); }

// ui_kits/game/words.js
try { (() => {
// Curated deck: tier 0 = famous, 1 = tricky, 2 = deep cuts.
window.BlurtDeck = {
  Movies: [["Titanic", "Jurassic Park", "The Lion King", "Star Wars", "Finding Nemo", "Jaws"], ["The Matrix", "Inception", "Gladiator", "Home Alone", "Shrek"], ["Fargo", "Whiplash", "Amélie", "Parasite"]],
  Celebs: [["Beyoncé", "Lionel Messi", "Taylor Swift", "Dwayne Johnson", "Oprah Winfrey"], ["Serena Williams", "Keanu Reeves", "Adele", "David Attenborough"], ["Cleopatra", "Frida Kahlo", "Nikola Tesla"]],
  Animals: [["Elephant", "Penguin", "Kangaroo", "Giraffe", "Octopus"], ["Flamingo", "Sloth", "Hedgehog", "Chameleon"], ["Platypus", "Axolotl", "Pangolin"]],
  Actions: [["Sneezing", "Swimming", "Dancing", "Brushing teeth"], ["Parallel parking", "Juggling", "Tying a tie"], ["Threading a needle", "Conducting an orchestra"]],
  Food: [["Pizza", "Spaghetti", "Ice cream", "Popcorn"], ["Ramen", "Guacamole", "Croissant"], ["Pavlova", "Baklava", "Kimchi"]],
  Songs: [["Happy Birthday", "Jingle Bells", "Baby Shark"], ["Bohemian Rhapsody", "Yesterday", "Africa"], ["Take Five", "Clair de Lune"]]
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/game/words.js", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.CountdownBar = __ds_scope.CountdownBar;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Tooltip = __ds_scope.Tooltip;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.SegmentedControl = __ds_scope.SegmentedControl;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Slider = __ds_scope.Slider;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.CategoryTile = __ds_scope.CategoryTile;

__ds_ns.ScoreRow = __ds_scope.ScoreRow;

__ds_ns.WordCard = __ds_scope.WordCard;

__ds_ns.Tabs = __ds_scope.Tabs;

__ds_ns.TopBar = __ds_scope.TopBar;

})();
