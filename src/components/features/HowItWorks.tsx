import "./HowItWorks.css";

type Step = {
    icon: string;
    text: string;
};

const STEPS: Step[] = [
    { icon: "bi-grid", text: "Choose a Service" },
    { icon: "bi-search", text: "Find a Provider" },
    { icon: "bi-calendar", text: "Book or Submit Enquiry" },
    { icon: "bi-check", text: "Receive Care & Support" },
];

const HowItWorks = () => {
    return (
        <section className="hiw" id="how-it-works" aria-labelledby="hiw-title">
            <h2 className="hiw__title" id="hiw-title">
                How It Works
            </h2>
            <p className="hiw__subtitle">Your healthcare journey in simple steps</p>

            <ol className="hiw__steps">
                {STEPS.map((step, index) => (
                    <li className="hiw__step" key={step.icon}>
                        <span className="hiw__circle">
                            <i className={`bi ${step.icon}`} aria-hidden="true" />
                        </span>

                        <span className="hiw__label">
                            <span className="hiw__num" aria-hidden="true">
                                {index + 1}
                            </span>
                            {step.text}
                        </span>

                        {index < STEPS.length - 1 && (
                            <i className="bi bi-arrow-right hiw__arrow" aria-hidden="true" />
                        )}
                    </li>
                ))}
            </ol>

            <div className="hiw__cta">
                <button type="button" className="btn btn-primary hiw__btn">
                    Get Started
                </button>
            </div>
        </section>
    );
};

export default HowItWorks;