import React from 'react'
import styled from 'styled-components'


export default class ScrollLocator extends React.Component {

    mainDiv = null

    componentDidMount() {
        //Retrieves main div when component is mounted
        this.mainDiv = window.document.getElementById("header")
    }

    render() {
        return (
            <span>
                <ScrollLoc id="id-scroll-25" div={this.mainDiv} perCent={0.25} />
                <ScrollLoc id="id-scroll-50" div={this.mainDiv} perCent={0.50} />
                <ScrollLoc id="id-scroll-75" div={this.mainDiv} perCent={0.75} />
            </span>
        )
    }
}

const ScrollLoc = styled.div`
  position: absolute;
  top: ${props => props.div && `${props.div.scrollHeight * props.perCent} px`};
  height: 50px;
  width: 50px;
`