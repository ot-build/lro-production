import React, { Component } from 'react';
import styled from "styled-components"

class ImageSlide extends Component {
  constructor(props) {
    super(props);
    this.state = {
    };
  }
  render() {
    return (
      <React.Fragment>
        <div className="text-slide">
          <img style={{ display: 'block', width: '100%', height: '100%' }} src={this.props.content.image} alt="slide" />
          <SlideOverlay>
            <Title>{this.props.content.title}</Title>
            <Paragraph>{this.props.content.description}</Paragraph>
            <SlidePositionContainer>
              <Position onClick={this.props.goToZero} color={this.props.currentIndex == 0 ? 'white' : 'grey'} ></Position>
              <Position onClick={this.props.goToOne} color={this.props.currentIndex == 1 ? 'white' : 'grey'} ></Position>
              <Position onClick={this.props.goToTwo} color={this.props.currentIndex == 2 ? 'white' : 'grey'} ></Position>
              <Position onClick={this.props.goToThree} color={this.props.currentIndex == 3 ? 'white' : 'grey'} ></Position>
            </SlidePositionContainer>
          </SlideOverlay>
        </div>
      </React.Fragment>
    )
  }
}
export default ImageSlide;

const SlideOverlay = styled.div`
position: absolute;
top: 0;
left: 0;
right: 0;
bottom: 0;
display: flex;
flex-direction: column;
justify-content: center;
align-items: center;
`
const Title = styled.h2`
margin-top: -10%;
font-family: GTSectraDisplayTrial-Super;
font-size: 43px;
font-weight: normal;
font-style: normal;
font-stretch: normal;
line-height: 1.33;
letter-spacing: normal;
text-align: center;
color: var(--mango);`

const Paragraph = styled.p`
width: 40%;
font-family: Averta;
font-size: 17px;
font-weight: normal;
font-style: normal;
font-stretch: normal;
line-height: 1.29;
letter-spacing: normal;
text-align: center;
color: #ffffff;
white-space: pre-wrap;
`
const SlidePositionContainer = styled.div`
position: absolute;
bottom: 15%;
width: 30%;
display: flex;
justify-content: space-evenly;
`
const Position = styled.div`
width: 90px;
height: 2px;
background-color: ${props => props.color};
cursor: pointer;
`