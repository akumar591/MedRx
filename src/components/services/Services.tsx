import React from 'react'
import './Services.css'

type IconKey = 'doctor' | 'hospital' | 'pharmacy' | 'diagnostics' | 'tourism'

type Service = {
    key: IconKey
    name: string
    text: string
    href: string
}

const SERVICES: Service[] = [
    { key: 'doctor', name: 'Doctor Consultation', text: 'Trusted doctors', href: '#doctors' },
    { key: 'hospital', name: 'Hospitals & Treatment', text: 'Partner hospitals', href: '#hospitals' },
    { key: 'pharmacy', name: 'Pharmacy Partners', text: 'Order medicines', href: '#pharmacy' },
    { key: 'diagnostics', name: 'Diagnostics & Lab Tests', text: 'Book diagnostics', href: '#diagnostics' },
    { key: 'tourism', name: 'Medical Tourism', text: 'Treatment abroad', href: '#medical-tourism' },
]

const ICONS: Record<IconKey, React.ReactNode> = {
    doctor: (
        <>
            <path d="M11 2v2M5 2v2M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1M8 15a6 6 0 0 0 12 0v-3" />
            <circle cx="20" cy="10" r="2" />
        </>
    ),
    hospital: (
        <path d="M12 6v4M14 8h-4M14 21v-3a2 2 0 0 0-4 0v3M18 12h2a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-9a2 2 0 0 1 2-2h2M18 21V5a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16" />
    ),
    pharmacy: (
        <path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7ZM8.5 8.5l7 7" />
    ),
    diagnostics: (
        <path d="M6 18h8M3 22h18M14 22a7 7 0 1 0 0-14h-1M9 14h2M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2ZM12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3" />
    ),
    tourism: (
        <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2Z" />
    ),
}

const ServiceIcon = ({ name }: { name: IconKey }) => (
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
    >
        {ICONS[name]}
    </svg>
)

const Services = () => (
    <section className="services" aria-labelledby="services-title">
        <div className="services__container">
            <h2 className="services__title" id="services-title">
                Our Healthcare Services
            </h2>

            <ul className="services__list">
                {SERVICES.map((service) => (
                    <li className="services__item" key={service.key}>
                        <a href={service.href} className="services__card">
                            <span className="services__icon">
                                <ServiceIcon name={service.key} />
                            </span>
                            <span className="services__info">
                                <span className="services__name">{service.name}</span>
                                <span className="services__text">{service.text}</span>
                            </span>
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    </section>
)

export default Services