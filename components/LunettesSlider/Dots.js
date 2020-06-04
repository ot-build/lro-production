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

      <div style={{ opacity: this.props.shineYou ? "1" : "0" }} className="lunettes-dots-container">
        <TextNextDot onClick={this.props.goToNext}>
          <img src="/static/images/PageEquipe/icon_green_rightarrow.svg" alt="left arrow" />
        </TextNextDot>
        <TextPreviousDot onClick={this.props.goToPrevious}>
          <img src="/static/images/PageEquipe/icon_green_leftarrow.svg" alt="right arrow" />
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
  top: 15%;
  right: 4.5%;
  cursor: pointer;
  stroke: black;
  @media (max-width: 768px){
  top: 55%;
  right: 0.5%;
  }
`
const TextPreviousDot = styled.div`
  position: absolute;
  top: 15%;
  left: 4.5%;
  stroke: red;
  cursor: pointer;
  @media (max-width: 768px){
  top: 55%;
  left: 0.5%;
  }
  `