import HowItWorks from "./HowItWorks";
import FindDoctorCard from "./FindDoctorCard";
import FindHospitalCard from "./FindHospitalCard";
import MedicalTourismCard from "./MedicalTourismCard";
import "./FeatureCardsSection.css";

import doctorImg from "../../assets/doctor.png";
import hospitalImg from "../../assets/hospital.jpg";
import tourismImg from "../../assets/Airliner.png";

const FeatureCardsSection = () => {
    return (
        <section className="feature-cards-section">
            <div className="feature-cards-section__item">
                <HowItWorks />
            </div>
            <div className="feature-cards-section__item">
                <FindDoctorCard image={doctorImg} href="/doctors" />
            </div>
            <div className="feature-cards-section__item">
                <FindHospitalCard image={hospitalImg} href="/hospitals" />
            </div>
            <div className="feature-cards-section__item">
                <MedicalTourismCard image={tourismImg} href="/medical-tourism" />
            </div>
        </section>
    );
};

export default FeatureCardsSection;