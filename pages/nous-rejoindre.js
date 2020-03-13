import React, { Component } from 'react';
import Layout from "Components/Layout"
import Prismic from 'prismic-javascript';
import styled from "styled-components";
import BlocText from "Components/TitleTextButton"
import GreenContactSection from "Components/GreenContactSection"

class Contact extends Component {
    constructor(props) {
        super(props);
        this.state = {
            data: [],
            firstName: "",
            familyName: "",
            email: "",
            message: "",
            number: "",
            feedbackMessage: "",
            donneePersonnelle: false,
            displayMobile: false,
            Popup1: false,
            Popup2: false,
        };
    }

    static async getInitialProps({ req, res, query }) {
        const apiEndpoint = 'https://la-rochelle-optique.prismic.io/api/v2';
        const API = await Prismic.api(apiEndpoint);
        const response = await API.query(Prismic.Predicates.at('document.type', 'page_recrutement'));

        const Section1Data = await response.results[0] && response.results[0].data.body[0];
        const Section2Data = await response.results[0] && response.results[0].data.body[1];

        const TitleBorder = response.results[0].data.title_border && response.results[0].data.title_border;
        const LayoutImageLeft = response.results[0].data.layout_image_left && response.results[0].data.layout_image_left;
        const LayoutImage = await response.results[0].data.layout_image && response.results[0].data.layout_image;
        const LayoutTitle = await response.results[0].data.layout_title && response.results[0].data.layout_title[0].text;
        const LayoutSubtitle = await response.results[0].data.layout_subtitle && response.results[0].data.layout_subtitle[0].text;

        const MetaTitle = await response.results[0].data.title && response.results[0].data.title[0].text;
        const MetaDescription = await response.results[0].data.meta_description && response.results[0].data.meta_description[0].text;
        const SocialCardData = await response.results[0].data.body1 && response.results[0].data.body1[0].primary;

        return {
            Section1Data,
            Section2Data,
            TitleBorder,
            LayoutImageLeft,
            LayoutImage,
            LayoutTitle,
            LayoutSubtitle,
            MetaTitle,
            MetaDescription,
            SocialCardData,
        }
    }

    handleSubmit(event) {
        event.preventDefault();
        if (!this.state.donneePersonnelle) {
            this.setState({
                feedbackMessage:
                    "Merci de valider les conditions pour envoyer vôtre demande"
            });
        } else {
            const rawResponse = fetch(`${process.env.API_URL}/send-email`, {
                method: "POST",
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(this.state)
            })
                .then(info => {
                    // console.log(info)
                    this.setState({
                        feedbackMessage:
                            "Nous vous remercions de votre message, une personne de l'équipe prendra contact avec vous dans les meilleurs délais.",
                        firstName: "",
                        familyName: "",
                        email: "",
                        message: "",
                        number: "",
                    });
                })
                .catch(err => console.log("HandleSubmit pb", err));
        }
    }

    updateElement(event) {
        const { id, value } = event.target;
        this.setState({ [id]: value });
    }
    updateCheckbox(event) {
        const { checked, value } = event.target;
        this.setState({ [value]: checked });
    }
    componentDidMount() {
        window.addEventListener("resize", this.resize.bind(this));
        this.resize();
    }

    resize() {
        this.setState({ displayMobile: window.innerWidth <= 760 });
    }


    render() {
        const { TitleBorder, LayoutImageLeft, LayoutImage, LayoutTitle, LayoutSubtitle, MetaTitle, MetaDescription, SocialCardData } = this.props;
        const { Section1Data, Section2Data } = this.props;

        const { firstName, familyName, email, message, feedbackMessage, number, donneePersonnelle } = this.state;

        return (
            <React.Fragment>
                <Layout
                    bannerSub={LayoutSubtitle}
                    bannerTitle={LayoutTitle}
                    bannerImage={LayoutImage}
                    bannerImageLeft={LayoutImageLeft}
                    titleBorder={TitleBorder.url}

                    title={MetaTitle}
                    description={MetaDescription}
                    ogTitle={SocialCardData.og_title && SocialCardData.og_title[0].text}
                    ogDescription={SocialCardData.og_description && SocialCardData.og_description[0].text}
                    ogImage={SocialCardData.og_image}
                    ogUrl={SocialCardData.og_url && SocialCardData.og_url[0].text}>

                    <PageContainer>
                        <Popup style={{ display: this.state.Popup1 ? 'flex' : 'none' }} >
                            <OverlayPop onClick={() => this.setState({ Popup1: false })} ></OverlayPop>
                            <ClosePop
                                src='/static/images/close-popup.svg'
                                onClick={() => this.setState({ Popup1: false })}
                            />
                            <PopupImage src="/static/images/popup-recrutement.svg" alt="recrutement popup" />
                        </Popup>
                        <Popup style={{ display: this.state.Popup2 ? 'flex' : 'none' }}  >
                            <OverlayPop onClick={() => this.setState({ Popup2: false })}></OverlayPop>
                            <ClosePop
                                src='/static/images/close-popup.svg'
                                onClick={() => this.setState({ Popup2: false })}
                            />
                            <PopupImage src="/static/images/popup-recrutement.svg" alt="recrutement popup" />
                        </Popup>
                        <PageWrapper>
                            <Section1>
                                <BlocText title={Section1Data.primary.section1_title[0].text}
                                    paragraph={Section1Data.primary.section1_description[0].text}
                                    align="center"
                                />

                                <OffresWrapper>
                                    <Item>
                                        <ItemTop>
                                            <ItemTitle>{Section1Data.items[0].item_title[0].text}</ItemTitle>
                                            <ItemSubtitle>{Section1Data.items[0].item_subtitle[0].text}</ItemSubtitle>
                                            <ItemParagraph>{Section1Data.items[0].item_paragraph[0].text}</ItemParagraph>
                                        </ItemTop>

                                        <ItemBottom>
                                            <ButtonRead
                                                className="btn btn-mail"
                                                onClick={() => {
                                                    this.setState({ Popup1: true })
                                                    window.scrollTo(0, 0)
                                                }}
                                            >{Section1Data.items[0].item_button_lire[0].text}</ButtonRead>
                                            <ButtonDownload href="/static/Docs/LRO-Offre-Emploi.pdf" download className="btn btn-mail">{Section1Data.items[0].item_button_telecharger[0].text}</ButtonDownload>
                                        </ItemBottom>
                                    </Item>
                                    <Item>
                                        <ItemTop>
                                            <ItemTitle>{Section1Data.items[1].item_title[0].text}</ItemTitle>
                                            <ItemSubtitle>{Section1Data.items[1].item_subtitle[0].text}</ItemSubtitle>
                                            <ItemParagraph>{Section1Data.items[1].item_paragraph[0].text}</ItemParagraph>
                                        </ItemTop>

                                        <ItemBottom>
                                            <ButtonRead
                                                className="btn btn-mail"
                                                onClick={() => {
                                                    this.setState({ Popup2: true })
                                                    window.scrollTo(0, 0)
                                                }}
                                            >{Section1Data.items[1].item_button_lire[0].text}</ButtonRead>
                                            <ButtonDownload href="/static/images/popup-recrutement.svg" download className="btn btn-mail">{Section1Data.items[1].item_button_telecharger[0].text}</ButtonDownload>
                                        </ItemBottom>
                                    </Item>
                                </OffresWrapper>

                            </Section1>

                            <Section2>
                                <BlocWrapper>
                                    <BlocText title="Nous contacter"
                                        paragraph="Vous avez une question ou notre offre d’emploi vous intéresse ? Merci de remplir le formulaire ci-dessous, nous reviendrons vers vous dans les plus brefs délais."
                                        align="center"
                                    />
                                </BlocWrapper>
                                <ContactForm onSubmit={event => this.handleSubmit(event)}>
                                    <FormRow>
                                        <ContactInput
                                            type="text"
                                            id="firstName"
                                            aria-describedby="emailHelp"
                                            value={firstName}
                                            placeholder="NOM *"
                                            onChange={event => this.updateElement(event)}
                                        />
                                        <ContactInput
                                            type="text"
                                            id="familyName"
                                            aria-describedby="emailHelp"
                                            value={familyName}
                                            placeholder="PRÉNOM *"
                                            onChange={event => this.updateElement(event)}
                                        />
                                    </FormRow>

                                    <FormRow>
                                        <ContactInput
                                            type="email"
                                            className="form-control"
                                            id="email"
                                            aria-describedby="emailHelp"
                                            value={email}
                                            placeholder="E-MAIL *"
                                            onChange={event => this.updateElement(event)}
                                        />
                                        <ContactInput
                                            type="number"
                                            className="form-control"
                                            id="number"
                                            aria-describedby="emailHelp"
                                            value={number}
                                            placeholder="TÉLÉPHONE *"
                                            onChange={event => this.updateElement(event)}
                                        />
                                    </FormRow>
                                    <FormRow>
                                        <ContactInputArea
                                            type="text"
                                            id="message"
                                            aria-describedby="emailHelp"
                                            value={message}
                                            placeholder="Message *"
                                            onChange={event => this.updateElement(event)}
                                        />
                                    </FormRow>
                                    <div className="form-donnee-personnelle">
                                        <label className="label-input-donneePersonnelle">
                                            <input
                                                type="checkbox"
                                                className="checkbox-form"
                                                id="donneePersonnelle"
                                                checked={donneePersonnelle}
                                                value="donneePersonnelle"
                                                onChange={event => this.updateCheckbox(event)}
                                            />
                                            <span className="checkmark"></span>
                                        </label>
                                        <TextDonnee className="text-donneePersonnelle">
                                            {" "}
                                            En cochant cette case et en soumettant ce formulaire
                                            j’accepte que mes données personelles soient utilisées
                                            pour me recontacter dans le cadre de ma demande indiquée
                                            dans ce formulaire. Aucun autre traitement ne sera
                                            effectué avec mes informations.
                                        </TextDonnee>
                                    </div>
                                    <button type="submit" className="btn btn-mail">
                                        Envoyer
                                    </button>
                                    {feedbackMessage && (
                                        <h5 className="success-message">
                                            {feedbackMessage}
                                        </h5>
                                    )}
                                </ContactForm>
                            </Section2>

                            <GreenContactSection data={Section2Data} />

                        </PageWrapper>
                    </PageContainer>
                </Layout>
                <style jsx>
                    {`
                    .label-input-donneePersonnelle {
                        font-family: "Gotham";
                        margin-right: 15px;
                        color: #333333;
                      }
        
                      /* Customize the label (the container) */
        
                      .label-input-donneePersonnelle {
                        display: flex;
                        position: relative;
                        padding-left: 35px;
                        margin-bottom: 12px;
                        cursor: pointer;
                        font-size: 22px;
                        -webkit-user-select: none;
                        -moz-user-select: none;
                        -ms-user-select: none;
                        user-select: none;
                      }
        
                      /* Hide the browser's default checkbox */
        
                      .label-input-donneePersonnelle input {
                        position: absolute;
                        opacity: 0;
                        cursor: pointer;
                        height: 0;
                        width: 0;
                      }
        
                      /* Create a custom checkbox */
        
                      .checkmark {
                        position: absolute;
                        top: 0;
                        left: 0;
                        height: 25px;
                        width: 25px;
                        background-color: #ccc;
                      }
        
                      /* On mouse-over, add a grey background color */
        
                      .label-input-donneePersonnelle:hover input ~ .checkmark {
                        background-color: #143931;
                      }
        
                      /* When the checkbox is checked, add a blue background */
        
                      .label-input-donneePersonnelle input:checked ~ .checkmark {
                        background-color: #143931;
                      }
        
                      /* Create the checkmark/indicator (hidden when not checked) */
        
                      .checkmark:after {
                        content: "";
                        position: absolute;
                        display: none;
                      }
        
                      /* Show the checkmark when checked */
        
                      .label-input-donneePersonnelle input:checked ~ .checkmark:after {
                        display: block;
                      }
        
                      /* Style the checkmark/indicator */
        
                      .label-input-donneePersonnelle .checkmark:after {
                        left: 9px;
                        top: 5px;
                        width: 5px;
                        height: 10px;
                        border: solid white;
                        border-width: 0 3px 3px 0;
                        -webkit-transform: rotate(45deg);
                        -ms-transform: rotate(45deg);
                        transform: rotate(45deg);
                      }        

                      .form-donnee-personnelle {
                        display: flex;
                        justify-content: space-between;
                        width: 100%;
                        margin-top: 30px;
                        margin-bottom: 20px;
                        margin-left: 5px;
                      }

                      .btn-mail {
                        background-color: transparent;
                        cursor: pointer;
                        width: 150px;
                        }

                        .btn-mail:hover {
                        color: white;
                        background-color: var(--dark-blue-grey);
                        } 
                        
                        @media (max-width: 768px){
                            .form-donnee-personnelle {
                                display: flex;
                                justify-content: space-between;
                                width: 90%;
                                margin-top: 30px;
                                margin-bottom: 20px;
                                margin-left: 5px;
                              }
                        }
                        `}
                </style>
            </React.Fragment>

        );
    }
}

export default Contact;

const PageContainer = styled.div`
width: 100vw;
`

const Popup = styled.div`
position: absolute;
top: 0;
/* bottom: 0; */
width: 100vw;
min-height: 400vh;
z-index: 2;
display: flex;
flex-direction: column;
/* justify-content: center; */
align-items: center;
overflow-y: scroll;
`
const OverlayPop = styled.div`
position: absolute;
top: 0;
width: 100%;
height: 100%;
z-index: 3;
background-color: black;
opacity: 0.7;
filter: blur(50px) ;
`

const ClosePop = styled.img`
position: absolute;
top: 0;
right: 17%;
cursor: pointer;
z-index: 4;
`

const PopupImage = styled.img`
z-index: 4;
width: 60%;
@media (max-width: 768px){
width: 90%;
margin-top: 120px;
}
/* height: 100vh; */
`
// -----------------------------------------------------
// -----------------------------------------------------
// -----------------------------------------------------

const PageWrapper = styled.div`
width: 100%;
display: flex;
flex-direction: column;
justify-content: center;
align-items: center;
`
const Section1 = styled.section`
width: 50%;
display: flex;
padding-bottom: 5%;
flex-direction: column;
justify-content: center;
align-items: center;
@media (max-width: 768px){
width: 90%;
}
`

// --------------------------------------------------------
// --------------------------------------------------------


const OffresWrapper = styled.div`
display: flex;
@media (max-width: 768px){
width: 100%;
flex-direction: column;
align-items: center;
}
`
const Item = styled.div`
display: flex;
flex-direction: column;
width: 400px;
height: 600px;
margin: 10px;
@media (max-width: 768px){
width: 100%;
}
`

const ItemTop = styled.div`
width: 100%;
height: 450px;
background-color: var(--dark-blue-grey);
display: flex;
flex-direction: column;
`
const ItemTitle = styled.h3`
width: 80%;
margin-left: 10%;
margin-bottom: 0;
font-family: GTSectraDisplayTrial-Super;
font-size: 43px;
font-weight: normal;
font-stretch: normal;
font-style: normal;
line-height: 1.33;
letter-spacing: normal;
color: #ffffff;
text-align: left;
`
const ItemSubtitle = styled.h4`
width: 80%;
margin-left: 10%;
font-size: 25px;
font-weight: bold;
font-family: Averta;
font-stretch: normal;
font-style: normal;
line-height: 1.44;
letter-spacing: normal;
color: var(--mango);
margin-bottom: 0;
text-align: left;
`
const ItemParagraph = styled.p`
width: 80%;
margin-left: 10%;
font-family: Averta;
font-size: 17px;
font-weight: normal;
font-stretch: normal;
font-style: normal;
line-height: 1.44;
letter-spacing: normal;
color: #ffffff;
`
const ItemBottom = styled.div`
width: 80%;
padding: 10%;
height: 150px;
background-color: #f2f2ed;
display: flex;
justify-content: space-between;
align-items: center;
`

const ButtonRead = styled.a`
cursor: pointer;
width: 80px;
@media (max-width: 768px){
width: 50px;    
}
`
const ButtonDownload = styled.a`
cursor: pointer;
width: 120px;
@media (max-width: 768px){
width: 100px;    
}
`
// ---------------------------------------------------------------------
// ---------------------------------------------------------------------
// ---------------------------------------------------------------------


const Section2 = styled.section`
width: 50%;
padding: 0 25% 10%;
display: flex;
flex-direction: column;
background-color: #f2f2ed;
align-items: center;
@media (max-width: 768px){
width: 100%;
}
`
const BlocWrapper = styled.div`
width: 100%;
display: flex;
justify-content: center;
align-items: center;
`

const ContactForm = styled.form`
width: 100%;
display: flex;
flex-direction: column;
align-items: center;
`

const FormRow = styled.div`
width: 100%;
display: flex;
justify-content: center;
align-items: center;
@media (max-width: 768px){
width: 100%;
flex-direction: column;
}
`

const ContactInput = styled.input`
width: 50%;
height: 50px;
border-radius: 15px;
border: solid 1px var(--dark-blue-grey);
margin: 5px;
padding-left: 15px;
::placeholder {
font-family: Averta;
font-size: 17px;
font-weight: normal;
font-stretch: normal;
font-style: normal;
line-height: 1.06;
letter-spacing: normal;
color: var(--dark-blue-grey);
opacity: 0.4;
}
@media (max-width: 768px){
width: 85%;
}
`

const ContactInputArea = styled.input`
width: 100%;
height: 180px;
border-radius: 15px;
border: solid 1px var(--dark-blue-grey);
margin: 5px;
padding-left: 15px;
::placeholder {
font-family: Averta;
font-size: 17px;
font-weight: normal;
font-stretch: normal;
font-style: normal;
line-height: 1.06;
letter-spacing: normal;
color: var(--dark-blue-grey);
opacity: 0.4;
display: flex;
}
@media (max-width: 768px){
width: 85%;
}
`

const TextDonnee = styled.p`
    color: var(--dark-grey);
    margin-top: 0;
`