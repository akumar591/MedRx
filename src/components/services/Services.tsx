import React from 'react'
import './Services.css'

type IconKey = 'doctor' | 'hospital' | 'pharmacy' | 'diagnostics' | 'tourism'

type Service = {
    key: IconKey
    lines: [string, string]
    href: string
    tone?: 'red'
}

const SERVICES: Service[] = [
    { key: 'doctor', lines: ['Doctor', 'Consultation'], href: '#doctors' },
    { key: 'hospital', lines: ['Hospitals &', 'Treatment'], href: '#hospitals' },
    { key: 'pharmacy', lines: ['Pharmacy', 'Partners'], href: '#pharmacy', tone: 'red' },
    { key: 'diagnostics', lines: ['Diagnostics', '& Lab Tests'], href: '#diagnostics' },
    { key: 'tourism', lines: ['Medical', 'Tourism'], href: '#medical-tourism' },
]

const ICONS: Record<IconKey, React.ReactNode> = {
    doctor: (
        <>
            <circle cx="24" cy="14" r="8" />
            <path d="M8 42c0-9 7-15 16-15s16 6 16 15" />
            <path d="M18 28.5l6 8 6-8" />
        </>
    ),
    hospital: (
        <>
            <rect x="6" y="18" width="36" height="24" rx="2" />
            <rect x="16" y="4" width="16" height="14" rx="2" />
            <path d="M24 7.5v7M20.5 11h7" />
            <path d="M20 42V32h8v10" />
            <path d="M11 25h4M33 25h4M11 31h4M33 31h4" />
        </>
    ),
    pharmacy: (
        <g transform="rotate(-45 24 24)">
            <rect x="5" y="15" width="38" height="18" rx="9" />
            <path d="M24 15v18" />
        </g>
    ),
    diagnostics: (
        <>
            <path d="M19 6h10" />
            <path d="M21 6v13L9.5 37.5A3.5 3.5 0 0 0 12.5 43h23a3.5 3.5 0 0 0 3-5.5L27 19V6" />
            <path d="M14.5 31h19" />
        </>
    ),
    tourism: (
        <g transform="scale(2)" strokeWidth={1}>
            <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
        </g>
    ),
}

const ServiceIcon = ({ name }: { name: IconKey }) => (
    <svg
        className="services__icon"
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
    >
        {ICONS[name]}
    </svg>
)

const Services = () => {
    return (
        <section className="services" aria-labelledby="services-title">
            <div className="container-fluid services__container">
                <div className="row align-items-center services__row">
                    {/* Title */}
                    <div className="col-12 col-xl-auto">
                        <h2 className="services__title" id="services-title">
                            Our Healthcare Services
                        </h2>
                        <span className="services__line" aria-hidden="true" />
                    </div>

                    {/* Cards */}
                    <div className="col-12 col-xl">
                        <ul className="row services__list">
                            {SERVICES.map((service) => (
                                <li className="col-12 col-sm-6 col-lg-4 col-xl" key={service.key}>
                                    <a
                                        href={service.href}
                                        className={`services__card${service.tone ? ` services__card--${service.tone}` : ''}`}
                                    >
                                        <ServiceIcon name={service.key} />

                                        <span className="services__name">
                                            <span>{service.lines[0]}</span>
                                            <span>{service.lines[1]}</span>
                                        </span>

                                        <svg
                                            className="services__arrow"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth={2}
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            aria-hidden="true"
                                            focusable="false"
                                        >
                                            <path d="M4 12h16M14 6l6 6-6 6" />
                                        </svg>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Services