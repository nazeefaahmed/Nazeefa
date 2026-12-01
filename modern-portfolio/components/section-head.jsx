// The chyron, as a component, so every section header on the site is the same
// object and they cannot drift apart. The red leading edge is deliberately
// constant rather than tinted per section: a signature only reads as one if it
// looks the same everywhere it appears.
export default function SectionHead({ children, count }) {
  return (
    <div className="chyron-rule">
      <h2 className="chyron">{children}</h2>
      {count != null && (
        <span className="meta ml-auto pb-2">
          {count} {count === 1 ? 'piece' : 'pieces'}
        </span>
      )}
    </div>
  );
}
