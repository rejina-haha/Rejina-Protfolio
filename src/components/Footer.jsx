import React from 'react';
import styled from 'styled-components';

const FooterContainer = styled.footer`
  padding: 40px 20px;
  text-align: center;
  color: var(--text-secondary);
  font-family: var(--font-mono);
  font-size: 14px;
  background-color: var(--bg-color);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;

  a {
    color: var(--text-secondary);
    transition: var(--transition);
    &:hover {
      color: var(--accent);
    }
  }
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 25px;
  margin-bottom: 10px;

  a {
    display: flex;
    align-items: center;
    justify-content: center;
    
    svg {
      width: 22px;
      height: 22px;
      fill: currentColor;
    }
  }
`;

const Footer = () => {
  return (
    <FooterContainer>
      <SocialLinks>
        <a href="https://www.linkedin.com/in/itisrejina" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
        </a>
        <a href="mailto:itisrejina@gmail.com" aria-label="Email">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M0 3v18h24v-18h-24zm6.623 7.929l-4.623 5.712v-11.44l4.623 5.728zm2.197 2.721l1.251 1.551 1.25-1.551 7.446 9.279h-17.422l7.475-9.279zm2.18-2.699l-4.27-5.293h8.528l-4.258 5.293zm2.197 2.679l4.623-5.728v11.439l-4.623-5.711z" /></svg>
        </a>
        <a href="tel:+9779818991102" aria-label="Phone">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M20 22.621l-3.521-6.795c-.008.004-1.974.97-2.064 1.011-2.24 1.086-6.799-7.82-4.609-8.994l2.083-1.026-3.493-6.817-2.106 1.039c-7.202 3.755 4.233 25.982 11.6 22.615.121-.055 2.102-1.029 2.11-1.033z" /></svg>
        </a>
      </SocialLinks>
      <p>
        Designed & Built by <a href="https://github.com/rejina-haha" target="_blank" rel="noopener noreferrer">Rejina</a>
      </p>
    </FooterContainer>
  );
};

export default Footer;
