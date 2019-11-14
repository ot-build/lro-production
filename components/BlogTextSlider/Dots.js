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
      <div className="text-dots-container">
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
  bottom: 20%;
  right: 35%;
}
`
const TextPreviousDot = styled.div`
  position: absolute;
  bottom: 50%;
  left: 4.5%;
  stroke: red;
  cursor: pointer;
  @media (max-width: 768px){
  bottom: 20%;
  left: 35%;
}
  `

const SlidePositionContainer = styled.div`
position: absolute;
bottom: 15%;
right: 0;
left: 0;
margin-right: auto;
margin-left: auto;
width: 30%;
display: flex;
justify-content: space-evenly;
@media (max-width: 768px){
  width: 100%;
bottom: 10%;

}
`
const Position = styled.div`
width: ${props => `calc(100% / (${props.length} + 1))`} ;
height: 2px;
margin: 0 2%;
background-color: ${ props => props.color};
@media(max-width: 768px) {
  /* width: ${props => `calc(100% / (${props.length} + 1))`} ; */
}
`
