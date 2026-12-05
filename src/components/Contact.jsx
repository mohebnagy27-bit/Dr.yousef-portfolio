import { useEffect, useRef, useState } from 'react'
import { contact, footerCredit } from '../data/contact.js'
import './Contact.css'

// Where a link points until its real destination is set in src/data/contact.js.
const UNSET_HREF = '#contact'

// Simple inline icons (Feather-style outlines), so no icon library is needed.
const iconProps = {
  width: 20,
  height: 20,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: 'false',
}

function MailIcon() {
  return (
    <svg {...iconProps}>
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  )
}

// A musical note.
function TikTokIcon() {
  return (
    <svg {...iconProps}>
      <path d="M15 3v12.5a4.5 4.5 0 1 1-4.5-4.5" />
      <path d="M15 3c.3 2.5 2.2 4.5 5 4.8" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg {...iconProps}>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  )
}

function FacebookIcon() {
  return (
    <svg {...iconProps}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}

// A value counts as "set" once it is a real web URL; placeholders like YOUR_TIKTOK_URL are not.
const isWebUrl = (value) => /^https?:\/\//i.test(value)

// Social profile link: opens in a new tab once a real URL is set in src/data/contact.js.
function socialLink(id, label, Icon, url) {
  const isSet = isWebUrl(url)
  return {
    id,
    label,
    Icon,
    href: isSet ? url : UNSET_HREF,
    ariaLabel: isSet ? `${label} (opens in a new tab)` : undefined,
  }
}

// Order here is the order on the page. Values come from src/data/contact.js.
const contactLinks = [
  {
    id: 'email',
    label: 'Email',
    Icon: MailIcon,
    href: contact.email.includes('@') ? `mailto:${contact.email}` : UNSET_HREF,
  },
  socialLink('tiktok', 'TikTok', TikTokIcon, contact.tiktok),
  socialLink('instagram', 'Instagram', InstagramIcon, contact.instagram),
  socialLink('facebook', 'Facebook', FacebookIcon, contact.facebook),
]

// Web links open in a new tab; mailto: and the unset placeholder stay in the page.
const externalProps = (href) =>
  isWebUrl(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {}

export default function Contact() {
  const sectionRef = useRef(null)
  const [visible, setVisible] = useState(false)

  // Reveal the green line once, when the whole section is in view.
  useEffect(() => {
    const section = sectionRef.current
    if (!section || typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return undefined
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        // "Whole section visible"; also accepts a section that fills the screen if it is taller.
        const fullyInView =
          entry.intersectionRatio >= 0.9 ||
          (entry.rootBounds && entry.intersectionRect.height >= entry.rootBounds.height * 0.9)
        if (fullyInView) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: Array.from({ length: 21 }, (_, i) => i / 20) },
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  const creditHref = footerCredit.url || UNSET_HREF

  return (
    <section
      className={`contact${visible ? ' is-visible' : ''}`}
      id="contact"
      ref={sectionRef}
      aria-labelledby="contact-title"
    >
      <div className="contact__main">
        <h2 className="contact__title" id="contact-title">
          Contact Us
        </h2>
        <div className="contact__line" aria-hidden="true" />

        <ul className="contact__links">
          {contactLinks.map(({ id, label, Icon, href, ariaLabel }) => (
            <li key={id}>
              <a className="contact__link" href={href} aria-label={ariaLabel} {...externalProps(href)}>
                <Icon />
                <span>{label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <footer className="contact__footer">
        <p>
          Designed &amp; Built by{' '}
          <a href={creditHref} {...externalProps(creditHref)}>
            {footerCredit.name}
          </a>
        </p>
      </footer>
    </section>
  )
}