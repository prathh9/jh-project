export default function Logo({ className = '', title }) {
  return (
    <span
      className={`logo ${className}`}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    />
  )
}
