import "./FindHospitalCard.css";

interface FindHospitalCardProps {
    image: string;
    href?: string;
    onClick?: () => void;
}

const FindHospitalCard = ({ image, href, onClick }: FindHospitalCardProps) => {
    const content = (
        <>
            Find a Hospital
            <i className="bi bi-arrow-right" aria-hidden="true" />
        </>
    );

    return (
        <article className="find-hospital-card">
            <div className="find-hospital-card__content">
                <h3 className="find-hospital-card__title">Find a Hospital</h3>
                <p className="find-hospital-card__desc">
                    Explore our partner hospitals, specialties and treatment areas.
                </p>

                {href ? (
                    <a href={href} className="btn btn-navy find-hospital-card__btn">
                        {content}
                    </a>
                ) : (
                    <button type="button" className="btn btn-navy find-hospital-card__btn" onClick={onClick}>
                        {content}
                    </button>
                )}
            </div>

            <div className="find-hospital-card__media">
                <img src={image} alt="Partner hospital" loading="lazy" />
            </div>
        </article>
    );
};

export default FindHospitalCard;
