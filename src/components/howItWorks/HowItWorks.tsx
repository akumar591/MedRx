import "./HowItWorks.css";

type Step = {
    text: string;
};

const STEPS: Step[] = [
    { text: "Choose a Service" },
    { text: "Find a Provider" },
    { text: "Book or Submit Enquiry" },
    { text: "Receive Care & Support" },
];

const HowItWorks = () => {
    return (
        <section className="hiw" id="how-it-works" aria-labelledby="hiw-title">
            <div className="hiw__card">
                <div className="hiw__head">
                    <h2 className="hiw__title" id="hiw-title">
                        How It Works
                    </h2>
                </div>

                <ol className="hiw__steps">
                    {STEPS.map((step, index) => (
                        <li className="hiw__step" key={step.text}>
                            <span className="hiw__num" aria-hidden="true">
                                {index + 1}
                            </span>
                            <span className="hiw__label">{step.text}</span>
                            {index < STEPS.length - 1 && (
                                <span className="hiw__connector" aria-hidden="true" />
                            )}
                        </li>
                    ))}
                </ol>

                <div className="hiw__cta">
                    <button type="button" className="btn btn-primary hiw__btn">
                        Get Started
                        <i className="bi bi-arrow-right" aria-hidden="true" />
                    </button>
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
