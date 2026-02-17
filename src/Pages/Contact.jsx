import React, { useState } from 'react';
import styled from 'styled-components';
import axios from 'axios';
import { toast } from 'react-toastify';

const ContactContainer = styled.section`
  min-height: 80vh;
  padding: 100px 150px;
  background-color: var(--bg-color);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;

  @media (max-width: 768px) {
    padding: 100px 40px;
  }
`;

const Intro = styled.p`
  color: var(--accent);
  font-family: var(--font-mono);
  font-size: 16px;
  margin-bottom: 20px;
`;

const Title = styled.h2`
  font-size: clamp(40px, 5vw, 60px);
  margin-bottom: 20px;
  color: var(--text-primary);
`;

const Description = styled.p`
  color: var(--text-secondary);
  font-size: 18px;
  max-width: 600px;
  margin-bottom: 50px;
`;

const Form = styled.form`
  width: 100%;
  max-width: 600px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 40px;
`;

const Input = styled.input`
  width: 100%;
  padding: 15px;
  background-color: #112240;
  border: 1px solid transparent;
  border-radius: 4px;
  color: var(--text-primary);
  font-family: var(--font-main);
  font-size: 16px;
  outline: none;
  transition: var(--transition);

  &:focus {
    border-color: var(--accent);
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 15px;
  background-color: #112240;
  border: 1px solid transparent;
  border-radius: 4px;
  color: var(--text-primary);
  font-family: var(--font-main);
  font-size: 16px; 
  outline: none;
  transition: var(--transition);
  resize: vertical;
  min-height: 80px;

  &:focus {
    border-color: var(--accent);
  }
`;

const SubmitButton = styled.button`
  color: var(--accent);
  background-color: transparent;
  border: 1px solid var(--accent);
  border-radius: 4px;
  padding: 1.25rem 1.75rem;
  font-size: 14px;
  font-family: var(--font-mono);
  line-height: 1;
  text-decoration: none;
  cursor: pointer;
  transition: var(--transition);
  align-self: center;
  margin-top: 10px;

  &:hover {
    background-color: rgba(100, 255, 218, 0.1);
  }
`;

const ContactInfo = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;
  margin-top: 20px;
`;

const ContactLink = styled.a`
  font-family: var(--font-mono);
  color: var(--accent);
  font-size: 16px;
  text-decoration: none;
  
  &:hover {
    text-decoration: underline;
  }
`;

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = { name, email, message };
    console.log(data);
    try {
      const result = await axios({
        method: 'post',
        url: 'http://localhost:5000/contact', // Updated to a standard backend port
        data: data
      });
      toast.success(result.data.message || "Message sent successfully!");
    } catch (error) {
      console.error("Form submission error:", error);
      const errorMessage = error.response ?
        (error.response.data.message || "Server error occurred.") :
        "Network error. Please ensure your backend server is running.";
      toast.error(errorMessage);
    } finally {
      setName("");
      setEmail("");
      setMessage("");
    }
  };

  return (
    <ContactContainer>
      <Intro>What's next?</Intro>
      <Title>Let's get in touch</Title>
      <Description>
        I'm always open to new opportunities, collaborations, and interesting conversations. If you have a project in mind or just want to say hi, feel free to reach out!
      </Description>

      <Form onSubmit={handleSubmit}>
        <Input
          type="text"
          placeholder="Name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <Input
          type="email"
          placeholder="Email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <TextArea
          placeholder="Message"
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <SubmitButton type="submit">Send Message</SubmitButton>
      </Form>

      <ContactInfo>
        <p style={{ color: 'var(--text-secondary)' }}>Or reach me directly at:</p>
        <ContactLink href="mailto:itisrejina@gmail.com">Email: itisrejina@gmail.com</ContactLink>
        <ContactLink href="https://www.linkedin.com/in/itisrejina" target="_blank" rel="noopener noreferrer">
          LinkedIn: Rejina Budhathoki
        </ContactLink>
      </ContactInfo>
    </ContactContainer>
  );
};

export default Contact;

