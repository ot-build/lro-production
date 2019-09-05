require('intersection-observer');
import Prismic from 'prismic-javascript';

import Lottie from 'lottie-react-web'
// import data from '/static/LRO_preloaderV2.json'
import data from '/static/lottie-transform.json'
import mobileData from '/static/LRO_preloader_mobile_lottiedl.json'

// import data from '/static/LRO_preloader_converted.json'

// import data from '/static/Preloader_3sec.json'

import Layout from "Components/Layout"
import HeroSection from "Components/HomePage/Sections/HeroSection"
import Section2 from "Components/HomePage/Sections/Section2"
import Section3 from "Components/BottomTextSlider/Slider"
import Section4 from "Components/HomePage/Sections/Section4"
import Section5 from "Components/TextSlider/Slider"
import Section6 from "Components/HomePage/Sections/Section6"
import Section7 from "Components/HomePage/Sections/Section7"


import MobileSection1 from "Components/HomePage/Mobile/Section1"
import MobileSection4 from "Components/HomePage/Mobile/Section4"

import { connect } from "react-redux";
import { homeAnimationCount } from "~/store/actions/homeanimation";

function mapStateToProps(state) {
    return {
        count: state.homeAnime.count,
    }
};

class Index extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            displayMobile: false
        };
    }

    componentDidMount() {
        setTimeout(() => {
            this.setState({ AnimationDone: true }, () => {
                this.props.dispatch(homeAnimationCount(1))
            })
        }, 4500)

        setTimeout(() => {
            this.setState({ animationPause: false })
        }, 500)
        window.addEventListener("resize", this.resize.bind(this));
        this.resize();
    }

    resize() {
        this.setState({ displayMobile: window.innerWidth <= 760 });
    }


    static async getInitialProps({ req, res, query }) {
        const apiEndpoint = 'https://la-rochelle-optique.prismic.io/api/v2';
        const API = await Prismic.api(apiEndpoint);
        const response = await API.query(Prismic.Predicates.at('document.type', 'home_page'));

        const HeroSectionData = await response.results[0] && response.results[0].data.body[0];
        const Section2Data = await response.results[0] && response.results[0].data.body[1];
        const Section3Data = await response.results[0] && response.results[0].data.body[2];
        const Section4Data = await response.results[0] && response.results[0].data.body[3];
        const Section5Data = await response.results[0] && response.results[0].data.body[4];
        const Section6Data = await response.results[0] && response.results[0].data.body[5];
        const Section7Data = await response.results[0] && response.results[0].data.body[6];

        const MetaTitle = await response.results[0].data.title && response.results[0].data.title[0].text;
        const MetaDescription = await response.results[0].data.meta_description && response.results[0].data.meta_description[0].text;
        const SocialCardData = await response.results[0].data.body1 && response.results[0].data.body1[0].primary;


        return {
            HeroSectionData,
            Section2Data,
            Section3Data,
            Section4Data,
            Section5Data,
            Section6Data,
            Section7Data,

            MetaTitle,
            MetaDescription,
            SocialCardData,
        }

    }

    render() {
        const { MetaTitle, SocialCardData, MetaDescription, HeroSectionData, Section2Data, Section3Data, Section4Data, Section5Data, Section6Data, Section7Data } = this.props;
        const { displayMobile } = this.state;
        const { count } = this.props;
        return (
            <React.Fragment>
                <div ref={this.homeRef} style={{
                    width: "100vw",
                    height: "100vh",
                    backgroundImage: `url('/static/images/Beige_background-min.png')`,
                    position: "fixed",
                    top: "0",
                    zIndex: "9999",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    // transform: this.state.AnimationDone ? "translateY(-100%)" : count === 0 ? "translateY(0)" : "translateY(-100%)",
                    transition: "all ease 1s",
                }}>
                    {/* <div style={{
                        width: "100%",
                        height: "100vh",
                        transform: this.state.AnimationDone ? "translateY(-100%)" : count === 0 ? "translateY(0)" : "translateY(-100%)",
                        transition: "height ease 1s",
                    }} > */}
                        <Lottie isPaused={this.state.animationPause} options={{
                            animationData: data,
                            loop: true,
                            autoplay: false,
                        }}
                        />
                    {/* </div> */}
                </div>
                <Layout home
                    title={MetaTitle}
                    description={MetaDescription}
                    ogTitle={SocialCardData.og_title && SocialCardData.og_title[0].text}
                    ogDescription={SocialCardData.og_description && SocialCardData.og_description[0].text}
                    ogImage={SocialCardData.og_image}
                    ogUrl={SocialCardData.og_url && SocialCardData.og_url[0].text}   >

                    {displayMobile ?
                        <MobileSection1 HeroSectionData={HeroSectionData} />
                        :
                        <HeroSection HeroSectionData={HeroSectionData} />
                    }
                    <Section2 data={Section2Data} />
                    <Section3 data={Section3Data} />

                    {displayMobile ?
                        <MobileSection4 Section4Data={Section4Data} />
                        :
                        <Section4 Section4Data={Section4Data} />
                    }



                    <Section5 data={Section5Data} />

                    {displayMobile ?
                        <div style={{ display: "none" }} ></div>
                        :
                        <Section6 />
                    }
                    <Section7 data={Section7Data} />
                </Layout>
            </React.Fragment>
        );
    }
}

export default connect(mapStateToProps)(Index);