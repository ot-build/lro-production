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
top: 30px;
right: 20px;
@media (max-width: 1158px) {
display: flex;
right: 15px;
}
`
