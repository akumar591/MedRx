import "./FindDoctorCard.css";

interface FindDoctorCardProps {
    image: string;
    href?: string;
    onClick?: () => void;
}

const FindDoctorCard = ({ image, href, onClick }: FindDoctorCardProps) => {
    const content = (
        <>
            Find a Doctor
            <i className="bi bi-arrow-right" aria-hidden="true" />
        </>
    );

    return (
        <article className="find-doctor-card">
            <div className="find-doctor-card__content">
                <h3 className="find-doctor-card__title">Find a Doctor</h3>
                <p className="find-doctor-card__desc">
                    Search by specialty, language, availability and location.
                </p>

                {href ? (
                    <a href={href} className="btn btn-navy find-doctor-card__btn">
                        {content}
                    </a>
                ) : (
                    <button type="button" className="btn btn-navy find-doctor-card__btn" onClick={onClick}>
                        {content}
                    </button>
                )}
            </div>

            <div className="find-doctor-card__media">
                <img src={image} alt="Doctor" loading="lazy" />
            </div>
        </article>
    );
};

export default FindDoctorCard;