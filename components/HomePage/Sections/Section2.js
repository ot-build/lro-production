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
                endValue: -50,
                property: 'translateY',
            },
        ],
    },
];
const parallaxBlueAsset = [
    {
        start: 'self',
        duration: 800,
        properties: [
            {
                startValue: 0,
                endValue: 100,
                property: 'translateY',
            },
            {
                startValue: 0.2,
                endValue: 1,
                property: 'scale',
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
                endValue: -150,
                property: 'translateY',
            },
        ],
    },
];
class Section2 extends Component {
    constructor(props) {
        super(props);
        this.state = {
        };
    }
    render() {
        const { data } = this.props;
        return (
            <Section>
                <Wrapper>
                    <QuoteText>{data.primary.paragraph_part_1[0].text} <span className="section2-underlined">{data.primary.underlined_word[0].text}</span>{data.primary.paragraph_part_2[0].text}</QuoteText>
                    <Plx className='RedAsset' parallaxData={parallaxRedAsset}>
                        <ImageAsset src='/static/images/HomePage/Section2/Homepage_section2_icon_parallaxsquare.svg' />
                    </Plx>
                    <Plx className='BlueAsset' parallaxData={parallaxBlueAsset}>
                        <ImageAsset src='/static/images/HomePage/Section2/Homepage_section2_icon_parallaxcircle.svg' />
                    </Plx>
                    <Plx className='YellowAsset' parallaxData={parallaxYellowAsset}>
                        <ImageAsset src='/static/images/HomePage/Section2/Homepage_section2_icon_parallaxtriangle.svg' />
                    </Plx>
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
                    .RedAsset {
                        position: absolute;
                        top: 0;
                        right: 400px;                       
                    }
                    .BlueAsset{
                        position: absolute;
                        top: 0;
                        right: 250px;                       
                    }
                    .YellowAsset{
                        position: absolute;
                        bottom: 0;
                        right: 0;                       
                    }                    
                        @media (max-width: 768px){
                            .RedAsset {
                                right: 0px;                       
                            }
                            .BlueAsset {
                                display: none;
                                right: 0px;                       
                            }
                            .YellowAsset {
                                right: 0px;
                                width: 50px;                       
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
width: 100vw;
height: 600px;
background-color: var(--dark-blue-grey);
position: relative;
overflow: visible;
@media (max-width: 768px){
  height: 700px;
}
`
const Wrapper = styled.div`
width: 100%;
height: 100%;
display: flex;
flex-direction: column;
justify-content: center;
`

const QuoteText = styled.p`
margin-left: 10%;
width: 50%;
font-family: GTSectraDisplayTrial-Super;
font-size: 43px;
font-weight: normal;
font-style: normal;
font-stretch: normal;
line-height: 1.33;
letter-spacing: normal;
color: #ffffff;
@media (max-width: 768px){
    font-size: 40px;
    width: 90%;
    margin-left: 5%;
}
`
const ImageAsset = styled.img``
