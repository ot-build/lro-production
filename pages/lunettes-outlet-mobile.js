import 'isomorphic-fetch'
import Link from "next/link"
import Prismic from 'prismic-javascript';

import { withRouter } from 'next/router'

// import "../static/css/Lunettes.css"
import Layout from "Components/Layout"

import React from "react";
import { connect } from "react-redux";
import { fetchProductsOutlet, filterProduct, filtertag, filteredProductArray, reset } from "../store/actions/lunettes";

function mapStateToProps(state) {
    return {
        Optique: state.products.Optique,
        Solaire: state.products.Solaire,

        Ludique: state.products.Ludique,
        Classique: state.products.Classique,
        Mode: state.products.Mode,
        Minimaliste: state.products.Minimaliste,
        Sport: state.products.Sport,
        Habille: state.products.Habille,
        Retro: state.products.Retro,
        Vintage: state.products.Vintage,
        Glamour: state.products.Glamour,

        Acetate: state.products.Acetate,
        Metal: state.products.Metal,
        Bois: state.products.Bois,
        Serpent: state.products.Serpent,
        Cuir: state.products.Cuir,
        Plastique: state.products.Plastique,

        Bleu: state.products.Bleu,
        Vert: state.products.Vert,
        Jaune: state.products.Jaune,
        Noir: state.products.Noir,
        Orange: state.products.Orange,
        Argentee: state.products.Argentee,
        EcailleFoncee: state.products.EcailleFoncee,
        Creme: state.products.Creme,
        Transparent: state.products.Transparent,
        Marron: state.products.Marron,
        Rose: state.products.Rose,
        Rouge: state.products.Rouge,
        Doree: state.products.Doree,
        EcailleClaire: state.products.EcailleClaire,
        Chrome: state.products.Chrome,
        Cuivre: state.products.Cuivre,
        Gun: state.products.Gun,
        Mat: state.products.Mat,
        Miel: state.products.Miel,
        Nude: state.products.Nude,

        Pantos: state.products.Pantos,
        Rectangle: state.products.Rectangle,
        Carree: state.products.Carree,
        Ronde: state.products.Ronde,
        Papillon: state.products.Papillon,
        Ovale: state.products.Ovale,

        AnneEtValentin: state.products.AnneEtValentin,
        Blake: state.products.Blake,
        Dabrach: state.products.Dabrach,
        Gaston: state.products.Gaston,
        Lgr: state.products.Lgr,
        Mykita: state.products.Mykita,
        OliverPeoples: state.products.OliverPeoples,
        Theo: state.products.Theo,
        Ww: state.products.Ww,

        Xsmall: state.products.Xsmall,
        Small: state.products.Small,
        Medium: state.products.Medium,
        Large: state.products.Large,

        products: state.products.items,
        filteredProductArray: state.products.filteredProductArray,
        loading: state.products.loading,
        error: state.products.error,
        selectedStyleOptions: state.products.selectedStyleOptions,
        selectedCategorieOptions: state.products.selectedCategorieOptions,
        selectedMaterialOptions: state.products.selectedMaterialOptions,
        selectedCouleurOptions: state.products.selectedCouleurOptions,
        selectedFormeOptions: state.products.selectedFormeOptions,
        selectedTailleOptions: state.products.selectedTailleOptions,
        selectedMarqueOptions: state.products.selectedMarqueOptions,

    }
};




class PageLunettes extends React.Component {

    constructor(props) {
        super(props)

        this.state = {
            openFilter: [],
            products: props.initialProducts,
            mobileFilterOpen: false
        }
        this.openType = this.openType.bind(this);
        this.handleFliter = this.handleFliter.bind(this);
        this.openMobileFilter = this.openMobileFilter.bind(this);
        this.closeMobileFilter = this.closeMobileFilter.bind(this);

    }

    openMobileFilter() {
        window.scrollTo(0, 0);
        this.setState({ mobileFilterOpen: true })
    }

    closeMobileFilter() {
        this.setState({ mobileFilterOpen: false })
    }

    componentDidMount() {
        this.props.dispatch(fetchProductsOutlet("outlet"))
            .then(() => {
                this.handleFliter()
            })
    }
    static async getInitialProps({ req, res, query }) {
        const type = query.type;

        const request = await fetch(`${process.env.API_URL}/lunettes-outlet`)
        const initialProducts = await request.json()

        const apiEndpoint = 'https://la-rochelle-optique.prismic.io/api/v2';
        const API = await Prismic.api(apiEndpoint);

        const response = await API.query(Prismic.Predicates.at('document.type', 'page_lunettes'));

        const MetaTitle = await response.results[0].data.title && response.results[0].data.title[0].text;
        const MetaDescription = await response.results[0].data.meta_description && response.results[0].data.meta_description[0].text;
        const SocialCardData = await response.results[0].data.body1 && response.results[0].data.body1[0].primary;

        const Section1Data = await response.results[0].data.body[0].items;
        return {
            MetaTitle,
            MetaDescription,
            SocialCardData,
            type,

            Section1Data,
            initialProducts
        }
    }
    resetItems() {
        window.scrollTo(0, 0);
        this.props.dispatch(fetchProductsOutlet("outlet"))
            .then(() => {
                this.handleFliter()
            })
    }

    filterClass(isChecked) {
        if (isChecked) {
            return "filter-selected";
        }

        return "";
    }
    openType(e) {
        e.preventDefault();
        const openFilter = e.target.id;
        if (this.state.openFilter !== openFilter) {
            this.setState({ openFilter });
        } else {
            this.setState({ openFilter: "" });
        }
    }


    // -------------------------------------------
    // -------------------------------------------

    handleFliter() {
        let { Ludique, Classique, Mode, Minimaliste, Sport, Habille, Retro, Vintage, Glamour } = this.props;
        let { Optique, Solaire } = this.props;
        let { Acetate, Metal, Bois, Serpent, Cuir, Plastique } = this.props;
        let { Bleu, Vert, Jaune, Noir, Orange, Argentee, EcailleFoncee, Creme, Transparent, Marron, Rose, Rouge, Doree, EcailleClaire } = this.props;
        let { Chrome, Cuivre, Gun, Mat, Miel, Nude } = this.props;
        let { Pantos, Rectangle, Carree, Ronde, Papillon, Ovale } = this.props;
        let { AnneEtValentin, Blake, Dabrach, Gaston, Lgr, Mykita, OliverPeoples, Theo, Ww } = this.props;
        let { Xsmall, Small, Medium, Large } = this.props;


        let { products } = this.props;

        let { selectedCategorieOptions, selectedStyleOptions, selectedMaterialOptions, selectedCouleurOptions, selectedFormeOptions, selectedMarqueOptions, selectedTailleOptions } = this.props


        //Filter the products if a categorie category is selected with the array retrieved above
        if (Ludique || Classique || Mode || Minimaliste || Sport || Habille || Retro || Vintage || Glamour) {
            products = products.filter(oneProduct => {
                return selectedStyleOptions.some(oneCat => oneProduct.Style.includes(oneCat))
            })
        }
        //Filter the products if a categorie category is selected with the array retrieved above
        if (Optique || Solaire) {
            products = products.filter(oneProduct => {
                return selectedCategorieOptions.some(oneCat => oneProduct.Categorie.includes(oneCat))
            })
        }

        if (Acetate || Metal || Bois || Serpent || Cuir || Plastique) {
            products = products.filter(oneProduct => {
                return selectedMaterialOptions.some(oneCat => oneProduct.Materiau.includes(oneCat))
            })
        }

        if (Chrome || Cuivre || Gun || Mat || Miel || Nude || Bleu || Vert || Jaune || Noir || Orange || Argentee || EcailleFoncee || Creme || Transparent || Marron || Rose || Rouge || Doree || EcailleClaire) {
            products = products.filter(oneProduct => {
                return selectedCouleurOptions.some(oneCat => oneProduct.Couleur.includes(oneCat))
            })
        }

        if (Pantos || Rectangle || Carree || Ronde || Papillon || Ovale) {
            products = products.filter(oneProduct => {
                return selectedFormeOptions.some(oneCat => oneProduct.Forme.includes(oneCat))
            })
        }

        if (AnneEtValentin || Blake || Dabrach || Gaston || Lgr || Mykita || OliverPeoples || Theo || Ww) {
            products = products.filter(oneProduct => {
                return selectedMarqueOptions.some(oneCat => oneProduct.Marque.includes(oneCat))
            })
        }

        if (Xsmall || Small || Medium || Large) {
            products = products.filter(oneProduct => {
                return selectedTailleOptions.some(oneCat => oneProduct.Marque.includes(oneCat))
            })
        }

        this.props.dispatch(filteredProductArray(products))
        this.setState({ products })
    }



    handleEvent(event) {
        const { name, checked, value, dataset } = event.target;

        this.props.dispatch(filtertag(name, checked))

        var p = new Promise((resolve, reject) => {
            setTimeout(() => {
                resolve();
            }, 100);
        });

        p.then(() => {
            let { selectedCategorieOptions, selectedStyleOptions, selectedMaterialOptions, selectedCouleurOptions, selectedFormeOptions, selectedTailleOptions, selectedMarqueOptions } = this.props;

            if (dataset.filter === "Style" && checked) {
                selectedStyleOptions.push(value);
                this.props.dispatch(filterProduct("Style", selectedStyleOptions))

            } else if (dataset.filter === "Style" && !checked) {
                selectedStyleOptions = selectedStyleOptions.filter(oneValue => oneValue !== value);
                this.props.dispatch(filterProduct("Style", selectedStyleOptions))
            }

            //Categories array retrieval for type categorie of the selected product
            if (dataset.filter === "Categorie" && checked) {
                selectedCategorieOptions.push(value);
                this.props.dispatch(filterProduct("Categorie", selectedCategorieOptions))

            } else if (dataset.filter === "Categorie" && !checked) {
                selectedCategorieOptions = selectedCategorieOptions.filter(oneValue => {
                    return oneValue !== value;
                })
                this.props.dispatch(filterProduct("Categorie", selectedCategorieOptions))
            }

            //Material array retrieval for type categorie of the selected product
            if (dataset.filter === "Materiau" && checked) {
                selectedMaterialOptions.push(value);
                this.props.dispatch(filterProduct("Materiau", selectedMaterialOptions))

            } else if (dataset.filter === "Materiau" && !checked) {
                selectedMaterialOptions = selectedMaterialOptions.filter(oneValue => {
                    return oneValue !== value;
                })
                this.props.dispatch(filterProduct("Materiau", selectedMaterialOptions))
            }

            //Couleur array retrieval for type categorie of the selected product
            if (dataset.filter === "Couleur" && checked) {
                selectedCouleurOptions.push(value);
                this.props.dispatch(filterProduct("Couleur", selectedCouleurOptions))

            } else if (dataset.filter === "Couleur" && !checked) {
                selectedCouleurOptions = selectedCouleurOptions.filter(oneValue => {
                    return oneValue !== value;
                })
                this.props.dispatch(filterProduct("Couleur", selectedCouleurOptions))
            }

            //Forme array retrieval for type categorie of the selected product
            if (dataset.filter === "Forme" && checked) {
                selectedFormeOptions.push(value);
                this.props.dispatch(filterProduct("Forme", selectedFormeOptions))

            } else if (dataset.filter === "Forme" && !checked) {
                selectedFormeOptions = selectedFormeOptions.filter(oneValue => {
                    return oneValue !== value;
                })
                this.props.dispatch(filterProduct("Forme", selectedFormeOptions))
            }

            //Taille array retrieval for type categorie of the selected product
            if (dataset.filter === "Taille" && checked) {
                selectedTailleOptions.push(value);
                this.props.dispatch(filterProduct("Taille", selectedTailleOptions))

            } else if (dataset.filter === "Taille" && !checked) {
                selectedTailleOptions = selectedTailleOptions.filter(oneValue => {
                    return oneValue !== value;
                })
                this.props.dispatch(filterProduct("Taille", selectedTailleOptions))
            }

            //Marque array retrieval for type categorie of the selected product
            if (dataset.filter === "Marque" && checked) {
                selectedMarqueOptions.push(value);
                this.props.dispatch(filterProduct("Marque", selectedMarqueOptions))

            } else if (dataset.filter === "Marque" && !checked) {
                selectedMarqueOptions = selectedMarqueOptions.filter(oneValue => {
                    return oneValue !== value;
                })
                this.props.dispatch(filterProduct("Marque", selectedMarqueOptions))
            }

            this.handleFliter()
        })

    }




    // ------------------------------------------
    //---------------------------------------------



    render() {

        const { MetaTitle, MetaDescription, SocialCardData } = this.props;
        const { Section1Data } = this.props;

        const { Optique, Solaire } = this.props;

        const { Acetate, Metal, Bois, Serpent, Cuir, Plastique } = this.props;

        const { Ludique, Classique, Mode, Minimaliste, Sport, Habille, Retro, Vintage, Glamour } = this.props;

        const { Bleu, Vert, Jaune, Noir, Orange, Argentee, EcailleFoncee, Creme, Transparent, Marron, Rose, Rouge, Doree, EcailleClaire } = this.props;
        const { Chrome, Cuivre, Gun, Mat, Miel, Nude } = this.props;
        const { Pantos, Rectangle, Carree, Ronde, Papillon, Ovale } = this.props;

        const { AnneEtValentin, Blake, Dabrach, Gaston, Lgr, Mykita, OliverPeoples, Theo, Ww } = this.props;

        const { Xsmall, Small, Medium, Large } = this.props;

        const { products } = this.state;


        const productList = products.map((oneProduct, index) => {
            return (
                <li ref={this.setRef} id={oneProduct._id} >
                    <Link prefetch href={`/lunettes-outlet-details?product_id=${oneProduct._id}`}
                        key={oneProduct._id}
                    ><a style={{ textDecoration: "none" }}>
                            <div className="product-list-item" >
                                <img src={oneProduct.Photo ? oneProduct.Photo[0].url : ""} alt={oneProduct.Photo.id} />
                                <h3>{oneProduct.Reference} {oneProduct.Marque}</h3>
                                <p className="price-tag" >150€ <span className="previous-price-tag"> 250€ </span> </p>
                                <div className="mobile-lunettes-outlet-couleur-container">
                                    {oneProduct.Couleur.map(oneColor => {
                                        return (
                                            <img style={{ margin: "0 2%" }} src={`/static/images/AssetsFiltre/Couleur/${oneColor}.svg`} alt={oneColor} />
                                        )
                                    })}
                                </div>
                            </div>
                        </a></Link>
                    <div style={{ margin: "5% auto", width: "50%", textAlign: "center" }}
                        className="snipcart-add-item product__button snip-prod btn"
                        data-item-id={oneProduct._id}
                        data-item-name={oneProduct.Reference}
                        data-item-price="2"
                        data-item-url={`/lunettes-outlet`}
                        data-item-image={oneProduct.Photo[0].url}

                    >
                        Ajouter au panier
                    </div>
                </li>
            )

        });
        // ------------------------------------------------------------------------------------------------------------------
        // ------------------------------------------------------------------------------------------------------------------
        // ------------------------------------------------------------------------------------------------------------------
        // ------------------------------------------------------------------------------------------------------------------
        const Categorie = [
            { name: Optique, label: "Optique", shownlabel: "Optique" },
            { name: Solaire, label: "Solaire", shownlabel: "Solaire" },
        ];
        const CategorieItems = Categorie.map((oneItem) => {
            return (
                <label key={oneItem.label} className={`dropdown-item ${this.filterClass(oneItem.name)}`}>
                    <img className="drop-down-item-img"
                        src={`./static/images/AssetsFiltre/Categorie/${oneItem.label}.svg`}
                        alt={oneItem.shownlabel} />
                    <input
                        className="filter-input"
                        type="checkbox"
                        value={oneItem.label}
                        onChange={event => this.handleEvent(event)}
                        checked={oneItem.name}
                        name={oneItem.label}
                        data-filter="Categorie" />
                    <p>{oneItem.shownlabel}</p>
                </label>
            )
        });
        const CategorieItemsBottom = Categorie.map((oneItem) => {
            return (
                <label key={oneItem.label} style={{ display: oneItem.name ? "flex" : "none" }}
                    className={`dropdown-item-bottom ${this.filterClass(oneItem.name)}`}>
                    <img className="drop-down-item-img"
                        src={`./static/images/AssetsFiltre/Categorie/${oneItem.label}.svg`}
                        alt={oneItem.shownlabel} />
                    <input
                        className="filter-input"
                        type="checkbox"
                        value={oneItem.label}
                        onChange={event => this.handleEvent(event)}
                        checked={oneItem.name}
                        name={oneItem.label}
                        data-filter="Categorie" />
                    <p>{oneItem.shownlabel}</p>
                    <img className="filter-close-logo" src="./static/images/close-logo.svg" alt="close" />
                </label>
            )
        });

        // ------------------------------------------------------------------------------------------------------------------
        // ------------------------------------------------------------------------------------------------------------------
        // ------------------------------------------------------------------------------------------------------------------
        // ------------------------------------------------------------------------------------------------------------------

        const Styles = [
            { name: Ludique, label: "Ludique", shownlabel: "Ludique" },
            { name: Classique, label: "Classique", shownlabel: "Classique" },
            { name: Mode, label: "Mode", shownlabel: "Mode" },
            { name: Minimaliste, label: "Minimaliste", shownlabel: "Minimaliste" },
            { name: Sport, label: "Sport", shownlabel: "Sport" },
            { name: Habille, label: "Habille", shownlabel: "Habillé" },
            { name: Retro, label: "Retro", shownlabel: "Rétro" },
            { name: Vintage, label: "Vintage", shownlabel: "Vintage" },
            { name: Glamour, label: "Glamour", shownlabel: "Glamour" },

        ];
        const StylesItems = Styles.map((oneItem) => {
            return (
                <label key={oneItem.label} className={`dropdown-item ${this.filterClass(oneItem.name)}`}>
                    <img className="drop-down-item-img"
                        src={`./static/images/AssetsFiltre/Style/${oneItem.label}.svg`}
                        alt={oneItem.shownlabel} />
                    <input
                        className="filter-input"
                        type="checkbox"
                        value={oneItem.shownlabel}
                        onChange={event => this.handleEvent(event)}
                        checked={oneItem.name}
                        name={oneItem.label}
                        data-filter="Style" />
                    <p>{oneItem.shownlabel}</p>
                </label>
            )
        });
        const StylesItemsBottom = Styles.map((oneItem) => {
            return (
                <label key={oneItem.label} style={{ display: oneItem.name ? "flex" : "none" }}
                    className={`dropdown-item-bottom ${this.filterClass(oneItem.name)}`}>
                    <img className="drop-down-item-img"
                        src={`./static/images/AssetsFiltre/Style/${oneItem.label}.svg`}
                        alt={oneItem.shownlabel} />
                    <input
                        className="filter-input"
                        type="checkbox"
                        value={oneItem.shownlabel}
                        onChange={event => this.handleEvent(event)}
                        checked={oneItem.name}
                        name={oneItem.label}
                        data-filter="Style" />
                    <p>{oneItem.shownlabel}</p>
                    <img className="filter-close-logo" src="./static/images/close-logo.svg" alt="close" />
                </label>
            )
        });



        // ------------------------------------------------------------------------------------------------------------------
        // ------------------------------------------------------------------------------------------------------------------
        // ------------------------------------------------------------------------------------------------------------------
        // ------------------------------------------------------------------------------------------------------------------

        const Marques = [
            { name: AnneEtValentin, label: "AnneEtValentin", shownlabel: "AnneEtValentin" },
            { name: Blake, label: "Blake", shownlabel: "Blake" },
            { name: Dabrach, label: "Dabrach", shownlabel: "Dabrach" },
            { name: Gaston, label: "Gaston", shownlabel: "Gaston" },
            { name: Lgr, label: "Lgr", shownlabel: "Lgr" },
            { name: Mykita, label: "Mykita", shownlabel: "Mykita" },
            { name: OliverPeoples, label: "OliverPeoples", shownlabel: "OliverPeoples" },
            { name: Theo, label: "Theo", shownlabel: "Theo" },
            { name: Ww, label: "Ww", shownlabel: "Ww" },
        ];

        const MarquesItems = Marques.map((oneItem) => {
            return (
                <label key={oneItem.label} className={`dropdown-item ${this.filterClass(oneItem.name)}`}>
                    <img className="drop-down-item-img drop-down-item-img-marques"
                        src={`./static/images/AssetsFiltre/Marque/${oneItem.label}.png`}
                        alt={oneItem.shownlabel} />
                    <input
                        className="filter-input"
                        type="checkbox"
                        value={oneItem.shownlabel}
                        onChange={event => this.handleEvent(event)}
                        checked={oneItem.name}
                        name={oneItem.label}
                        data-filter="Marque" />
                    {/* <p>{oneItem.shownlabel}</p> */}
                </label>
            )
        });
        const MarquesItemsBottom = Marques.map((oneItem) => {
            return (
                <label key={oneItem.label} style={{ display: oneItem.name ? "flex" : "none" }}
                    className={`dropdown-item-bottom  ${this.filterClass(oneItem.name)}`}>
                    <img className="drop-down-item-img drop-down-item-img-marques "
                        src={`./static/images/AssetsFiltre/Marque/${oneItem.label}.png`}
                        alt={oneItem.shownlabel} />
                    <input
                        className="filter-input"
                        type="checkbox"
                        value={oneItem.shownlabel}
                        onChange={event => this.handleEvent(event)}
                        checked={oneItem.name}
                        name={oneItem.label}
                        data-filter="Marque" />
                    {/* <p>{oneItem.shownlabel}</p> */}
                    <img className="filter-close-logo" src="./static/images/close-logo.svg" alt="close" />
                </label>
            )
        });

        // ------------------------------------------------------------------------------------------------------------------
        // ------------------------------------------------------------------------------------------------------------------
        // ------------------------------------------------------------------------------------------------------------------
        // ------------------------------------------------------------------------------------------------------------------

        const Forme = [
            { name: Pantos, label: "Pantos", shownlabel: "Pantos" },
            { name: Rectangle, label: "Rectangle", shownlabel: "Rectangle" },
            { name: Carree, label: "Carree", shownlabel: "Carrée" },
            { name: Ronde, label: "Ronde", shownlabel: "Ronde" },
            { name: Papillon, label: "Papillon", shownlabel: "Papillon" },
            { name: Ovale, label: "Ovale", shownlabel: "Ovale" },
        ];
        const FormeItems = Forme.map((oneItem) => {
            return (
                <label key={oneItem.label} className={`dropdown-item ${this.filterClass(oneItem.name)}`}>
                    <img className="drop-down-item-img"
                        src={`./static/images/AssetsFiltre/Forme/${oneItem.label}.svg`}
                        alt={oneItem.shownlabel} />
                    <input
                        className="filter-input"
                        type="checkbox"
                        value={oneItem.shownlabel}
                        onChange={event => this.handleEvent(event)}
                        checked={oneItem.name}
                        name={oneItem.label}
                        data-filter="Forme" />
                    <p>{oneItem.shownlabel}</p>
                </label>
            )
        });
        const FormeItemsBottom = Forme.map((oneItem) => {
            return (
                <label key={oneItem.label} style={{ display: oneItem.name ? "flex" : "none" }}
                    className={`dropdown-item-bottom ${this.filterClass(oneItem.name)}`}>
                    <img className="drop-down-item-img"
                        src={`./static/images/AssetsFiltre/Forme/${oneItem.label}.svg`}
                        alt={oneItem.shownlabel} />
                    <input
                        className="filter-input"
                        type="checkbox"
                        value={oneItem.shownlabel}
                        onChange={event => this.handleEvent(event)}
                        checked={oneItem.name}
                        name={oneItem.label}
                        data-filter="Forme" />
                    <p>{oneItem.shownlabel}</p>
                    <img className="filter-close-logo" src="./static/images/close-logo.svg" alt="close" />
                </label>
            )
        });

        // ------------------------------------------------------------------------------------------------------------------
        // ------------------------------------------------------------------------------------------------------------------
        // ------------------------------------------------------------------------------------------------------------------
        // ------------------------------------------------------------------------------------------------------------------

        const Colors = [
            { name: Bleu, label: "Bleu", shownlabel: "Bleu" },
            { name: Vert, label: "Vert", shownlabel: "Vert" },
            { name: Jaune, label: "Jaune", shownlabel: "Jaune" },
            { name: Noir, label: "Noir", shownlabel: "Noir" },
            { name: Orange, label: "Orange", shownlabel: "Orange" },
            { name: Argentee, label: "Argentee", shownlabel: "Argentée" },
            { name: EcailleFoncee, label: "EcailleFoncee", shownlabel: "Ecaille foncée" },
            { name: Creme, label: "Creme", shownlabel: "Crème" },
            { name: Transparent, label: "Transparent", shownlabel: "Transparent" },
            { name: Marron, label: "Marron", shownlabel: "Marron" },
            { name: Rose, label: "Rose", shownlabel: "Rose" },
            { name: Rouge, label: "Rouge", shownlabel: "Rouge" },
            { name: Doree, label: "Doree", shownlabel: "Dorée" },
            { name: EcailleClaire, label: "EcailleClaire", shownlabel: "Ecaille claire" },
            { name: Chrome, label: "Chrome", shownlabel: "Chrome" },
            { name: Cuivre, label: "Cuivre", shownlabel: "Cuivre" },
            { name: Gun, label: "Gun", shownlabel: "Gun" },
            { name: Mat, label: "Mat", shownlabel: "Mat" },
            { name: Miel, label: "Miel", shownlabel: "Miel" },
            { name: Nude, label: "Nude", shownlabel: "Nude" },
        ];

        const ColorsItems = Colors.map((oneItem) => {
            return (
                <label key={oneItem.label} className={`dropdown-item ${this.filterClass(oneItem.name)}`}>
                    <img className="drop-down-item-img color-filter-image"
                        src={`./static/images/AssetsFiltre/Couleur/${oneItem.shownlabel}.svg`}
                        alt={oneItem.shownlabel} />
                    <input
                        className="filter-input"
                        type="checkbox"
                        value={oneItem.shownlabel}
                        onChange={event => this.handleEvent(event)}
                        checked={oneItem.name}
                        name={oneItem.label}
                        data-filter="Couleur" />
                    <p>{oneItem.shownlabel}</p>
                </label>
            )
        });
        const ColorsItemsBottom = Colors.map((oneItem) => {
            return (
                <label key={oneItem.label} style={{ display: oneItem.name ? "flex" : "none" }}
                    className={`dropdown-item-bottom ${this.filterClass(oneItem.name)}`}>
                    <img className="drop-down-item-img"
                        src={`./static/images/AssetsFiltre/Couleur/${oneItem.shownlabel}.svg`}
                        alt={oneItem.shownlabel} />
                    <input
                        className="filter-input"
                        type="checkbox"
                        value={oneItem.shownlabel}
                        onChange={event => this.handleEvent(event)}
                        checked={oneItem.name}
                        name={oneItem.label}
                        data-filter="Couleur" />
                    <p>{oneItem.shownlabel}</p>
                    <img className="filter-close-logo" src="./static/images/close-logo.svg" alt="close" />
                </label>
            )
        });

        // ------------------------------------------------------------------------------------------------------------------
        // ------------------------------------------------------------------------------------------------------------------
        // ------------------------------------------------------------------------------------------------------------------
        // ------------------------------------------------------------------------------------------------------------------

        const Materials = [
            { name: Acetate, label: "Acetate", shownlabel: "Acétate" },
            { name: Metal, label: "Metal", shownlabel: "Métal" },
            { name: Bois, label: "Bois", shownlabel: "Bois" },
            { name: Serpent, label: "Serpent", shownlabel: "Peau de serpent" },
            { name: Cuir, label: "Cuir", shownlabel: "Cuir" },
            { name: Plastique, label: "Plastique", shownlabel: "Plastique" },
        ];
        const MaterialItems = Materials.map((oneItem) => {
            return (
                <label key={oneItem.label} className={`dropdown-item ${this.filterClass(oneItem.name)}`}>
                    <img className="drop-down-item-img"
                        src={`./static/images/AssetsFiltre/Materiau/${oneItem.label}.svg`}
                        alt={oneItem.shownlabel} />
                    <input
                        className="filter-input"
                        type="checkbox"
                        value={oneItem.shownlabel}
                        onChange={event => this.handleEvent(event)}
                        checked={oneItem.name}
                        name={oneItem.label}
                        data-filter="Materiau" />
                    <p>{oneItem.shownlabel}</p>
                </label>
            )
        });
        const MaterialItemsBottom = Materials.map((oneItem) => {
            return (
                <label key={oneItem.label} style={{ display: oneItem.name ? "flex" : "none" }}
                    className={`dropdown-item-bottom ${this.filterClass(oneItem.name)}`}>
                    <img className="drop-down-item-img"
                        src={`./static/images/AssetsFiltre/Materiau/${oneItem.label}.svg`}
                        alt={oneItem.shownlabel} />
                    <input
                        className="filter-input"
                        type="checkbox"
                        value={oneItem.shownlabel}
                        onChange={event => this.handleEvent(event)}
                        checked={oneItem.name}
                        name={oneItem.label}
                        data-filter="Materiau" />
                    <p>{oneItem.shownlabel}</p>
                    <img className="filter-close-logo" src="./static/images/close-logo.svg" alt="close" />
                </label>
            )
        });


        // ------------------------------------------------------------------------------------------------------------------
        // ------------------------------------------------------------------------------------------------------------------
        // ------------------------------------------------------------------------------------------------------------------
        // ------------------------------------------------------------------------------------------------------------------

        const Tailles = [
            { name: Xsmall, label: "Xsmall", shownlabel: "Xsmall" },
            { name: Small, label: "Small", shownlabel: "Small" },
            { name: Medium, label: "Medium", shownlabel: "Medium" },
            { name: Large, label: "Large", shownlabel: "Large" },
        ];
        const TailleItems = Tailles.map((oneItem) => {
            return (
                <label key={oneItem.label} className={`dropdown-item ${this.filterClass(oneItem.name)}`}>
                    <img className="drop-down-item-img drop-down-item-img-tailles"
                        src={`./static/images/AssetsFiltre/Taille/${oneItem.label}.svg`}
                        alt={oneItem.shownlabel} />
                    <input
                        className="filter-input"
                        type="checkbox"
                        value={oneItem.shownlabel}
                        onChange={event => this.handleEvent(event)}
                        checked={oneItem.name}
                        name={oneItem.label}
                        data-filter="Taille" />
                    <p>{oneItem.shownlabel}</p>
                </label>
            )
        });
        const TailleItemsBottom = Tailles.map((oneItem) => {
            return (
                <label key={oneItem.label} style={{ display: oneItem.name ? "flex" : "none" }}
                    className={`dropdown-item-bottom ${this.filterClass(oneItem.name)}`}>
                    <img className="drop-down-item-img"
                        src={`./static/images/AssetsFiltre/Taille/${oneItem.label}.svg`}
                        alt={oneItem.shownlabel} />
                    <input
                        className="filter-input"
                        type="checkbox"
                        value={oneItem.shownlabel}
                        onChange={event => this.handleEvent(event)}
                        checked={oneItem.name}
                        name={oneItem.label}
                        data-filter="Taille" />
                    <p>{oneItem.shownlabel}</p>
                    <img className="filter-close-logo" src="./static/images/close-logo.svg" alt="close" />
                </label>
            )
        });

        // ------------------------------------------------------------------------------------------------------------------
        // ------------------------------------------------------------------------------------------------------------------
        // ------------------------------------------------------------------------------------------------------------------
        // ------------------------------------------------------------------------------------------------------------------



        return (
            <React.Fragment>
                <Layout
                    bannerSub={Section1Data[3].banner_subtitle[0].text}
                    bannerTitle={Section1Data[3].banner_title[0].text}
                    bannerImage={Section1Data[3].layout_banner}
                    bannerImageLeft={Section1Data[3].layout_banner_left}
                    titleBorder={Section1Data[3].layout_title_border.url}

                    title={MetaTitle}
                    description={MetaDescription}
                    ogTitle={SocialCardData.og_title && SocialCardData.og_title[0].text}
                    ogDescription={SocialCardData.og_description && SocialCardData.og_description[0].text}
                    ogImage={SocialCardData.og_image}
                    ogUrl={SocialCardData.og_url && SocialCardData.og_url[0].text} >
                    <div>
                        {/* <button onClick={() => { this.props.dispatch(filterProduct("Homme")) }} >Filter</button> */}


                        {/* ----------------------------------------------------------------------------------------- */}
                        {/* ----------------------------------------------------------------------------------------- */}
                        {/* ----------------------------------------------------------------------------------------- */}
                        {/* ----------------------------------------------------------------------------------------- */}
                        {/* ----------------------------------------------------------------------------------------- */}
                        {/* ----------------------------------------------------------------------------------------- */}
                        <div className="mobile-filter">
                            <h4 onClick={this.openMobileFilter}  >Filtrer les produits</h4>

                            <div className="mobile-filter-sidedrawer" style={{ display: `${this.state.mobileFilterOpen ? 'block' : 'none'}` }} >
                                <div className="mobile-filter-container">
                                    <img className="close-filter-logo" src="static/images/close.svg" alt="close filtre" onClick={this.closeMobileFilter} />


                                    <div className="filter-list">
                                        {/* ------------------------------open-dropdown-menu-bottom---------------------------------- */}
                                        {/* ----------------------------------------------------------------------------------------- */}
                                        {/* ----------------------------------------------------------------------------------------- */}

                                        <div className="open-filter-container" >
                                            <div className="open-dropdown-menu-bottom" >
                                                {CategorieItemsBottom}
                                                {StylesItemsBottom}
                                                {MarquesItemsBottom}
                                                {FormeItemsBottom}
                                                {ColorsItemsBottom}
                                                {MaterialItemsBottom}
                                                {TailleItemsBottom}
                                            </div>
                                        </div>

                                        <div className="dropdown">
                                            <div className={this.state.openFilter === "openCategorie" ? "active-filter-item" : "filter-item"}   >
                                                <p id="openCategorie" onClick={this.openType} >Catégorie</p>
                                                {this.state.openFilter === "openCategorie" ?
                                                    <img src="/static/images/triangle.svg" alt="filter jaune arrow" id="openCategorie" onClick={this.openType} /> :
                                                    <img src="/static/images/filter-arrow.svg" alt="filter arrow" id="openCategorie" onClick={this.openType} />}

                                            </div>
                                            <div className={this.state.openFilter === "openCategorie" ? "open-dropdown-menu open-dropdown-menu-categorie" : "dropdown-menu"} >
                                                {CategorieItems}
                                            </div>
                                        </div>

                                        <div className="dropdown">
                                            <div className={this.state.openFilter === "openStyle" ? "active-filter-item" : "filter-item"}   >
                                                <p id="openStyle" onClick={this.openType} >Style</p>
                                                {this.state.openFilter === "openStyle" ?
                                                    <img src="/static/images/triangle.svg" alt="filter jaune arrow" id="openStyle" onClick={this.openType} /> :
                                                    <img src="/static/images/filter-arrow.svg" alt="filter arrow" id="openStyle" onClick={this.openType} />}
                                            </div>
                                            <div className={this.state.openFilter === "openStyle" ? "open-dropdown-menu" : "dropdown-menu"} >
                                                {StylesItems}
                                            </div>
                                        </div>

                                        <div className="dropdown">
                                            <div className={this.state.openFilter === "openMarque" ? "active-filter-item" : "filter-item"}   >
                                                <p id="openMarque" onClick={this.openType} >Marque</p>
                                                {this.state.openFilter === "openMarque" ?
                                                    <img src="/static/images/triangle.svg" alt="filter jaune arrow" id="openMarque" onClick={this.openType} /> :
                                                    <img src="/static/images/filter-arrow.svg" alt="filter arrow" id="openMarque" onClick={this.openType} />}
                                            </div>
                                            <div className={this.state.openFilter === "openMarque" ? "open-dropdown-menu open-dropdown-menu-marques" : "dropdown-menu"} >
                                                {MarquesItems}
                                            </div>
                                        </div>

                                        <div className="dropdown">
                                            <div className={this.state.openFilter === "openForme" ? "active-filter-item" : "filter-item"}   >
                                                <p id="openForme" onClick={this.openType} >Forme</p>
                                                {this.state.openFilter === "openForme" ?
                                                    <img src="/static/images/triangle.svg" alt="filter jaune arrow" id="openForme" onClick={this.openType} /> :
                                                    <img src="/static/images/filter-arrow.svg" alt="filter arrow" id="openForme" onClick={this.openType} />}
                                            </div>
                                            <div className={this.state.openFilter === "openForme" ? "open-dropdown-menu" : "dropdown-menu"} >
                                                {FormeItems}
                                            </div>
                                        </div>

                                        <div className="dropdown">
                                            <div className={this.state.openFilter === "openCouleur" ? "active-filter-item" : "filter-item"}   >
                                                <p id="openCouleur" onClick={this.openType} >Couleur</p>
                                                {this.state.openFilter === "openCouleur" ?
                                                    <img src="/static/images/triangle.svg" alt="filter jaune arrow" id="openCouleur" onClick={this.openType} /> :
                                                    <img src="/static/images/filter-arrow.svg" alt="filter arrow" id="openCouleur" onClick={this.openType} />}
                                            </div>
                                            <div className={this.state.openFilter === "openCouleur" ? "open-dropdown-menu open-dropdown-menu-colors" : "dropdown-menu"} >
                                                {ColorsItems}
                                            </div>
                                        </div>

                                        <div className="dropdown">
                                            <div className={this.state.openFilter === "openMaterial" ? "active-filter-item " : "filter-item"}   >
                                                <p id="openMaterial" onClick={this.openType} >Matériau</p>
                                                {this.state.openFilter === "openMaterial" ?
                                                    <img src="/static/images/triangle.svg" alt="filter jaune arrow" id="openMaterial" onClick={this.openType} /> :
                                                    <img src="/static/images/filter-arrow.svg" alt="filter arrow" id="openMaterial" onClick={this.openType} />}
                                            </div>
                                            <div className={this.state.openFilter === "openMaterial" ? "open-dropdown-menu" : "dropdown-menu"} >
                                                {MaterialItems}
                                            </div>
                                        </div>


                                        <div className="dropdown">
                                            <div className={this.state.openFilter === "openTaille" ? "active-filter-item  active-filter-last-item " : "filter-item  filter-last-item"}   >
                                                <p id="openTaille" onClick={this.openType} >Taille</p>
                                                {this.state.openFilter === "openTaille" ?
                                                    <img src="/static/images/triangle-jaune.png" alt="filter jaune arrow" id="openTaille" onClick={this.openType} /> :
                                                    <img src="/static/images/filter-arrow.svg" alt="filter arrow" id="openTaille" onClick={this.openType} />}
                                            </div>
                                            <div className={this.state.openFilter === "openTaille" ? "open-dropdown-menu" : "dropdown-menu"} >
                                                {TailleItems}
                                            </div>
                                        </div>

                                        <h4 className="results-btn" onClick={this.closeMobileFilter} > Afficher les résultats <b>{this.props.filteredProductArray.length}</b>  </h4>
                                        <p style={{ alignSelf: "center", marginTop: "5%" }} onClick={() => {
                                            this.props.dispatch(reset());
                                            this.resetItems();
                                        }}>
                                            Réinitialiser tous les filtres</p>
                                    </div>



                                    {/* ----------------------------------------------------------------------------------------- */}
                                    {/* ----------------------------------------------------------------------------------------- */}
                                    {/* ----------------------------------------------------------------------------------------- */}
                                    {/* ----------------------------------------------------------------------------------------- */}
                                    {/* ----------------------------------------------------------------------------------------- */}
                                    {/* ----------------------------------------------------------------------------------------- */}

                                </div>
                            </div>
                        </div>
                        {/* ----------------------------------------------------------------------------------------- */}
                        {/* ----------------------------------------------------------------------------------------- */}
                        {/* ----------------------------------------------------------------------------------------- */}


                        <ul className="product-list" >
                            {productList}
                        </ul>
                    </div>




                    <style global jsx>
                        {`

                        @media (max-width: 768px) {                            
                            .price-tag{
                                margin-top: -1%;
                                width: 100%;
                                font-family: Averta;
                                font-size: 20px;
                                font-weight: normal;
                                font-stretch: normal;
                                font-style: normal;
                                line-height: 0.9;
                                letter-spacing: normal;
                                color: var(--dark-grey);
                                text-align: center
                              }
  
                              .previous-price-tag{
                                margin-left: 2%;
                                color: var(--pastel-red);
                                text-decoration: line-through;
                              }


                            .mobile-lunettes-outlet-couleur-container{
                               text-align: center
                            }

                            .product-list-item .mobile-lunettes-outlet-couleur-container img{
                                width: 18px;
                                background-color: transparent;
                            }
                            
                            .couleurs-dispo{                                
                                text-align: center
                            }

                        // ---------------------------------------------------
                        // ---------------------------------------------------                        
                        // MOBILE PRODUCTS
                        // ---------------------------------------------------
                        // ---------------------------------------------------

                        .product-list {
                            width: 100vw;
                            margin: 5% 0;
                            display: flex;
                            flex-direction: column;
                            flex-wrap: wrap;
                            justify-content: center;
                            align-items: center;
                            padding: 0;
                            list-style-type: none;
                          }
                                                    
                        .product-list li {
                            margin-bottom: 70px;                            
                          }


                        .product-list-item h2 {
                            margin-top: 5%;
                            // margin-bottom: 10%;
                            font-family: Averta;
                            font-size: 17px;
                            font-weight: normal;
                            font-style: normal;
                            font-stretch: normal;
                            line-height: 1.43;
                            letter-spacing: normal;
                            text-align: center;
                            color: var(--dark-grey);
                            position: relative;
                          }

                          .product-list-item h3 {
                            font-family: Averta;
                            font-size: 15px;
                            font-weight: bold;
                            font-style: normal;
                            font-stretch: normal;
                            line-height: normal;
                            letter-spacing: 4.73px;
                            text-align: center;
                            position: relative;
                            color: #000000;
                          }
                                                    
                          .product-list-item img {
                            width: 90vw;
                            background-color: #f2f2ed;
                          }

                          .no-result {
                            margin: 100px 0;
                            display: flex;
                            justify-content: center;
                            font-size: 25px;
                          }

                        // ---------------------------------------------------
                        // ---------------------------------------------------                        
                        // MOBILE FILTER
                        // ---------------------------------------------------
                        // ---------------------------------------------------

                    .mobile-filter {
                    margin-top: 10%;
                    display: flex;
                    justify-content: center;
                    }

                    .mobile-filter .menu-filter-logo {
                    width: 20px;
                    }

                    .mobile-filter h4{
                    font-family: Averta;
                    font-size: 16px;
                    font-weight: normal;
                    font-style: normal;
                    font-stretch: normal;
                    line-height: 2.5;
                    letter-spacing: normal;
                    text-align: center;
                    color: var(--dark-grey);
                    }
                                        
                    .mobile-filter-sidedrawer {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100vw;
                    height: 200vh;
                    background-color: white;
                    z-index: 1200;
                    }
                    
                    .mobile-filter-sidedrawer .results-btn {
                    padding: 4%;
                    background-color: var(--dark-blue-grey);
                    font-family: Averta;
                    font-size: 16px;
                    font-weight: normal;
                    font-style: normal;
                    font-stretch: normal;
                    line-height: 2.5;
                    letter-spacing: normal;
                    text-align: center;
                    color: white;
                    width: fit-content;
                    align-self: center;
                    margin-top: 10%;
                    }
                    
                    .mobile-filter-sidedrawer .close-filter-logo {
                    position: absolute;
                    top: 1%;
                    right: 5%;
                    width: 20px;
                    }
                    
                                        
                    /* --------------------------------------------- */


                    .open-dropdown-menu-bottom {
                        display: flex;
                        margin-top: 3%;
                        overflow-x: scroll;
                        -webkit-overflow-scrolling: touch;
                        margin-right: 15%;
                      }

                    .dropdown-item-bottom {
                        padding: 1% 5%;
                        margin-right: 35px; 
                        flex-direction: row;
                        align-items: center;
                        justify-content: space-evenly;
                        border: 1px solid #ffbf0000;
                        cursor: pointer;
                        width: fit-content;
                        white-space: nowrap;
                        margin-bottom: 2%;
                    }

                    .open-dropdown-menu-bottom img{
                        padding: 0 3%;
                    }

                    .open-dropdown-menu-bottom .drop-down-item-img-marques{
                        width: 88px;
                    }

                    .open-dropdown-menu-bottom .filter-selected{
                        width: fit-content;
                        white-space: nowrap;
                        background-color: transparent;
                        border: 1px solid black;
                    }                                        


                    /* ------------------------------------------------ */
                    
                    .filter-list {
                        margin: 10% 0;
                        display: flex;
                        flex-direction: column;
                        justify-content: center;
                        position: relative;
                    }
                    .filter-item {
                        width: 90%;
                        height: 20px;
                        padding: 5% 0;
                        margin-left: 5%;
                        border-right: none;
                        border-bottom: 2px solid rgba(0, 0, 0, 0.23);
                        display: flex;
                        justify-content: space-between;
                        align-items: center;
                        cursor: pointer;
                    }
                    .filter-item p {
                        font-family: Averta;
                    font-size: 16px;
                    font-weight: normal;
                    font-style: normal;
                    font-stretch: normal;
                    line-height: 2.5;
                    letter-spacing: normal;
                    }
                    .filter-item img, .filter-last-item img {
                        margin-left: 5px;
                        width: 10px;
                    }
                    .active-filter-item {
                        width: 90%;
                        height: 20px;
                        padding: 5% 0;
                        margin-left: 5%;
                        border-right: none;
                        border-bottom: none;
                        display: flex;
                        justify-content: space-between;
                        align-items: center;
                        cursor: pointer;
                    }
                    .active-filter-item p {
                        font-size: 16px;
                        font-weight: normal;
                        font-style: normal;
                        font-stretch: normal;
                        line-height: 2.5;
                        letter-spacing: 1.3px;
                        color: var(--dark-blue-grey);
                    }
                    .active-filter-item img, .active-filter-last-item img {
                        margin-left: 5px;
                        width: 10px;
                        height: 5px;
                    }
                    /* -------------------------------------------- */
                    .dropdown-menu {
                        display: none;
                    }
                    .open-dropdown-menu {
                        display: block;
                    }
                    /* ------------------------------------------------ */
                        
                    .open-filter-container {
                        width: 100vw;
                        margin: 0 5%;
                    } 
                    .open-dropdown-menu {
                        display: flex;
                        align-items: center;
                        flex-flow: wrap;
                        width: 100vw;
                        height: 30vh;
                        overflow-x: scroll;
                        -webkit-overflow-scrolling: touch;
                    }
                    .open-dropdown-menu::-webkit-scrollbar{
                        width: 3px;
                        height: 8px;
                      }
                      .open-dropdown-menu::-webkit-scrollbar-thumb {
                        background:#e16c52; 
                    }
                    .open-dropdown-menu-categorie p{
                        white-space: nowrap;
                    }
                    .open-dropdown-menu-categorie {
                        height: 25vh;
                    }  
                    .open-dropdown-menu-categorie .dropdown-item {
                        margin: auto 6%;
                        padding: 6%;
                    } 
                    .dropdown-item {
                        padding: 1%;
                        margin:1%;
                        display: flex;
                        flex-direction: column;
                        align-items: center;
                        justify-content: center;
                        // border: 1px solid #ffbf0000;
                        width: 20%;
                        height: 43%;
                        text-align: center;
                    }
                    .dropdown-item p{
                        margin: 0;
                        font-size: 16px;
                        font-weight: normal;
                        font-style: normal;
                        font-stretch: normal;
                        line-height: 2.5;
                        letter-spacing: 1.3px;
                        color: #000000;
                    }
                    .active-dropdown-item{

                    }
                    .dropdown-item img {
                        margin-bottom: 5%;
                      }
                      
                      .dropdown-item .drop-down-item-img {
                        width: 60px;
                        height: 30px;
                      }

                      .dropdown-item .drop-down-item-img-tailles {
                        width: auto;
                        height: auto;
                      }
  
                      .open-dropdown-menu-marques .drop-down-item-img{
                        width: 88px;
                        height: auto;
                    }

                      .dropdown-item .drop-down-forme-img {
                        width: 60px;
                        height: 20px;
                      }
  
                      .dropdown-item .color-filter-image {
                        width: 20px;
                        height: 20px;
                      }
                    
                    /* -------------------------------------------- */
                    .filter-input {
                        display: none;
                    }
              
                    .filter-selected {
                        background-color: #DEDEDE;                      
                      }
                      }
                    `}
                    </style>


                </Layout>
            </React.Fragment>
        );
    }
}


export default connect(mapStateToProps)(PageLunettes);