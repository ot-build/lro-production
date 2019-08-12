import React from 'react';

import styled from "styled-components";

import Link from "next/link";

import '../SlideDrawer/DrawerToggleButton'
import DrawerToggleButton from '../SlideDrawer/DrawerToggleButton';

const toolbar = props => (
    <Toolbar>        
        <DrawerToggleButton click={props.drawerClickHandler} />
    </Toolbar>
);

export default toolbar;

const Toolbar = styled.div`
display: none;
position: absolute;
top: 20px;
right: 6%;
@media (max-width: 1158px) {
display: flex;
}
`

const ContactButton = styled.a`
font-family: 'GraphicM';
font-size: 12px;
font-weight: 500;
font-style: normal;
font-stretch: normal;
line-height: 1.6;
letter-spacing: normal;
text-align: center;
color: #000000;
margin-right: 5%;
background-color: white;
padding: 3% 2%;
width: 120px;
`
