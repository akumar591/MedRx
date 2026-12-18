import FindCareWorldwide, { type FindCareValues } from './FindCearWorldWide'
import TrustBadges from './TrustBadges'
import './Hero.css'
import heroBg from '../../assets/hero-bg.png'

const Hero = () => {
    const handleSearch = (values: FindCareValues) => {
        console.log('Find care:', values)
    }

    return (
        <section
            className="hero"
            aria-labelledby="hero-title"
            style={{ backgroundImage: `url(${heroBg})` }}
        >
            <div className="hero__inner">
                {/* Left content */}
                <div className="hero__content">
                    <h1 className="hero__title" id="hero-title">
                        Global Healthcare,
                        <span>Connected to You</span>
                    </h1>

                    <p className="hero__text">
                        A unified platform to consult trusted doctors, find hospitals, order
                        medicines, book diagnostics and plan your treatment across borders.
                    </p>

                    <div className="hero__actions">
                        <button type="button" className="btn btn-primary">
                            <i className="bi bi-calendar" aria-hidden="true" />
                            Book Consultation
                        </button>

                        <a href="#how-it-works" className="btn btn-outline">
                            How It Works
                        </a>
                    </div>

                    <TrustBadges />
                </div>

                {/* Right card */}
                <div className="hero__card">
                    <FindCareWorldwide onSearch={handleSearch} />
                </div>
            </div>
        </section>
    )
}

export default Hero