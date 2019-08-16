import React, { Component } from 'react';

import styled from "styled-components"
import Link from "next/link"

const ImageBlocText55 = (props) => {
    return (
        <Bloc >
            <Wrapper>
                <BlocLeft>
                    <Image zindex={props.zindex} src={props.image} />
                </BlocLeft>
                <BlocRight>
                    <Title titleColor={props.titleColor} >{props.title}</Title>
                    <Paragraph >{props.paragraph}</Paragraph>
                </BlocRight>
            </Wrapper>
        </Bloc>
    );
}

export default ImageBlocText55;

const Bloc = styled.div`
width: 100%;
`
const Wrapper = styled.div`
display: flex;
justify-content: center;
align-items: center;
@media (max-width: 768px){
    flex-direction: column;
}
`
const BlocLeft = styled.div`
width: 50%;
display: flex;
justify-content: center;
align-items: center;
@media (max-width: 768px){
    width: 90%;
}
`
const BlocRight = styled.div`
width: 45%;
display: flex;
flex-direction: column;
justify-content: center;
@media (max-width: 768px){
    width: 90%;
}
`

const Title = styled.h2`
width: 90%;
font-size: 30px;
font-weight: normal;
font-style: normal;
font-stretch: normal;
line-height: 1.5;
letter-spacing: normal;
text-align: left;
color: ${props => props.titleColor ? props.titleColor : "var(--dark-blue-grey)"} ;
@media (max-width: 768px){
    line-height: 1.2;
    width: 100%;
}
`
const Paragraph = styled.p`
width: 90%;
text-align: left;
color: var(--dark-grey);
@media (max-width: 768px){
    width: 100%;
}
`


const Image = styled.img`
width: 476px;
height: 635px;
z-index: ${props => props.zindex ? props.zindex : 0};
@media (max-width: 768px){
    width: 335px;
height: 447px;
}
`
