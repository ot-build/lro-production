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
class GreenQuoteSection extends Component {
    constructor(props) {
        super(props);
        this.state = {
        };
    }
    render() {

        return (
            <Section>
                <Wrapper>
                    <QuoteText>{this.props.quote}</QuoteText>
                    <QuoteLegend>{this.props.quoteLegend}</QuoteLegend>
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
                            position: absolute;
                            top: 0;
                            right: 10px;
                        }
                        .BlueAsset{
                            display: none;
                            position: absolute;
                            top: 0;
                            right: 250px;
                        }
                        .YellowAsset{
                            width: 25px;
                            height: 16px;
                            position: absolute;
                            bottom: 10%;
                            right: 20%;
                        }
                    }
                    `}
                </style>
            </Section>
        );
    }
}

export default GreenQuoteSection;

const Section = styled.div`
width: 100vw;
height: 600px;
background-image: url('/static/images/MarquesDetails/Quote_banner.png') ;
position: relative;
overflow: visible;
@media (max-width: 768px){
  height: auto;
  background-size: cover;
  padding-bottom: 10%;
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
margin-left: 5%;
width: 90%;
font-size: 40px;
margin-bottom: 0;
}
`
const ImageAsset = styled.img``

const QuoteLegend = styled.p`
margin-left: 10%;
font-size: 31px;
color: var(--off-white);
@media (max-width: 768px){
width: 90%;
margin: 10% 5%;
font-size: 21px;
}
`