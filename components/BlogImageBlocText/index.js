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
                        <Link href={`/blog-details?article_uid=${props.href}`} ><LinkButtonA>{props.button}</LinkButtonA></Link>
                    </LinkButton>
                </BlocRight>
            </Wrapper>
        </Bloc>
    );
}

export default ImageBlocText;

const Bloc = styled.div`
margin: 5% 0;
width: 100%;
margin-left: ${props => props.marginLeft ? props.marginLeft : 'auto'};
margin-top: ${props => props.marginTop ? props.marginTop : 'auto'};
`
const Wrapper = styled.div`
display: flex;
justify-content: center;
align-items: center;
@media (max-width: 768px){
    flex-direction: column;
margin-left: 10%;
}
`
const BlocLeft = styled.div`
width: 45%;
display: flex;
justify-content: center;
align-items: center;
@media (max-width: 768px){
    width: 100%;
}
`
const BlocRight = styled.div`
width: 50%;
margin-left: 5%;
display: flex;
flex-direction: column;
justify-content: space-between;
@media (max-width: 768px){
width: 90%;
justify-content: center;
margin-left: 0;
}
`

const Title = styled.h2`
width: 100%;
margin-top: 0;
text-align: ${props => props.align == 'center' ? 'center' : 'left'};
color: var(--dark-grey);
@media (max-width: 768px){
margin-top: 5%;
margin-bottom: 3%;
line-height: 1.5;
}
`
const Paragraph = styled.p`
width: 100%;
text-align: ${props => props.align == 'center' ? 'center' : 'left'};
color: var(--dark-grey);
`

const LinkButton = styled.div`
margin: 5% 0;
@media (max-width: 768px){
margin-bottom: 90px;
}
`

const Image = styled.img`
z-index: ${props => props.zindex ? props.zindex : 0};
`
const LinkButtonA = styled.a`    
    text-decoration: none;
    padding: 15px 20px;
    font-size: 17px;
    font-weight: normal;
    font-style: normal;
    font-stretch: normal;
    line-height: 1.06;
    letter-spacing: normal;
    text-align: center;
    border: solid 1px var(--dark-blue-grey);;
    border-radius: 15px;
    color: var(--dark-blue-grey);
    transition: all 0.5s ease;
    cursor: pointer;
    &:hover {
    background-color: var(--dark-blue-grey);;
    color: white;
    }
`