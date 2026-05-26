// Small reusable bits for the Spaceberry marketing site.

const Logo = ({ variant = "color" }) => {
  const src =
    variant === "white" ? "../../assets/logo/Logo-White.svg"
    : variant === "black" ? "../../assets/logo/Logo-Black.svg"
    : "../../assets/logo/Logo-Colored.svg";
  return <img src={src} alt="Spaceberry" />;
};

const Form = ({ name, ...rest }) => (
  <img src={`../../assets/forms/${name}.svg`} alt="" aria-hidden="true" {...rest} />
);

const Btn = ({ variant = "primary", size, children, arrow = false, ...rest }) => {
  const cls = ["btn", `btn-${variant}`, size === "lg" && "btn-lg"].filter(Boolean).join(" ");
  return (
    <button className={cls} {...rest}>
      {children}
      {arrow && <span aria-hidden="true">→</span>}
    </button>
  );
};

const Eyebrow = ({ children }) => <span className="section-eyebrow">{children}</span>;

const ScriptTag = ({ children, style, withArrow = true }) => (
  <span className="script-tag" style={style}>
    {children}
    {withArrow && <span className="arrow"> ↘</span>}
  </span>
);

Object.assign(window, { Logo, Form, Btn, Eyebrow, ScriptTag });
