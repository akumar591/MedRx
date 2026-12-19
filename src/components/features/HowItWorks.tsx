import './HowitWorks.css'

type Step = {
    icon: string
    lines: [string, string]
}

const STEPS: Step[] = [
    { icon: 'bi-grid', lines: ['Choose a', 'Service'] },
    { icon: 'bi-search', lines: ['Find a', 'Provider'] },
    { icon: 'bi-calendar', lines: ['Book or', 'Submit Enquiry'] },
    { icon: 'bi-check', lines: ['Receive', 'Care & Support'] },
]

const HowItWorks = () => {
    return (
        <section className="hiw" id="how-it-works" aria-labelledby="hiw-title">
            <div className="container-fluid hiw__container">
                <div className="row">
                    {/* The other cards of this row (Find a Doctor, Find a Hospital, Medical Tourism) go next to this one */}
                    <div className="col-12 col-lg-6 col-xl-4">
                        <div className="hiw__card">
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
                                            <span className="hiw__line">
                                                <span className="hiw__num" aria-hidden="true">
                                                    {index + 1}
                                                </span>
                                                {step.lines[0]}
                                            </span>
                                            <span className="hiw__line">{step.lines[1]}</span>
                                        </span>

                                        {index < STEPS.length - 1 && (
                                            <svg
                                                className="hiw__arrow"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth={2}
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                aria-hidden="true"
                                                focusable="false"
                                            >
                                                <path d="M3 12h16M14 7l5 5-5 5" />
                                            </svg>
                                        )}
                                    </li>
                                ))}
                            </ol>

                            <div className="hiw__cta">
                                <button type="button" className="btn btn-primary hiw__btn">
                                    Get Started
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default HowItWorks