import React from 'react';
import styled from 'styled-components';
import aboutImage from '../components/image.jpg';

const AboutContainer = styled.section`
  min-height: 100vh;
  padding: 100px 150px;
  background-color: var(--bg-color);
  display: flex;
  flex-direction: column;
  justify-content: center;

  @media (max-width: 768px) {
    padding: 100px 40px;
  }
`;

const SectionTitle = styled.h2`
  font-size: clamp(26px, 5vw, 32px);
  margin-bottom: 40px;
  position: relative;
  display: flex;
  align-items: center;
  color: var(--text-primary);
  margin-top: 60px;

  &::after {
    content: '';
    display: block;
    width: 200px;
    height: 1px;
    background-color: #233554;
    margin-left: 20px;
  }
  
  &:first-of-type {
    margin-top: 0;
  }
`;

const ContentWrapper = styled.div`
  display: grid;
  grid-template-columns: 3fr 2fr;
  gap: 50px;
  margin-bottom: 60px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const AboutText = styled.div`
  color: var(--text-secondary);
  font-size: 1.1rem;
  line-height: 1.6;

  p {
    margin-bottom: 15px;
  }
`;

const SkillsList = styled.ul`
  display: grid;
  grid-template-columns: repeat(2, minmax(140px, 200px));
  gap: 10px;
  margin-top: 20px;
  padding: 0;
  list-style: none;
`;

const SkillItem = styled.li`
  position: relative;
  padding-left: 20px;
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--text-secondary);

  &::before {
    content: '▹';
    position: absolute;
    left: 0;
    color: var(--accent);
  }
`;

const AboutImage = styled.div`
  position: relative;
  max-width: 300px;
  
  .img-wrapper {
    box-shadow: 0 10px 30px -15px rgba(2, 12, 27, 0.7);
    transition: var(--transition);
    display: block;
    position: relative;
    width: 100%;
    border-radius: 4px;
    background-color: var(--accent);

    &:hover,
    &:focus {
      background: transparent;
      outline: 0;

      &::after {
        top: 15px;
        left: 15px;
      }
    }

    &::after {
      content: '';
      display: block;
      position: absolute;
      width: 100%;
      height: 100%;
      border-radius: 4px;
      border: 2px solid var(--accent);
      top: 20px;
      left: 20px;
      z-index: -1;
      transition: var(--transition);
    }

    img {
      position: relative;
      border-radius: 4px;
      transition: var(--transition);
      width: 100%;
      height: auto;
    }
  }
`;

const ExperienceContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 30px;
`;

const ExperienceItem = styled.div`
  border-left: 2px solid #233554;
  padding-left: 20px;
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    left: -6px;
    top: 0;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background-color: var(--accent);
  }
`;

const Role = styled.h3`
  font-size: 20px;
  color: var(--text-primary);
  margin-bottom: 5px;
  
  span {
    color: var(--accent);
  }
`;

const Duration = styled.p`
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--text-secondary);
  margin-bottom: 15px;
`;

const Description = styled.ul`
  list-style: none;
  
  li {
    position: relative;
    padding-left: 20px;
    margin-bottom: 5px;
    font-size: 15px;
    color: var(--text-secondary);
    
    &::before {
      content: '▹';
      position: absolute;
      left: 0;
      color: var(--accent);
      font-size: 12px;
    }
  }
`;

const ListSection = styled.div`
  color: var(--text-secondary);
  font-size: 1rem;
  line-height: 1.6;
`;

const CertificationItem = styled.div`
  margin-bottom: 15px;
  
  strong {
      color: var(--text-primary);
  }
`;

const About = () => {
  const skills = [
    'React', 'JavaScript', 'HTML & CSS', 'Python', 'Excel', 'Canva', 'AI Tools', 'Client Relations'
  ];

  const education = [
    {
      school: 'Birmingham City University',
      degree: 'Computer Science (Hons) with Artificial Intelligence',
      duration: '2025 – Present',
      location: 'Kathmandu, Nepal'
    },
    {
      school: 'Xavier Academy',
      degree: 'S.L.C',
      duration: '2022 – 2024',
      location: 'Kathmandu, Nepal'
    },
    {
      school: 'Atlantic English Secondary School',
      degree: 'SEE',
      duration: '2022',
      location: 'Kathmandu, Nepal'
    }
  ];

  const experience = [
    {
      company: 'Global Victors',
      role: 'Client Engagement & Sales Associate',
      duration: '2024',
      description: [
        'Engaged with 80+ prospective clients, supporting inquiries, follow ups, and onboarding while maintaining accurate client records.'
      ]
    },
    {
      company: 'Galaxy Barista Training Institute',
      role: 'Receptionist',
      duration: '2025',
      description: []
    },
    {
      company: 'Dataksha Analytics',
      role: 'Data Analysis Intern',
      duration: '2025-2026',
      description: [
        'Entered, cleaned, and organized large datasets using Microsoft Excel, ensuring accuracy, consistency, and proper formatting.',
        'Supported the analytics team by maintaining well structured data for analysis and internal reporting.'
      ]
    }
  ];

  return (
    <AboutContainer>
      <SectionTitle>About Me</SectionTitle>
      <ContentWrapper>
        <AboutText>
          <p>
            I am currently pursuing a BSc. (Hons) in Computer Science with Artificial Intelligence at Sunway College (Birmingham City University), with a strong interest in communication, human computer interaction, and technology driven solutions.
          </p>
          <p>
            I bring hands-on experience as a Data Analysis Intern at Dataksha Analytics, where I developed analytical thinking, attention to detail, and data driven decision making skills. I also have professional experience as a Receptionist, which strengthened my client coordination, multitasking, and customer engagement abilities.
          </p>
          <p>
            Passionate about continuous learning, I am eager to gain practical exposure in a dynamic, fast paced environment.
          </p>
          <p>Here are a few technologies and skills I've been working with recently:</p>
          <SkillsList>
            {skills.map((skill, i) => (
              <SkillItem key={i}>{skill}</SkillItem>
            ))}
          </SkillsList>
        </AboutText>
        <AboutImage>
          <div className="img-wrapper">
            <img src={aboutImage} alt="Profile" />
          </div>
        </AboutImage>
      </ContentWrapper>

      <SectionTitle>Experience</SectionTitle>
      <ExperienceContainer>
        {experience.map((job, i) => (
          <ExperienceItem key={i}>
            <Role>{job.role} <span>@ {job.company}</span></Role>
            <Duration>{job.duration}</Duration>
            <Description>
              {job.description.map((desc, i) => (
                <li key={i}>{desc}</li>
              ))}
            </Description>
          </ExperienceItem>
        ))}
      </ExperienceContainer>

      <SectionTitle>Education</SectionTitle>
      <ExperienceContainer>
        {education.map((edu, i) => (
          <ExperienceItem key={i}>
            <Role>{edu.degree} <span>@ {edu.school}</span></Role>
            <Duration>{edu.duration} | {edu.location}</Duration>
          </ExperienceItem>
        ))}
      </ExperienceContainer>

      <SectionTitle>Certificates & Activities</SectionTitle>
      <ListSection>
        <CertificationItem><strong>Volunteer:</strong> Sunwayians' Innovation Fest 2025, Web Weekend AI Conference 2026, BugV Live Hacking Event 2026, Skill Fest & Skill Award Hero 2026</CertificationItem>
        <CertificationItem><strong>Honors:</strong> Top 5 finalists at Aatmotsarga Nepal</CertificationItem>
        <CertificationItem><strong>Participation:</strong> .NET Conference, Master in Public Speaking, Miss Tech Event</CertificationItem>
        <CertificationItem><strong>MUN:</strong> XAMUN International Reporter (2024), UNHRC Delegate (2023)</CertificationItem>
        <CertificationItem><strong>Training:</strong> IELTS, Barista Training, Nail Technician, Host Training</CertificationItem>
      </ListSection>

      <SectionTitle>Social Service</SectionTitle>
      <ListSection>
        <p>15 Hours of Social Service: Volunteered at a temple and other community spaces with friends, contributing to local initiatives and supporting community welfare.</p>
      </ListSection>

    </AboutContainer>
  );
};

export default About;
