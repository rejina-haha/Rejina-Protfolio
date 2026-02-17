import React from 'react';
import styled from 'styled-components';

const ProjectsContainer = styled.section`
  min-height: 100vh;
  padding: 100px 150px;
  background-color: var(--bg-color);

  @media (max-width: 768px) {
    padding: 100px 40px;
  }
`;

const Title = styled.h2`
  font-size: clamp(26px, 5vw, 32px);
  margin-bottom: 60px;
  color: var(--text-primary);
  display: flex;
  align-items: center;

  &::after {
    content: '';
    display: block;
    width: 300px;
    height: 1px;
    background-color: #233554;
    margin-left: 20px;
  }
`;

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
`;

const ProjectCard = styled.a`
  background-color: #112240;
  padding: 2rem;
  border-radius: 4px;
  transition: var(--transition);
  cursor: pointer;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 100%;
  text-decoration: none;
  color: inherit;

  &:hover {
    transform: translateY(-7px);
    box-shadow: 0 10px 30px -15px rgba(2, 12, 27, 0.7);
    color: inherit;
  }

  header {
    margin-bottom: 20px;
  }

  h3 {
    margin-bottom: 10px;
    color: var(--text-primary);
    font-size: 22px;
  }

  p {
    color: var(--text-secondary);
    font-size: 17px;
    line-height: 1.5;
  }

  footer {
    margin-top: 20px;
  }
`;

const TechList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  padding: 0;
  margin-top: 20px;
  list-style: none;
`;

const TechItem = styled.li`
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--text-secondary);
`;

const Projects = () => {
  const projects = [

    {
      title: 'Portfolio Website',
      description: 'Portfolio website for showcasing projects and skills.',
      tech: ['React', 'Styled Components', 'JavaScript'],
      link: 'https://github.com/rejina-haha/My-Protfolio'
    },
    {
      title: 'Heirloom Attire',
      description: 'UI/UX design project focusing on traditional attire e-commerce experience.',
      tech: ['UI/UX', 'Figma', 'Prototyping'],
      link: 'https://www.figma.com/proto/J4t3j98hhhnCR8l6fEk6yi/rejina_budhathoki?page-id=25%3A8&node-id=31-689&p=f&viewport=274%2C-496%2C0.38&t=cIyiEzJkiPRwde2t-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=31%3A689&show-proto-sidebar=1'
    },
    {
      title: 'Smart Shower System',
      description: 'IoT based smart shower system designed for water conservation and temperature control.',
      tech: ['IoT', 'Hardware', 'Embedded Systems'],
      link: 'https://www.tinkercad.com/things/7aFvo7I4eKu-smart-shower-system?sharecode=xRg9cTpxz_wZsEpoaZdSVNLilt-O49Y6rOd1gIIiiJA'
    },
    {
      title: 'Setu',
      description: 'An innovative web application that translates Nepali Sign Language gestures into text and audio in real time. Using advanced machine learning models and computer vision, Setu makes communication more accessible for the deaf and hard-of-hearing community in Nepal.',
      tech: ['Machine Learning', 'Computer Vision', 'Web App'],
      link: 'https://github.com/rejina-haha/Setu-Sign-Language-web-app'
    },
    {
      title: 'Cigarettes vs Vapes: Which Is the Safer Choice?',
      description: "Dive into modern nicotine's facts, myths, and medical realities then decide who wins the safety battle!",
      tech: ['Medium', 'Blog', 'Research'],
      link: 'https://medium.com/@itisrejina'
    }

  ];

  return (
    <ProjectsContainer>
      <Title>Some Things I've Built</Title>
      <ProjectsGrid>
        {projects.map((project, i) => (
          <ProjectCard
            key={i}
            href={project.link || '#'}
            target={project.link ? "_blank" : "_self"}
            rel={project.link ? "noopener noreferrer" : ""}
            as={project.link ? 'a' : 'div'}
            style={{ cursor: project.link ? 'pointer' : 'default' }}
          >
            <header>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </header>
            <footer>
              <TechList>
                {project.tech.map((tech, i) => (
                  <TechItem key={i}>{tech}</TechItem>
                ))}
              </TechList>
            </footer>
          </ProjectCard>
        ))}
      </ProjectsGrid>
    </ProjectsContainer>
  );
};

export default Projects;
