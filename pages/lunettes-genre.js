import 'isomorphic-fetch'
import Link from "next/link"
import Prismic from 'prismic-javascript';
import Layout from "Components/Layout"
import React from "react";
import { connect } from "react-redux";
import { fetchProducts, filterProduct, filtertag, filteredProductArray, reset } from "../store/actions/lunettes";
import 'isomorphic-fetch'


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
            playEye: false,
            currentEye: ""
        }
        this.openType = this.openType.bind(this);
        this.handleFliter = this.handleFliter.bind(this);
    }

    playEye(e) {
        this.setState({ playEye: true })
        this.setState({ currentEye: e.target.id })
    }
    stopEye() {
        this.setState({ playEye: false })
        this.setState({ currentEye: "" })

    }

    componentDidMount() {
        this.props.dispatch(fetchProducts(this.props.type))
            .then(() => {
                this.handleFliter()
            })
    }

    static async getInitialProps({ req, res, query }) {
        const type = query.type;

        const request = await fetch(`${process.env.API_URL}/lunettes`)
        const jrequest = await request.json()
        const initialProducts = await jrequest.filter(oneProduct => {
            return oneProduct.Genre[0] == "Mixte" || oneProduct.Genre[0] == type;
        })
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
        this.props.dispatch(fetchProducts(this.props.type))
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

        if (Bleu || Vert || Jaune || Noir || Orange || Argentee || EcailleFoncee || Creme || Transparent || Marron || Rose || Rouge || Doree || EcailleClaire) {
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
        const { Pantos, Rectangle, Carree, Ronde, Papillon, Ovale } = this.props;
        const { AnneEtValentin, Blake, Dabrach, Gaston, Lgr, Mykita, OliverPeoples, Theo, Ww } = this.props;
        const { Xsmall, Small, Medium, Large } = this.props;
        const { products } = this.state;

        const productList = products.map((oneProduct) => {
            return (
                <li ref={this.setRef} id={oneProduct._id}>
                    <Link prefetch href={`/lunettes-details?product_id=${oneProduct._id}`} key={oneProduct._id} >
                        <div className="product-list-item"
                            id={oneProduct._id}
                        >
                            <div className="product-list-item-image">
                                <img src={oneProduct.Photo ? oneProduct.Photo[0].url : ""} alt={oneProduct.Photo.Reference} />
                            </div>

                            {/* <h2>{oneProduct.Reference}</h2>
                            <h3>{oneProduct.Marque}</h3> */}
                            <p className="couleur-tag" >Couleurs disponibles en magasin :</p>
                            <div className="couleur-container">
                                {oneProduct.Couleur.map(oneColor => {
                                    return (
                                        <img src={`./static/images/AssetsFiltre/Couleur/${oneColor}.svg`} alt={oneColor} />
                                    )
                                })}
                            </div>
                        </div>

                    </Link>
                    {/* <div
                        className="snipcart-add-item product__button snip-prod"
                        data-item-id={oneProduct._id}
                        data-item-name={oneProduct.Reference}
                        data-item-price="2"
                        data-item-url={`/lunettes-genre?type=${this.props.type}`}
                        data-item-image={oneProduct.Photo[0].url}
                    >
                        <img style={{ width: "40px", height: "40px", marginTop: "20px" }} src="/static/images/shopping-cart.svg" alt="shopping cart" />
                    </div> */}
                </li>
            )

        });



        // ------------------------------------------------------------------------------------------------------------------
        // ------------------------------------------------------------------------------------------------------------------
        // ------------------------------------------------------------------------------------------------------------------
        // ------------------------------------------------------------------------------------------------------------------
        const Categorie = [
            { name: Optique, label: "Optique", shownlabel: "Lunettes de vue" },
            { name: Solaire, label: "Solaire", shownlabel: "Lunettes de soleil" },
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
                    <img className="drop-down-item-img"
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
                    className={`dropdown-item-bottom ${this.filterClass(oneItem.name)}`}>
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
            { name: Creme, label: "Creme", shownlabel: "Creme" },
            { name: Transparent, label: "Transparent", shownlabel: "Transparent" },
            { name: Marron, label: "Marron", shownlabel: "Marron" },
            { name: Rose, label: "Rose", shownlabel: "Rose" },
            { name: Rouge, label: "Rouge", shownlabel: "Rouge" },
            { name: Doree, label: "Doree", shownlabel: "Doree" },
            { name: EcailleClaire, label: "EcailleClaire", shownlabel: "Ecaille claire" },
        ];

        const ColorsItems = Colors.map((oneItem) => {
            return (
                <label key={oneItem.label} className={`dropdown-item ${this.filterClass(oneItem.name)}`}>
                    <img className="drop-down-item-img color-filter-image"
                        src={`./static/images/AssetsFiltre/Couleur/${oneItem.label}.svg`}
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
                        src={`./static/images/AssetsFiltre/Couleur/${oneItem.label}.svg`}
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
                    bannerSub={this.props.type === "Homme" ? Section1Data[0].banner_subtitle[0].text : this.props.type === "Femme" ? Section1Data[1].banner_subtitle[0].text : Section1Data[2].banner_subtitle[0].text}
                    bannerTitle={this.props.type === "Homme" ? Section1Data[0].banner_title[0].text : this.props.type === "Femme" ? Section1Data[1].banner_title[0].text : Section1Data[2].banner_title[0].text}
                    bannerImage={this.props.type === "Homme" ? Section1Data[0].layout_banner : this.props.type === "Femme" ? Section1Data[1].layout_banner : Section1Data[2].layout_banner}
                    bannerImageLeft={this.props.type === "Homme" ? Section1Data[0].layout_banner_left : this.props.type === "Femme" ? Section1Data[1].layout_banner_left : Section1Data[2].layout_banner_left}
                    titleBorder={this.props.type === "Homme" ? Section1Data[0].layout_title_border.url : this.props.type === "Femme" ? Section1Data[1].layout_title_border.url : Section1Data[2].layout_title_border.url}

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


                        <div className="filter-list">

                            <div className="dropdown">
                                <div className={this.state.openFilter === "openCategorie" ? "active-filter-item" : "filter-item"}   >
                                    <p id="openCategorie" onClick={this.openType} >Catégorie</p>
                                    {this.state.openFilter === "openCategorie" ?
                                        <img src="/static/images/triangle.svg" alt="filter jaune arrow" id="openCategorie" onClick={this.openType} /> :
                                        <img src="/static/images/filter-arrow.svg" alt="filter arrow" id="openCategorie" onClick={this.openType} />}

                                </div>
                            </div>

                            <div className="dropdown">
                                <div className={this.state.openFilter === "openStyle" ? "active-filter-item" : "filter-item"}   >
                                    <p id="openStyle" onClick={this.openType} >Style</p>
                                    {this.state.openFilter === "openStyle" ?
                                        <img src="/static/images/triangle.svg" alt="filter jaune arrow" id="openStyle" onClick={this.openType} /> :
                                        <img src="/static/images/filter-arrow.svg" alt="filter arrow" id="openStyle" onClick={this.openType} />}
                                </div>
                            </div>

                            <div className="dropdown">
                                <div className={this.state.openFilter === "openMarque" ? "active-filter-item" : "filter-item"}   >
                                    <p id="openMarque" onClick={this.openType} >Marque</p>
                                    {this.state.openFilter === "openMarque" ?
                                        <img src="/static/images/triangle.svg" alt="filter jaune arrow" id="openMarque" onClick={this.openType} /> :
                                        <img src="/static/images/filter-arrow.svg" alt="filter arrow" id="openMarque" onClick={this.openType} />}
                                </div>
                            </div>

                            <div className="dropdown">
                                <div className={this.state.openFilter === "openForme" ? "active-filter-item" : "filter-item"}   >
                                    <p id="openForme" onClick={this.openType} >Forme</p>
                                    {this.state.openFilter === "openForme" ?
                                        <img src="/static/images/triangle.svg" alt="filter jaune arrow" id="openForme" onClick={this.openType} /> :
                                        <img src="/static/images/filter-arrow.svg" alt="filter arrow" id="openForme" onClick={this.openType} />}
                                </div>
                            </div>

                            <div className="dropdown">
                                <div className={this.state.openFilter === "openCouleur" ? "active-filter-item" : "filter-item"}   >
                                    <p id="openCouleur" onClick={this.openType} >Couleur</p>
                                    {this.state.openFilter === "openCouleur" ?
                                        <img src="/static/images/triangle.svg" alt="filter jaune arrow" id="openCouleur" onClick={this.openType} /> :
                                        <img src="/static/images/filter-arrow.svg" alt="filter arrow" id="openCouleur" onClick={this.openType} />}
                                </div>
                            </div>

                            <div className="dropdown">
                                <div className={this.state.openFilter === "openMaterial" ? "active-filter-item " : "filter-item"}   >
                                    <p id="openMaterial" onClick={this.openType} >Matériau</p>
                                    {this.state.openFilter === "openMaterial" ?
                                        <img src="/static/images/triangle.svg" alt="filter jaune arrow" id="openMaterial" onClick={this.openType} /> :
                                        <img src="/static/images/filter-arrow.svg" alt="filter arrow" id="openMaterial" onClick={this.openType} />}
                                </div>
                            </div>


                            <div className="dropdown">
                                <div className={this.state.openFilter === "openTaille" ? "active-filter-item  active-filter-last-item " : "filter-item  filter-last-item"}   >
                                    <p id="openTaille" onClick={this.openType} >Taille</p>
                                    {this.state.openFilter === "openTaille" ?
                                        <img src="/static/images/triangle.svg" alt="filter jaune arrow" id="openTaille" onClick={this.openType} /> :
                                        <img src="/static/images/filter-arrow.svg" alt="filter arrow" id="openTaille" onClick={this.openType} />}
                                </div>
                            </div>

                        </div>

                        {/* ----------------------------------------------------------------------------------------- */}
                        {/* ----------------------------------------------------------------------------------------- */}
                        {/* ----------------------------------------------------------------------------------------- */}
                        {/* ----------------------------------------------------------------------------------------- */}
                        {/* ----------------------------------------------------------------------------------------- */}
                        {/* ----------------------------------------------------------------------------------------- */}

                        <div className="open-filter-container" >


                            <div className={this.state.openFilter === "openCategorie" ? "open-dropdown-menu" : "dropdown-menu"} >
                                {CategorieItems}
                            </div>

                            <div className={this.state.openFilter === "openStyle" ? "open-dropdown-menu" : "dropdown-menu"} >
                                {StylesItems}
                            </div>


                            <div className={this.state.openFilter === "openMarque" ? "open-dropdown-menu open-dropdown-menu-marques" : "dropdown-menu"} >
                                {MarquesItems}
                            </div>

                            <div className={this.state.openFilter === "openForme" ? "open-dropdown-menu" : "dropdown-menu"} >
                                {FormeItems}
                            </div>

                            <div className={this.state.openFilter === "openCouleur" ? "open-dropdown-menu open-dropdown-menu-colors" : "dropdown-menu"} >
                                {ColorsItems}
                            </div>

                            <div className={this.state.openFilter === "openMaterial" ? "open-dropdown-menu" : "dropdown-menu"} >
                                {MaterialItems}
                            </div>

                            <div className={this.state.openFilter === "openTaille" ? "open-dropdown-menu" : "dropdown-menu"} >
                                {TailleItems}
                            </div>



                        </div>


                        {/* ------------------------------open-dropdown-menu-bottom---------------------------------- */}
                        {/* ----------------------------------------------------------------------------------------- */}
                        {/* ----------------------------------------------------------------------------------------- */}


                        <div className="open-filter-container" >
                            <div className="open-dropdown-menu open-dropdown-menu-bottom" >
                                {CategorieItemsBottom}
                                {StylesItemsBottom}
                                {MarquesItemsBottom}
                                {FormeItemsBottom}
                                {ColorsItemsBottom}
                                {MaterialItemsBottom}
                                {TailleItemsBottom}
                                <p style={{
                                    display: this.props.filteredProductArray.length === this.props.products.length ? 'none' : 'block',
                                    marginBottom: "3.5%",
                                    cursor: "pointer",
                                    color: "var(--dark-grey)"
                                }} onClick={() => {
                                    this.props.dispatch(reset());
                                    this.resetItems();
                                }}>
                                    Réinitialiser tous les filtres</p>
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
                        {
                            `
                            /* ------------------------------------------------ */
                            /* ------------------------------------------------ */
                            /* ------------------------------------------------ */
                            /* ---------------Products------------------------- */
                            
                            .product-list {
                              width: 80vw;
                              margin: 5% 10vw;
                              display: flex;
                              flex-wrap: wrap;
                              justify-content: space-around;
                              padding: 0;
                              list-style-type: none;
                            }
                            
                            .product-list li{
                            width: 45%;
                            position: relative;
                            }
                            
                            .product-list-item {
                              box-sizing: border-box;
                              margin-bottom: 15%;
                              display: flex;
                              flex-direction: column;
                            //   justify-content: center;
                              align-items: center;
                              border: 2px solid transparent;
                              cursor: pointer;
                              position: relative;
                            }

                            .product-list-item-image {
                                width: 100%;
                                position: relative;
                                height: 230px;
                                background-color: #f2f2ed;
                                border: 2px solid transparent;

                            }

                            .product-list-item-image:hover {
                                border: 2px solid #143931;
                            }

                            .product-list-item-image img{
                                position: absolute;
                                top: -50%;  
                                width: 100%;                              
                            }
                            @media (max-width: 1440px){
                                .product-list-item-image img{
                                    top: -25%;  
                                }
                            }

                            .product-list-item .couleur-container{
                                width: 80%;
                                display: flex;
                                justify-content: center;
                            }

                            .couleur-tag{
                                font-size: 17px;
                                font-weight: normal;
                                font-stretch: normal;
                                font-style: normal;
                                line-height: 1.06;
                                letter-spacing: normal;
                                color: var(--dark-grey);                                
                            }

                            // .product-list li:hover .couleur-container{
                            //     opacity: 1;
                            // }

                            .product-list-item .couleur-container img{
                                width: 18px;
                                height: 18px;
                                margin: 0 12.5px;
                            }

                            .product-list li .snip-prod{
                                // opacity: 0;
                                position: absolute;
                                top: 10px;
                                right: 10px;
                                cursor: pointer;
                                transition: transform 0.5s ease;
                            }
                            
                            .product-list-item h2 {
                              margin-top: -25%;
                              font-family: Averta;
                              font-size: 20px;
                              font-weight: normal;
                              font-style: normal;
                              font-stretch: normal;
                              line-height: 2;
                              letter-spacing: normal;
                              text-align: center;
                              color: var(--dark-grey);
                              opacity: 0;
                              position: relative;
                            }
                            .product-list-item h3 {
                                margin-top: 0%;
                                font-family: GTSectraDisplayTrial;
                                font-size: 20px;
                                font-weight: bold;
                                font-style: normal;
                                font-stretch: normal;
                                line-height: normal;
                                letter-spacing: 6.3px;
                                text-align: center;
                                color: var(--pastel-red);
                                text-transform: uppercase;
                                opacity: 0;
                                position: relative;
                              }
                                                                                   
                                                      
                            
                            .product-list li:hover h2, .product-list li:hover h3 {
                              opacity: 1;
                            }                                                         

                            .product-list li:hover .snip-prod{
                                opacity: 1;
                            }

                            .product-list li .snip-prod:hover {
                                transform: scale(1.2);
                            }

                            // .product-list li:hover .product-list-item {
                            //     background-color: #f2f2ed;
                            // }
                                                       
                            .no-result {
                              margin: 100px 0;
                              display: flex;
                              justify-content: center;
                              font-size: 25px;
                            }
                                   
                    /* ------------------------------------------------ */
                    /* ------------------------------------------------ */
                    /* ------------------------------------------------ */
                    /* ------------------------------------------------ */
                    /* ------------------------------------------------ */
                    /* -------------------- Filter ------------------------ */

                    .filter-list {
                      margin: 5% 0 2% 0;
                      display: flex;
                      justify-content: center;
                      position: relative;
                    }

                    .filter-item {
                      height: 20px;
                      padding-right: 40px;
                      margin-left: 40px;
                      border-right: solid 2px var(--mango);
                      display: flex;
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
                    text-align: center;
                    color: var(--dark-grey);
                    }

                    .filter-last-item {
                      border: none;
                    }

                    .filter-item img, .filter-last-item img {
                      margin-left: 5px;
                      width: 10px;
                    }

                    .active-filter-item {
                      height: 20px;
                      padding-right: 40px;
                      margin-left: 40px;
                      border-right: solid 2px var(--mango);
                      display: flex;
                      align-items: center;
                      cursor: pointer;
                    }

                    .active-filter-item p {
                        font-family: Averta;
                        font-size: 16px;
                        font-weight: normal;
                        font-style: normal;
                        font-stretch: normal;
                        line-height: 2.5;
                        letter-spacing: normal;
                        text-align: center;
                        color: var(--mango);
                    }

                    .active-filter-item img {
                      fill: white;
                      margin-left: 5px;
                      width: 10px;
                    }

                    .active-filter-last-item {
                      border: none;
                    }

                    /* -------------------------------------------- */

                    .dropdown-menu {
                      display: none;
                    }

                    .open-dropdown-menu {
                      display: flex;
                    }

                    /* --------------------------------------------- */


                    .open-dropdown-menu-bottom {
                        display: flex;
                        margin-top: 3%;
                      }

                    .dropdown-item-bottom {
                        padding: 0% 2%;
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
                    .dropdown-item-bottom p{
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

                    .open-dropdown-menu-bottom .drop-down-item-img-marques{
                        width: 80px;
                        height: 72px;
                    }

                    .open-dropdown-menu-bottom img{
                        padding: 0 5%;
                    }

                    .open-dropdown-menu-bottom .filter-selected{
                        width: fit-content;
                        white-space: nowrap;
                        background-color: transparent;
                        border: 1px solid black;
                    }                                        

                    .open-dropdown-menu-bottom .filter-selected:hover{
                        border: 1px solid black;
                    }

                    /* ------------------------------------------------ */

                     
                    .open-filter-container {
                      width: 80vw;
                      margin: 0 10%;
                    } 

                    
                    .open-dropdown-menu {
                      display: flex;
                      justify-content: center;
                      align-items: center;
                      flex-flow: wrap;
                    }

                    .open-dropdown-menu-style {
                      flex-flow: nowrap;
                    }

                    .dropdown-item {
                      padding: 1%;
                      margin-bottom: 1%;
                      margin-right: 35px;
                      display: flex;
                      flex-direction: column;
                      align-items: center;
                      justify-content: flex-start;
                      border: 1px solid #ffbf0000;
                    }
                    

                    .dropdown-item .filter-input {
                      font-size: 20px;
                      font-weight: normal;
                      font-style: normal;
                      font-stretch: normal;
                      line-height: normal;
                      letter-spacing: 0.4px;
                      text-align: center;
                      color: #333333;
                    }

                    .dropdown-item p{
                        margin: 0;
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

                    .dropdown-item:hover {
                      cursor: pointer;
                      border: 1px solid var(--mango);
                    }

                    .dropdown-item img {
                      margin-bottom: 5%;
                    }

                    .dropdown-item .drop-down-item-img {
                      width: 60px;
                      height: 30px;
                      margin-bottom: 15px;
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
                      background-color: #f2f2ed;                      
                    }

                    .filter-selected:hover {
                        border: 1px solid transparent;
                    }
                        `
                        }
                    </style>

                </Layout>
            </React.Fragment >
        );
    }
}


export default connect(mapStateToProps)(PageLunettes);