import React, { Component } from 'react';
import styled from "styled-components"

class Section4 extends Component {
    constructor(props) {
        super(props);
        this.state = {
            currentIndex: 100,
        };
    }

    render() {
        const { Section4Data } = this.props;
        const CadresList = Section4Data.items.map((el, index) => {
            return (
                <CadreItem>
                    <CadreImage src={el.item_image_mobile.url} alt={el.item_image_mobile.alt} />
                    <CadreImageHover
                        src={el.item_image_overlay_mobile.url}
                        alt={el.item_image_overlay_mobile.alt}
                        style={{ opacity: this.state.currentIndex == index ? '1' : '0' }} />
                    <ItemButton onClick={() => this.setState({ currentIndex: index })} >Lire</ItemButton>
                </CadreItem>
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
background-color: #f2f2ed;
position: relative;
overflow: visible;
z-index: 0;
@media (max-width: 768px){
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
    display: flex;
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


// ------------------------Cadre--------------------

const CadreItem = styled.div`
display: flex;
position: relative;
width: 100%;
`

const CadreImageHover = styled.img`
width: 230px;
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
const ItemButton = styled.button`
position: absolute;
bottom: 20px;
right: 35px;
text-decoration: none;
padding: 15px 20px;
font-size: 17px;
font-weight: normal;
font-stretch: normal;
font-style: normal;
line-height: 1.06;
letter-spacing: normal;
color: #ffffff;
text-align: center;
border: solid 2px #143931;
border-radius: 15px;
color: #143931;
transition: all 0.5s ease;
cursor: pointer;
background-color: transparent;
:focus {
    outline: 0;
}
`

const CadreImage = styled.img`
@media (max-width: 768px){
    width: 230px;
    padding-right: 7%;
}
`