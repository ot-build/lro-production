require('intersection-observer');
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
            Cadre8: false,
            Cadre9: false,
        };
    }

    handleCadre(inView, entry) {
        this.setState({ [entry.target.id]: inView })
    }

    render() {
        const { items, description } = this.props;
        return (
            <Section rotate={this.props.rotate} >
                <Wrapper>
                    <Paragraph rotate={this.props.rotate}>
                        {description}
                    </Paragraph>
                    <Plx className='BlueCadreAsset' parallaxData={parallaxBlueCadreAsset}>
                        <img src='/static/images/HomePage/Section2/Homepage_section2_icon_parallaxcircle.svg' />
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
                                    <CadreImage rotate={this.props.rotate} src={items[13].ImageMarqueThumbnail[0].url}
                                        alt={items[13].ImageMarqueThumbnail[0].alt} />
                                </CadreItem>
                            </InView>
                            <InView id="Cadre8" threshold="0.5"
                                onChange={(inView, entry) => this.handleCadre(inView, entry)}
                            >
                                <CadreItem style={{
                                    opacity: this.state.Cadre8 ? "1" : "0",
                                    transform: this.state.Cadre8 ? 'translateY(-50px)' : 'translateY(0px)',
                                    transition: "all 1s ease"
                                }} >
                                    <CadreImage rotate={this.props.rotate} src={items[20].ImageMarqueThumbnail[0].url}
                                        alt={items[20].ImageMarqueThumbnail[0].alt} />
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
                                    <CadreImage rotate={this.props.rotate} src={items[14].ImageMarqueThumbnail[0].url}
                                        alt={items[14].ImageMarqueThumbnail[0].alt} />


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
                                    <CadreImage rotate={this.props.rotate} src={items[15].ImageMarqueThumbnail[0].url}
                                        alt={items[15].ImageMarqueThumbnail[0].alt} />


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
                                    <CadreImage rotate={this.props.rotate} src={items[16].ImageMarqueThumbnail[0].url}
                                        alt={items[16].ImageMarqueThumbnail[0].alt} />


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
                                    <CadreImage rotate={this.props.rotate} src={items[17].ImageMarqueThumbnail[0].url}
                                        alt={items[17].ImageMarqueThumbnail[0].alt} />


                                </CadreItem>
                            </InView>
                            <InView id="Cadre9" threshold="0.5"
                                onChange={(inView, entry) => this.handleCadre(inView, entry)}
                            >
                                <CadreItem style={{
                                    opacity: this.state.Cadre9 ? "1" : "0",
                                    transform: this.state.Cadre9 ? 'translateY(-50px)' : 'translateY(0px)',
                                    transition: "all 1s ease"
                                }} >
                                    <CadreImage rotate={this.props.rotate} src={items[21].ImageMarqueThumbnail[0].url}
                                        alt={items[21].ImageMarqueThumbnail[0].alt} />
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
                                    <CadreImage rotate={this.props.rotate} src={items[18].ImageMarqueThumbnail[0].url}
                                        alt={items[18].ImageMarqueThumbnail[0].alt} />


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
                                    <CadreImage rotate={this.props.rotate} src={items[19].ImageMarqueThumbnail[0].url}
                                        alt={items[19].ImageMarqueThumbnail[0].alt} />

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
height: 1800px;
position: relative;
overflow: visible;
z-index: 0;
transform: ${props => props.rotate ? 'rotateY(180deg)' : ""};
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
justify-content: center;
`
const Paragraph = styled.p`
margin-bottom: 20%;
width: 45%;
font-family: GTSectraDisplayTrial-Super;
font-size: 43px;
font-weight: normal;
font-style: normal;
font-stretch: normal;
line-height: 1.33;
letter-spacing: normal;
color: var(--dark-grey);
transform: ${props => props.rotate ? 'rotateY(180deg)' : ""};
`

const WallContainer = styled.div`
display: flex;
justify-content: space-evenly;
`
const WallColumn1 = styled.div`
display: flex;
flex-direction: column;
justify-content: center;
margin-top: -10%;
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
margin-top: 0;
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
width: 280px;
height: 373px;
transform: ${props => props.rotate ? 'rotateY(180deg)' : ""};
`
