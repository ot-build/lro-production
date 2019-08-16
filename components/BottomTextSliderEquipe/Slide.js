import React, { Component } from 'react';
import styled from "styled-components"
import Link from "next/link"

class ImageSlide extends Component {
  constructor(props) {
    super(props);
    this.state = {
      displayMobile: false
    };
  }

  componentDidMount() {
    window.addEventListener("resize", this.resize.bind(this));
    this.resize();
  }

  resize() {
    this.setState({ displayMobile: window.innerWidth <= 760 });
  }

  render() {
    return (
      <React.Fragment>
        <div className="bottom-text-slide">
          <img style={{ display: 'block', width: '100%' }} src={this.state.displayMobile ? this.props.content.image_mobile : this.props.content.image} alt="slide" />
          <SlidePositionContainer>
            <Position onClick={this.props.goToZero} color={this.props.currentIndex == 0 ? 'white' : 'grey'} ></Position>
            <Position onClick={this.props.goToOne} color={this.props.currentIndex == 1 ? 'white' : 'grey'} ></Position>
            <Position onClick={this.props.goToTwo} color={this.props.currentIndex == 2 ? 'white' : 'grey'} ></Position>
            <Position onClick={this.props.goToThree} color={this.props.currentIndex == 3 ? 'white' : 'grey'} ></Position>
            <Position onClick={this.props.goToFour} color={this.props.currentIndex == 4 ? 'white' : 'grey'} ></Position>
            <Position onClick={this.props.goToFive} color={this.props.currentIndex == 5 ? 'white' : 'grey'} ></Position>
          </SlidePositionContainer>
          <SlideOverlay>
            <Title>{this.props.content.title}</Title>
            <Paragraph>{this.props.content.description}</Paragraph>
          </SlideOverlay>
        </div>
      </React.Fragment>
    )
  }
}
export default ImageSlide;

const SlideOverlay = styled.div`
width: 60%;
margin: auto 19.5%;
padding: 1%;
position: absolute;
left: 0;
right: 0;
bottom: 0;
display: flex;
flex-direction: column;
justify-content: space-evenly;
align-items: center;
background-color: white;
@media (max-width: 768px){
  position: relative;
  width: 100%;
  margin: auto;
}
`

const Title = styled.h2`
margin: 0;
font-family: GTSectraDisplayTrial-Super;
font-size: 43px;
font-weight: normal;
font-style: normal;
font-stretch: normal;
line-height: 1.33;
letter-spacing: normal;
text-align: center;
color: var(--mango);
`

const Paragraph = styled.p`
width: 50%;
font-family: Averta;
font-size: 17px;
font-weight: normal;
font-style: normal;
font-stretch: normal;
line-height: 1.29;
letter-spacing: normal;
text-align: center;
color: var(--dark-grey);
white-space: pre-wrap;
@media (max-width: 768px){
  width: 90%;
}
`

const SlidePositionContainer = styled.div`
position: absolute;
bottom: 25%;
width: 50%;
margin-left: auto;
margin-right: auto;
left: 0;
right: 0;
display: flex;
justify-content: space-evenly;
`

const Position = styled.div`
width: 90px;
height: 4px;
background-color: ${props => props.color};
cursor: pointer;
`

