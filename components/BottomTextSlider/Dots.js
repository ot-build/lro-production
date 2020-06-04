import React, { Component } from 'react';
import styled from "styled-components"

class ImageDots extends Component {
  constructor(props) {
    super(props);

    this.state = {

    }
  }

  render() {
    const Positions = this.props.elements.map((el, index) => {
      return <Position length={this.props.length} color={this.props.currentIndex == index ? 'white' : 'grey'} />
    })
    return (
      <div className="bottom-text-dots-container">
        <TextNextDot onClick={this.props.goToNext}>
          <img src="/static/images/HomePage/Section5/icon_white_rightarrow.svg" alt="right arrow" />
        </TextNextDot>
        <TextPreviousDot onClick={this.props.goToPrevious}>
          <img src="/static/images/HomePage/Section5/icon_white_leftarrow.svg" alt="left arrow" />
        </TextPreviousDot>
        <SlidePositionContainer>
          {Positions}
        </SlidePositionContainer>
      </div>
    );
  }
}

export default ImageDots;

const TextDotsContainer = styled.div`                       
`
const TextNextDot = styled.div`
  position: absolute;
  bottom: 50%;
  right: 4.5%;
  cursor: pointer;
  stroke: black;
  @media (max-width: 768px){
  bottom: 530px;
  right: 5%;
}
`
const TextPreviousDot = styled.div`
  position: absolute;
  bottom: 50%;
  left: 4.5%;
  stroke: red;
  cursor: pointer;
  @media (max-width: 768px){
  bottom: 530px;
  left: 5%;
}
  `

const SlidePositionContainer = styled.div`
position: absolute;
bottom: 25%;
width: 70%;
margin-left: auto;
margin-right: auto;
left: 0;
right: 0;
display: flex;
justify-content: space-between;
@media (max-width: 768px){
width: 90%;
bottom: 500px;
}
/* @media (max-width: 414px){
bottom: 52%;
}
@media (max-width: 375px){
bottom: 53%;
}
@media (max-width: 360px){
bottom: 54%;
}
@media (max-width: 325px){
bottom: 58%;
} */
`
const Position = styled.div`
width: ${props => `calc(100% / (${props.length} + 1))`} ;
height: 2px;
background-color: ${props => props.color};
@media (max-width: 768px){
  width: ${props => `calc(90% / (${props.length} + 1))`} ;
}
`