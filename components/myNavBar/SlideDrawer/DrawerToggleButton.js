import React from 'react';

import styled from "styled-components";

const DrawerToggleButton = props => (
    <ToggleButton onClick={props.click} >
        <Image src="static/images/menu-icon.svg" alt="menu-icon" />
    </ToggleButton>
);

export default DrawerToggleButton;

const ToggleButton = styled.button`
background: transparent;
border: none;
cursor: pointer;
padding: 0;
box-sizing: border-box;
:focus {
    outline: none;
}
`

const Image = styled.img`
@media (max-wdth: 768px){
    margin-right: 8%;
}
`
