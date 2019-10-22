import React, { Component } from 'react';
import Slide from './Slide'
import Dots from './Dots';
import styled from "styled-components"

export default class Slider extends Component {
  constructor(props) {
    super(props);

    this.state = {
      displayMobile: false,
      content: [],
      translateValue: 0,
      currentIndex: 0,
      doc: []
    }
  }

  goToZero = () => {
    this.setState({
      currentIndex: 0,
      translateValue: 0
    })
  }
  goToOne = () => {
    this.setState({
      currentIndex: 1,
      translateValue: -this.slideWidth()
    })
  }
  goToTwo = () => {
    this.setState({
      currentIndex: 2,
      translateValue: -2 * this.slideWidth()
    })
  }
  goToThree = () => {
    this.setState({
      currentIndex: 3,
      translateValue: -3 * this.slideWidth()
    })
  }

  goToFour = () => {
    this.setState({
      currentIndex: 4,
      translateValue: -4 * this.slideWidth()
    })
  }

  goToFive = () => {
    this.setState({
      currentIndex: 5,
      translateValue: -5 * this.slideWidth()
    })
  }
  goToSix = () => {
    this.setState({
      currentIndex: 6,
      translateValue: -6 * this.slideWidth()
    })
  }
  goToSeven = () => {
    this.setState({
      currentIndex: 7,
      translateValue: -7 * this.slideWidth()
    })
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
    if (this.state.currentIndex === this.state.content.length - 1) {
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


  slideWidth = () => {
    return document.querySelector('.bottom-text-slide').clientWidth
  }
  resize() {
    this.setState({ displayMobile: window.innerWidth <= 760 });
  }



  componentDidMount() {
    window.addEventListener("resize", this.resize.bind(this));
    this.resize();

    const content = this.props.data.items.map(el => {
      return (
        {
          image: el.item_image.url,
          image_alt: el.item_image.alt,
          image_mobile: el.item_image_mobile.url,
          title: el.item_title[0].text,
          description: el.item_description[0].text,
          button: el.item_button ? el.item_button[0].text : '',
          button_href: el.item_button_href ? el.item_button_href[0].text : ''
        }
      )
    })

    this.setState({ content });
  }


  render() {
    return (
      <TextSlider>
        <TextSliderWrapper
          style={{
            transform: `translateX(${this.state.translateValue}px)`,
            transition: 'transform ease-out 0.4s'
          }}>
          {
            this.state.content.map((oneContent, i) => (
              <Slide key={i} content={oneContent}
                displayMobile={this.state.displayMobile}
                currentIndex={this.state.currentIndex}
                goToZero={this.goToZero}
                goToOne={this.goToOne}
                goToTwo={this.goToTwo}
                goToThree={this.goToThree}
                goToFour={this.goToFour}
                goToFive={this.goToFive}
                goToSix={this.goToSix}
                goToSeven={this.goToSeven}
              />
            ))
          }
        </TextSliderWrapper>
        <div className="text-dots-container" >
          <Dots goToNext={this.goToNext}
            goToPrevious={this.goToPrevious} />
        </div>
        <style>
          {
            `            
            .bottom-text-slide {
              position: relative;
              display: inline-block;
              width: 100vw;
              position: relative;
              margin-bottom: -5px;
            }
            
            @media (max-width: 768px){
              .bottom-text-slider{
                background-color: #f2f2ed;
              }
            }
          `
          }
        </style>
      </TextSlider>
    );
  }
}

const TextSlider = styled.div`
  position: relative;
  width: 100%;
  white-space: nowrap;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  z-index: 2;
  @media (max-width: 768px){
  background-color: #f2f2ed;
  }
`
const TextSliderWrapper = styled.div`
  position: relative;
  height: 100%;
  width: 100%;
  @media (max-width: 768px){
    background-color: #f2f2ed;
  }
`