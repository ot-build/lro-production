import React, { Component } from 'react';

import styled from "styled-components"
import Link from "next/link"

const BlocText = (props) => {
    return (
        <Bloc>
            <Wrapper>
                <Title align={props.align} >{props.title}</Title>
                <Paragraph align={props.align} >{props.paragraph}</Paragraph>
                <LinkButton>
                    <Link href={props.href}><a classname="btn">{props.button}</a></Link>
                </LinkButton>
            </Wrapper>
        </Bloc>
    );
}

export default BlocText;

const Bloc = styled.div`
width: 100%;
padding: 5%;
`
const Wrapper = styled.div`
display: flex;
flex-direction: column;
justify-content: center;
align-items: flex-start;
@media (max-width: 768px){
    width: 90%;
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
width: 100%;
text-align: ${props => props.align == 'center' ? 'center' : 'left'};
color: var(--dark-grey);
`

const LinkButton = styled.div``