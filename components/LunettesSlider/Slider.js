import React, { Component } from 'react';
import Slide from './Slide'
import Dots from './Dots';
import styled from "styled-components"
// import { url } from 'inspector';

export default class Slider extends Component {
  constructor(props) {
    super(props);

    this.state = {
      displayMobile: false,
      content: [],
      translateValue: 0,
      currentIndex: 0,
      doc: [],
      isOpen: false,
    }
  }

  goToPrevious = () => {
    if (this.state.currentIndex === 0)
      return;

    this.setState(prevState => ({
      currentIndex: prevState.currentIndex - 1,
      translateValue: prevState.translateValue + this.slideWidth()
    }))
    this.setState({ isOpen: !this.state.isOpen })
  }

  goToNext = () => {
    console.log("document.querySelector('.lunettes-slide').clientWidth :", document.querySelector('.lunettes-slide').clientWidth)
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
    return document.querySelector('.lunettes-slide').clientWidth
  }
  resize() {
    this.setState({ displayMobile: window.innerWidth <= 760 });
  }



  componentDidMount() {
    window.addEventListener("resize", this.resize.bind(this));
    this.resize();
    const content = [
      {
        image: this.props.data.item_image.url,
        prenom: this.props.data.item_title,
        marque: this.props.data.item_title_hover1,
        imageMobile: this.props.data.item_image_mobile.url,
        prenom_mobile: this.props.data.item_title_mobile,
        marque_mobile: this.props.data.item_title_hover1_mobile,
      },
      {
        image: this.props.data.item_image_hover1.url,
        prenom: this.props.data.item_title,
        marque: this.props.data.item_title_hover2,
        imageMobile: this.props.data.item_image_hover1_mobile.url,
        prenom_mobile: this.props.data.item_title_mobile,
        marque_mobile: this.props.data.item_title_hover2_mobile,
      },
      {
        image: this.props.data.item_image_hover2.url,
        prenom: this.props.data.item_title,
        marque: this.props.data.item_title_hover3,
        imageMobile: this.props.data.item_image_hover2_mobile.url,
        prenom_mobile: this.props.data.item_title_mobile,
        marque_mobile: this.props.data.item_title_hover3_mobile,
      }
    ]
    this.setState({ content });
  }


  render() {
    return (
      <TextSlider>
        <TextSliderWrapper
          style={{
            transform: `translateX(${this.state.translateValue}px)`,
            transition: 'transform ease-out 0s'
          }}>
          {this.state.content.map((oneContent, i) => (
            <Slide key={i} content={oneContent}
              displayMobile={this.state.displayMobile}
              currentIndex={this.state.currentIndex}
              isOpen={this.state.isOpen}
              shineYou={this.props.shineYou}
            />
          ))
          }
        </TextSliderWrapper>
        <div className="text-dots-container" >
          <Dots shineYou={this.props.shineYou}
            goToNext={this.goToNext}
            goToPrevious={this.goToPrevious} />
        </div>
        <style>
          {
            `            
            .lunettes-slide {
              position: relative;
              display: inline-block;
              width: 100%;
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
  margin: 0 auto;
  white-space: nowrap;
  display: flex;
  flex-direction: column;
  overflow: hidden;
`
const TextSliderWrapper = styled.div`
  position: relative;
  height: 100%;
  width: 100%;
`