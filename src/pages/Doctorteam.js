import React from 'react';
import { Link } from 'react-router-dom';
import './Doctorteam.css'; // Import the CSS file
const TeamMember = ({ name, degree, title, description, additionalContent, image }) => {
   return (
        <div className="col-lg-4 col-md-4 wow fadeInUp" data-wow-delay="0.0s">
            <div className="team-item">
                <div className="team-img">
                    <img src={image} alt="team member" height={320} width={320} />
                </div>
                <div className="team-text">
                    <h2>{name}</h2>

                    <p style={{ fontWeight: 'bold', color: 'black' }}>{title}</p><p>{degree}</p>
                    <p>{description}</p>

                    <Link to='/staff' ><button>Read More...</button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

class Doctorteam extends React.Component {
    render() {
        return (
            <div>
                {/* Team Start */}
                <div className="team">
                    <div className="container">
                        <div className="section-header text-center wow zoomIn" data-wow-delay="0.1s">
                            <p>Our Team</p>
                            <h2>Consultants</h2>
                        </div>
                        <div className="row">
                            <TeamMember
                                name="Dr. Swarna Gowri"
                                degree="BNYS, PGDHHM"
                                title="Founder"
                                // description="A senior naturopath with 20 years of expertise."
                                // additionalContent="She is practicing Yoga & Naturopathy since 2003, has over 20 years of experience treating patients using Naturopathy, Acupuncture, Counselling and Medical Yoga, not only in India, but across the world. She specializes in treating disorders such as chronic pain, hypertension, diabetes, high cholesterol, PCOS, infertility, Skin disorders, Allergies, Arthritis, sleep disorders among others."
                                image="./DoctorTeam/swarna.jpeg"
                            />
                            <TeamMember
                                name="Dr. Akshata. Hallikeri"
                                degree="BNYS"
                                title="."
                                // description="A senior Acupuncturist with 15 years of experience in the field."
                                // additionalContent="She  is an Acupuncturist in Hebbal, Bangalore and has an experience of 15 years in this field. Dr. Akshata.Hallikeri practices at Akshoos Clinic in Hebbal, Bangalore. She completed BNYS. Some of the services provided by the therapist are: Yoga during pregnancy, Fertility Acupuncture, Acupuncture, Acupressure and Infertility Treatment etc."
                                image="./DoctorTeam/Akshata.jpeg"
                            />
                            <TeamMember
                                name="Dr. Poornima BK"
                                degree="BNYS"
                                title="."
                                // description="A senior Acupuncturist and Naturopath with 19 years of experience in these fields."
                                // additionalContent="She a wellness coach, holds a bachelor's degree in Naturopathy and Yogic sciences from SDM College, Ujire, and a Master's in Acupuncture through the Federation of Acupuncture Board, Bangalore. She has also trained at Jindal Nature Cure Hospital, Bangalore. With over 15 years of experience in Naturopathy and Yogic sciences, she has treated various chronic conditions through clinical acupuncture, diet and nutrition counseling, yoga therapy, and other natural and drugless treatment modalities."
                                image="./DoctorTeam/Poornima.jpeg"
                            />
                        </div>
                        <div className="row">
                            <TeamMember
                                name="Dr. Vrisheeka Suresh"
                                degree="BNYS"
                                title="."
                                // description="A senior naturopath with 17 years of expertise."
                                // additionalContent="She is a senior naturopath with 17 years of expertise who integrates personalized, holistic treatment strategies that emphasize education on natural remedies and lifestyle corrections. Her approach includes therapies such as acupuncture, diet, and yoga. She has a special interest in, and significant experience with, working with ADHD and autism."
                                image="./DoctorTeam/Vireeshka.jpeg"
                            />
                            <TeamMember
                                name="Dr. Rashmi Bilki"
                                degree="BNYS"
                                title="."
                                // description="A senior naturopath with 17 years of expertise."
                                // additionalContent="She is a senior naturopath with 17 years of expertise who integrates personalized, holistic treatment strategies that emphasize education on natural remedies and lifestyle corrections. Her approach includes therapies such as acupuncture, diet, and yoga. She has a special interest in, and significant experience with, working with ADHD and autism."
                                image="./DoctorTeam/Rashmi.jpg"
                            />

                        </div>
                    </div>
                </div>
            </div>
        );
    }
}

export default Doctorteam;
