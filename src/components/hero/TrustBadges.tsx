import './TrustBadges.css'

type Badge = {
    icon: string
    lines: [string, string]
}

const BADGES: Badge[] = [
    { icon: 'bi-shield', lines: ['Verified', 'Providers'] },
    { icon: 'bi-lock', lines: ['Secure &', 'Private'] },
    { icon: 'bi-cloud', lines: ['Global', 'Network'] },
    { icon: 'bi-headset', lines: ['Patient', 'Support 24/7'] },
]

const TrustBadges = () => {
    return (
        <ul className="trust" aria-label="Why patients trust MedRx">
            {BADGES.map((badge) => (
                <li className="trust__item" key={badge.lines.join(' ')}>
                    <i className={`bi ${badge.icon} trust__icon`} aria-hidden="true" />
                    <span className="trust__text">
                        <span>{badge.lines[0]}</span>
                        <span>{badge.lines[1]}</span>
                    </span>
                </li>
            ))}
        </ul>
    )
}

export default TrustBadges