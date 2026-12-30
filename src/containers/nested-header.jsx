import React from "react";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

// a plain link, for apps without a router
const Anchor = ({ to, children, ...rest }) => (
  <a href={to} {...rest}>
    {children}
  </a>
);

// A page heading under other pages, e.g. "Settings > Configuration": each of the
// `parents` ({ label, href }) links to its page, with a chevron after it, then `text`.
// A parent without an href is plain text (e.g. a period that has no page).
// `linkComponent` renders the links, with `to` (e.g. react-router's Link, to navigate
// without a page load); by default they're <a> tags. Goes inside an <h1>.
export default function NestedHeader({
  parents = [],
  text,
  linkComponent: LinkComponent = Anchor,
}) {
  return (
    <span className="nested-header">
      {parents.map(({ label, href }, index) => (
        <React.Fragment key={index}>
          {href ? (
            <LinkComponent to={href}>{label}</LinkComponent>
          ) : (
            <span>{label}</span>
          )}
          <ChevronRightIcon className="chevron" sx={{ fontSize: 22 }} />
        </React.Fragment>
      ))}
      <span>{text}</span>
      <style jsx>{`
        .nested-header {
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }
        /* the link and the icon render their own elements, so :global */
        .nested-header :global(a) {
          color: inherit;
          transition: color 150ms;
        }
        /* like the icon buttons: the highlight color */
        .nested-header :global(a:hover) {
          color: var(--highlight-color, #000);
        }
        .nested-header :global(.chevron) {
          display: block;
          color: rgba(0, 0, 0, 0.5);
        }
      `}</style>
    </span>
  );
}
