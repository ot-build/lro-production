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
            shineYou7: false,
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
                            style={{ marginLeft: this.state.shineYou1 ? "0%" : "-2%", zIndex: this.state.shineYou1 ? "2" : "0", transition: "0.5s ease margin-left" }}
                        >
                            <AnimationSliderContainer
                                onMouseEnter={() => this.setState({ shineAll: false, shineYou1: true })}
                                shineAll={this.state.shineAll} shineYou={this.state.shineYou1} >
                                <AnimationSlider shineYou={this.state.shineYou1} data={data.items[0]} />
                            </AnimationSliderContainer>
                        </ImageContainer>

                        <ImageContainer
                            onMouseEnter={() => this.setState({ shineAll: false, shineYou2: true })}
                            onMouseLeave={() => this.setState({ shineAll: true, shineYou2: false })}
                            style={{ marginLeft: this.state.shineYou7 ? "-6.5%" : "-5%", zIndex: this.state.shineYou2 ? "2" : "0", transition: "0.5s ease margin-left" }}
                        >
                            <AnimationSliderContainer
                                onMouseEnter={() => this.setState({ shineAll: false, shineYou2: true })}
                                shineAll={this.state.shineAll} shineYou={this.state.shineYou2} >
                                <AnimationSlider shineYou={this.state.shineYou2} data={data.items[1]} />
                            </AnimationSliderContainer>
                        </ImageContainer>

                        <ImageContainer
                            onMouseEnter={() => this.setState({ shineAll: false, shineYou3: true })}
                            onMouseLeave={() => this.setState({ shineAll: true, shineYou3: false })}
                            style={{ marginLeft: this.state.shineYou7 ? "-6.5%" : "-5%", zIndex: this.state.shineYou3 ? "2" : "0", transition: "0.5s ease margin-left" }}
                        >
                            <AnimationSliderContainer
                                onMouseEnter={() => this.setState({ shineAll: false, shineYou3: true })}
                                shineAll={this.state.shineAll} shineYou={this.state.shineYou3} >
                                <AnimationSlider shineYou={this.state.shineYou3} data={data.items[2]} />
                            </AnimationSliderContainer>
                        </ImageContainer>

                        <ImageContainer
                            onMouseEnter={() => this.setState({ shineAll: false, shineYou4: true })}
                            onMouseLeave={() => this.setState({ shineAll: true, shineYou4: false })}
                            style={{ marginLeft: this.state.shineYou7 ? "-6.5%" : "-5%", zIndex: this.state.shineYou4 ? "2" : "0", transition: "0.5s ease margin-left" }}
                        >
                            <AnimationSliderContainer
                                onMouseEnter={() => this.setState({ shineAll: false, shineYou4: true })}
                                shineAll={this.state.shineAll} shineYou={this.state.shineYou4} >
                                <AnimationSlider shineYou={this.state.shineYou4} data={data.items[3]} />
                            </AnimationSliderContainer>
                        </ImageContainer>

                        <ImageContainer
                            onMouseEnter={() => this.setState({ shineAll: false, shineYou5: true })}
                            onMouseLeave={() => this.setState({ shineAll: true, shineYou5: false })}
                            style={{ marginLeft: this.state.shineYou7 ? "-6.5%" : "-5%", zIndex: this.state.shineYou5 ? "2" : "0", transition: "0.5s ease margin-left" }}
                        >
                            <AnimationSliderContainer
                                onMouseEnter={() => this.setState({ shineAll: false, shineYou5: true })}
                                shineAll={this.state.shineAll} shineYou={this.state.shineYou5} >
                                <AnimationSlider shineYou={this.state.shineYou5} data={data.items[4]} />
                            </AnimationSliderContainer>
                        </ImageContainer>

                        <ImageContainer
                            onMouseEnter={() => this.setState({ shineAll: false, shineYou6: true })}
                            onMouseLeave={() => this.setState({ shineAll: true, shineYou6: false })}
                            style={{ marginLeft: this.state.shineYou7 ? "-7%" : "-5%", zIndex: this.state.shineYou6 ? "2" : "1", transition: "0.5s ease margin-left" }}
                        >
                            <AnimationSliderContainer
                                onMouseEnter={() => this.setState({ shineAll: false, shineYou6: true })}
                                shineAll={this.state.shineAll} shineYou={this.state.shineYou6} >
                                <AnimationSlider shineYou={this.state.shineYou6} data={data.items[5]} />
                            </AnimationSliderContainer>
                        </ImageContainer>

                        <ImageContainer
                            onMouseEnter={() => this.setState({ shineAll: false, shineYou8: true })}
                            onMouseLeave={() => this.setState({ shineAll: true, shineYou8: false })}
                            style={{ marginLeft: this.state.shineYou7 ? "-6.5%" : "-5%", zIndex: this.state.shineYou8 ? "2" : "1", transition: "0.5s ease margin-left" }}
                        >
                            <AnimationSliderContainer
                                onMouseEnter={() => this.setState({ shineAll: false, shineYou8: true })}
                                shineAll={this.state.shineAll} shineYou={this.state.shineYou8} >
                                <AnimationSlider shineYou={this.state.shineYou8} data={data.items[7]} />
                            </AnimationSliderContainer>
                        </ImageContainer>


                        <ImageContainer
                            onMouseEnter={() => this.setState({ shineAll: false, shineYou7: true })}
                            onMouseLeave={() => this.setState({ shineAll: true, shineYou7: false })}
                            style={{ marginLeft: this.state.shineYou7 ? "-1.1%" : "-5%", zIndex: this.state.shineYou7 ? "0" : "0", transition: "0.5s ease margin-left" }}
                        >
                            <AnimationSliderContainer
                                onMouseEnter={() => this.setState({ shineAll: false, shineYou7: true })}
                                shineAll={this.state.shineAll} shineYou={this.state.shineYou7} >
                                <AnimationSlider shineYou={this.state.shineYou7} data={data.items[6]} />
                            </AnimationSliderContainer>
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
@media (max-width: 1440px){
height: 700px;
}
`
const Wrapper = styled.div`
width: 100%;
height: 100%;
display: flex;
flex-direction: column;
justify-content: space-between;
padding-top: 5%;
background-image: url('/static/images/Beige_background-min.png');
background-size: cover;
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
/* justify-content: flex-start; */
margin-top: -5%;
`

const ImageContainer = styled.div`
width: calc(100vw / 5.9);
display: flex;
flex-direction: column;
justify-content: flex-end;
position: relative;

`

const AnimationSliderContainer = styled.div`
width: calc(100vw / 5);
overflow: hidden;
filter: ${props => props.shineAll || props.shineYou ? "grayscale(0%)" : "grayscale(100%)"};
transition: all ease 0.5s;
`


// const ImageAsset = styled.img`
// width: 100%;
// opacity: ${props => props.shineAll || props.shineYou ? 1 : 0.3};
// transition: margin-left ease 0.5s;
// margin: 0;
// display: block;
// `