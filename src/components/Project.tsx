import React from "react";
import thumb_hirelens from '../assets/images/thumb-hirelens.svg';
import thumb_halluc from '../assets/images/thumb-halluc.svg';
import thumb_adip from '../assets/images/thumb-adip.svg';
import thumb_adsec from '../assets/images/thumb-adsec.svg';
import thumb_scraper from '../assets/images/thumb-scraper.svg';
import thumb_ems from '../assets/images/thumb-ems.svg';
import '../assets/styles/Project.scss';

function Project() {
    return(
    <div className="projects-container" id="projects">
        <h1>Personal Projects</h1>
        <div className="projects-grid">
            <div className="project">
                <a href="https://github.com/Alen-Saji-05" target="_blank" rel="noreferrer"><img src={thumb_hirelens} className="zoom" alt="thumbnail" width="100%"/></a>
                <a href="https://github.com/Alen-Saji-05" target="_blank" rel="noreferrer"><h2>Hirelens: Interview Intelligence Agent</h2></a>
                <p>Real-time interview assistant. A Chrome extension captures live Google Meet audio, Deepgram transcribes it in under a second, and Llama 3 on Groq flags answers that contradict resume claims. Second place at HackSUS V.</p>
            </div>
            <div className="project">
                <a href="https://github.com/Alen-Saji-05" target="_blank" rel="noreferrer"><img src={thumb_halluc} className="zoom" alt="thumbnail" width="100%"/></a>
                <a href="https://github.com/Alen-Saji-05" target="_blank" rel="noreferrer"><h2>Real-Time AI Hallucination Detection</h2></a>
                <p>Fine-tuned a base language model to improve factual consistency on standard benchmarks and fixed context-generation issues across test domains.</p>
            </div>
            <div className="project">
                <a href="https://github.com/Alen-Saji-05" target="_blank" rel="noreferrer"><img src={thumb_adip} className="zoom" alt="thumbnail" width="100%"/></a>
                <a href="https://github.com/Alen-Saji-05" target="_blank" rel="noreferrer"><h2>Active Directory Client IP Analyzer</h2></a>
                <p>Python tool that finds the real client IP behind AD sessions using RDP session parsing and network connection analysis over pywinrm.</p>
            </div>
            <div className="project">
                <a href="https://github.com/Alen-Saji-05" target="_blank" rel="noreferrer"><img src={thumb_adsec} className="zoom" alt="thumbnail" width="100%"/></a>
                <a href="https://github.com/Alen-Saji-05" target="_blank" rel="noreferrer"><h2>Active Directory Security Analyzer</h2></a>
                <p>Audits AD accounts for risky logins and privilege misuse, with risk classification built on group memberships and security flags.</p>
            </div>
            <div className="project">
                <a href="https://github.com/Alen-Saji-05" target="_blank" rel="noreferrer"><img src={thumb_scraper} className="zoom" alt="thumbnail" width="100%"/></a>
                <a href="https://github.com/Alen-Saji-05" target="_blank" rel="noreferrer"><h2>Stybay Product Scraper</h2></a>
                <p>High-performance scraper for Myntra, Ajio and Flipkart built with Selenium and BeautifulSoup, with anti-blocking, error handling and a Flask API in front.</p>
            </div>
            <div className="project">
                <a href="https://github.com/Alen-Saji-05" target="_blank" rel="noreferrer"><img src={thumb_ems} className="zoom" alt="thumbnail" width="100%"/></a>
                <a href="https://github.com/Alen-Saji-05" target="_blank" rel="noreferrer"><h2>Employee Management System</h2></a>
                <p>Built for Radex, a defence-sector startup: employee records, roles and organizational data with a secure schema and role-based permissions.</p>
            </div>
        </div>
    </div>
    );
}

export default Project;
