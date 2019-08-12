import React, { Component } from 'react';

import styled from "styled-components"
import Link from "next/link"

const UnderlinedBlocText = (props) => {
    return (
        <Bloc>
            <Wrapper>
                <Subtitle align={props.align} >{props.subtitle}</Subtitle>
                <Title align={props.align} >{props.title}</Title>
                <Paragraph align={props.align} >{props.paragraph}</Paragraph>
                <LinkButton>
                    <Link href={props.href}><a className="btn">{props.button}</a></Link>
                </LinkButton>
            </Wrapper>
        </Bloc>
    );
}

export default UnderlinedBlocText;

const Bloc = styled.div`
width: 100%;
padding: 5%;
`
const Wrapper = styled.div`
display: flex;
flex-direction: column;
justify-content: center;
align-items: center;
@media (max-width: 768px){
    width: 90%;
}
`
const Subtitle = styled.h3`
margin-top: 0;
text-align: ${props => props.align == 'center' ? 'center' : 'left'};
@media (max-width: 768px){
    line-height: 1.2;
}
`

const Title = styled.h2`
margin: 0;
font-family: GTSectraDisplayTrial-Super;
font-size: 100px;
font-weight: normal;
font-style: normal;
font-stretch: normal;
line-height: 0.57;
letter-spacing: normal;
color: var(--pastel-red);
text-align: ${props => props.align == 'center' ? 'center' : 'left'};
padding-bottom: 20px;
border-bottom: 40px solid;
border-image: url('/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg') 40;
@media (max-width: 768px){
    line-height: 1.2;
}
`
const Paragraph = styled.p`
margin: 50px 0;
width: 60%;
text-align: ${props => props.align == 'center' ? 'center' : 'left'};
color: var(--dark-grey);
`

const LinkButton = styled.div``