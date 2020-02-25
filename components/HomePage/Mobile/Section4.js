import React, { Component } from 'react';
import styled from "styled-components"
import Link from "next/link"

class Section4 extends Component {
    constructor(props) {
        super(props);
        this.state = {
        };
    }

    render() {
        const { Section4Data } = this.props;
        const CadresList = Section4Data.items.map(el => {
            return (
                <CadreImage src={el.item_image.url} alt={el.item_image.alt} />
            )
        })
        return (
            <Section>
                <Wrapper>
                    <Paragraph>
                        {Section4Data.primary.section_title[0].text}
                    </Paragraph>

                    <CadreSlider>
                        {CadresList}
                    </CadreSlider>
                </Wrapper>
            </Section>
        );
    }
}

export default Section4;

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
    width: 90%;
    margin-left: 5%;
    margin-right: 5%;
    overflow-x: scroll;
    -webkit-overflow-scrolling: touch;
    scroll-behavior: smooth;
    white-space: nowrap;
    justify-content: flex-start;
    padding-bottom: 10%;
}
    ::-webkit-scrollbar{
        width: 3px;
        height: 2px;
      }
    ::-webkit-scrollbar-thumb {
        background: var(--dark-blue-grey);;
    }
    ::-webkit-scrollbar-track-piece {
        background: rgba(20, 57, 49, 0.3);
        border-radius: 10px;
    }
`

const CadreImage = styled.img`
@media (max-width: 768px){
    width: 80%;
    padding-right: 7%;
}
`