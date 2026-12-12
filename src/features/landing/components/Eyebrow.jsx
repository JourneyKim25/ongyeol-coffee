export default function Eyebrow({ children, light = false }) {
  return (
    <p className={`eyebrow${light ? ' eyebrow--light' : ''}`}>
      <span className="eyebrow__line" />
      {children}
    </p>
  )
}
