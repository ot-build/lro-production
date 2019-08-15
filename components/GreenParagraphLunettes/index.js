import React, { Component } from 'react';
import styled from "styled-components"
import Link from "next/link"
import Plx from 'react-plx';


const parallaxYellowAsset = [
    {
        start: 'self',
        duration: 800,
        properties: [
            {
                startValue: 150,
                endValue: 0,
                property: 'translateY',
            },
            {
                startValue: 0.3,
                endValue: 1,
                property: 'scale',
            },
        ],
    },
];


const GreenBlocText = (props) => {
    return (
        <Bloc >
            <Wrapper>
                <BlocLeft>
                    <Image zindex={props.zindex} src={props.image} />
                </BlocLeft>
                <BlocRight>
                    <Title align={props.align} >{props.title}</Title>
                    <Paragraph align={props.align} >{props.paragraph}</Paragraph>
                    <LinkButton>
                        <Link href={props.href}><LinkButtonA>{props.button}</LinkButtonA></Link>
                    </LinkButton>
                    <Plx className='Lunettes-YellowAsset' parallaxData={parallaxYellowAsset}>
                        <YellowImage src='/static/images/PageEquipe/Equipe_sectionlunettes_icon_parallaxtriangle.svg' />
                    </Plx>
                </BlocRight>
            </Wrapper>
            <style jsx global>
                    {`
                    .Lunettes-YellowAsset{
                        position: absolute;
                        left: -55px;
                    }                    
                    `}
                </style>
        </Bloc>
    );
}

export default GreenBlocText;

const Bloc = styled.div`
width: 100%;
background-color: var(--dark-blue-grey);
`
const Wrapper = styled.div`
display: flex;
justify-content: center;
align-items: center;
@media (max-width: 768px){
    width: 100%;
    flex-direction: column;
}
`
const BlocLeft = styled.div`
width: 40%;
@media (max-width: 768px){
    width: 100%;
}
`
const BlocRight = styled.div`
width: 60%;
position: relative;
padding-left: 20%;
display: flex;
flex-direction: column;
@media (max-width: 768px){
    width: 100%;
    justify-content: center;
    padding-left: 5%;
    padding-bottom: 10%;
}
`

const Title = styled.h2`
width: 60%;
margin-top: 0;
text-align: ${props => props.align == 'center' ? 'center' : 'left'};
color: #ffffff;
@media (max-width: 768px){
font-size: 40px;
margin: 10%;
line-height: 1.2;
width: 80%;
}
`
const Paragraph = styled.p`
width: 60%;
text-align: ${props => props.align == 'center' ? 'center' : 'left'};
color: var(--dark-grey);
@media (max-width: 768px){
/* margin: 10%; */
/* width: 80%; */
}
`

const LinkButton = styled.div`
@media (max-width: 768px){
margin: 10%;
margin-top: 0%;
width: 80%;
}
`

const LinkButtonA = styled.a`
    text-decoration: none;
    padding: 15px 20px;
    font-size: 17px;
    font-weight: normal;
    font-style: normal;
    font-stretch: normal;
    line-height: 1.06;
    letter-spacing: normal;
    text-align: center;
    border: solid 1px #ffffff;
    border-radius: 15px;
    color: #ffffff;
    transition: all 0.5s ease;
    cursor: pointer;
    &:hover {
    background-color: white;
    color: var(--dark-blue-grey);
    }
`

const Image = styled.img`
display: block;
z-index: ${props => props.zindex ? props.zindex : 0};
width: 100%;
height: 100%;
`
const YellowImage = styled.img`
width: 150px;
`