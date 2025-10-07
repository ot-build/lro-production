import React from 'react';
import styled from 'styled-components';
import Link from 'next/link';

const AnnouncementBar = () => {
  return (
    <AnnouncementContainer>
      <AnnouncementContent>
        <AnnouncementText>Besoin d'un rendez-vous ?</AnnouncementText>
        <a href="https://larochelleoptique.simplybook.it/v2/#book" target="_blank" rel="noopener noreferrer">
          <AnnouncementButton className="btn">Réservez un créneau</AnnouncementButton>
        </a>
      </AnnouncementContent>
    </AnnouncementContainer>
  );
};

export default AnnouncementBar;

const AnnouncementContainer = styled.div`
  width: 100%;
  background-color: var(--dark-blue-grey);
  padding: 12px 0 24px 0;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1001;
  
  @media (max-width: 768px) {
    padding: 8px 0 16px 0;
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
    flex-direction: column;
    gap: 8px;
  }
`;

const AnnouncementText = styled.p`
  font-family: Averta;
  font-size: 15px;
  font-weight: normal;
  color: var(--mango);
  margin: 0;
  
  @media (max-width: 768px) {
    font-size: 14px;
    text-align: center;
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
  border-radius: 9px;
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

