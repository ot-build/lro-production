import React, { Component } from 'react';
import styled from "styled-components"
import AnimationSlider from "Components/LunettesSlider/Slider"

class Section6 extends Component {
    constructor(props) {
        super(props);
        this.state = {
            shineYou1: false,
            shineYou2: false,
            shineYou3: false,
            shineYou4: false,
            shineYou5: false,
            shineYou6: false,
            shineAll: true,
        };
    }
    render() {
        const { data } = this.props;
        return (
            <Section>
                <Wrapper>

                    <TitleContainer>
                        <Subtitle>Une Équipe de</Subtitle>
                        <UnderlinedTitle>CHOC</UnderlinedTitle>
                    </TitleContainer>


                    <BottomContainer>
                        <ImageContainer
                            onMouseEnter={() => this.setState({ shineAll: false, shineYou1: true })}
                            onMouseLeave={() => this.setState({ shineAll: true, shineYou1: false })}
                            style={{ marginLeft: "0", zIndex: "4" }}>
                            <ImageAsset
                                shineAll={this.state.shineAll} shineYou={this.state.shineYou1}
                                src='/static/images/HomePage/Section6/Homepage_section6_img_1davy.png' />
                        </ImageContainer>

                        <ImageContainer
                            onMouseEnter={() => this.setState({ shineAll: false, shineYou2: true })}
                            onMouseLeave={() => this.setState({ shineAll: true, shineYou2: false })}
                            style={{ marginLeft: "-20%", zIndex: "3" }}>
                            <ImageAsset
                                shineAll={this.state.shineAll} shineYou={this.state.shineYou2}
                                src='/static/images/HomePage/Section6/Homepage_section6_img_2alice.png' />
                        </ImageContainer>

                        <ImageContainer
                            onMouseEnter={() => this.setState({ shineAll: false, shineYou3: true })}
                            onMouseLeave={() => this.setState({ shineAll: true, shineYou3: false })}
                            style={{ marginLeft: "-20%", zIndex: "3" }}>
                            <ImageAsset
                                shineAll={this.state.shineAll} shineYou={this.state.shineYou3}
                                src='/static/images/HomePage/Section6/Homepage_section6_img_3jeanfranck.png' />
                        </ImageContainer>

                        <ImageContainer
                            onMouseEnter={() => this.setState({ shineAll: false, shineYou4: true })}
                            onMouseLeave={() => this.setState({ shineAll: true, shineYou4: false })}
                            style={{ marginLeft: "-12%" }}>
                            <ImageAsset
                                shineAll={this.state.shineAll} shineYou={this.state.shineYou4}
                                src='/static/images/HomePage/Section6/Homepage_section6_img_4philippe.png' />
                        </ImageContainer>

                        <ImageContainer
                            onMouseEnter={() => this.setState({ shineAll: false, shineYou5: true })}
                            onMouseLeave={() => this.setState({ shineAll: true, shineYou5: false })}
                            style={{ marginLeft: "-10%", zIndex: "6" }}>
                            <AnimationSliderContainer
                                onMouseEnter={() => this.setState({ shineAll: false, shineYou5: true })}
                                shineAll={this.state.shineAll} shineYou={this.state.shineYou5} >
                                <AnimationSlider />
                            </AnimationSliderContainer>
                            <ImageAsset
                                shineAll={this.state.shineAll} shineYou={this.state.shineYou5}
                                src='/static/images/HomePage/Section6/Homepage_section6_img_5erwan.png' />

                        </ImageContainer>

                        <ImageContainer
                            onMouseEnter={() => this.setState({ shineAll: false, shineYou6: true })}
                            onMouseLeave={() => this.setState({ shineAll: true, shineYou6: false })}
                            style={{ marginLeft: "-10%" }}>
                            <ImageAsset
                                shineAll={this.state.shineAll} shineYou={this.state.shineYou6}
                                src='/static/images/HomePage/Section6/Homepage_section6_img_6elodie.png' />
                        </ImageContainer>
                    </BottomContainer>
                </Wrapper>
            </Section>
        );
    }
}

export default Section6;

const Section = styled.div`
width: 100vw;
height: 900px;
background-color: #f2f2ed;
position: relative;
overflow: visible;
@media (max-width: 768px){
}
`
const Wrapper = styled.div`
width: 100%;
height: 100%;
display: flex;
flex-direction: column;
justify-content: space-between;
padding-top: 5%;
background-color: #f2f2ed;
`

const TitleContainer = styled.div`
display: flex;
flex-direction: column;
justify-content: center;
align-items: center;`

const Subtitle = styled.h3`
margin-top: 0;
text-align: center;
@media (max-width: 768px){
    line-height: 1.2;
}
`

const UnderlinedTitle = styled.h2`
margin: 0;
font-family: GTSectraDisplayTrial-Super;
font-size: 100px;
font-weight: normal;
font-style: normal;
font-stretch: normal;
line-height: 0.57;
letter-spacing: normal;
color: var(--pastel-red);
text-align: center;
padding-bottom: 20px;
border-bottom: 40px solid;
border-image: url('/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg') 40;
@media (max-width: 768px){
    line-height: 1.2;
}
`

const BottomContainer = styled.div`
width: 100%;
display: flex;
`

const ImageContainer = styled.div`
display: flex;
flex-direction: column;
justify-content: flex-end;
position: relative;
padding-top: 100px;
`

const ImageAsset = styled.img`
opacity: ${props => props.shineAll || props.shineYou ? 1 : 0.05};
transition: all ease 0.5s;
margin: 0;
display: block;
`
const AnimationSliderContainer = styled.div`
position: absolute;
top: 0;
width: 100%;
overflow: hidden;
opacity: ${props => props.shineYou ? 1 : 0};
transition: all ease 0.5s;

`