import React, { Component } from 'react';
import styled from "styled-components"
import Link from "next/link"

import AnimationSlider from "Components/LunettesSlider/Slider"
import UnderlinedBlocText from "Components/UnderlinedTitleTextButton"



class Section6 extends Component {
    constructor(props) {
        super(props);
        this.state = {
            translateValue: 0,
            currentIndex: 0,
        };
    }

    slideWidth = () => {
        return document.querySelector('.one-slide').clientWidth
    }

    goToPrevious = () => {
        if (this.state.currentIndex === 0)
            return;

        this.setState(prevState => ({
            currentIndex: prevState.currentIndex - 1,
            translateValue: prevState.translateValue + this.slideWidth()
        }))
    }

    goToNext = () => {
        if (this.state.currentIndex === this.props.data.items.length - 1) {
            return this.setState({
                currentIndex: 0,
                translateValue: 0
            })
        }

        // This will not run if we met the if condition above
        this.setState(prevState => ({
            currentIndex: prevState.currentIndex + 1,
            translateValue: prevState.translateValue - this.slideWidth()
        }));
    }

    render() {
        const { data } = this.props;
        const Positions = data.items.map((el, index) => {
            return <Position length={data.items.length} color={this.state.currentIndex == index ? 'white' : 'grey'} />
        })

        const Animations = data.items.map(el => {
            return (
                <AnimationDivContainer className='one-slide' >
                    <AnimationSlider shineYou={true} data={el} />
                </AnimationDivContainer>
            )
        })

        return (
            <Section>
                <Wrapper>
                    <Section7>
                        <UnderlinedBlocText
                            subtitle="Une équipe de"
                            title="Choc"
                            align="center"
                        />
                    </Section7>

                    <AnimationSliderContainer >
                        <AnimationWrapper
                            style={{
                                transform: `translateX(${this.state.translateValue}px)`,
                                transition: 'transform ease-out 0.5s'
                            }}
                        >
                            {Animations}
                        </AnimationWrapper>
                    </AnimationSliderContainer>

                    <SlidePositionContainer>
                        {Positions}
                    </SlidePositionContainer>

                    <ControlButtonContainer>
                        <ButtonLeft onClick={this.goToPrevious} >Précédent</ButtonLeft>
                        <ButtonRight onClick={this.goToNext} >Suivant</ButtonRight>
                    </ControlButtonContainer>

                </Wrapper>
            </Section>
        );
    }
}

export default Section6;

const Section7 = styled.section`
width: 100%;
display: flex;
@media (max-width: 768px){
    flex-direction: column;
    height: auto;
}
`

const Section = styled.div`
width: 100vw;
background-color: #f2f2ed;
position: relative;
overflow: visible;
z-index: 0;
`
const Wrapper = styled.div`
width: 100%;
height: 100%;
display: flex;
flex-direction: column;
justify-content: flex-end;
`


// --------------------------Animated Two Slider-------------------------


const AnimationSliderContainer = styled.div`
width: 90vw;
margin-left: 5vw;
transition: all ease 0.5s;
display: flex;
overflow-x: hidden;
`

const AnimationWrapper = styled.div`
width: 100%;
display: flex;
`
const AnimationDivContainer = styled.div`
width: 100%;
`

// -------------------Buttons-----------------------------

const ControlButtonContainer = styled.div`
width: 100%;
padding: 5%;
display: flex;
justify-content: space-between;
background-color: var(--dark-blue-grey);
box-sizing: border-box;
`

const GreenButton = styled.button`
width: 115px;
text-decoration: none;
padding: 15px 20px;
font-size: 17px;
font-weight: normal;
font-style: normal;
font-stretch: normal;
line-height: 1.06;
letter-spacing: normal;
text-align: center;
border: solid 1px white;
border-radius: 15px;
color: white;
transition: all 0.5s ease;
cursor: pointer;
background-color: transparent;
:focus {
    outline: 0;
}
`

const ButtonLeft = styled(GreenButton)``
const ButtonRight = styled(GreenButton)``

// ----------------------Dots----------------------------

const SlidePositionContainer = styled.div`
box-sizing: border-box;
display: flex;
justify-content: space-between;
width: 100%;
padding-left: 5%;
padding-right: 5%;
padding-top: 30px;
padding-bottom: 10px;
background-color: var(--dark-blue-grey);
`
const Position = styled.div`
width: ${props => `calc(100% / (${props.length} + 1))`} ;
height: 2px;
background-color: ${props => props.color};
@media (max-width: 768px){
  width: ${props => `calc(90% / (${props.length} + 1))`} ;
}
`