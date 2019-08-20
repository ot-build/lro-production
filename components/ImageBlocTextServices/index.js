import React, { Component } from 'react';

import styled from "styled-components"
import Link from "next/link"

const ImageBlocText = (props) => {
    return (
        <Bloc marginLeft={props.marginLeft} marginTop={props.marginTop} >
            <Wrapper>
                <BlocLeft>
                    <Image zindex={props.zindex} src={props.image} />
                </BlocLeft>
                <BlocRight>
                    <Title align={props.align} >{props.title}</Title>
                    <Paragraph align={props.align} >{props.paragraph}</Paragraph>
                    <LinkButton>
                        <Link href={props.href}><a classname="btn">{props.button}</a></Link>
                    </LinkButton>
                </BlocRight>
            </Wrapper>
        </Bloc>
    );
}

export default ImageBlocText;

const Bloc = styled.div`
width: 100%;
margin-left: ${props => props.marginLeft ? props.marginLeft : 'auto'};
margin-top: ${props => props.marginTop ? props.marginTop : 'auto'};
`
const Wrapper = styled.div`
display: flex;
justify-content: center;
align-items: center;
@media (max-width: 768px){
    width: 100%;
    flex-direction: column;
}
`
const BlocLeft = styled.div`
width: 40%;
display: flex;
justify-content: center;
align-items: center;
@media (max-width: 768px){
    width: 100%;
}
`
const BlocRight = styled.div`
width: 45%;
margin-left: 5%;
display: flex;
flex-direction: column;
justify-content: center;
@media (max-width: 768px){
    width: 90%;
    margin-left: 0;

}
`

const Title = styled.h2`
width: 100%;
text-align: ${props => props.align == 'center' ? 'center' : 'left'};
color: var(--dark-grey);
@media (max-width: 768px){
    line-height: 1.2;
}
`
const Paragraph = styled.p`
width: 90%;
text-align: ${props => props.align == 'center' ? 'center' : 'left'};
color: var(--dark-grey);
@media (max-width: 768px){
margin-top: 0;
margin-bottom: 90px;
}
`

const LinkButton = styled.div``

const Image = styled.img`
width: 397px;
height: 591px;
z-index: ${props => props.zindex ? props.zindex : 0};
@media (max-width: 769px){
width: 375px;
height: 308px;
}

`
