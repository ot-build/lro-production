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



const parallaxData = [
    {
        start: 'self',
        duration: 500,
        properties: [
            {
                startValue: 50,
                endValue: 70,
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
                endValue: 250,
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

        const MarquesList = HeroSectionData.items.map(el => {
            return (
                <MarquesImage src={el.mobile_product_image.url} alt={el.mobile_product_image.alt} />
            )
        })

        return (
            <Section>
                <Wrapper>
                    <Topblock>
                        <TitleContainer pose={isOpen ? 'open' : 'closed'}>
                            <Subtitle>{HeroSectionData.primary.page_subtitle[0].text}</Subtitle>
                            <Title>{HeroSectionData.primary.page_title[0].text} <span className="underlined">{HeroSectionData.primary.underlined_title_word[0].text}</span> </Title>
                            <LinkContainer>
                                <Link href={HeroSectionData.primary.button_href[0].text}><a className="btn">{HeroSectionData.primary.button[0].text}</a></Link>
                            </LinkContainer>
                        </TitleContainer>
                        {/* <Plx className='MyAwesomeParallax' parallaxData={parallaxData}> */}
                        <ImageMonture src={HeroSectionData.primary.central_parallax_image.url}
                            alt={HeroSectionData.primary.central_parallax_image.alt} />
                        {/* </Plx> */}
                        <Plx className='Lefttree' parallaxData={parallaxLeftTree}>
                            <LeftTree src='/static/images/HomePage/Mobile/Homepage_herosection_img_leftplant_mobile.png'
                                alt={HeroSectionData.primary.left_side_parallax_image.alt} />
                        </Plx>
                        <Plx className='Righttree' parallaxData={parallaxRightTree}>
                            <RightTree src='/static/images/HomePage/Mobile/Homepage_herosection_img_rightplant_mobile.png'
                                alt={HeroSectionData.primary.right_side_parallax_image.alt} />
                        </Plx>
                    </Topblock>


                    <Bottomblock>
                        <MarquesTitle>{HeroSectionData.primary.products_title[0].text}</MarquesTitle>
                        <MarquesContainer>
                            <MarquesSlider>
                                {MarquesList}
                            </MarquesSlider>
                        </MarquesContainer>
                        <Link href={HeroSectionData.primary.products_button_href[0].text}><a className="btn" style={{ marginTop: "50px", marginBottom: "50px" }} >{HeroSectionData.primary.products_button[0].text}</a></Link>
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
                        top: 15%;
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
background-image: url('/static/images/Beige_background-min.png');
background-size: cover;
display: flex;
flex-direction: column;
align-items: center;
position: relative;
overflow: visible;
`
const TitleContainer = styled(AnimatedTitleContainer)`
margin-top: 60px;
width: 90%;
display: flex;
flex-direction: column;
align-items: center;
`
const Title = styled(AnimatedTitle)`
margin-top: 0;
margin-bottom: 90px;
font-size: 45px;
`

const Subtitle = styled(AnimatedSubtitle)`
margin-top: 100px;
opacity: 0;
font-size: 15px;
`

const LinkContainer = styled(AnimatedLinkContainer)`
opacity: 0;
`

const ImageMonture = styled.img`
position: absolute;
bottom: -30px;
width: 337px;
height: 108px;
`
const LeftTree = styled.img`
`
const RightTree = styled.img`
`
const Bottomblock = styled.div`
width: 100%;
display: flex;
flex-direction: column;
justify-content: center;
align-items: center;
`

const MarquesTitle = styled.h3`
margin-top: 15%;
margin-bottom: 0;
`

const MarquesContainer = styled.div`
display: flex;
`


const MarquesSlider = styled.section`
@media (max-width: 768px){
    margin-top: 10%;
    width: 95%;
    /* padding-left: 5%; */
    overflow-x: scroll;
    -webkit-overflow-scrolling: touch;
    scroll-behavior: smooth;
    white-space: nowrap;
    margin-left: 5%;
    margin-right: 5%;
    justify-content: flex-start;
    padding-bottom: 10%;
}
    ::-webkit-scrollbar{
        width: 3px;
        height: 2px;
      }
    ::-webkit-scrollbar-thumb {
        background: var(--dark-blue-grey);
    }
    ::-webkit-scrollbar-track-piece {
        background: rgba(20, 57, 49, 0.3);
        border-radius: 10px;
    }
    
`

const MarquesImage = styled.img`
@media (max-width: 768px){
    width: 60%;
    padding-right: 7%;
}
`