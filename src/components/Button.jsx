import "./Button.css";

// Reusable button/link. variant: "primary" | "secondary" | "light". Pass href for a link, or type for a button.
function Button({ children, href, variant = "primary", fullWidth = false, ...rest }) {
  const className = `btn btn--${variant}${fullWidth ? " btn--full" : ""}`;
  if (href) return <a href={href} className={className} {...rest}>{children}</a>;
  return <button className={className} {...rest}>{children}</button>;
}
export default Button;
