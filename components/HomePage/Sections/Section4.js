import React, { Component } from 'react';
import styled from "styled-components"
import Link from "next/link"
import { InView } from 'react-intersection-observer'
import Plx from 'react-plx';

const parallaxBlueCadreAsset = [
    {
        start: 'self',
        duration: 600,
        properties: [
            {
                startValue: 0,
                endValue: 150,
                property: 'translateY',
            },
        ],
    },
];

class Section4 extends Component {
    constructor(props) {
        super(props);
        this.state = {
            Cadre1: false,
            Cadre2: false,
            Cadre3: false,
            Cadre4: false,
            Cadre5: false,
            Cadre6: false,
            Cadre7: false,
        };
    }

    handleCadre(inView, entry) {
        this.setState({ [entry.target.id]: inView })
    }

    render() {
        const { Section4Data } = this.props;
        return (
            <Section>
                <Wrapper>
                    <Paragraph>
                        {Section4Data.primary.section_title[0].text}
                    </Paragraph>
                    <Plx className='BlueCadreAsset' parallaxData={parallaxBlueCadreAsset}>
                        <img src='/static/images/HomePage/Section4/Homepage_section4_icon_parallaxtriangle.svg' />
                    </Plx>
                    <WallContainer>
                        <WallColumn1>
                            <InView id="Cadre1" threshold="0.5"
                                onChange={(inView, entry) => this.handleCadre(inView, entry)}
                            >
                                <CadreItem style={{
                                    opacity: this.state.Cadre1 ? "1" : "0",
                                    transform: this.state.Cadre1 ? 'translateY(-50px)' : 'translateY(0px)',
                                    transition: "all 1s ease"
                                }} >
                                    <CadreImage src={Section4Data.items[0].item_image.url}
                                        alt={Section4Data.items[0].item_image.alt} />
                                    <CadreImageHover src={Section4Data.items[0].item_image_overlay.url}
                                        alt={Section4Data.items[0].item_image_overlay.alt} />
                                </CadreItem>
                            </InView>
                        </WallColumn1>
                        <WallColumn2>
                            <InView id="Cadre2" threshold="0.5"
                                onChange={(inView, entry) => this.handleCadre(inView, entry)}
                            >
                                <CadreItem style={{
                                    opacity: this.state.Cadre2 ? "1" : "0",
                                    transform: this.state.Cadre2 ? 'translateY(-50px)' : 'translateY(0px)',
                                    transition: "all 1s ease"
                                }} >
                                    <CadreImage src={Section4Data.items[1].item_image.url}
                                        alt={Section4Data.items[1].item_image.alt} />
                                    <CadreImageHover src={Section4Data.items[1].item_image_overlay.url}
                                        alt={Section4Data.items[1].item_image_overlay.alt} />
                                </CadreItem>
                            </InView>
                            <InView id="Cadre3" threshold="0.5"
                                onChange={(inView, entry) => this.handleCadre(inView, entry)}
                            >
                                <CadreItem style={{
                                    opacity: this.state.Cadre3 ? "1" : "0",
                                    transform: this.state.Cadre3 ? 'translateY(-50px)' : 'translateY(0px)',
                                    transition: "all 1s ease"
                                }} >
                                    <CadreImage src={Section4Data.items[2].item_image.url}
                                        alt={Section4Data.items[2].item_image.alt} />
                                    <CadreImageHover src={Section4Data.items[2].item_image_overlay.url}
                                        alt={Section4Data.items[2].item_image_overlay.alt} />
                                </CadreItem>
                            </InView>
                        </WallColumn2>
                        <WallColumn3>
                            <InView id="Cadre4" threshold="0.5"
                                onChange={(inView, entry) => this.handleCadre(inView, entry)}
                            >
                                <CadreItem style={{
                                    opacity: this.state.Cadre4 ? "1" : "0",
                                    transform: this.state.Cadre4 ? 'translateY(-50px)' : 'translateY(0px)',
                                    transition: "all 1s ease"
                                }} >
                                    <CadreImage src={Section4Data.items[3].item_image.url}
                                        alt={Section4Data.items[3].item_image.alt} />
                                    <CadreImageHover src={Section4Data.items[3].item_image_overlay.url}
                                        alt={Section4Data.items[3].item_image_overlay.alt} />
                                </CadreItem>
                            </InView>
                            <InView id="Cadre5" threshold="0.5"
                                onChange={(inView, entry) => this.handleCadre(inView, entry)}
                            >
                                <CadreItem style={{
                                    opacity: this.state.Cadre5 ? "1" : "0",
                                    transform: this.state.Cadre5 ? 'translateY(-50px)' : 'translateY(0px)',
                                    transition: "all 1s ease"
                                }} >
                                    <CadreImage src={Section4Data.items[4].item_image.url}
                                        alt={Section4Data.items[4].item_image.alt} />
                                    <CadreImageHover src={Section4Data.items[4].item_image_overlay.url}
                                        alt={Section4Data.items[4].item_image_overlay.alt} />
                                </CadreItem>
                            </InView>
                        </WallColumn3>
                        <WallColumn4>
                            <InView id="Cadre6" threshold="0.5"
                                onChange={(inView, entry) => this.handleCadre(inView, entry)}
                            >
                                <CadreItem style={{
                                    opacity: this.state.Cadre6 ? "1" : "0",
                                    transform: this.state.Cadre6 ? 'translateY(-50px)' : 'translateY(0px)',
                                    transition: "all 1s ease"
                                }} >
                                    <CadreImage src={Section4Data.items[5].item_image.url}
                                        alt={Section4Data.items[5].item_image.alt} />
                                    <CadreImageHover src={Section4Data.items[5].item_image_overlay.url}
                                        alt={Section4Data.items[5].item_image_overlay.alt} />
                                </CadreItem>
                            </InView>
                            <InView id="Cadre7" threshold="0.5"
                                onChange={(inView, entry) => this.handleCadre(inView, entry)}
                            >
                                <CadreItem style={{
                                    opacity: this.state.Cadre7 ? "1" : "0",
                                    transform: this.state.Cadre7 ? 'translateY(-50px)' : 'translateY(0px)',
                                    transition: "all 1s ease"
                                }} >
                                    <CadreImage src={Section4Data.items[6].item_image.url}
                                        alt={Section4Data.items[6].item_image.alt} />
                                    <CadreImageHover src={Section4Data.items[6].item_image_overlay.url}
                                        alt={Section4Data.items[6].item_image_overlay.alt} />
                                </CadreItem>
                            </InView>
                        </WallColumn4>
                    </WallContainer>
                </Wrapper>
                <style jsx global>
                    {`
                    .BlueCadreAsset{
                        position: absolute;
                        top: 0;
                        left: 0;
                    }
                        
                    `}
                </style>
            </Section>
        );
    }
}

export default Section4;

const Section = styled.div`
width: 100vw;
height: 1600px;
background-image: url('/static/images/Beige_background-min.png');
background-size: cover;
position: relative;
overflow: visible;
z-index: 0;
@media (max-width: 768px){
  height: 570px;
}
`
const Wrapper = styled.div`
width: 90%;
height: 100%;
margin-left: 10%;
display: flex;
flex-direction: column;
justify-content: flex-end;
`
const Paragraph = styled.p`
width: 45%;
font-family: GTSectraDisplayTrial-Super;
font-size: 43px;
font-weight: normal;
font-style: normal;
font-stretch: normal;
line-height: 1.33;
letter-spacing: normal;
color: var(--dark-grey);
`


const WallContainer = styled.div`
display: flex;
justify-content: space-evenly;
margin-bottom: 150px;
`
const WallColumn1 = styled.div`
display: flex;
flex-direction: column;
justify-content: center;
`
const WallColumn2 = styled.div`
display: flex;
flex-direction: column;
justify-content: center;
`
const WallColumn3 = styled.div`
display: flex;
flex-direction: column;
justify-content: center;
margin-top: -30%;
`
const WallColumn4 = styled.div`
display: flex;
flex-direction: column;
justify-content: center;
`
const CadreItem = styled.div`
position: relative;
margin: 15px;
`
const CadreImage = styled.img`
`
const CadreImageHover = styled.img`
position: absolute;
top: 0;
left: 0;
right: 0;
bottom: 0;
opacity: 0;
transition: all 0.5s ease;
&:hover{
    opacity: 1;
}
`
