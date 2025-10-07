import React from 'react';
import styled from 'styled-components';
import Link from 'next/link';

const AnnouncementBar = () => {
  return (
    <AnnouncementContainer>
      <AnnouncementContent>
        <AnnouncementTextDesktop>Besoin d'un rendez-vous ?</AnnouncementTextDesktop>
        <AnnouncementTextMobile>Besoin d'un rdv ?</AnnouncementTextMobile>
        <AnnouncementButton href="https://larochelleoptique.simplybook.it/v2/#book" target="_blank" rel="noopener noreferrer" className="btn">
          Réservez un créneau
        </AnnouncementButton>
      </AnnouncementContent>
    </AnnouncementContainer>
  );
};

export default AnnouncementBar;

const AnnouncementContainer = styled.div`
  width: 100%;
  background-color: var(--dark-blue-grey);
  padding: 24px 0;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1001;
  
  @media (max-width: 768px) {
    padding: 16px 0;
    top: auto;
    bottom: 0;
  }
`;

const AnnouncementContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
  padding: 0 20px;
  
  @media (max-width: 768px) {
    gap: 10px;
  }
`;

const AnnouncementTextDesktop = styled.p`
  font-family: Averta;
  font-size: 15px;
  font-weight: normal;
  color: var(--mango);
  margin: 0;
  
  @media (max-width: 768px) {
    display: none;
  }
`;

const AnnouncementTextMobile = styled.p`
  font-family: Averta;
  font-size: 14px;
  font-weight: normal;
  color: var(--mango);
  margin: 0;
  display: none;
  
  @media (max-width: 768px) {
    display: block;
  }
`;

const AnnouncementButton = styled.a`
  cursor: pointer;
  background-color: transparent;
  border: 1px solid white;
  color: white;
  padding: 10px 20px;
  font-size: 15px;
  text-decoration: none;
  border-radius: 12px;
  transition: all 0.5s ease;
  white-space: nowrap;
  
  &:hover {
    background-color: white;
    color: var(--dark-blue-grey);
  }
  
  @media (max-width: 768px) {
    font-size: 14px;
    padding: 8px 16px;
  }
`;

