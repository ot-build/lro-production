import React, { Component } from 'react';
import styled from "styled-components"

class ImageDots extends Component {
  constructor(props) {
    super(props);

    this.state = {

    }
  }

  render() {
    return (

      <div className="text-dots-container">
        <TextNextDot onClick={this.props.goToNext}>
          <img src="/static/images/HomePage/Section5/icon_white_rightarrow.svg" alt="right arrow" />
        </TextNextDot>
        <TextPreviousDot onClick={this.props.goToPrevious}>
          <img src="/static/images/HomePage/Section5/icon_white_leftarrow.svg" alt="left arrow" />
        </TextPreviousDot>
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