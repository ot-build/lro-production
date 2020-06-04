import React, { Component } from 'react';
import posed from 'react-pose';
import styled from "styled-components"
import Plx from 'react-plx';

import Link from "next/link"


const AnimatedTitleContainer = posed.div({
    open: {
        delayChildren: 1000,
        staggerChildren: 200
    },
    closed: { delay: 300 }
});

const AnimatedTitle = posed.h1({
    open: { y: '0%', opacity: 1 },
    closed: { y: '30%', opacity: 0 }
});

const AnimatedSubtitle = posed.h4({
    open: { y: '0%', opacity: 1 },
    closed: { y: '100%', opacity: 0 }
});

const AnimatedLinkContainer = posed.div({
    open: { y: '0%', opacity: 1 },
    closed: { y: '-100%', opacity: 0 }
});

const AnimatedMonture = posed.img({
    open: { y: '0%', opacity: 1, delay: 1000, },
    closed: { y: '-100%', opacity: 0 }
});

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
                startValue: 40,
                endValue: 535,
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
                endValue: -450,
                property: 'translateX',
            },
            {
                startValue: 0,
                endValue: 300,
                property: 'translateY',
            },
            {
                startValue: 0,
                endValue: -50,
                property: 'rotate',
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
                endValue: 450,
                property: 'translateX',
            },
            {
                startValue: 0,
                endValue: 300,
                property: 'translateY',
            },
            {
                startValue: 0,
                endValue: 50,
                property: 'rotate',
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

    componentDidMount() {
        setTimeout(this.animate, 500);
    }

    animate = () => this.setState({ isOpen: !this.state.isOpen });


    render() {
        const { HeroSectionData } = this.props;
        const { isOpen } = this.state;

        return (
            <Section>
                <Wrapper>
                    <Topblock>
                        <TitleContainer pose={isOpen ? 'open' : 'closed'}>
                            <Subtitle>{HeroSectionData.primary.page_subtitle[0].text}</Subtitle>
                            <Title>{HeroSectionData.primary.page_title[0].text} <span className="underlined">{HeroSectionData.primary.underlined_title_word[0].text}</span> </Title>
                            <LinkContainer>
                                <Link href={HeroSectionData.primary.button_href[0].text}><a style={{ padding: "17px 45px" }} id="gtm-hp-marques" className="btn">{HeroSectionData.primary.button[0].text}</a></Link>
                            </LinkContainer>
                        </TitleContainer>
                        <Plx className='MyAwesomeParallax' parallaxData={parallaxData}>
                            <ImageMonture pose={isOpen ? 'open' : 'closed'} src={HeroSectionData.primary.central_parallax_image.url}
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
                        border: none;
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
height: 691px;
background-image: url('/static/images/Beige_background-min.png');
background-size: cover;
display: flex;
flex-direction: column;
align-items: center;
position: relative;
overflow: visible;
`
const TitleContainer = styled(AnimatedTitleContainer)`
width: 50%;
display: flex;
flex-direction: column;
align-items: center;
`
const Title = styled(AnimatedTitle)`
margin-top: 0;
margin-bottom: 90px;
font-size: 66px;
font-weight: 900;
font-style: normal;
font-stretch: normal;
line-height: 1.03;
letter-spacing: normal;
text-align: center;
opacity: 0;
color: var(--dark-blue-grey);`

const Subtitle = styled(AnimatedSubtitle)`
margin-top: 90px;
opacity: 0;
`

const LinkContainer = styled(AnimatedLinkContainer)`
opacity: 0;
`

const ImageMonture = styled(AnimatedMonture)`
/* width: 817px; */
height: 302px;
`
const LeftTree = styled.img`
display: block;
`
const RightTree = styled.img`
display: block;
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
/* &:hover{
box-shadow: 0px 30px 100px -10px rgba(0, 0, 0, 0.4);
} */
`

const Marque = styled.img`
display: block;
width: 223px;
`
const MarqueHover = styled.img`
display: block;
width: 223px;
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