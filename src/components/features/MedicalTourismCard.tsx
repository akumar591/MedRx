import "./MedicalTourismCard.css";

interface MedicalTourismCardProps {
    image: string;
    href?: string;
    onClick?: () => void;
}

const MedicalTourismCard = ({ image, href, onClick }: MedicalTourismCardProps) => {
    const content = (
        <>
            Explore Medical Tourism
            <i className="bi bi-arrow-right" aria-hidden="true" />
        </>
    );

    return (
        <article className="medical-tourism-card">
            <div className="medical-tourism-card__content">
                <h3 className="medical-tourism-card__title">Medical Tourism</h3>
                <p className="medical-tourism-card__desc">
                    Plan your treatment abroad with end-to-end support.
                </p>

                {href ? (
                    <a href={href} className="btn btn-navy medical-tourism-card__btn">
                        {content}
                    </a>
                ) : (
                    <button type="button" className="btn btn-navy medical-tourism-card__btn" onClick={onClick}>
                        {content}
                    </button>
                )}
            </div>

            <div className="medical-tourism-card__media">
                <img src={image} alt="Airplane" loading="lazy" />
            </div>
        </article>
    );
};

export default MedicalTourismCard;
