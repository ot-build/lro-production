import React, { Component } from 'react';

import styled from "styled-components"
import Plx from 'react-plx';

import Link from "next/link"

const parallaxData = [
    {
        start: 'self',
        duration: 500,
        properties: [
            {
                startValue: 1,
                endValue: 0.225,
                property: 'scale',
            },
            {
                startValue: 120,
                endValue: 552,
                property: 'translateY',
            },
        ],
    },
];
const parallaxLeftTree = [
    {
        start: 'self',
        duration: 800,
        properties: [
            {
                startValue: 0,
                endValue: -250,
                property: 'translateX',
            },
            {
                startValue: 0,
                endValue: 150,
                property: 'translateY',
            },
        ],
    },
];
const parallaxRightTree = [
    {
        start: 'self',
        duration: 800,
        properties: [
            {
                startValue: 0,
                endValue: 250,
                property: 'translateX',
            }, {
                startValue: 0,
                endValue: 150,
                property: 'translateY',
            },
        ],
    },
];
class HeroSection extends Component {
    constructor(props) {
        super(props);
        this.state = {
        };
    }
    render() {
        const { HeroSectionData } = this.props;
        return (
            <Section>
                <Wrapper>
                    <Topblock>
                        <TitleContainer>
                            <Subtitle>{HeroSectionData.primary.page_subtitle[0].text}</Subtitle>
                            <Title>{HeroSectionData.primary.page_title[0].text} <span className="underlined">{HeroSectionData.primary.underlined_title_word[0].text}</span> </Title>
                            <Link href={HeroSectionData.primary.button_href[0].text}><a className="btn">{HeroSectionData.primary.button[0].text}</a></Link>
                        </TitleContainer>
                        <Plx className='MyAwesomeParallax' parallaxData={parallaxData}>
                            <ImageMonture src={HeroSectionData.primary.central_parallax_image.url}
                                alt={HeroSectionData.primary.central_parallax_image.alt} />
                        </Plx>
                        <Plx className='Lefttree' parallaxData={parallaxLeftTree}>
                            <LeftTree src={HeroSectionData.primary.left_side_parallax_image.url}
                                alt={HeroSectionData.primary.left_side_parallax_image.alt} />
                        </Plx>
                        <Plx className='Righttree' parallaxData={parallaxRightTree}>
                            <RightTree src={HeroSectionData.primary.right_side_parallax_image.url}
                                alt={HeroSectionData.primary.right_side_parallax_image.alt} />
                        </Plx>

                    </Topblock>
                    <Bottomblock>
                        <MarquesTitle>{HeroSectionData.primary.products_title[0].text}</MarquesTitle>
                        <MarquesContainer>
                            <MarqueElement>
                                <Marque src={HeroSectionData.items[0].product_image.url}
                                    alt={HeroSectionData.items[0].product_image.alt} />
                                <MarqueHover src={HeroSectionData.items[0].product_image_overlay.url}
                                    alt={HeroSectionData.items[0].product_image_overlay.alt} />
                            </MarqueElement>
                            <MarqueElement>
                                <Marque src={HeroSectionData.items[1].product_image.url}
                                    alt={HeroSectionData.items[1].product_image.alt} />
                                <MarqueHover src={HeroSectionData.items[1].product_image_overlay.url}
                                    alt={HeroSectionData.items[1].product_image_overlay.alt} />
                            </MarqueElement>
                            <MarqueElement>
                                <Marque src={HeroSectionData.items[2].product_image.url}
                                    alt={HeroSectionData.items[2].product_image.alt} />
                                <MarqueHover src={HeroSectionData.items[2].product_image_overlay.url}
                                    alt={HeroSectionData.items[2].product_image_overlay.alt} />
                            </MarqueElement>
                            <MarqueElement>
                                <Marque src={HeroSectionData.items[3].product_image.url}
                                    alt={HeroSectionData.items[3].product_image.alt} />
                                <MarqueHover src={HeroSectionData.items[3].product_image_overlay.url}
                                    alt={HeroSectionData.items[3].product_image_overlay.alt} />
                            </MarqueElement>
                            <MarqueElement>
                                <Marque src={HeroSectionData.items[4].product_image.url}
                                    alt={HeroSectionData.items[4].product_image.alt} />
                                <MarqueHover src={HeroSectionData.items[4].product_image_overlay.url}
                                    alt={HeroSectionData.items[4].product_image_overlay.alt} />
                            </MarqueElement>
                        </MarquesContainer>
                        <Link href={HeroSectionData.primary.products_button_href[0].text}><a className="btn" style={{ marginTop: "100px" }} >{HeroSectionData.primary.products_button[0].text}</a></Link>
                    </Bottomblock>
                </Wrapper>
                <style jsx global>
                    {`
                    .MyAwesomeParallax{
                        z-index: 2;
                    }
                    span.underlined{
                        border-bottom: 40px solid;
                        border-image: url('/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg') 40;
                    }
                    .Lefttree{
                        position: absolute;
                        bottom: 0;
                        left: 0;
                    }
                    .Righttree{
                        position: absolute;
                        bottom: 0;
                        right: 0;
                    }

                    `}
                </style>
            </Section>
        );
    }
}

export default HeroSection;

const Section = styled.div`
width: 100vw;
height: 1400px;
@media (max-width: 768px){
  height: 570px;
}
`
const Wrapper = styled.div`
width: 100%;
height: 100%;
display: flex;
flex-direction: column;
justify-content: center;
align-items: space-evenly;
`
const Topblock = styled.div`
width: 100%;
height: 600px;
background-color: #f2f2ed;
display: flex;
flex-direction: column;
align-items: center;
position: relative;
overflow: visible;
`
const TitleContainer = styled.div`
width: 50%;
display: flex;
flex-direction: column;
align-items: center;
`
const Title = styled.h1`
margin-top: 0;
margin-bottom: 90px;
font-size: 66px;
font-weight: 900;
font-style: normal;
font-stretch: normal;
line-height: 1.03;
letter-spacing: normal;
text-align: center;
color: var(--dark-blue-grey);`

const Subtitle = styled.h4`
margin-top: 100px;
`

const ImageMonture = styled.img`
width: 100%;
`
const LeftTree = styled.img`
`
const RightTree = styled.img`
`
const Bottomblock = styled.div`
width: 100%;
height: 800px;
display: flex;
flex-direction: column;
justify-content: center;
align-items: center;
`

const MarquesTitle = styled.h3``

const MarquesContainer = styled.div`
display: flex;
`

const MarqueElement = styled.div`
margin: 25px;
position: relative;
box-shadow: 0px 10px 30px -5px rgba(0, 0, 0, 0.3);
transition: all 0.5s ease;
&:hover{
box-shadow: 0px 30px 100px -10px rgba(0, 0, 0, 0.4);
}
`

const Marque = styled.img`
display: block;
`
const MarqueHover = styled.img`
display: block;
position: absolute;
top: 0;
bottom: 0;
right: 0;
left: 0;
opacity: 0;
z-index: 3;
&:hover{
    opacity: 1;
}
`