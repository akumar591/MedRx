import "./PlatformCapabilities.css";

type Capability = {
    icon: string;
    lines: [string, string];
};

const CAPABILITIES: Capability[] = [
    { icon: "bi-person-video2", lines: ["Doctor", "Onboarding"] },
    { icon: "bi-handshake", lines: ["Hospital", "Partnerships"] },
    { icon: "bi-capsule-pill", lines: ["Pharmacy", "Integration"] },
    { icon: "bi-calendar", lines: ["Appointment", "Booking"] },
    { icon: "bi-camera-video", lines: ["Teleconsultation", "(Video / Audio)"] },
    { icon: "bi-prescription2", lines: ["Electronic", "Prescriptions"] },
    { icon: "bi-folder-plus", lines: ["Medical", "Records (EMR)"] },
    { icon: "bi-globe", lines: ["International", "Patient Management"] },
    { icon: "bi-credit-card", lines: ["Secure", "Payment Processing"] },
];

const PlatformCapabilities = () => {
    return (
        <section className="pcap" aria-labelledby="pcap-title">
            <div className="pcap__card">
                <div className="pcap__head">
                    <h2 className="pcap__title" id="pcap-title">
                        Platform Capabilities
                    </h2>
                    <span className="pcap__line" aria-hidden="true" />
                </div>

                <ul className="pcap__list">
                    {CAPABILITIES.map((item) => (
                        <li className="pcap__item" key={item.icon}>
                            <i className={`bi ${item.icon} pcap__icon`} aria-hidden="true" />
                            <span className="pcap__label">
                                <span>{item.lines[0]}</span>
                                <span>{item.lines[1]}</span>
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
};

export default PlatformCapabilities;