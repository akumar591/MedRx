import "./WhyChoose.css";

type Reason = {
    icon: string;
    lines: [string, string];
};

const REASONS: Reason[] = [
    { icon: "bi-award", lines: ["Trusted & Licensed", "Providers"] },
    { icon: "bi-globe", lines: ["Wide Healthcare", "Network"] },
    { icon: "bi-lightning-charge", lines: ["All-in-One", "Platform"] },
    { icon: "bi-shield-check", lines: ["Secure & Compliant", "(Privacy First)"] },
    { icon: "bi-headset", lines: ["Dedicated", "Patient Support"] },
];

const WhyChoose = () => {
    return (
        <section className="why" aria-labelledby="why-title">
            <div className="why__inner">
                <div className="why__head">
                    <h2 className="why__title" id="why-title">
                        Why Choose
                        <br />
                        MedRx+
                    </h2>
                    <span className="why__line" aria-hidden="true" />
                </div>

                <ul className="why__list">
                    {REASONS.map((item) => (
                        <li className="why__item" key={item.icon}>
                            <i className={`bi ${item.icon} why__icon`} aria-hidden="true" />
                            <span className="why__label">
                                <span>{item.lines[0]}</span>
                                <span>{item.lines[1]}</span>
                            </span>
                        </li>
                    ))}
                </ul>

                <a href="#get-started" className="btn btn-primary why__btn">
                    Start Now
                    <i className="bi bi-arrow-right" aria-hidden="true" />
                </a>
            </div>
        </section>
    );
};

export default WhyChoose;