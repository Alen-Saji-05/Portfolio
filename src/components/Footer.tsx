import React from "react";
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import '../assets/styles/Footer.scss'

function Footer() {
  return (
    <footer>
      <div>
        <a href="https://github.com/Alen-Saji-05" target="_blank" rel="noreferrer"><GitHubIcon/></a>
        <a href="https://linkedin.com/in/alen-saji-skariah" target="_blank" rel="noreferrer"><LinkedInIcon/></a>
      </div>
      <p>A portfolio by Alen Saji Skariah, based on <a href="https://github.com/Alen-Saji-05/react-portfolio-template" target="_blank" rel="noreferrer">Yuji Sato's template</a> with 💜</p>
    </footer>
  );
}

export default Footer;