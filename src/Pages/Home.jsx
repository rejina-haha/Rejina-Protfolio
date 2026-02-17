import React from 'react';
import styled, { keyframes } from 'styled-components';
import { Link } from 'react-router-dom';
import heroImage from '../components/image.jpg';

const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const HomeContainer = styled.section`
  min-height: 90vh;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 80px 150px 0;
  background-color: var(--bg-color);
  gap: 50px;

  @media (max-width: 1024px) {
    flex-direction: column-reverse;
    justify-content: center;
    text-align: center;
    padding: 100px 40px 40px;
    gap: 40px;
  }
`;

const HeroContent = styled.div`
  flex: 1.5;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;

  @media (max-width: 1024px) {
    align-items: center;
  }
`;

const HeroVisual = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  animation: ${fadeInUp} 1s ease forwards;
  opacity: 0;

  .img-wrapper {
    position: relative;
    width: 350px;
    height: 350px;
    border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;
    overflow: hidden;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
    animation: morph 8s ease-in-out infinite;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: all 0.5s ease;

      &:hover {
        transform: scale(1.05);
      }
    }
  }

  /* Decorative circle behind */
  &::before {
    content: '';
    position: absolute;
    width: 380px;
    height: 380px;
    border: 2px solid var(--accent);
    border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;
    animation: morph 8s ease-in-out infinite reverse;
    z-index: -1;
    opacity: 0.3;
  }

  @keyframes morph {
    0% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
    50% { border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%; }
    100% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
  }

  @media (max-width: 768px) {
    .img-wrapper, &::before {
      width: 280px;
      height: 280px;
    }
  }
`;


const Intro = styled.h1`
  font-size: clamp(40px, 6vw, 70px);
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 20px;
  line-height: 1.1;
  animation: ${fadeInUp} 0.5s ease forwards;
  animation-delay: 0.1s;
  opacity: 0;

  span {
    color: var(--accent);
    background: linear-gradient(45deg, var(--accent), #64ffda, #ffffff);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    display: inline-block;
  }
`;

const SubIntro = styled.h2`
  font-size: clamp(25px, 4vw, 50px);
  font-weight: 600;
  color: var(--text-secondary);
  margin-bottom: 20px;
  animation: ${fadeInUp} 0.5s ease forwards;
  animation-delay: 0.2s;
  opacity: 0;
`;

const Description = styled.p`
  max-width: 540px;
  font-size: 1.1rem;
  color: var(--text-secondary);
  margin-bottom: 40px;
  line-height: 1.6;
  animation: ${fadeInUp} 0.5s ease forwards;
  animation-delay: 0.3s;
  opacity: 0;
`;

const CTAButton = styled(Link)`
  background-color: transparent;
  color: var(--accent);
  border: 1px solid var(--accent);
  padding: 18px 26px;
  border-radius: 4px;
  font-family: var(--font-mono);
  font-size: 1rem;
  text-decoration: none;
  transition: all 0.3s ease;
  animation: ${fadeInUp} 0.5s ease forwards;
  animation-delay: 0.4s;
  opacity: 0;

  &:hover {
    background-color: rgba(100, 255, 218, 0.1);
  }
`;

const WhatIDoSection = styled.section`
  padding: 60px 150px 100px;
  background-color: var(--bg-color);
  display: flex;
  flex-direction: column;
  align-items: center;

  @media (max-width: 768px) {
    padding: 60px 40px 100px;
  }
`;

const SectionTitle = styled.h2`
  font-size: clamp(26px, 5vw, 32px);
  margin-bottom: 60px;
  color: var(--text-primary);
  position: relative;
  
  &::after {
    content: '';
    display: block;
    width: 60px;
    height: 2px;
    background-color: var(--accent);
    margin: 10px auto 0;
  }
`;

const CardsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 30px;
  width: 100%;
`;

const Card = styled.div`
  background-color: #112240;
  padding: 30px;
  border-radius: 4px;
  transition: var(--transition);
  cursor: default;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 30px -15px rgba(2, 12, 27, 0.7);
  }

  h3 {
    color: var(--text-primary);
    font-size: 20px;
    margin-bottom: 15px;
  }

  p {
    color: var(--text-secondary);
    font-size: 16px;
    line-height: 1.6;
  }
`;

const Blob = styled.div`
  position: absolute;
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, rgba(100, 255, 218, 0.05) 0%, rgba(10, 25, 47, 0) 70%);
  border-radius: 50%;
  z-index: -1;
  top: ${props => props.top || 'auto'};
  left: ${props => props.left || 'auto'};
  right: ${props => props.right || 'auto'};
  bottom: ${props => props.bottom || 'auto'};
`;

const Home = () => {
  return (
    <>
      <HomeContainer>
        <Blob top="-100px" left="-100px" />

        <HeroContent>
          <Intro> Hi, I'm <span>Rejina Budhathoki.</span></Intro>
          <SubIntro>I build technology driven solutions.</SubIntro>
          <Description>
            I'm a BSc. (Hons) Computer Science student specializing in Artificial Intelligence. I create accessible, pixel perfect, and performant web experiences.
          </Description>
          <CTAButton to="/projects"> Check out my work! </CTAButton>
        </HeroContent>

        <HeroVisual>
          <div className="img-wrapper">
            <img src={heroImage} alt="Rejina Budhathoki" />
          </div>
        </HeroVisual>

      </HomeContainer>

      <WhatIDoSection>
        <SectionTitle>What I Do</SectionTitle>
        <CardsContainer>
          <Card>
            <h3>Artificial Intelligence</h3>
            <p>Building intelligent systems using machine learning and computer vision to solve real-world problems.</p>
          </Card>
          <Card>
            <h3>Web Development</h3>
            <p>Creating responsive and accessible web applications using modern technologies like React and JavaScript.</p>
          </Card>
          <Card>
            <h3>UI/UX Design</h3>
            <p>Designing intuitive and aesthetic user interfaces that ensure a seamless user experience.</p>
          </Card>
        </CardsContainer>
        <Blob bottom="0" right="0" />
      </WhatIDoSection>
    </>
  );
};

export default Home;
