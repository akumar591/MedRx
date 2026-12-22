import Hero from '../components/hero/Hero'
import Services from '../components/services/Services'
import HowItWorks from '../components/howItWorks/HowItWorks'
import FeatureCardsSection from '../components/features/FeatureCardsSection'
import PlatformCapabilities from '../components/capabilities/PlatformCapabilities'
import WhyChoose from '../components/whyChoose/WhyChoose'

const Home = () => {
    return (
        <>
            <Hero />
            <HowItWorks />
            <Services />
            <FeatureCardsSection />
            <PlatformCapabilities />
            <WhyChoose />
        </>
    )
}

export default Home
