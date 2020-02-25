import React, { Component } from 'react';
import styled from "styled-components"
import Link from "next/link"

import AnimationSlider from "Components/LunettesSlider/Slider"
import UnderlinedBlocText from "Components/UnderlinedTitleTextButton"



class Section6 extends Component {
    constructor(props) {
        super(props);
        this.state = {
        };
    }

    render() {
        const { data } = this.props;
        const CadresList = data.items.map(el => {
            return (
                // <CadreImage src={el.item_image.url} alt={el.item_image.alt} />
                <AnimationSlider shineYou={true} data={el} />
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

                    <AnimationSliderContainer>
                        <AnimationDivContainer>
                            <AnimationSlider shineYou={true} data={data.items[0]} />
                        </AnimationDivContainer>
                        <AnimationDivContainer>
                            <AnimationSlider shineYou={true} data={data.items[1]} />
                        </AnimationDivContainer>
                        <AnimationDivContainer>
                            <AnimationSlider shineYou={true} data={data.items[2]} />
                        </AnimationDivContainer>
                        <AnimationDivContainer>
                            <AnimationSlider shineYou={true} data={data.items[3]} />
                        </AnimationDivContainer>
                        <AnimationDivContainer>
                            <AnimationSlider shineYou={true} data={data.items[4]} />
                        </AnimationDivContainer>
                        <AnimationDivContainer>
                            <AnimationSlider shineYou={true} data={data.items[5]} />
                        </AnimationDivContainer>
                        <AnimationDivContainer>
                            <AnimationSlider shineYou={true} data={data.items[6]} />
                        </AnimationDivContainer>
                    </AnimationSliderContainer>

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
/* height: 1600px; */
background-color: #f2f2ed;
position: relative;
overflow: visible;
z-index: 0;
@media (max-width: 768px){
  /* height: 570px; */
  padding-bottom: 10%;

}
`
const Wrapper = styled.div`
width: 100%;
height: 100%;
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
@media (max-width: 768px){
    font-size: 30px;
    width: 90%;
    margin-left: 5%;
}
`

const CadreSlider = styled.section`
@media (max-width: 768px){
    margin-top: 10%;
    width: 100vw;
    padding-left: 5%;
    margin-left: 0%;
    justify-content: flex-start;
    padding-bottom: 10%;
}
    
`



const AnimationSliderContainer = styled.div`
width: 90vw;
margin-left: 5vw;
transition: all ease 0.5s;
display: flex;
overflow-x: scroll;
-webkit-overflow-scrolling: touch;
white-space: nowrap;
::-webkit-scrollbar{
        width: 3px;
        height: 3px;
      }
    ::-webkit-scrollbar-thumb {
        background: var(--dark-blue-grey);;
    }
    ::-webkit-scrollbar-track-piece {
        background: rgba(20, 57, 49, 0.3);
        border-radius: 10px;
    }
    padding-bottom: 10%;
`
const AnimationDivContainer = styled.div`
width: 100%;
/* height: 400px; */
`


const CadreImage = styled.img`
@media (max-width: 768px){
    width: 100%;
    padding-right: 2%;
}
`