import Logo from './Logo.jsx'

const NAV = [
  { label: 'Stationhead', href: '#stationhead' },
  { label: 'Videos', href: '#videos' },
  { label: 'Follow', href: '#follow' },
]

export default function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="/" aria-label="Jihyo Global Union, home">
        <Logo className="brand__mark" />
        <span className="brand__name">Jihyo Global</span>
      </a>
      <nav aria-label="Sections">
        <ul className="site-nav">
          {NAV.map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
