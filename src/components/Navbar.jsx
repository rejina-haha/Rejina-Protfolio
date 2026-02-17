import React, { useState } from 'react';
import logoImage from './image.jpg';
import styled from 'styled-components';
import { Link, useLocation } from 'react-router-dom';

const Nav = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 40px;
  height: 80px;
  background-color: rgba(10, 25, 47, 0.85);
  backdrop-filter: blur(10px);
  position: fixed;
  width: 100%;
  top: 0;
  z-index: 1000;
  box-shadow: 0 10px 30px -10px rgba(2, 12, 27, 0.7);
  transition: transform 0.3s ease-in-out;

  @media (max-width: 768px) {
    padding: 0 20px;
  }
`;

const Logo = styled(Link)`
  color: var(--accent);
  text-decoration: none;
  display: flex;
  align-items: center;
  transition: all 0.3s ease;

  img {
    height: 45px;
    width: 45px;
    border-radius: 50%;
    border: 2px solid var(--accent);
    object-fit: cover;
  }

  &:hover {
    transform: scale(1.1);
  }
`;

const NavLinks = styled.ul`
  display: flex;
  list-style: none;
  gap: 30px;

  @media (max-width: 768px) {
    flex-direction: column;
    justify-content: center;
    align-items: center;
    position: fixed;
    top: 0;
    right: 0;
    height: 100vh;
    width: 75vw;
    background-color: #112240;
    transform: ${({ open }) => (open ? 'translateX(0)' : 'translateX(100%)')};
    transition: transform 0.3s ease-in-out;
    box-shadow: -10px 0px 30px -15px rgba(2, 12, 27, 0.7);
  }
`;

const NavItem = styled.li`
  font-size: 0.9rem;
`;

const NavLink = styled(Link)`
  color: var(--text-primary);
  text-decoration: none;
  position: relative;
  transition: all 0.25s cubic-bezier(0.645, 0.045, 0.355, 1);

  &:hover, &.active {
    color: var(--accent);
  }

  /* Underline animation */
  &::after {
    content: '';
    position: absolute;
    width: 0;
    height: 2px;
    bottom: -5px;
    left: 0;
    background-color: var(--accent);
    transition: width 0.3s ease;
  }

  &:hover::after {
    width: 100%;
  }
`;

const Hamburger = styled.div`
  display: none;
  cursor: pointer;
  z-index: 1001;

  @media (max-width: 768px) {
    display: block;
  }

  div {
    width: 30px;
    height: 3px;
    background-color: var(--accent);
    margin: 5px;
    transition: all 0.3s ease;
    border-radius: 10px;

    /* Hamburger Animation based on 'open' state */
    &:nth-child(1) {
      transform: ${({ open }) => (open ? 'rotate(45deg) translate(5px, 6px)' : 'rotate(0)')};
    }
    &:nth-child(2) {
      opacity: ${({ open }) => (open ? '0' : '1')};
    }
    &:nth-child(3) {
      transform: ${({ open }) => (open ? 'rotate(-45deg) translate(5px, -6px)' : 'rotate(0)')};
    }
  }
`;

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setOpen(!open);
  };



  return (
    <Nav>
      <Logo to="/">
        <img src={logoImage} alt="Logo" />
      </Logo>
      <Hamburger open={open} onClick={toggleMenu}>
        <div />
        <div />
        <div />
      </Hamburger>
      <NavLinks open={open}>
        <NavItem>
          <NavLink to="/" className={location.pathname === '/' ? 'active' : ''} onClick={() => setOpen(false)}>Home</NavLink>
        </NavItem>
        <NavItem>
          <NavLink to="/about" className={location.pathname === '/about' ? 'active' : ''} onClick={() => setOpen(false)}>About</NavLink>
        </NavItem>
        <NavItem>
          <NavLink to="/projects" className={location.pathname === '/projects' ? 'active' : ''} onClick={() => setOpen(false)}>Projects</NavLink>
        </NavItem>
        <NavItem>
          <NavLink to="/contact" className={location.pathname === '/contact' ? 'active' : ''} onClick={() => setOpen(false)}>Contact</NavLink>
        </NavItem>
        {/* Resume Button could go here */}
      </NavLinks>
    </Nav>
  );
};

export default Navbar;
