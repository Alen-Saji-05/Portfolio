import React from "react";
import '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faReact, faPython } from '@fortawesome/free-brands-svg-icons';
import { faShieldHalved } from '@fortawesome/free-solid-svg-icons';
import Chip from '@mui/material/Chip';
import '../assets/styles/Expertise.scss';

const labelsFirst = [
    "React",
    "Flask",
    "FastAPI",
    "Python",
    "MySQL",
    "HTML5",
    "CSS3",
    "REST APIs",
    "Git"
];

const labelsSecond = [
    "Active Directory",
    "BloodHound",
    "PingCastle",
    "ldap3",
    "pywinrm",
    "Cryptography",
    "Windows Event Logs",
];

const labelsThird = [
    "Llama 3",
    "Groq",
    "Deepgram",
    "Fine-tuning",
    "WebSockets",
    "Selenium",
    "BeautifulSoup",
];

function Expertise() {
    return (
    <div className="container" id="expertise">
        <div className="skills-container">
            <h1>Expertise</h1>
            <div className="skills-grid">
                <div className="skill">
                    <FontAwesomeIcon icon={faReact} size="3x"/>
                    <h3>Full Stack Web Development</h3>
                    <p>I build web applications end to end with React, Flask and FastAPI, from REST APIs and authentication to database design. I have shipped to production for client-facing applications and startups.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsFirst.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faShieldHalved} size="3x"/>
                    <h3>Cybersecurity</h3>
                    <p>I audit Active Directory environments, trace suspicious logins and classify account risk. Backed by the Google Cybersecurity certificate and NPTEL cryptography coursework.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsSecond.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faPython} size="3x"/>
                    <h3>Real-time AI Systems</h3>
                    <p>I put language models to work in live products: streaming transcription, interview analysis with Llama 3, and fine-tuning to reduce hallucinations.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsThird.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </div>
    );
}

export default Expertise;