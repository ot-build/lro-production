import React, { Component } from 'react';

import styled from "styled-components"
import Plx from 'react-plx';

import Link from "next/link"

const parallaxRedAsset = [
    {
        start: 'self',
        duration: 800,
        properties: [
            {
                startValue: 0,
                endValue: -350,
                property: 'translateY',
            },
        ],
    },
];
const parallaxYellowAsset = [
    {
        start: 'self',
        duration: 800,
        properties: [
            {
                startValue: 0,
                endValue: 150,
                property: 'translateY',
            },
        ],
    },
];
class Section2 extends Component {
    constructor(props) {
        super(props);
        this.state = {
            displayMobile: false
        };
    }

    componentDidMount() {
        window.addEventListener("resize", this.resize.bind(this));
        this.resize();
    }

    resize() {
        this.setState({ displayMobile: window.innerWidth <= 760 });
    }

    render() {
        const { data } = this.props;
        return (
            <Section>
                <Wrapper>
                    <BlurredDiv></BlurredDiv>
                    <Plx className='Contact-RedAsset' parallaxData={parallaxRedAsset}>
                        <ImageAsset src='/static/images/HomePage/Section2/Homepage_section2_icon_parallaxsquare.svg' />
                    </Plx>
                    <Plx className='Contact-YellowAsset' parallaxData={parallaxYellowAsset}>
                        <ImageAsset src='/static/images/HomePage/Section7/Homepage_section7_icon_parallaxsquare.svg' />
                    </Plx>
                    <Title>{data.primary.section7_title[0].text}</Title>
                    <Description>{data.primary.section7_description[0].text}</Description>
                    <Button><LinkButtonA href={`tel:${data.primary.section7_button[0].text}`}>{data.primary.section7_button[0].text}</LinkButtonA></Button>
                    <MapImage src={this.state.displayMobile ? data.primary.section7_image.mobile.url : data.primary.section7_image.url}
                        alt={data.primary.section7_image.alt} />
                </Wrapper>
                <style jsx global>
                    {`
                    
                    span.section2-underlined{
                        border: none;
                        border-bottom: 15px solid;
                        padding: 0;
                        color: var(--mango);
                        border-image: url('/static/images/HomePage/Section2/Homepage_section2_icon_wordline.svg') 40;
                    }
                    .Contact-YellowAsset {
                        position: absolute;
                        top: 0;
                        left: 0;
                    }
                    .Contact-RedAsset{
                        position: absolute;
                        bottom: 0;
                        right: 50px;
                    }       
                    @media (max-width: 768px){
                        .Contact-YellowAsset {
                           display: none;
                        }  
                    }             
                    `}
                </style>
            </Section>
        );
    }
}

export default Section2;

const Section = styled.div`
margin-top: 5%;
padding-bottom: 10%;
width: 100vw;
background-color: var(--dark-blue-grey);
position: relative;
overflow: visible;
@media (max-width: 768px){
padding-bottom: 0;
margin-top: 0;
}
`
const Wrapper = styled.div`
width: 100%;
height: 100%;
display: flex;
flex-direction: column;
justify-content: center;
align-items: center;
position: relative;
@media (max-width: 768px){
    justify-content: space-between;
}
`
const ImageAsset = styled.img``

const BlurredDiv = styled.div`
margin-top: -1%;
margin-left: -2%;
z-index: 11;
height: 50px;
width: 100vw;
background-color: var(--dark-blue-grey);
filter: blur(10px) brightness(95%);
@media (max-width: 1440px){
margin-top: -2%;
}
`

const MapImage = styled.img`
@media (max-width: 768px){
width: 100vw;
}
`

const Title = styled.h2`
margin-top: 10%;
color: var(--off-white);
@media (max-width: 768px){
margin-top: 5%;
}
`
const Description = styled.p`
margin-bottom: 0;
width: 45%;
text-align: center;
font-size: 31px;
color: var(--off-white);
@media (max-width: 768px){
font-size: 25px;
width: 80%;
}
`
const Button = styled.div`
margin: 5% 0;
@media (max-width: 768px){
margin: 20%;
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