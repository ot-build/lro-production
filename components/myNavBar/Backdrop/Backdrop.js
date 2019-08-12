import React, { Component } from 'react';

import styled from "styled-components"


class Backdrop extends Component {
    state = {  }
    render() { 
        return ( 
            <Drop  onClick={this.props.click} />
         );
    }
}
 
export default Backdrop;

const Drop = styled.div`
    position: fixed;
    width: 100vw;
    height: 100%;
    background: rgba(0, 0, 0, 0.8);
    left: 0;
    top: 0;
    z-index: 100;
`