module.exports =
/******/ (function(modules) { // webpackBootstrap
/******/ 	// The module cache
/******/ 	var installedModules = require('../../../ssr-module-cache.js');
/******/
/******/ 	// object to store loaded chunks
/******/ 	// "0" means "already loaded"
/******/ 	var installedChunks = {
/******/ 		"d0a3": 0
/******/ 	};
/******/
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/
/******/ 		// Check if module is in cache
/******/ 		if(installedModules[moduleId]) {
/******/ 			return installedModules[moduleId].exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = installedModules[moduleId] = {
/******/ 			i: moduleId,
/******/ 			l: false,
/******/ 			exports: {}
/******/ 		};
/******/
/******/ 		// Execute the module function
/******/ 		var threw = true;
/******/ 		try {
/******/ 			modules[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/ 			threw = false;
/******/ 		} finally {
/******/ 			if(threw) delete installedModules[moduleId];
/******/ 		}
/******/
/******/ 		// Flag the module as loaded
/******/ 		module.l = true;
/******/
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/
/******/
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = modules;
/******/
/******/ 	// expose the module cache
/******/ 	__webpack_require__.c = installedModules;
/******/
/******/ 	// define getter function for harmony exports
/******/ 	__webpack_require__.d = function(exports, name, getter) {
/******/ 		if(!__webpack_require__.o(exports, name)) {
/******/ 			Object.defineProperty(exports, name, { enumerable: true, get: getter });
/******/ 		}
/******/ 	};
/******/
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = function(exports) {
/******/ 		if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 			Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 		}
/******/ 		Object.defineProperty(exports, '__esModule', { value: true });
/******/ 	};
/******/
/******/ 	// create a fake namespace object
/******/ 	// mode & 1: value is a module id, require it
/******/ 	// mode & 2: merge all properties of value into the ns
/******/ 	// mode & 4: return value when already ns object
/******/ 	// mode & 8|1: behave like require
/******/ 	__webpack_require__.t = function(value, mode) {
/******/ 		if(mode & 1) value = __webpack_require__(value);
/******/ 		if(mode & 8) return value;
/******/ 		if((mode & 4) && typeof value === 'object' && value && value.__esModule) return value;
/******/ 		var ns = Object.create(null);
/******/ 		__webpack_require__.r(ns);
/******/ 		Object.defineProperty(ns, 'default', { enumerable: true, value: value });
/******/ 		if(mode & 2 && typeof value != 'string') for(var key in value) __webpack_require__.d(ns, key, function(key) { return value[key]; }.bind(null, key));
/******/ 		return ns;
/******/ 	};
/******/
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = function(module) {
/******/ 		var getter = module && module.__esModule ?
/******/ 			function getDefault() { return module['default']; } :
/******/ 			function getModuleExports() { return module; };
/******/ 		__webpack_require__.d(getter, 'a', getter);
/******/ 		return getter;
/******/ 	};
/******/
/******/ 	// Object.prototype.hasOwnProperty.call
/******/ 	__webpack_require__.o = function(object, property) { return Object.prototype.hasOwnProperty.call(object, property); };
/******/
/******/ 	// __webpack_public_path__
/******/ 	__webpack_require__.p = "";
/******/
/******/ 	// uncaught error handler for webpack runtime
/******/ 	__webpack_require__.oe = function(err) {
/******/ 		process.nextTick(function() {
/******/ 			throw err; // catch this error by using import().catch()
/******/ 		});
/******/ 	};
/******/
/******/
/******/ 	// Load entry module and return exports
/******/ 	return __webpack_require__(__webpack_require__.s = 7);
/******/ })
/************************************************************************/
/******/ ({

/***/ "/+P4":
/***/ (function(module, exports, __webpack_require__) {

var _Object$getPrototypeOf = __webpack_require__("Bhuq");

var _Object$setPrototypeOf = __webpack_require__("TRZx");

function _getPrototypeOf(o) {
  module.exports = _getPrototypeOf = _Object$setPrototypeOf ? _Object$getPrototypeOf : function _getPrototypeOf(o) {
    return o.__proto__ || _Object$getPrototypeOf(o);
  };
  return _getPrototypeOf(o);
}

module.exports = _getPrototypeOf;

/***/ }),

/***/ "/+oN":
/***/ (function(module, exports) {

module.exports = require("core-js/library/fn/object/get-prototype-of");

/***/ }),

/***/ "/HRN":
/***/ (function(module, exports) {

function _classCallCheck(instance, Constructor) {
  if (!(instance instanceof Constructor)) {
    throw new TypeError("Cannot call a class as a function");
  }
}

module.exports = _classCallCheck;

/***/ }),

/***/ "/T1H":
/***/ (function(module, exports) {

module.exports = require("next/dynamic");

/***/ }),

/***/ "0iUn":
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return _classCallCheck; });
function _classCallCheck(instance, Constructor) {
  if (!(instance instanceof Constructor)) {
    throw new TypeError("Cannot call a class as a function");
  }
}

/***/ }),

/***/ "1M0C":
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__("pbKT");
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__("0iUn");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__("sLSF");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__("MI3g");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__("a7VT");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__("Tit0");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__("cDcd");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var react_google_tag_manager__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__("xTtK");
/* harmony import */ var react_google_tag_manager__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(react_google_tag_manager__WEBPACK_IMPORTED_MODULE_7__);






function _callSuper(t, o, e) { return o = Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_4__[/* default */ "a"])(o), Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_3__[/* default */ "a"])(t, _isNativeReflectConstruct() ? _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(o, e || [], Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_4__[/* default */ "a"])(t).constructor) : o.apply(t, e)); }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }


var GoogleTagManager = /*#__PURE__*/function (_React$Component) {
  function GoogleTagManager() {
    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_1__[/* default */ "a"])(this, GoogleTagManager);
    return _callSuper(this, GoogleTagManager, arguments);
  }
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_5__[/* default */ "a"])(GoogleTagManager, _React$Component);
  return Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_2__[/* default */ "a"])(GoogleTagManager, [{
    key: "componentDidMount",
    value: function componentDidMount() {
      var dataLayerName = this.props.dataLayerName || 'dataLayer';
      var scriptId = this.props.scriptId || 'react-google-tag-manager-gtm';
      if (!window[dataLayerName]) {
        var gtmScriptNode = document.getElementById(scriptId);
        eval(gtmScriptNode.textContent);
      }
    }
  }, {
    key: "render",
    value: function render() {
      var gtm = react_google_tag_manager__WEBPACK_IMPORTED_MODULE_7___default()({
        id: this.props.gtmId,
        dataLayerName: this.props.dataLayerName || 'dataLayer',
        additionalEvents: this.props.additionalEvents || {},
        previewVariables: this.props.previewVariables || false
      });
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_6___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6___default.a.createElement("div", null, gtm.noScriptAsReact()), gtm.scriptAsReact());
    }
  }]);
}(react__WEBPACK_IMPORTED_MODULE_6___default.a.Component); // GoogleTagManager.propTypes = {
//     gtmId: React.PropTypes.string.isRequired,
//     dataLayerName: React.PropTypes.string,
//     additionalEvents: React.PropTypes.object,
//     previewVariables: React.PropTypes.string,
//     scriptId: React.PropTypes.string
// };
/* harmony default export */ __webpack_exports__["a"] = (GoogleTagManager);

/***/ }),

/***/ "2Eek":
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__("ltjX");

/***/ }),

/***/ "2QFg":
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";

// EXTERNAL MODULE: ./node_modules/@babel/runtime-corejs2/core-js/reflect/construct.js
var construct = __webpack_require__("pbKT");
var construct_default = /*#__PURE__*/__webpack_require__.n(construct);

// EXTERNAL MODULE: ./node_modules/@babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral.js
var taggedTemplateLiteral = __webpack_require__("rt45");

// EXTERNAL MODULE: ./node_modules/@babel/runtime-corejs2/helpers/esm/classCallCheck.js
var classCallCheck = __webpack_require__("0iUn");

// EXTERNAL MODULE: ./node_modules/@babel/runtime-corejs2/helpers/esm/createClass.js
var createClass = __webpack_require__("sLSF");

// EXTERNAL MODULE: ./node_modules/@babel/runtime-corejs2/helpers/esm/possibleConstructorReturn.js + 1 modules
var possibleConstructorReturn = __webpack_require__("MI3g");

// EXTERNAL MODULE: ./node_modules/@babel/runtime-corejs2/helpers/esm/getPrototypeOf.js
var getPrototypeOf = __webpack_require__("a7VT");

// EXTERNAL MODULE: ./node_modules/@babel/runtime-corejs2/helpers/esm/inherits.js + 1 modules
var inherits = __webpack_require__("Tit0");

// EXTERNAL MODULE: ./node_modules/@babel/runtime-corejs2/helpers/esm/defineProperty.js
var defineProperty = __webpack_require__("vYYK");

// EXTERNAL MODULE: external "react"
var external_react_ = __webpack_require__("cDcd");
var external_react_default = /*#__PURE__*/__webpack_require__.n(external_react_);

// EXTERNAL MODULE: external "styled-components"
var external_styled_components_ = __webpack_require__("Dtiu");
var external_styled_components_default = /*#__PURE__*/__webpack_require__.n(external_styled_components_);

// EXTERNAL MODULE: ./node_modules/next/link.js
var next_link = __webpack_require__("YFqc");
var link_default = /*#__PURE__*/__webpack_require__.n(next_link);

// CONCATENATED MODULE: ./components/BottomTextSlider/Slide.js







var _templateObject, _templateObject2, _templateObject3, _templateObject4;
function _callSuper(t, o, e) { return o = Object(getPrototypeOf["a" /* default */])(o), Object(possibleConstructorReturn["a" /* default */])(t, _isNativeReflectConstruct() ? construct_default()(o, e || [], Object(getPrototypeOf["a" /* default */])(t).constructor) : o.apply(t, e)); }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(construct_default()(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }



var Slide_ImageSlide = /*#__PURE__*/function (_Component) {
  function ImageSlide(props) {
    var _this;
    Object(classCallCheck["a" /* default */])(this, ImageSlide);
    _this = _callSuper(this, ImageSlide, [props]);
    _this.state = {
      displayMobile: false
    };
    return _this;
  }
  Object(inherits["a" /* default */])(ImageSlide, _Component);
  return Object(createClass["a" /* default */])(ImageSlide, [{
    key: "componentDidMount",
    value: function componentDidMount() {
      window.addEventListener("resize", this.resize.bind(this));
      this.resize();
    }
  }, {
    key: "resize",
    value: function resize() {
      this.setState({
        displayMobile: window.innerWidth <= 760
      });
    }
  }, {
    key: "render",
    value: function render() {
      return /*#__PURE__*/external_react_default.a.createElement(external_react_default.a.Fragment, null, /*#__PURE__*/external_react_default.a.createElement("div", {
        className: "bottom-text-slide"
      }, /*#__PURE__*/external_react_default.a.createElement("img", {
        style: {
          display: 'block',
          width: '100%',
          height: '100%'
        },
        src: this.state.displayMobile ? this.props.content.image_mobile : this.props.content.image,
        alt: this.props.content.image_alt
      }), /*#__PURE__*/external_react_default.a.createElement(SlideOverlay, null, /*#__PURE__*/external_react_default.a.createElement(Title, null, this.props.content.title), /*#__PURE__*/external_react_default.a.createElement(Paragraph, null, this.props.content.description), this.props.content.button && /*#__PURE__*/external_react_default.a.createElement(link_default.a, {
        href: this.props.content.button_href
      }, /*#__PURE__*/external_react_default.a.createElement("a", {
        style: {
          marginTop: "30px"
        },
        className: "btn"
      }, this.props.content.button)))));
    }
  }]);
}(external_react_["Component"]);
/* harmony default export */ var Slide = (Slide_ImageSlide);
var SlideOverlay = external_styled_components_default.a.div(_templateObject || (_templateObject = Object(taggedTemplateLiteral["a" /* default */])(["\nwidth: 60%;\nmargin: auto 15%;\npadding: 5%;\nposition: absolute;\nleft: 0;\nright: 0;\nbottom: -20%;\ndisplay: flex;\nflex-direction: column;\nalign-items: center;\nbackground-color: white;\n@media (max-width: 768px){\nposition: relative;\nwidth: 90%;\nmargin: 5%;\npadding: 0;\npadding-bottom: 10%;\nmargin-top: -10%;\nheight: 400px;\n}\n"])));
var Title = external_styled_components_default.a.h2(_templateObject2 || (_templateObject2 = Object(taggedTemplateLiteral["a" /* default */])(["\nmargin: 0;\nfont-family: GTSectraDisplayTrial-Super;\nfont-size: 43px;\nfont-weight: normal;\nfont-style: normal;\nfont-stretch: normal;\nline-height: 1.33;\nletter-spacing: normal;\ntext-align: center;\ncolor: var(--mango);\n@media (max-width: 768px){\nwidth: 100%;\npadding: 0;\nwhite-space: pre-wrap;\nmargin-top: 30px;\n}\n"])));
var Paragraph = external_styled_components_default.a.p(_templateObject3 || (_templateObject3 = Object(taggedTemplateLiteral["a" /* default */])(["\nwidth: 50%;\nfont-family: Averta;\nfont-size: 17px;\nfont-weight: normal;\nfont-style: normal;\nfont-stretch: normal;\nline-height: 1.29;\nletter-spacing: normal;\ntext-align: center;\ncolor: var(--dark-grey);\nwhite-space: pre-wrap;\n@media (max-width: 768px){\nwidth: 90%;\nmargin: 5%;\npadding: 0;\n}\n"])));
var DecorationImage = external_styled_components_default.a.img(_templateObject4 || (_templateObject4 = Object(taggedTemplateLiteral["a" /* default */])(["\nposition: absolute;\nbottom: -23px;\n"])));
// CONCATENATED MODULE: ./components/BottomTextSlider/Dots.js







var Dots_templateObject, Dots_templateObject2, Dots_templateObject3, Dots_templateObject4, _templateObject5;
function Dots_callSuper(t, o, e) { return o = Object(getPrototypeOf["a" /* default */])(o), Object(possibleConstructorReturn["a" /* default */])(t, Dots_isNativeReflectConstruct() ? construct_default()(o, e || [], Object(getPrototypeOf["a" /* default */])(t).constructor) : o.apply(t, e)); }
function Dots_isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(construct_default()(Boolean, [], function () {})); } catch (t) {} return (Dots_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }


var Dots_ImageDots = /*#__PURE__*/function (_Component) {
  function ImageDots(props) {
    var _this;
    Object(classCallCheck["a" /* default */])(this, ImageDots);
    _this = Dots_callSuper(this, ImageDots, [props]);
    _this.state = {};
    return _this;
  }
  Object(inherits["a" /* default */])(ImageDots, _Component);
  return Object(createClass["a" /* default */])(ImageDots, [{
    key: "render",
    value: function render() {
      var _this2 = this;
      var Positions = this.props.elements.map(function (el, index) {
        return /*#__PURE__*/external_react_default.a.createElement(Position, {
          length: _this2.props.length,
          color: _this2.props.currentIndex == index ? 'white' : 'grey'
        });
      });
      return /*#__PURE__*/external_react_default.a.createElement("div", {
        className: "bottom-text-dots-container"
      }, /*#__PURE__*/external_react_default.a.createElement(TextNextDot, {
        onClick: this.props.goToNext
      }, /*#__PURE__*/external_react_default.a.createElement("img", {
        src: "/static/images/HomePage/Section5/icon_white_rightarrow.svg",
        alt: "right arrow"
      })), /*#__PURE__*/external_react_default.a.createElement(TextPreviousDot, {
        onClick: this.props.goToPrevious
      }, /*#__PURE__*/external_react_default.a.createElement("img", {
        src: "/static/images/HomePage/Section5/icon_white_leftarrow.svg",
        alt: "left arrow"
      })), /*#__PURE__*/external_react_default.a.createElement(SlidePositionContainer, null, Positions));
    }
  }]);
}(external_react_["Component"]);
/* harmony default export */ var Dots = (Dots_ImageDots);
var TextDotsContainer = external_styled_components_default.a.div(Dots_templateObject || (Dots_templateObject = Object(taggedTemplateLiteral["a" /* default */])(["                       \n"])));
var TextNextDot = external_styled_components_default.a.div(Dots_templateObject2 || (Dots_templateObject2 = Object(taggedTemplateLiteral["a" /* default */])(["\n  position: absolute;\n  bottom: 50%;\n  right: 4.5%;\n  cursor: pointer;\n  stroke: black;\n  @media (max-width: 768px){\n  bottom: 600px;\n  right: 5%;\n}\n"])));
var TextPreviousDot = external_styled_components_default.a.div(Dots_templateObject3 || (Dots_templateObject3 = Object(taggedTemplateLiteral["a" /* default */])(["\n  position: absolute;\n  bottom: 50%;\n  left: 4.5%;\n  stroke: red;\n  cursor: pointer;\n  @media (max-width: 768px){\n  bottom: 600px;\n  left: 5%;\n}\n  "])));
var SlidePositionContainer = external_styled_components_default.a.div(Dots_templateObject4 || (Dots_templateObject4 = Object(taggedTemplateLiteral["a" /* default */])(["\nposition: absolute;\nbottom: 25%;\nwidth: 70%;\nmargin-left: auto;\nmargin-right: auto;\nleft: 0;\nright: 0;\ndisplay: flex;\njustify-content: space-between;\n@media (max-width: 768px){\nwidth: 90%;\nbottom: 470px;\n}\n/* @media (max-width: 414px){\nbottom: 52%;\n}\n@media (max-width: 375px){\nbottom: 53%;\n}\n@media (max-width: 360px){\nbottom: 54%;\n}\n@media (max-width: 325px){\nbottom: 58%;\n} */\n"])));
var Position = external_styled_components_default.a.div(_templateObject5 || (_templateObject5 = Object(taggedTemplateLiteral["a" /* default */])(["\nwidth: ", " ;\nheight: 2px;\nbackground-color: ", ";\n@media (max-width: 768px){\n  width: ", " ;\n}\n"])), function (props) {
  return "calc(100% / (".concat(props.length, " + 1))");
}, function (props) {
  return props.color;
}, function (props) {
  return "calc(90% / (".concat(props.length, " + 1))");
});
// CONCATENATED MODULE: ./components/BottomTextSlider/Slider.js
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return Slider_Slider; });








var Slider_templateObject, Slider_templateObject2;
function Slider_callSuper(t, o, e) { return o = Object(getPrototypeOf["a" /* default */])(o), Object(possibleConstructorReturn["a" /* default */])(t, Slider_isNativeReflectConstruct() ? construct_default()(o, e || [], Object(getPrototypeOf["a" /* default */])(t).constructor) : o.apply(t, e)); }
function Slider_isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(construct_default()(Boolean, [], function () {})); } catch (t) {} return (Slider_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }




var Slider_Slider = /*#__PURE__*/function (_Component) {
  function Slider(props) {
    var _this;
    Object(classCallCheck["a" /* default */])(this, Slider);
    _this = Slider_callSuper(this, Slider, [props]);
    Object(defineProperty["a" /* default */])(_this, "goToPrevious", function () {
      if (_this.state.currentIndex === 0) return;
      _this.setState(function (prevState) {
        return {
          currentIndex: prevState.currentIndex - 1,
          translateValue: prevState.translateValue + _this.slideWidth()
        };
      });
    });
    Object(defineProperty["a" /* default */])(_this, "goToNext", function () {
      if (_this.state.currentIndex === _this.state.content.length - 1) {
        return _this.setState({
          currentIndex: 0,
          translateValue: 0
        });
      }

      // This will not run if we met the if condition above
      _this.setState(function (prevState) {
        return {
          currentIndex: prevState.currentIndex + 1,
          translateValue: prevState.translateValue - _this.slideWidth()
        };
      });
    });
    Object(defineProperty["a" /* default */])(_this, "slideWidth", function () {
      return document.querySelector('.bottom-text-slide').clientWidth;
    });
    _this.state = {
      displayMobile: false,
      content: [],
      translateValue: 0,
      currentIndex: 0,
      doc: []
    };
    return _this;
  }
  Object(inherits["a" /* default */])(Slider, _Component);
  return Object(createClass["a" /* default */])(Slider, [{
    key: "resize",
    value: function resize() {
      this.setState({
        displayMobile: window.innerWidth <= 760
      });
    }
  }, {
    key: "componentDidMount",
    value: function componentDidMount() {
      window.addEventListener("resize", this.resize.bind(this));
      this.resize();
      var content = this.props.data.items.map(function (el) {
        return {
          image: el.item_image.url,
          image_alt: el.item_image.alt,
          image_mobile: el.item_image_mobile.url,
          title: el.item_title[0].text,
          description: el.item_description[0].text,
          button: el.item_button ? el.item_button[0].text : '',
          button_href: el.item_button_href ? el.item_button_href[0].text : ''
        };
      });
      this.setState({
        content: content
      });
    }
  }, {
    key: "render",
    value: function render() {
      var _this2 = this;
      return /*#__PURE__*/external_react_default.a.createElement(TextSlider, null, /*#__PURE__*/external_react_default.a.createElement(TextSliderWrapper, {
        style: {
          transform: "translateX(".concat(this.state.translateValue, "px)"),
          transition: 'transform ease-out 0.4s'
        }
      }, this.state.content.map(function (oneContent, i) {
        return /*#__PURE__*/external_react_default.a.createElement(Slide, {
          key: i,
          content: oneContent,
          displayMobile: _this2.state.displayMobile
        });
      })), /*#__PURE__*/external_react_default.a.createElement("div", {
        className: "text-dots-container"
      }, /*#__PURE__*/external_react_default.a.createElement(Dots, {
        goToNext: this.goToNext,
        goToPrevious: this.goToPrevious,
        currentIndex: this.state.currentIndex,
        elements: this.state.content,
        length: this.state.content.length
      })), /*#__PURE__*/external_react_default.a.createElement("style", null, "            \n            .bottom-text-slide {\n              position: relative;\n              display: inline-block;\n              width: 100vw;\n              position: relative;\n              margin-bottom: -5px;\n            }\n            \n            @media (max-width: 768px){\n              .bottom-text-slider{\n                background-color: #f2f2ed;\n              }\n            }\n          "));
    }
  }]);
}(external_react_["Component"]);

var TextSlider = external_styled_components_default.a.div(Slider_templateObject || (Slider_templateObject = Object(taggedTemplateLiteral["a" /* default */])(["\n  position: relative;\n  width: 100%;\n  white-space: nowrap;\n  display: flex;\n  flex-direction: column;\n  justify-content: flex-start;\n  z-index: 2;\n  @media (max-width: 768px){\n  background-color: #f2f2ed;\n  }\n"])));
var TextSliderWrapper = external_styled_components_default.a.div(Slider_templateObject2 || (Slider_templateObject2 = Object(taggedTemplateLiteral["a" /* default */])(["\n  position: relative;\n  height: 100%;\n  width: 100%;\n  @media (max-width: 768px){\n    background-color: #f2f2ed;\n  }\n"])));

/***/ }),

/***/ "3niX":
/***/ (function(module, exports, __webpack_require__) {

"use strict";


Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.flush = flush;
exports.default = void 0;

var _react = __webpack_require__("cDcd");

var _stylesheetRegistry = _interopRequireDefault(__webpack_require__("SevZ"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

function _typeof(obj) { if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof = function _typeof(obj) { return typeof obj; }; } else { _typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof(obj); }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

function _possibleConstructorReturn(self, call) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } return _assertThisInitialized(self); }

function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }

function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }

function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); if (superClass) _setPrototypeOf(subClass, superClass); }

function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }

var styleSheetRegistry = new _stylesheetRegistry.default();

var JSXStyle =
/*#__PURE__*/
function (_Component) {
  _inherits(JSXStyle, _Component);

  function JSXStyle(props) {
    var _this;

    _classCallCheck(this, JSXStyle);

    _this = _possibleConstructorReturn(this, _getPrototypeOf(JSXStyle).call(this, props));
    _this.prevProps = {};
    return _this;
  }

  _createClass(JSXStyle, [{
    key: "shouldComponentUpdate",
    // probably faster than PureComponent (shallowEqual)
    value: function shouldComponentUpdate(otherProps) {
      return this.props.id !== otherProps.id || // We do this check because `dynamic` is an array of strings or undefined.
      // These are the computed values for dynamic styles.
      String(this.props.dynamic) !== String(otherProps.dynamic);
    }
  }, {
    key: "componentWillUnmount",
    value: function componentWillUnmount() {
      styleSheetRegistry.remove(this.props);
    }
  }, {
    key: "render",
    value: function render() {
      // This is a workaround to make the side effect async safe in the "render" phase.
      // See https://github.com/zeit/styled-jsx/pull/484
      if (this.shouldComponentUpdate(this.prevProps)) {
        // Updates
        if (this.prevProps.id) {
          styleSheetRegistry.remove(this.prevProps);
        }

        styleSheetRegistry.add(this.props);
        this.prevProps = this.props;
      }

      return null;
    }
  }], [{
    key: "dynamic",
    value: function dynamic(info) {
      return info.map(function (tagInfo) {
        var baseId = tagInfo[0];
        var props = tagInfo[1];
        return styleSheetRegistry.computeId(baseId, props);
      }).join(' ');
    }
  }]);

  return JSXStyle;
}(_react.Component);

exports.default = JSXStyle;

function flush() {
  var cssRules = styleSheetRegistry.cssRules();
  styleSheetRegistry.flush();
  return cssRules;
}

/***/ }),

/***/ "4Q3z":
/***/ (function(module, exports) {

module.exports = require("next/router");

/***/ }),

/***/ 7:
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__("RNiq");


/***/ }),

/***/ "8Lci":
/***/ (function(module, exports) {

module.exports = require("lottie-react-web");

/***/ }),

/***/ "9Jkg":
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__("fozc");

/***/ }),

/***/ "9kyW":
/***/ (function(module, exports, __webpack_require__) {

"use strict";


function hash(str) {
  var hash = 5381,
      i    = str.length;

  while(i) {
    hash = (hash * 33) ^ str.charCodeAt(--i);
  }

  /* JavaScript does bitwise operations (like XOR, above) on 32-bit signed
   * integers. Since we want the results to be always positive, convert the
   * signed int to an unsigned by doing an unsigned bitshift. */
  return hash >>> 0;
}

module.exports = hash;


/***/ }),

/***/ "Bhuq":
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__("/+oN");

/***/ }),

/***/ "COUC":
/***/ (function(module) {

module.exports = {"v":"5.5.7","fr":60,"ip":0,"op":430,"w":1920,"h":1080,"nm":"Composition 1","ddd":0,"assets":[],"fonts":{"list":[{"fName":"GTSectraDisplay-Super","fFamily":"GT Sectra Display","fStyle":"Super","ascent":70.9991455078125}]},"layers":[{"ddd":0,"ind":1,"ty":4,"nm":"Calque 8/LRO_logo Silhouettes","td":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[960.32,191.42,0],"ix":2},"a":{"a":0,"k":[180.32,199.92,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[-0.136,0.081],[-3.953,1.675],[-4.444,1.292],[-4.757,0.939],[-4.716,0.654],[-4.499,0.422],[-3.926,0.245],[3.355,0.014],[3.408,-0.272],[3.244,-0.436],[2.644,-0.408],[0.409,0],[0.218,0.109],[-0.218,0.327],[-0.736,0.326],[-1.036,0.34],[-1.2,0.326],[-1.105,0.273],[-0.873,0.176],[-0.382,0.081],[-3.163,0.327],[-3.559,0.163],[-3.762,-0.041],[-3.504,-0.327],[-3.013,-0.654],[-2.072,-1.062],[0,0],[0.247,-0.299],[0.273,0.19],[0.49,0.286],[0.477,0.218],[0.56,0.19],[0.79,0.218],[3.341,0.463],[3.722,0.164],[3.926,-0.109],[3.804,-0.395],[3.517,-0.708],[2.863,-0.98],[-2.25,0.301],[-2.372,0.218],[-2.399,0.122],[-2.29,-0.055],[-2.126,-0.258],[-1.799,-0.517],[0,0],[0,0],[0.055,0.014],[0.054,0.028],[0,0],[4.567,-0.381],[4.867,-0.639],[4.99,-0.925],[4.663,-1.294],[4.144,-1.727],[3.218,-2.205],[0.15,0.014],[0.082,0.137],[-0.013,0.149]],"o":[[3.108,-2.151],[3.953,-1.674],[4.444,-1.294],[4.758,-0.939],[4.717,-0.654],[4.498,-0.422],[-2.863,-0.49],[-3.352,-0.014],[-3.408,0.272],[-3.244,0.435],[-0.628,0.137],[-0.381,0],[-0.218,-0.108],[0.163,-0.272],[0.736,-0.327],[1.036,-0.34],[1.2,-0.327],[1.104,-0.272],[0.872,-0.177],[2.263,-0.409],[3.162,-0.326],[3.558,-0.163],[3.762,0.041],[3.503,0.326],[3.012,0.654],[0,0],[0.3,0.218],[-0.244,0.245],[-0.682,-0.436],[-0.491,-0.286],[-0.477,-0.218],[-0.558,-0.191],[-2.646,-0.735],[-3.339,-0.462],[-3.721,-0.163],[-3.926,0.108],[-3.804,0.395],[-3.517,0.708],[2.018,-0.3],[2.249,-0.299],[2.372,-0.217],[2.399,-0.122],[2.29,0.054],[2.127,0.259],[0,0],[0,0],[-0.055,-0.027],[-0.054,-0.014],[0,0],[-3.845,0.218],[-4.567,0.381],[-4.866,0.64],[-4.989,0.926],[-4.662,1.293],[-4.144,1.729],[-0.136,0.082],[-0.15,-0.014],[-0.109,-0.136],[0.014,-0.15]],"v":[[-56.256,11.55],[-45.664,5.812],[-33.068,1.362],[-19.266,-1.987],[-5.055,-4.376],[8.768,-5.989],[21.406,-6.99],[12.079,-7.745],[1.938,-7.357],[-8.04,-6.295],[-16.873,-5.03],[-18.428,-4.825],[-19.327,-4.989],[-19.327,-5.642],[-17.978,-6.54],[-15.319,-7.541],[-11.965,-8.541],[-8.51,-9.44],[-5.545,-10.113],[-3.664,-10.501],[4.474,-11.604],[14.555,-12.339],[25.535,-12.523],[36.434,-11.971],[46.208,-10.501],[53.835,-7.929],[56.166,-6.459],[56.246,-5.683],[55.47,-5.601],[53.712,-6.683],[52.26,-7.439],[50.705,-8.051],[48.682,-8.664],[39.704,-10.461],[29.113,-11.4],[17.643,-11.481],[6.048,-10.726],[-4.932,-9.072],[-14.502,-6.54],[-8.101,-7.439],[-1.17,-8.215],[5.987,-8.725],[13.021,-8.827],[19.646,-8.358],[25.535,-7.194],[25.003,-6.459],[25.167,-6.132],[25.003,-6.193],[24.84,-6.255],[24.717,-6.091],[12.102,-5.193],[-2.049,-3.662],[-16.833,-1.314],[-31.31,2.015],[-44.519,6.547],[-55.561,12.448],[-55.99,12.55],[-56.338,12.325],[-56.481,11.897]],"c":true},"ix":2},"nm":"Tracé 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0.995999983245,0.709999952129,0.136999990426,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[180.355,199.911],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Groupe 1","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":0,"op":430,"st":0,"bm":0},{"ddd":0,"ind":2,"ty":4,"nm":"Calque de forme 3","tt":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[960,540,0],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[-30.625,6.25],[0,0],[18.75,-3.875],[-22.625,-16.125]],"o":[[0,0],[30.625,-6.25],[0,0],[-18.75,3.875],[22.625,16.125]],"v":[[-56.75,-335.625],[-20.375,-349.375],[26,-354.875],[-17.75,-354.625],[56.75,-354.25]],"c":false},"ix":2},"nm":"Tracé 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"st","c":{"a":0,"k":[0.996078431373,0.709803921569,0.137254901961,1],"ix":3},"o":{"a":0,"k":100,"ix":4},"w":{"a":0,"k":4,"ix":5},"lc":1,"lj":1,"ml":4,"bm":0,"nm":"Contour 1","mn":"ADBE Vector Graphic - Stroke","hd":false},{"ty":"tr","p":{"a":0,"k":[0,0],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Forme 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false},{"ty":"tm","s":{"a":1,"k":[{"i":{"x":[0],"y":[1]},"o":{"x":[0.64],"y":[0]},"t":100,"s":[100]},{"t":168,"s":[0]}],"ix":1},"e":{"a":0,"k":100,"ix":2},"o":{"a":0,"k":0,"ix":3},"m":1,"ix":2,"nm":"Raccorder les tracés 1","mn":"ADBE Vector Filter - Trim","hd":false}],"ip":0,"op":430,"st":0,"bm":0},{"ddd":0,"ind":3,"ty":4,"nm":"Optique/LRO_logo Silhouettes","td":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.03,"y":0},"t":92,"s":[960.983,116.105,0],"to":[0,6.333,0],"ti":[0,-6.333,0]},{"t":140,"s":[960.983,154.105,0]}],"ix":2},"a":{"a":0,"k":[180.983,122.105,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[101.988,11.68],[101.988,4.648],[89.638,4.648],[89.638,0.161],[100.693,0.161],[100.693,-6.777],[89.638,-6.777],[89.638,-10.848],[101.572,-10.848],[101.572,-17.693],[80.803,-17.693],[80.803,11.68]],"c":true},"ix":2},"nm":"Tracé 1","mn":"ADBE Vector Shape - Group","hd":false},{"ind":1,"ty":"sh","ix":2,"ks":{"a":0,"k":{"i":[[0,0],[0.74,-0.647],[1.017,0],[0.741,0.648],[0,1.619],[0,0],[0,0],[0,0],[-2.081,-2.081],[-4.626,0],[-2.082,2.081],[0,4.393],[0,0],[0,0]],"o":[[0,1.619],[-0.74,0.648],[-1.017,0],[-0.74,-0.647],[0,0],[0,0],[0,0],[0,4.393],[2.082,2.081],[4.625,0],[2.081,-2.081],[0,0],[0,0],[0,0]],"v":[[63.507,0.346],[62.442,3.492],[59.436,4.417],[56.429,3.492],[55.365,0.346],[55.365,-17.693],[46.53,-17.693],[46.53,-0.023],[49.63,9.043],[59.436,12.142],[69.242,9.043],[72.342,-0.023],[72.342,-17.693],[63.507,-17.693]],"c":true},"ix":2},"nm":"Tracé 2","mn":"ADBE Vector Shape - Group","hd":false},{"ind":2,"ty":"sh","ix":3,"ks":{"a":0,"k":{"i":[[0,-4.395],[4.163,0],[0,4.394],[-4.163,0]],"o":[[0,4.394],[-4.163,0],[0,-4.395],[4.163,0]],"v":[[30.564,-3.122],[24.597,4.741],[18.631,-3.122],[24.597,-10.939]],"c":true},"ix":2},"nm":"Tracé 3","mn":"ADBE Vector Shape - Group","hd":false},{"ind":3,"ty":"sh","ix":4,"ks":{"a":0,"k":{"i":[[0,9.39],[9.251,0],[0,-9.391],[-9.251,0],[0,0],[-1.851,-1.158],[0,0],[0.463,1.388]],"o":[[0,-9.391],[-9.251,0],[0,9.39],[0.462,0],[0.695,2.774],[0,0],[-1.155,-0.694],[0,0]],"v":[[39.585,-3.031],[24.597,-18.156],[9.61,-3.031],[24.597,12.142],[25.522,12.095],[29.547,18.156],[36.947,13.53],[33.71,9.598]],"c":true},"ix":2},"nm":"Tracé 4","mn":"ADBE Vector Shape - Group","hd":false},{"ind":4,"ty":"sh","ix":5,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0]],"v":[[2.507,-17.693],[-6.327,-17.693],[-6.327,11.68],[2.507,11.68]],"c":true},"ix":2},"nm":"Tracé 5","mn":"ADBE Vector Shape - Group","hd":false},{"ind":5,"ty":"sh","ix":6,"ks":{"a":0,"k":{"i":[[0,0]],"o":[[0,0]],"v":[[2.507,11.68]],"c":false},"ix":2},"nm":"Tracé 6","mn":"ADBE Vector Shape - Group","hd":false},{"ind":6,"ty":"sh","ix":7,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[-12.586,-10.848],[-12.586,-17.693],[-36.407,-17.693],[-36.407,-10.848],[-28.914,-10.848],[-28.914,11.68],[-20.079,11.68],[-20.079,-10.848]],"c":true},"ix":2},"nm":"Tracé 7","mn":"ADBE Vector Shape - Group","hd":false},{"ind":7,"ty":"sh","ix":8,"ks":{"a":0,"k":{"i":[[0,-1.387],[0.925,-0.695],[1.573,0],[0,0],[0,0],[0,0],[-0.694,-0.508]],"o":[[0,1.249],[-0.647,0.508],[0,0],[0,0],[0,0],[1.758,0],[0.925,0.694]],"v":[[-49.757,-7.518],[-51.099,-4.603],[-54.244,-3.956],[-56.048,-3.956],[-56.048,-11.079],[-54.244,-11.079],[-51.099,-10.432]],"c":true},"ix":2},"nm":"Tracé 8","mn":"ADBE Vector Shape - Group","hd":false},{"ind":8,"ty":"sh","ix":9,"ks":{"a":0,"k":{"i":[[0,3.931],[2.267,1.666],[2.775,0],[0,0],[0,0],[0,0],[0,0],[0,0],[-2.266,1.666]],"o":[[0,-3.931],[-2.266,-1.665],[0,0],[0,0],[0,0],[0,0],[0,0],[2.312,0],[2.267,-1.665]],"v":[[-40.922,-7.518],[-44.438,-15.474],[-53.041,-17.693],[-64.883,-17.693],[-64.883,11.68],[-56.048,11.68],[-56.048,2.659],[-53.041,2.659],[-44.438,0.439]],"c":true},"ix":2},"nm":"Tracé 9","mn":"ADBE Vector Shape - Group","hd":false},{"ind":9,"ty":"sh","ix":10,"ks":{"a":0,"k":{"i":[[0,-4.395],[4.163,0],[0,4.394],[-4.163,0]],"o":[[0,4.394],[-4.163,0],[0,-4.395],[4.163,0]],"v":[[-81.034,-3.122],[-87.001,4.741],[-92.968,-3.122],[-87.001,-10.939]],"c":true},"ix":2},"nm":"Tracé 10","mn":"ADBE Vector Shape - Group","hd":false},{"ind":10,"ty":"sh","ix":11,"ks":{"a":0,"k":{"i":[[0,9.39],[9.251,0],[0,-9.391],[-9.251,0]],"o":[[0,-9.391],[-9.251,0],[0,9.39],[9.251,0]],"v":[[-72.013,-3.031],[-87.001,-18.156],[-101.988,-3.031],[-87.001,12.142]],"c":true},"ix":2},"nm":"Tracé 11","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"mm","mm":1,"nm":"Fusionner les tracés 1","mn":"ADBE Vector Filter - Merge","hd":false},{"ty":"fl","c":{"a":0,"k":[1,1,1,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[180.983,122.105],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Groupe 1","np":13,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":0,"op":430,"st":0,"bm":0},{"ddd":0,"ind":4,"ty":4,"nm":"Calque de forme 2","tt":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[961.077,545.5,0],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[107.75,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[202,67],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[1,1,1,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[-1,-377.5],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":0,"op":430,"st":0,"bm":0},{"ddd":0,"ind":5,"ty":4,"nm":"La rochelle/LRO_logo Silhouettes","td":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.03,"y":0},"t":92,"s":[960.712,135.669,0],"to":[0,-3.917,0],"ti":[0,3.917,0]},{"t":140,"s":[960.712,112.169,0]}],"ix":2},"a":{"a":0,"k":[180.712,80.669,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[82.626,10.835],[97.02,10.835],[97.02,7.166],[86.513,7.166],[86.513,1.803],[96.611,1.803],[96.611,-1.772],[86.513,-1.772],[86.513,-7.228],[97.02,-7.228],[97.02,-10.803],[82.626,-10.803]],"c":true},"ix":2},"nm":"Tracé 1","mn":"ADBE Vector Shape - Group","hd":false},{"ind":1,"ty":"sh","ix":2,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[66.945,10.835],[80.084,10.835],[80.084,7.166],[70.833,7.166],[70.833,-10.803],[66.945,-10.803]],"c":true},"ix":2},"nm":"Tracé 2","mn":"ADBE Vector Shape - Group","hd":false},{"ind":2,"ty":"sh","ix":3,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[51.266,10.835],[64.404,10.835],[64.404,7.166],[55.154,7.166],[55.154,-10.803],[51.266,-10.803]],"c":true},"ix":2},"nm":"Tracé 3","mn":"ADBE Vector Shape - Group","hd":false},{"ind":3,"ty":"sh","ix":4,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[33.165,10.835],[47.561,10.835],[47.561,7.166],[37.055,7.166],[37.055,1.803],[47.152,1.803],[47.152,-1.772],[37.055,-1.772],[37.055,-7.228],[47.561,-7.228],[47.561,-10.803],[33.165,-10.803]],"c":true},"ix":2},"nm":"Tracé 4","mn":"ADBE Vector Shape - Group","hd":false},{"ind":4,"ty":"sh","ix":5,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[11.208,10.835],[15.096,10.835],[15.096,1.803],[24.566,1.803],[24.566,10.835],[28.456,10.835],[28.456,-10.803],[24.566,-10.803],[24.566,-1.772],[15.096,-1.772],[15.096,-10.803],[11.208,-10.803]],"c":true},"ix":2},"nm":"Tracé 5","mn":"ADBE Vector Shape - Group","hd":false},{"ind":5,"ty":"sh","ix":6,"ks":{"a":0,"k":{"i":[[-7.119,0],[-1.725,4.045],[0,0],[2.791,0],[0,4.296],[-4.579,0],[-0.815,-2.854],[0,0],[4.298,0],[0,-5.927]],"o":[[4.296,0],[0,0],[-1.16,2.917],[-4.642,0],[0,-4.014],[2.822,0],[0,0],[-1.756,-4.045],[-7.119,0],[0,5.927]],"v":[[-1.37,11.148],[8.1,4.908],[4.493,3.434],[-1.37,7.448],[-7.988,-0.141],[-1.434,-7.448],[4.43,-3.497],[8.068,-4.939],[-1.402,-11.148],[-11.846,0.016]],"c":true},"ix":2},"nm":"Tracé 6","mn":"ADBE Vector Shape - Group","hd":false},{"ind":6,"ty":"sh","ix":7,"ks":{"a":0,"k":{"i":[[4.641,0],[0,4.077],[-4.641,0],[0,-4.077]],"o":[[-4.641,0],[0,-4.077],[4.641,0],[0,4.077]],"v":[[-24.896,7.699],[-31.23,0.016],[-24.896,-7.667],[-18.561,0.016]],"c":true},"ix":2},"nm":"Tracé 7","mn":"ADBE Vector Shape - Group","hd":false},{"ind":7,"ty":"sh","ix":8,"ks":{"a":0,"k":{"i":[[-7.15,0],[0,5.896],[7.15,0],[0,-5.896]],"o":[[7.15,0],[0,-5.896],[-7.15,0],[0,5.896]],"v":[[-24.896,11.148],[-14.452,0.016],[-24.896,-11.117],[-35.339,0.016]],"c":true},"ix":2},"nm":"Tracé 8","mn":"ADBE Vector Shape - Group","hd":false},{"ind":8,"ty":"sh","ix":9,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,-1.757],[2.07,-0.095]],"o":[[0,0],[0,0],[2.227,0],[0,1.63],[0,0]],"v":[[-48.449,-1.583],[-48.449,-7.291],[-45.346,-7.291],[-41.738,-4.374],[-45.031,-1.583]],"c":true},"ix":2},"nm":"Tracé 9","mn":"ADBE Vector Shape - Group","hd":false},{"ind":9,"ty":"sh","ix":10,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,2.728],[4.045,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[2.446,-0.847],[0,-4.015],[0,0],[0,0]],"v":[[-52.369,10.866],[-48.481,10.866],[-48.481,1.584],[-45.848,1.584],[-40.516,10.866],[-36.094,10.866],[-42.115,1.208],[-37.882,-4.437],[-45.376,-10.772],[-52.369,-10.772]],"c":true},"ix":2},"nm":"Tracé 10","mn":"ADBE Vector Shape - Group","hd":false},{"ind":10,"ty":"sh","ix":11,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0]],"v":[[-76.292,2.807],[-73.408,-5.064],[-70.521,2.807]],"c":true},"ix":2},"nm":"Tracé 11","mn":"ADBE Vector Shape - Group","hd":false},{"ind":11,"ty":"sh","ix":12,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[-83.536,10.835],[-79.302,10.835],[-77.609,6.131],[-69.204,6.131],[-67.542,10.835],[-63.34,10.835],[-71.964,-10.803],[-74.88,-10.803]],"c":true},"ix":2},"nm":"Tracé 12","mn":"ADBE Vector Shape - Group","hd":false},{"ind":12,"ty":"sh","ix":13,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[-97.02,10.835],[-83.882,10.835],[-83.882,7.166],[-93.132,7.166],[-93.132,-10.803],[-97.02,-10.803]],"c":true},"ix":2},"nm":"Tracé 13","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"mm","mm":1,"nm":"Fusionner les tracés 1","mn":"ADBE Vector Filter - Merge","hd":false},{"ty":"fl","c":{"a":0,"k":[1,1,1,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[180.712,80.669],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Groupe 1","np":15,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":0,"op":430,"st":0,"bm":0},{"ddd":0,"ind":6,"ty":4,"nm":"Calque de forme 1","tt":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[957,535,0],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[212,44],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[1,1,1,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[3,-433],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":0,"op":430,"st":0,"bm":0},{"ddd":0,"ind":7,"ty":4,"nm":"eye reflect/LRO_logo Silhouettes","sr":1,"ks":{"o":{"a":1,"k":[{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":92,"s":[0]},{"t":96,"s":[100]}],"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[960.32,57.592,0],"ix":2},"a":{"a":0,"k":[180.32,26.092,0],"ix":1},"s":{"a":1,"k":[{"i":{"x":[0.08,0.08,0.08],"y":[1,1,1]},"o":{"x":[0.37,0.37,0.37],"y":[0,0,0]},"t":92,"s":[100,0,100]},{"t":140,"s":[100,100,100]}],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[-1.674,0],[0,1.662],[1.674,0],[0,-1.663]],"o":[[1.674,0],[0,-1.663],[-1.674,0],[0,1.662]],"v":[[0,3.01],[3.032,0.001],[0,-3.01],[-3.031,0.001]],"c":true},"ix":2},"nm":"Tracé 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[1,1,1,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[180.32,26.092],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Groupe 1","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":92,"op":430,"st":0,"bm":0},{"ddd":0,"ind":8,"ty":4,"nm":"black eye/LRO_logo Silhouettes","sr":1,"ks":{"o":{"a":1,"k":[{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":92,"s":[0]},{"t":96,"s":[100]}],"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[960.572,62.86,0],"ix":2},"a":{"a":0,"k":[180.572,31.36,0],"ix":1},"s":{"a":1,"k":[{"i":{"x":[0.08,0.08,0.08],"y":[1,1,1]},"o":{"x":[0.37,0.37,0.37],"y":[0,0,0]},"t":92,"s":[100,0,100]},{"t":140,"s":[100,100,100]}],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[-3.488,0],[0,3.464],[3.487,0],[0,-3.464]],"o":[[3.487,0],[0,-3.464],[-3.488,0],[0,3.464]],"v":[[0.001,6.272],[6.315,0],[0.001,-6.272],[-6.315,0]],"c":true},"ix":2},"nm":"Tracé 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0.2,0.2,0.2,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[180.572,31.36],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Groupe 1","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":92,"op":430,"st":0,"bm":0},{"ddd":0,"ind":9,"ty":4,"nm":"white eye/LRO_logo Silhouettes","sr":1,"ks":{"o":{"a":1,"k":[{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":92,"s":[0]},{"t":96,"s":[100]}],"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[960.572,62.86,0],"ix":2},"a":{"a":0,"k":[180.572,31.36,0],"ix":1},"s":{"a":1,"k":[{"i":{"x":[0.08,0.08,0.08],"y":[1,1,1]},"o":{"x":[0.37,0.37,0.37],"y":[0,0,0]},"t":92,"s":[100,0,100]},{"t":140,"s":[100,100,100]}],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[-6,0],[0,5.958],[5.999,0],[0,-5.958]],"o":[[5.999,0],[0,-5.958],[-6,0],[0,5.958]],"v":[[0.001,10.788],[10.862,0],[0.001,-10.788],[-10.862,0]],"c":true},"ix":2},"nm":"Tracé 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[1,1,1,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[180.572,31.36],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Groupe 1","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":92,"op":430,"st":0,"bm":0},{"ddd":0,"ind":10,"ty":4,"nm":"house/LRO_logo Silhouettes","sr":1,"ks":{"o":{"a":1,"k":[{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":40,"s":[0]},{"t":80,"s":[100]}],"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[960.32,57.416,0],"ix":2},"a":{"a":0,"k":[180.32,25.916,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[-1.133,1.045],[0,0],[-2.113,-1.951],[0,0],[0,-1.541],[0,0],[3.048,0],[0,0],[0,3.048]],"o":[[0,-1.541],[0,0],[2.114,-1.951],[0,0],[1.132,1.045],[0,0],[0,3.048],[0,0],[-3.048,0],[0,0]],"v":[[-22.736,-2.277],[-20.959,-6.333],[-3.741,-22.218],[3.744,-22.218],[20.96,-6.333],[22.736,-2.277],[22.736,18.65],[17.217,24.169],[-17.217,24.169],[-22.736,18.65]],"c":true},"ix":2},"nm":"Tracé 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0.995999983245,0.709999952129,0.136999990426,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[180.32,25.673],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Groupe 1","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":0,"op":430,"st":0,"bm":0},{"ddd":0,"ind":11,"ty":4,"nm":"triangle","sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":1,"k":[{"i":{"x":[0.637],"y":[1]},"o":{"x":[0.161],"y":[0]},"t":140,"s":[30]},{"i":{"x":[0.833],"y":[1]},"o":{"x":[0.167],"y":[0]},"t":260,"s":[115]},{"i":{"x":[0.833],"y":[1]},"o":{"x":[0.167],"y":[0]},"t":320,"s":[137]},{"t":420,"s":[161]}],"ix":10},"p":{"a":1,"k":[{"i":{"x":0.065,"y":0.903},"o":{"x":0.44,"y":0},"t":140,"s":[1976,1466.649,0],"to":[0,-223.39,0],"ti":[0,260.802,0]},{"i":{"x":0.63,"y":1},"o":{"x":0.219,"y":1},"t":200,"s":[1976,108.155,0],"to":[0,-7.717,0],"ti":[0,6.61,0]},{"i":{"x":0.63,"y":1},"o":{"x":0.167,"y":0},"t":320,"s":[1976,46.649,0],"to":[0,-230,0],"ti":[0,6.667,0]},{"t":420,"s":[1976,-273.351,0]}],"ix":2},"a":{"a":0,"k":[-21,-277.351,0],"ix":1},"s":{"a":0,"k":[199.19,199.19,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"sr","sy":2,"d":1,"pt":{"a":0,"k":3,"ix":3},"p":{"a":0,"k":[0,0],"ix":4},"r":{"a":0,"k":0,"ix":5},"or":{"a":0,"k":173.404,"ix":7},"os":{"a":0,"k":0,"ix":9},"ix":1,"nm":"Tracé polyétoile 1","mn":"ADBE Vector Shape - Star","hd":false},{"ty":"fl","c":{"a":0,"k":[0.996078431373,0.709803921569,0.137254901961,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[-21,-234],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Polyétoile 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":100,"op":430,"st":0,"bm":0},{"ddd":0,"ind":12,"ty":4,"nm":"circle","sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0.059,"y":0.88},"o":{"x":0.435,"y":0},"t":132,"s":[697.869,1217.967,0],"to":[0,-204.185,0],"ti":[0,233.576,0]},{"i":{"x":0.634,"y":1},"o":{"x":0.16,"y":1},"t":220,"s":[697.869,-21.466,0],"to":[0,-5.89,0],"ti":[0,5.149,0]},{"i":{"x":0.634,"y":1},"o":{"x":0.167,"y":0},"t":320,"s":[697.869,-50.033,0],"to":[0,-209.333,0],"ti":[0,6.667,0]},{"t":420,"s":[697.869,-330.033,0]}],"ix":2},"a":{"a":0,"k":[-297,-120,0],"ix":1},"s":{"a":0,"k":[79.94,79.94,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"d":1,"ty":"el","s":{"a":0,"k":[228,228],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"nm":"Tracé d'ellipse 1","mn":"ADBE Vector Shape - Ellipse","hd":false},{"ty":"fl","c":{"a":0,"k":[0,0.203921568627,0.835294117647,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[-297,-120],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Ellipse 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":104,"op":430,"st":4,"bm":0},{"ddd":0,"ind":13,"ty":4,"nm":"square","sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":1,"k":[{"i":{"x":[0.11],"y":[1]},"o":{"x":[0.14],"y":[0]},"t":124,"s":[92]},{"i":{"x":[0.833],"y":[1]},"o":{"x":[0.167],"y":[0]},"t":240,"s":[27]},{"i":{"x":[0.833],"y":[1]},"o":{"x":[0.81],"y":[0]},"t":340,"s":[21]},{"t":400,"s":[0]}],"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.38,"y":0},"t":124,"s":[517.5,1355.5,0],"to":[0,-101.787,0],"ti":[0,-2.213,0]},{"i":{"x":0.46,"y":1},"o":{"x":0.38,"y":0},"t":260,"s":[517.5,731.5,0],"to":[0,2,0],"ti":[0,0,0]},{"i":{"x":0.46,"y":1},"o":{"x":0.98,"y":0},"t":310,"s":[517.5,731.5,0],"to":[0,0,0],"ti":[0,0,0]},{"t":412,"s":[517.5,-348.5,0]}],"ix":2},"a":{"a":0,"k":[-271.5,-19.5,0],"ix":1},"s":{"a":0,"k":[104.38,104.38,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[273,273],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[0.964705882353,0.266666666667,0.239215686275,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[-271.5,-19.5],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":100,"op":430,"st":0,"bm":0},{"ddd":0,"ind":14,"ty":4,"nm":"Overlay","sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.36,"y":0},"t":140,"s":[960,540,0],"to":[0,-138.667,0],"ti":[0,138.667,0]},{"t":200,"s":[960,-292,0]}],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":1,"k":[{"i":{"x":[0.13,0.13,0.13],"y":[1,1,1]},"o":{"x":[0.69,0.69,0.69],"y":[0,0,0]},"t":0,"s":[100,100,100]},{"t":100,"s":[16.844,100,100]}],"ix":6}},"ao":0,"ef":[{"ty":5,"nm":"Bruit TLS","np":8,"mn":"ADBE Noise HLS2","ix":1,"en":1,"ef":[{"ty":7,"nm":"Bruit","mn":"ADBE Noise HLS2-0001","ix":1,"v":{"a":0,"k":1,"ix":1}},{"ty":0,"nm":"Teinte","mn":"ADBE Noise HLS2-0002","ix":2,"v":{"a":0,"k":0,"ix":2}},{"ty":0,"nm":"Luminosité","mn":"ADBE Noise HLS2-0003","ix":3,"v":{"a":0,"k":3,"ix":3}},{"ty":0,"nm":"Saturation","mn":"ADBE Noise HLS2-0004","ix":4,"v":{"a":0,"k":0,"ix":4}},{"ty":0,"nm":"Taille du grain","mn":"ADBE Noise HLS2-0005","ix":5,"v":{"a":0,"k":0.24,"ix":5}},{"ty":0,"nm":"Phase de bruit","mn":"ADBE Noise HLS2-0006","ix":6,"v":{"a":0,"k":0,"ix":6}}]}],"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[1920,1080],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[0.078431372549,0.223529411765,0.192156862745,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[0,0],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":0,"op":430,"st":0,"bm":0},{"ddd":0,"ind":15,"ty":5,"nm":"e","td":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.62,"y":0},"t":232,"s":[1112.825,625.112,0],"to":[0,-10,0],"ti":[0,10,0]},{"i":{"x":0.09,"y":0.09},"o":{"x":0.62,"y":0.62},"t":272,"s":[1112.825,565.112,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.09,"y":1},"o":{"x":0.21,"y":0},"t":360,"s":[1112.825,565.112,0],"to":[0,-16.667,0],"ti":[0,16.667,0]},{"t":414,"s":[1112.825,465.112,0]}],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"t":{"d":{"k":[{"s":{"s":73,"f":"GTSectraDisplay-Super","t":"e","j":2,"tr":0,"lh":87.6,"ls":0,"fc":[0.2,0.2,0.2]},"t":0}]},"p":{},"m":{"g":1,"a":{"a":0,"k":[0,0],"ix":2}},"a":[]},"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":16,"ty":4,"nm":"bienvenue mask 9","tt":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[946.5,540,0],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[383,71],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[0.2,0.2,0.2,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[13.5,-8.5],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":17,"ty":5,"nm":"u","td":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.39,"y":0},"t":228,"s":[1074.063,625.112,0],"to":[0,-10,0],"ti":[0,10,0]},{"i":{"x":0.09,"y":0.09},"o":{"x":0.167,"y":0.167},"t":268,"s":[1074.063,565.112,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.09,"y":1},"o":{"x":0.21,"y":0},"t":360,"s":[1074.063,565.112,0],"to":[0,-16.667,0],"ti":[0,16.667,0]},{"t":414,"s":[1074.063,465.112,0]}],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"t":{"d":{"k":[{"s":{"s":73,"f":"GTSectraDisplay-Super","t":"u","j":2,"tr":0,"lh":87.6,"ls":0,"fc":[0.2,0.2,0.2]},"t":0}]},"p":{},"m":{"g":1,"a":{"a":0,"k":[0,0],"ix":2}},"a":[]},"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":18,"ty":4,"nm":"bienvenue mask 8","tt":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[946.5,540,0],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[383,71],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[0.2,0.2,0.2,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[13.5,-8.5],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":19,"ty":5,"nm":"n","td":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.39,"y":0},"t":224,"s":[1030.445,625.112,0],"to":[0,-10,0],"ti":[0,10,0]},{"i":{"x":0.09,"y":0.09},"o":{"x":0.167,"y":0.167},"t":264,"s":[1030.445,565.112,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.09,"y":1},"o":{"x":0.21,"y":0},"t":360,"s":[1030.445,565.112,0],"to":[0,-16.667,0],"ti":[0,16.667,0]},{"t":414,"s":[1030.445,465.112,0]}],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"t":{"d":{"k":[{"s":{"s":73,"f":"GTSectraDisplay-Super","t":"n","j":2,"tr":0,"lh":87.6,"ls":0,"fc":[0.2,0.2,0.2]},"t":0}]},"p":{},"m":{"g":1,"a":{"a":0,"k":[0,0],"ix":2}},"a":[]},"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":20,"ty":4,"nm":"bienvenue mask 7","tt":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[946.5,540,0],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[383,71],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[0.2,0.2,0.2,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[13.5,-8.5],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":21,"ty":5,"nm":"e","td":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.39,"y":0},"t":220,"s":[990.258,625.112,0],"to":[0,-10,0],"ti":[0,10,0]},{"i":{"x":0.09,"y":0.09},"o":{"x":0.167,"y":0.167},"t":260,"s":[990.258,565.112,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.09,"y":1},"o":{"x":0.21,"y":0},"t":360,"s":[990.258,565.112,0],"to":[0,-16.667,0],"ti":[0,16.667,0]},{"t":414,"s":[990.258,465.112,0]}],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"t":{"d":{"k":[{"s":{"s":73,"f":"GTSectraDisplay-Super","t":"e","j":2,"tr":0,"lh":87.6,"ls":0,"fc":[0.2,0.2,0.2]},"t":0}]},"p":{},"m":{"g":1,"a":{"a":0,"k":[0,0],"ix":2}},"a":[]},"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":22,"ty":4,"nm":"bienvenue mask 6","tt":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[946.5,540,0],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[383,71],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[0.2,0.2,0.2,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[13.5,-8.5],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":23,"ty":5,"nm":"v","td":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.39,"y":0},"t":216,"s":[955.584,625.112,0],"to":[0,-10,0],"ti":[0,10,0]},{"i":{"x":0.09,"y":0.09},"o":{"x":0.167,"y":0.167},"t":256,"s":[955.584,565.112,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.09,"y":1},"o":{"x":0.21,"y":0},"t":360,"s":[955.584,565.112,0],"to":[0,-16.667,0],"ti":[0,16.667,0]},{"t":414,"s":[955.584,465.112,0]}],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"t":{"d":{"k":[{"s":{"s":73,"f":"GTSectraDisplay-Super","t":"v","j":2,"tr":0,"lh":87.6,"ls":0,"fc":[0.2,0.2,0.2]},"t":0}]},"p":{},"m":{"g":1,"a":{"a":0,"k":[0,0],"ix":2}},"a":[]},"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":24,"ty":4,"nm":"bienvenue mask 5","tt":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[946.5,540,0],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[383,71],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[0.2,0.2,0.2,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[13.5,-8.5],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":25,"ty":5,"nm":"n","td":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.39,"y":0},"t":212,"s":[917.441,625.112,0],"to":[0,-10,0],"ti":[0,10,0]},{"i":{"x":0.09,"y":0.09},"o":{"x":0.167,"y":0.167},"t":252,"s":[917.441,565.112,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.09,"y":1},"o":{"x":0.21,"y":0},"t":360,"s":[917.441,565.112,0],"to":[0,-16.667,0],"ti":[0,16.667,0]},{"t":414,"s":[917.441,465.112,0]}],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"t":{"d":{"k":[{"s":{"s":73,"f":"GTSectraDisplay-Super","t":"n","j":2,"tr":0,"lh":87.6,"ls":0,"fc":[0.2,0.2,0.2]},"t":0}]},"p":{},"m":{"g":1,"a":{"a":0,"k":[0,0],"ix":2}},"a":[]},"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":26,"ty":4,"nm":"bienvenue mask 4","tt":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[946.5,540,0],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[383,71],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[0.2,0.2,0.2,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[13.5,-8.5],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":27,"ty":5,"nm":"e","td":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.39,"y":0},"t":208,"s":[877.254,625.112,0],"to":[0,-10,0],"ti":[0,10,0]},{"i":{"x":0.09,"y":0.09},"o":{"x":0.167,"y":0.167},"t":248,"s":[877.254,565.112,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.09,"y":1},"o":{"x":0.21,"y":0},"t":360,"s":[877.254,565.112,0],"to":[0,-16.667,0],"ti":[0,16.667,0]},{"t":414,"s":[877.254,465.112,0]}],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"t":{"d":{"k":[{"s":{"s":73,"f":"GTSectraDisplay-Super","t":"e","j":2,"tr":0,"lh":87.6,"ls":0,"fc":[0.2,0.2,0.2]},"t":0}]},"p":{},"m":{"g":1,"a":{"a":0,"k":[0,0],"ix":2}},"a":[]},"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":28,"ty":4,"nm":"bienvenue mask 3","tt":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[946.5,540,0],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[383,71],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[0.2,0.2,0.2,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[13.5,-8.5],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":29,"ty":5,"nm":"i","td":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.39,"y":0},"t":204,"s":[847.835,625.112,0],"to":[0,-10,0],"ti":[0,10,0]},{"i":{"x":0.09,"y":0.09},"o":{"x":0.167,"y":0.167},"t":244,"s":[847.835,565.112,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.09,"y":1},"o":{"x":0.21,"y":0},"t":360,"s":[847.835,565.112,0],"to":[0,-16.667,0],"ti":[0,16.667,0]},{"t":414,"s":[847.835,465.112,0]}],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"t":{"d":{"k":[{"s":{"s":73,"f":"GTSectraDisplay-Super","t":"i","j":2,"tr":0,"lh":87.6,"ls":0,"fc":[0.2,0.2,0.2]},"t":0}]},"p":{},"m":{"g":1,"a":{"a":0,"k":[0,0],"ix":2}},"a":[]},"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":30,"ty":4,"nm":"bienvenue mask 2","tt":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[946.5,540,0],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[383,71],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[0.2,0.2,0.2,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[13.5,-8.5],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":31,"ty":5,"nm":"B","td":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.39,"y":0},"t":200,"s":[812.248,625.112,0],"to":[0,-10,0],"ti":[0,10,0]},{"i":{"x":0.09,"y":0.09},"o":{"x":0.39,"y":0.39},"t":240,"s":[812.248,565.112,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.09,"y":1},"o":{"x":0.21,"y":0},"t":360,"s":[812.248,565.112,0],"to":[0,-16.667,0],"ti":[0,16.667,0]},{"t":414,"s":[812.248,465.112,0]}],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"t":{"d":{"k":[{"s":{"s":73,"f":"GTSectraDisplay-Super","t":"B","j":2,"tr":0,"lh":87.6,"ls":0,"fc":[0.2,0.2,0.2]},"t":0}]},"p":{},"m":{"g":1,"a":{"a":0,"k":[0,0],"ix":2}},"a":[]},"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":32,"ty":4,"nm":"bienvenue mask","tt":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[946.5,540,0],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[383,71],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[0.2,0.2,0.2,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[13.5,-8.5],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":210,"op":430,"st":0,"bm":0}],"markers":[],"chars":[{"ch":"B","size":73,"style":"Super","w":61.3,"data":{"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[-4.4,3.28],[0,6.025],[0.866,2.041],[2.1,1.606],[3.466,1.072],[5.2,0.234],[-3.234,0.939],[-2,1.477],[-0.9,2.012],[0,2.348],[0.833,1.845],[1.633,1.475],[2.433,0.906],[3.266,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[8.066,-0.803],[4.4,-3.28],[0,-2.075],[-0.867,-2.041],[-2.1,-1.606],[-3.467,-1.07],[4.666,0],[3.233,-0.939],[2,-1.475],[0.9,-2.012],[0,-1.878],[-0.834,-1.844],[-1.634,-1.475],[-2.434,-0.906],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[36,0],[54.7,-6.123],[61.3,-20.081],[60,-26.255],[55.55,-31.727],[47.2,-35.744],[34.2,-37.7],[46.05,-39.108],[53.9,-42.731],[58.25,-47.964],[59.6,-54.505],[58.35,-60.089],[54.65,-65.069],[48.55,-68.641],[40,-70],[2,-70],[2,-67.5],[6,-66.5],[6,-3.5],[2,-2.5],[2,0]],"c":true},"ix":2},"nm":"B","mn":"ADBE Vector Shape - Group","hd":false},{"ind":1,"ty":"sh","ix":2,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[-1.867,-2.633],[0,-5.533],[0.4,-2.1],[0.733,-1.566],[1.033,-0.866],[1.2,0]],"o":[[0,0],[0,0],[2.4,0],[1.866,2.634],[0,2.467],[-0.4,2.1],[-0.734,1.567],[-1.034,0.867],[0,0]],"v":[[28,-3.5],[28,-36],[30.1,-36],[36.5,-32.05],[39.3,-19.8],[38.7,-12.95],[37,-7.45],[34.35,-3.8],[31,-2.5]],"c":true},"ix":2},"nm":"B","mn":"ADBE Vector Shape - Group","hd":false},{"ind":2,"ty":"sh","ix":3,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[-1.067,-2.3],[0,-4.066],[1.466,-2.9],[2.066,0]],"o":[[0,0],[0,0],[2.266,0],[1.066,2.3],[0,4.867],[-1.467,2.9],[0,0]],"v":[[28,-38.5],[28,-66.5],[31,-67.5],[36,-64.05],[37.6,-54.5],[35.4,-42.85],[30.1,-38.5]],"c":true},"ix":2},"nm":"B","mn":"ADBE Vector Shape - Group","hd":false}],"nm":"B","np":6,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}]},"fFamily":"GT Sectra Display"},{"ch":"i","size":73,"style":"Super","w":33.2,"data":{"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[31.2,0],[31.2,-2.5],[27.2,-3.5],[27.2,-49.5],[24.7,-49.5],[3,-45.856],[3.3,-43.1],[7.2,-43.1],[7.2,-3.5],[3.2,-2.5],[3.2,0]],"c":true},"ix":2},"nm":"i","mn":"ADBE Vector Shape - Group","hd":false},{"ind":1,"ty":"sh","ix":2,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[8.7,-63.4],[9.7,-54.767],[13.7,-54],[25.3,-54],[26.8,-62.2],[26.1,-70.4],[21.7,-71.3],[10.2,-70.4]],"c":true},"ix":2},"nm":"i","mn":"ADBE Vector Shape - Group","hd":false}],"nm":"i","np":5,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}]},"fFamily":"GT Sectra Display"},{"ch":"e","size":73,"style":"Super","w":50.9,"data":{"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[-1.834,1.067],[-1.667,1.234],[-1.6,1.534],[-1.734,1.934],[0,0],[1.5,-0.366],[2.266,0],[1.6,0.5],[1.4,1.067],[1.066,1.634],[0.6,2.267],[0,0],[0,0],[1.266,2.3],[1.9,1.434],[2.3,0.634],[2.066,0],[3.266,-1.6],[2.433,-2.4],[1.433,-3.2],[0,-3.866],[-1.267,-2.833],[-2.2,-2.033],[-3.067,-1.1],[-3.6,0]],"o":[[1.833,-1.066],[1.666,-1.233],[1.6,-1.533],[0,0],[-1.867,0.934],[-1.5,0.367],[-1.734,0],[-1.6,-0.5],[-1.4,-1.066],[-1.067,-1.633],[0,0],[0,0],[0,-3.333],[-1.267,-2.3],[-1.9,-1.433],[-2.3,-0.633],[-3.667,0.667],[-3.267,1.6],[-2.434,2.4],[-1.434,3.2],[0,3.467],[1.266,2.834],[2.2,2.034],[3.066,1.1],[2.066,-1]],"v":[[33.35,-1.6],[38.6,-5.05],[43.5,-9.2],[48.5,-14.4],[47.1,-16.3],[42.05,-14.35],[36.4,-13.8],[31.4,-14.55],[26.9,-16.9],[23.2,-20.95],[20.7,-26.8],[48.9,-26.8],[48.9,-31.9],[47,-40.35],[42.25,-45.95],[35.95,-49.05],[29.4,-50],[19,-46.6],[10.45,-40.6],[4.65,-32.2],[2.5,-21.6],[4.4,-12.15],[9.6,-4.85],[17.5,-0.15],[27.5,1.5]],"c":true},"ix":2},"nm":"e","mn":"ADBE Vector Shape - Group","hd":false},{"ind":1,"ty":"sh","ix":2,"ks":{"a":0,"k":{"i":[[-0.767,1.767],[-1.534,0],[-0.634,-1.333],[0,-3.666],[0,0],[0,0],[0,1.867]],"o":[[0.766,-1.766],[1.333,0],[0.633,1.334],[0,0],[0,0],[-0.2,-1.466],[0,-4.466]],"v":[[21.05,-43.65],[24.5,-46.3],[27.45,-44.3],[28.4,-36.8],[28.4,-29.3],[20.2,-29.3],[19.9,-34.3]],"c":true},"ix":2},"nm":"e","mn":"ADBE Vector Shape - Group","hd":false}],"nm":"e","np":5,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}]},"fFamily":"GT Sectra Display"},{"ch":"n","size":73,"style":"Super","w":61.7,"data":{"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[-0.734,0.3],[-1,0],[-0.434,-0.666],[0,-1],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0.033,1.134],[0.166,0.867],[0.333,0.634],[0.6,0.6],[1.466,0.567],[3,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0.733,-0.466],[0.733,-0.3],[0.933,0],[0.433,0.667],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,-1.666],[-0.034,-1.133],[-0.167,-0.866],[-0.334,-0.633],[-1,-1.066],[-1.467,-0.566],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[29.7,0],[29.7,-2.5],[27.2,-3.5],[27.2,-36.8],[28.7,-37.7],[30.9,-38.85],[33.5,-39.3],[35.55,-38.3],[36.2,-35.8],[36.2,-3.5],[33.7,-2.5],[33.7,0],[61.2,0],[61.2,-2.5],[57.2,-3.5],[57.2,-35.4],[57.15,-39.6],[56.85,-42.6],[56.1,-44.85],[54.7,-46.7],[51,-49.15],[44.3,-50],[27.2,-39.4],[27.2,-49.5],[24.7,-49.5],[3,-45.856],[3.3,-43.1],[7.2,-43.1],[7.2,-3.5],[3.2,-2.5],[3.2,0]],"c":true},"ix":2},"nm":"n","mn":"ADBE Vector Shape - Group","hd":false}],"nm":"n","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}]},"fFamily":"GT Sectra Display"},{"ch":"v","size":73,"style":"Super","w":54.8,"data":{"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[36.7,-11.3],[25.2,-45],[29.8,-46],[29.8,-48.5],[0.5,-48.5],[0.5,-46],[3,-45],[19.7,2.5],[37.4,-2],[51.3,-45],[54.3,-46],[54.3,-48.5],[43,-48.5],[43,-46],[47.6,-45]],"c":true},"ix":2},"nm":"v","mn":"ADBE Vector Shape - Group","hd":false}],"nm":"v","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}]},"fFamily":"GT Sectra Display"},{"ch":"u","size":73,"style":"Super","w":60.8,"data":{"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0.133,1.067],[0,1.934],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0.7,-0.3],[0.733,0],[0,2.6],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[-0.067,-1.197],[-0.2,-0.897],[-0.367,-0.666],[-0.6,-0.598],[-1.767,-0.631],[-2.534,0],[0,0],[0,0],[0,0]],"o":[[0,0],[-0.334,-1.333],[-0.134,-1.066],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[-0.667,0.334],[-0.7,0.3],[-2.467,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,1.663],[0.066,1.197],[0.2,0.898],[0.366,0.666],[1,0.998],[1.766,0.63],[0,0],[0,0],[0,0],[0,0]],"v":[[58.5,-6.1],[55.4,-6.1],[54.7,-9.7],[54.5,-14.2],[54.5,-49.5],[52.1,-49.5],[31,-45.4],[31,-43],[34.5,-43],[34.5,-11.3],[33.9,-11],[31.85,-10.05],[29.7,-9.6],[26,-13.5],[26,-49.5],[23.5,-49.5],[1.5,-45.4],[1.5,-43],[5,-43],[5,-13.566],[5.1,-9.275],[5.5,-6.133],[6.35,-3.788],[7.8,-1.892],[11.95,0.553],[18.4,1.5],[35,-8.8],[37,0.8],[58.8,-3.6]],"c":true},"ix":2},"nm":"u","mn":"ADBE Vector Shape - Group","hd":false}],"nm":"u","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}]},"fFamily":"GT Sectra Display"}]};

/***/ }),

/***/ "Dtiu":
/***/ (function(module, exports) {

module.exports = require("styled-components");

/***/ }),

/***/ "FbiP":
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__("Gf4D");

/***/ }),

/***/ "G9T2":
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";

// EXTERNAL MODULE: ./node_modules/@babel/runtime-corejs2/core-js/reflect/construct.js
var construct = __webpack_require__("pbKT");
var construct_default = /*#__PURE__*/__webpack_require__.n(construct);

// EXTERNAL MODULE: ./node_modules/@babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral.js
var taggedTemplateLiteral = __webpack_require__("rt45");

// EXTERNAL MODULE: ./node_modules/@babel/runtime-corejs2/helpers/esm/classCallCheck.js
var classCallCheck = __webpack_require__("0iUn");

// EXTERNAL MODULE: ./node_modules/@babel/runtime-corejs2/helpers/esm/createClass.js
var createClass = __webpack_require__("sLSF");

// EXTERNAL MODULE: ./node_modules/@babel/runtime-corejs2/helpers/esm/possibleConstructorReturn.js + 1 modules
var possibleConstructorReturn = __webpack_require__("MI3g");

// EXTERNAL MODULE: ./node_modules/@babel/runtime-corejs2/helpers/esm/getPrototypeOf.js
var getPrototypeOf = __webpack_require__("a7VT");

// EXTERNAL MODULE: ./node_modules/@babel/runtime-corejs2/helpers/esm/inherits.js + 1 modules
var inherits = __webpack_require__("Tit0");

// EXTERNAL MODULE: ./node_modules/@babel/runtime-corejs2/helpers/esm/defineProperty.js
var defineProperty = __webpack_require__("vYYK");

// EXTERNAL MODULE: ./node_modules/styled-jsx/style.js
var style = __webpack_require__("MX0m");
var style_default = /*#__PURE__*/__webpack_require__.n(style);

// EXTERNAL MODULE: external "react"
var external_react_ = __webpack_require__("cDcd");
var external_react_default = /*#__PURE__*/__webpack_require__.n(external_react_);

// EXTERNAL MODULE: ./node_modules/next/link.js
var next_link = __webpack_require__("YFqc");
var link_default = /*#__PURE__*/__webpack_require__.n(next_link);

// EXTERNAL MODULE: external "next/head"
var head_ = __webpack_require__("xnum");
var head_default = /*#__PURE__*/__webpack_require__.n(head_);

// EXTERNAL MODULE: external "react-pose"
var external_react_pose_ = __webpack_require__("R18i");
var external_react_pose_default = /*#__PURE__*/__webpack_require__.n(external_react_pose_);

// EXTERNAL MODULE: external "styled-components"
var external_styled_components_ = __webpack_require__("Dtiu");
var external_styled_components_default = /*#__PURE__*/__webpack_require__.n(external_styled_components_);

// CONCATENATED MODULE: ./components/Desktop-navigation.js








var _templateObject, _templateObject2, _templateObject3, _templateObject4, _templateObject5;

function _callSuper(t, o, e) { return o = Object(getPrototypeOf["a" /* default */])(o), Object(possibleConstructorReturn["a" /* default */])(t, _isNativeReflectConstruct() ? construct_default()(o, e || [], Object(getPrototypeOf["a" /* default */])(t).constructor) : o.apply(t, e)); }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(construct_default()(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }




var Navbar = external_react_pose_default.a.nav({
  open: {
    delayChildren: 1000,
    staggerChildren: 100
  },
  closed: {
    delay: 300
  }
});
var Item = external_react_pose_default.a.li({
  open: {
    opacity: 1
  },
  closed: {
    opacity: 0
  }
});
var Desktop_navigation_Navigation = /*#__PURE__*/function (_Component) {
  function Navigation(props) {
    var _this;
    Object(classCallCheck["a" /* default */])(this, Navigation);
    _this = _callSuper(this, Navigation, [props]);
    Object(defineProperty["a" /* default */])(_this, "animate", function () {
      return _this.setState({
        isOpen: !_this.state.isOpen
      });
    });
    _this.state = {
      openDropdown: ""
    };
    _this.openSelectedDropdown = _this.openSelectedDropdown.bind(_this);
    _this.closeSelectedDropdown = _this.closeSelectedDropdown.bind(_this);
    return _this;
  }
  Object(inherits["a" /* default */])(Navigation, _Component);
  return Object(createClass["a" /* default */])(Navigation, [{
    key: "componentDidMount",
    value: function componentDidMount() {
      setTimeout(this.animate, 100);
    }
  }, {
    key: "closeSelectedDropdown",
    value: function closeSelectedDropdown() {
      this.setState({
        openDropdown: ""
      });
    }
  }, {
    key: "openSelectedDropdown",
    value: function openSelectedDropdown(e) {
      e.preventDefault();
      var openDropdown = e.target.id;
      this.setState({
        openDropdown: openDropdown
      });
    }
  }, {
    key: "render",
    value: function render() {
      var isOpen = this.state.isOpen;
      return /*#__PURE__*/external_react_default.a.createElement(external_react_default.a.Fragment, null, /*#__PURE__*/external_react_default.a.createElement(MyNav, {
        pose: isOpen ? 'open' : 'closed'
      }, /*#__PURE__*/external_react_default.a.createElement(HalfNav, null, /*#__PURE__*/external_react_default.a.createElement(OneLink, null, /*#__PURE__*/external_react_default.a.createElement(link_default.a, {
        prefetch: true,
        href: "/marques"
      }, /*#__PURE__*/external_react_default.a.createElement(OneLinkA, null, "Marques"))), /*#__PURE__*/external_react_default.a.createElement(OneLink, null, /*#__PURE__*/external_react_default.a.createElement("div", {
        className: "jsx-3481854792" + " " + "one-dropdown-link"
      }, /*#__PURE__*/external_react_default.a.createElement(link_default.a, {
        href: "/lunettes"
      }, /*#__PURE__*/external_react_default.a.createElement(OneLinkA, {
        id: "openLunettes",
        onMouseEnter: this.openSelectedDropdown,
        className: "one-link"
      }, "Lunettes")), /*#__PURE__*/external_react_default.a.createElement("div", {
        id: "openLunettes",
        onMouseLeave: this.closeSelectedDropdown,
        className: "jsx-3481854792" + " " + ((this.state.openDropdown === "openLunettes" ? "active-dropdown-link-container" : "dropdown-link-container") || "")
      }, /*#__PURE__*/external_react_default.a.createElement("div", {
        className: "jsx-3481854792" + " " + "triangle"
      }), /*#__PURE__*/external_react_default.a.createElement(link_default.a, {
        prefetch: true,
        href: "/lunettes-genre?type=Femme"
      }, /*#__PURE__*/external_react_default.a.createElement(OneLinkA, null, "Femmes")), /*#__PURE__*/external_react_default.a.createElement(link_default.a, {
        prefetch: true,
        href: "/lunettes-genre?type=Homme"
      }, /*#__PURE__*/external_react_default.a.createElement(OneLinkA, null, "Hommes")), /*#__PURE__*/external_react_default.a.createElement(link_default.a, {
        prefetch: true,
        href: "/lunettes-genre?type=Enfant"
      }, /*#__PURE__*/external_react_default.a.createElement(OneLinkA, null, "Enfants"))))), /*#__PURE__*/external_react_default.a.createElement(OneLink, null, /*#__PURE__*/external_react_default.a.createElement(link_default.a, {
        prefetch: true,
        href: "/verres"
      }, /*#__PURE__*/external_react_default.a.createElement(OneLinkA, null, "Verres"))), /*#__PURE__*/external_react_default.a.createElement(OneLink, null, /*#__PURE__*/external_react_default.a.createElement(link_default.a, {
        prefetch: true,
        href: "/maison"
      }, /*#__PURE__*/external_react_default.a.createElement(OneLinkA, null, "La maison")))), /*#__PURE__*/external_react_default.a.createElement(link_default.a, {
        prefetch: true,
        href: "/"
      }, /*#__PURE__*/external_react_default.a.createElement("a", {
        className: "jsx-3481854792" + " " + "logo-home"
      }, /*#__PURE__*/external_react_default.a.createElement("img", {
        src: "/static/images/Navbar_icon_logo.svg",
        alt: "La Rochelle Optique logo",
        className: "jsx-3481854792"
      }))), /*#__PURE__*/external_react_default.a.createElement(HalfNavRight, null, /*#__PURE__*/external_react_default.a.createElement(OneLink, null, /*#__PURE__*/external_react_default.a.createElement(link_default.a, {
        prefetch: true,
        href: "/equipe"
      }, /*#__PURE__*/external_react_default.a.createElement(OneLinkA, null, "L'\xE9quipe"))), /*#__PURE__*/external_react_default.a.createElement(OneLink, null, /*#__PURE__*/external_react_default.a.createElement(link_default.a, {
        prefetch: true,
        href: "/services"
      }, /*#__PURE__*/external_react_default.a.createElement(OneLinkA, null, "Services"))), /*#__PURE__*/external_react_default.a.createElement(OneLink, null, /*#__PURE__*/external_react_default.a.createElement(link_default.a, {
        prefetch: true,
        href: "/blog"
      }, /*#__PURE__*/external_react_default.a.createElement(OneLinkA, null, "Blog"))), /*#__PURE__*/external_react_default.a.createElement(OneLink, null, /*#__PURE__*/external_react_default.a.createElement("div", {
        className: "jsx-3481854792" + " " + "one-dropdown-link"
      }, /*#__PURE__*/external_react_default.a.createElement(link_default.a, {
        href: "/nous-rejoindre"
      }, /*#__PURE__*/external_react_default.a.createElement(OneLinkA, {
        id: "openApropos",
        onMouseEnter: this.openSelectedDropdown,
        className: "one-link"
      }, "\xC0 propos")), /*#__PURE__*/external_react_default.a.createElement("div", {
        id: "openApropos",
        onMouseLeave: this.closeSelectedDropdown,
        className: "jsx-3481854792" + " " + ((this.state.openDropdown === "openApropos" ? "active-dropdown-link-container" : "dropdown-link-container") || "")
      }, /*#__PURE__*/external_react_default.a.createElement("div", {
        className: "jsx-3481854792" + " " + "triangle"
      }), /*#__PURE__*/external_react_default.a.createElement(link_default.a, {
        prefetch: true,
        href: "/nous-rejoindre"
      }, /*#__PURE__*/external_react_default.a.createElement(OneLinkA, null, "Recrutement")), /*#__PURE__*/external_react_default.a.createElement(link_default.a, {
        prefetch: true,
        href: "/contact"
      }, /*#__PURE__*/external_react_default.a.createElement(OneLinkA, null, "Nous contacter"))))))), /*#__PURE__*/external_react_default.a.createElement(style_default.a, {
        id: "3481854792"
      }, [".active-dropdown-link-container{position:absolute;width:250px;top:35px;left:-108px;padding:19%;display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-flex-direction:column;-ms-flex-direction:column;flex-direction:column;-webkit-align-items:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;background-color:#f2f2ed;z-index:2;}", ".active-dropdown-link-container a{margin:5%;}", ".triangle{position:absolute;top:-15px;width:0;height:0;border-left:15px solid transparent;border-right:15px solid transparent;border-bottom:15px solid #f2f2ed;}", ".dropdown-link-container{display:none;}", ".one-dropdown-link{cursor:pointer;position:relative;text-align:center;-webkit-text-decoration:none;text-decoration:none;font-size:17px;font-weight:normal;font-style:normal;font-stretch:normal;line-height:normal;-webkit-letter-spacing:normal;-moz-letter-spacing:normal;-ms-letter-spacing:normal;letter-spacing:normal;text-align:center;color:rgba(36,41,48,0.6);}", ".one-dropdown-link a{-webkit-text-decoration:none;text-decoration:none;}", ".active-dropdown-link-container .one-link{margin:5%;}", "@media (max-width:768px){.summary-container{display:none;}}"]));
    }
  }]);
}(external_react_["Component"]);
/* harmony default export */ var Desktop_navigation = (Desktop_navigation_Navigation);
var MyNav = external_styled_components_default()(Navbar)(_templateObject || (_templateObject = Object(taggedTemplateLiteral["a" /* default */])(["\n      width: 90%;\n      padding: 0 5%;\n      height: 174px;\n      display: flex;\n      justify-content: space-between;\n      align-items: center;\n      transition: all 0.7s;\n      background-color: white;\n  @media (max-width: 768px){\n          display: none;\n      }\n    "])));
var OneLink = external_styled_components_default()(Item)(_templateObject2 || (_templateObject2 = Object(taggedTemplateLiteral["a" /* default */])(["\n    cursor: pointer;\n    list-style-type: none;\n    opacity: 0;\n    position: relative;\n    \n    "])));
var OneLinkA = external_styled_components_default.a.a(_templateObject3 || (_templateObject3 = Object(taggedTemplateLiteral["a" /* default */])(["\n      display: block;\n      white-space: nowrap;\n      text-decoration: none;\n      font-family: Averta;\n      font-size: 17px;\n      font-weight: normal;\n      font-style: normal;\n      font-stretch: normal;\n      line-height: normal;\n      letter-spacing: normal;\n      text-align: center;\n      color: var(--dark-grey);\n      :hover {\n      color: #feb523;\n    }\n    "])));
var HalfNav = external_styled_components_default.a.div(_templateObject4 || (_templateObject4 = Object(taggedTemplateLiteral["a" /* default */])(["\n    width: 33%;\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    "])));
var HalfNavRight = external_styled_components_default.a.div(_templateObject5 || (_templateObject5 = Object(taggedTemplateLiteral["a" /* default */])(["\n    width: 35%;\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n"])));
// CONCATENATED MODULE: ./components/myNavBar/SlideDrawer/DrawerToggleButton.js

var DrawerToggleButton_templateObject, DrawerToggleButton_templateObject2;


var DrawerToggleButton_DrawerToggleButton = function DrawerToggleButton(props) {
  return /*#__PURE__*/external_react_default.a.createElement(ToggleButton, {
    onClick: props.click
  }, /*#__PURE__*/external_react_default.a.createElement(Image, {
    src: "static/images/menu-icon.svg",
    alt: "menu-icon"
  }));
};
/* harmony default export */ var SlideDrawer_DrawerToggleButton = (DrawerToggleButton_DrawerToggleButton);
var ToggleButton = external_styled_components_default.a.button(DrawerToggleButton_templateObject || (DrawerToggleButton_templateObject = Object(taggedTemplateLiteral["a" /* default */])(["\nbackground: transparent;\nborder: none;\ncursor: pointer;\npadding: 0;\nbox-sizing: border-box;\n:focus {\n    outline: none;\n}\n"])));
var Image = external_styled_components_default.a.img(DrawerToggleButton_templateObject2 || (DrawerToggleButton_templateObject2 = Object(taggedTemplateLiteral["a" /* default */])(["\n@media (max-wdth: 768px){\n    margin-right: 8%;\n}\n"])));
// CONCATENATED MODULE: ./components/myNavBar/Toolbar/Toolbar.js

var Toolbar_templateObject;





var Toolbar_toolbar = function toolbar(props) {
  return /*#__PURE__*/external_react_default.a.createElement(Toolbar_Toolbar, null, /*#__PURE__*/external_react_default.a.createElement(SlideDrawer_DrawerToggleButton, {
    click: props.drawerClickHandler
  }));
};
/* harmony default export */ var Toolbar = (Toolbar_toolbar);
var Toolbar_Toolbar = external_styled_components_default.a.div(Toolbar_templateObject || (Toolbar_templateObject = Object(taggedTemplateLiteral["a" /* default */])(["\ndisplay: none;\nposition: absolute;\ntop: 30px;\nright: 20px;\n@media (max-width: 1158px) {\ndisplay: flex;\nright: 15px;\n}\n"])));
// CONCATENATED MODULE: ./components/myNavBar/SlideDrawer/SlideDrawer.js







function SlideDrawer_callSuper(t, o, e) { return o = Object(getPrototypeOf["a" /* default */])(o), Object(possibleConstructorReturn["a" /* default */])(t, SlideDrawer_isNativeReflectConstruct() ? construct_default()(o, e || [], Object(getPrototypeOf["a" /* default */])(t).constructor) : o.apply(t, e)); }
function SlideDrawer_isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(construct_default()(Boolean, [], function () {})); } catch (t) {} return (SlideDrawer_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }


var SlideDrawer_SlideDrawer = /*#__PURE__*/function (_React$Component) {
  function SlideDrawer(props) {
    var _this;
    Object(classCallCheck["a" /* default */])(this, SlideDrawer);
    _this = SlideDrawer_callSuper(this, SlideDrawer, [props]);
    _this.state = {
      openDropdown: ""
    };
    // this.openSelectedDropdown = this.openSelectedDropdown.bind(this);
    // this.closeSelectedDropdown = this.closeSelectedDropdown.bind(this);
    _this.toggleDropdown = _this.toggleDropdown.bind(_this);
    return _this;
  }
  Object(inherits["a" /* default */])(SlideDrawer, _React$Component);
  return Object(createClass["a" /* default */])(SlideDrawer, [{
    key: "toggleDropdown",
    value: function toggleDropdown(e) {
      e.preventDefault();
      var openDropdown = e.target.id;
      if (this.state.openDropdown !== openDropdown) {
        this.setState({
          openDropdown: openDropdown
        });
      } else {
        this.setState({
          openDropdown: ""
        });
      }
    }
  }, {
    key: "render",
    value: function render() {
      var drawerClasses = 'side-drawer';
      if (this.props.show) {
        drawerClasses = 'side-drawer open';
      }
      return /*#__PURE__*/external_react_default.a.createElement("nav", {
        className: "jsx-2145072426" + " " + (drawerClasses || "")
      }, /*#__PURE__*/external_react_default.a.createElement("img", {
        onClick: this.props.click,
        src: "static/images/close.svg",
        alt: "close logo",
        className: "jsx-2145072426"
      }), /*#__PURE__*/external_react_default.a.createElement("img", {
        src: "/static/images/HomePage/Mobile/Homepage_herosection_img_leftplant_mobile.png",
        alt: "tache background",
        className: "jsx-2145072426" + " " + "sidedrawer-tache-background"
      }), /*#__PURE__*/external_react_default.a.createElement("ul", {
        className: "jsx-2145072426"
      }, /*#__PURE__*/external_react_default.a.createElement("div", {
        style: {
          height: "90px",
          width: "100%",
          backgroundColor: 'white',
          marginBottom: "10%"
        },
        className: "jsx-2145072426"
      }, /*#__PURE__*/external_react_default.a.createElement(link_default.a, {
        prefetch: true,
        href: "/"
      }, /*#__PURE__*/external_react_default.a.createElement("img", {
        style: {
          position: 'absolute',
          left: '20px',
          top: '20px',
          width: "70px"
        },
        onClick: this.props.click,
        src: "/static/images/Navbar_icon_logo.svg",
        alt: "close logo",
        className: "jsx-2145072426"
      }))), /*#__PURE__*/external_react_default.a.createElement("li", {
        className: "jsx-2145072426"
      }, " ", /*#__PURE__*/external_react_default.a.createElement(link_default.a, {
        prefetch: true,
        href: "/marques"
      }, /*#__PURE__*/external_react_default.a.createElement("a", {
        onClick: this.props.click,
        className: "jsx-2145072426"
      }, "Marques"))), /*#__PURE__*/external_react_default.a.createElement("li", {
        id: "openLunettes",
        onClick: this.toggleDropdown,
        className: "jsx-2145072426" + " " + "principal-link"
      }, "Lunettes"), /*#__PURE__*/external_react_default.a.createElement("div", {
        className: "jsx-2145072426" + " " + ((this.state.openDropdown === "openLunettes" ? "mobile-active-dropdown-link-container" : "mobile-dropdown-link-container") || "")
      }, /*#__PURE__*/external_react_default.a.createElement("li", {
        className: "jsx-2145072426"
      }, /*#__PURE__*/external_react_default.a.createElement(link_default.a, null, /*#__PURE__*/external_react_default.a.createElement("a", {
        href: "lunettes-genre-mobile?type=".concat("Femme"),
        className: "jsx-2145072426" + " " + "secondary-link"
      }, "Femme"))), /*#__PURE__*/external_react_default.a.createElement("li", {
        className: "jsx-2145072426"
      }, /*#__PURE__*/external_react_default.a.createElement(link_default.a, null, /*#__PURE__*/external_react_default.a.createElement("a", {
        href: "lunettes-genre-mobile?type=".concat("Homme"),
        className: "jsx-2145072426" + " " + "secondary-link"
      }, "Homme"))), /*#__PURE__*/external_react_default.a.createElement("li", {
        className: "jsx-2145072426"
      }, /*#__PURE__*/external_react_default.a.createElement(link_default.a, null, /*#__PURE__*/external_react_default.a.createElement("a", {
        href: "lunettes-genre-mobile?type=".concat("Enfant"),
        className: "jsx-2145072426" + " " + "secondary-link"
      }, "Enfant")))), /*#__PURE__*/external_react_default.a.createElement("li", {
        className: "jsx-2145072426"
      }, " ", /*#__PURE__*/external_react_default.a.createElement(link_default.a, {
        href: "/verres"
      }, /*#__PURE__*/external_react_default.a.createElement("a", {
        onClick: this.props.click,
        className: "jsx-2145072426"
      }, "Verres")), " "), /*#__PURE__*/external_react_default.a.createElement("li", {
        className: "jsx-2145072426"
      }, " ", /*#__PURE__*/external_react_default.a.createElement(link_default.a, {
        href: "/maison"
      }, /*#__PURE__*/external_react_default.a.createElement("a", {
        onClick: this.props.click,
        className: "jsx-2145072426"
      }, "La maison"))), /*#__PURE__*/external_react_default.a.createElement("li", {
        className: "jsx-2145072426"
      }, " ", /*#__PURE__*/external_react_default.a.createElement(link_default.a, {
        href: "/equipe"
      }, /*#__PURE__*/external_react_default.a.createElement("a", {
        onClick: this.props.click,
        className: "jsx-2145072426"
      }, "L'\xE9quipe"))), /*#__PURE__*/external_react_default.a.createElement("li", {
        className: "jsx-2145072426"
      }, " ", /*#__PURE__*/external_react_default.a.createElement(link_default.a, {
        href: "/services"
      }, /*#__PURE__*/external_react_default.a.createElement("a", {
        onClick: this.props.click,
        className: "jsx-2145072426"
      }, "Services")), " "), /*#__PURE__*/external_react_default.a.createElement("li", {
        id: "openContact",
        onClick: this.toggleDropdown,
        className: "jsx-2145072426" + " " + "principal-link"
      }, "\xC0 propos"), /*#__PURE__*/external_react_default.a.createElement("div", {
        className: "jsx-2145072426" + " " + ((this.state.openDropdown === "openContact" ? "mobile-active-dropdown-link-container" : "mobile-dropdown-link-container") || "")
      }, /*#__PURE__*/external_react_default.a.createElement("li", {
        className: "jsx-2145072426"
      }, /*#__PURE__*/external_react_default.a.createElement(link_default.a, null, /*#__PURE__*/external_react_default.a.createElement("a", {
        href: "/nous-rejoindre",
        className: "jsx-2145072426" + " " + "secondary-link"
      }, "Recrutement"))), /*#__PURE__*/external_react_default.a.createElement("li", {
        className: "jsx-2145072426"
      }, /*#__PURE__*/external_react_default.a.createElement(link_default.a, null, /*#__PURE__*/external_react_default.a.createElement("a", {
        href: "/contact",
        className: "jsx-2145072426" + " " + "secondary-link"
      }, "Contact")))), /*#__PURE__*/external_react_default.a.createElement("li", {
        className: "jsx-2145072426"
      }, " ", /*#__PURE__*/external_react_default.a.createElement(link_default.a, {
        href: "/blog"
      }, /*#__PURE__*/external_react_default.a.createElement("a", {
        onClick: this.props.click,
        className: "jsx-2145072426"
      }, "Blog")))), /*#__PURE__*/external_react_default.a.createElement(style_default.a, {
        id: "2145072426"
      }, [".mobile-active-dropdown-link-container{display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-flex-direction:column;-ms-flex-direction:column;flex-direction:column;-webkit-align-items:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;}", ".mobile-dropdown-link-container{display:none;}", ".side-drawer{height:100%;background:#f2f2ed;position:fixed;top:0;right:0;width:100vw;height:100vh;z-index:1003;-webkit-transform:translateX(100%);-ms-transform:translateX(100%);transform:translateX(100%);-webkit-transition:all 1s ease;transition:all 1s ease;}", ".side-drawer.open{-webkit-transform:translateX(0);-ms-transform:translateX(0);transform:translateX(0);}", ".side-drawer ul,.side-drawer.open ul{display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;padding:0;margin:0;-webkit-flex-direction:column;-ms-flex-direction:column;flex-direction:column;-webkit-align-items:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;}", ".side-drawer img{display:none;}", ".side-drawer.open img{display:block;position:absolute;top:30px;right:20px;}", ".side-drawer.open .cart-mobile{display:block;position:relative;top:auto;right:auto;}", ".cart-checkout-mobile{display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-align-items:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;}", ".side-drawer ul li{list-style-type:none;}", ".side-drawer ul a,.side-drawer.open ul a,.principal-link{-webkit-text-decoration:none;text-decoration:none;text-align:center;font-size:25px;font-weight:900;font-style:normal;font-stretch:normal;line-height:2.2;-webkit-letter-spacing:normal;-moz-letter-spacing:normal;-ms-letter-spacing:normal;letter-spacing:normal;text-align:center;color:var(--dark-blue-grey);}", ".side-drawer ul li,.side-drawer.open ul li{-webkit-text-decoration:none;text-decoration:none;text-align:center;font-size:25px;font-weight:900;font-style:normal;font-stretch:normal;line-height:2.2;-webkit-letter-spacing:normal;-moz-letter-spacing:normal;-ms-letter-spacing:normal;letter-spacing:normal;text-align:center;color:var(--dark-blue-grey);margin-left:10px;}", ".side-drawer ul .secondary-link,.side-drawer.open ul .secondary-link{-webkit-text-decoration:none;text-decoration:none;text-align:center;font-size:17px;font-weight:900;font-style:normal;font-stretch:normal;line-height:2.2;-webkit-letter-spacing:normal;-moz-letter-spacing:normal;-ms-letter-spacing:normal;letter-spacing:normal;text-align:center;color:var(--dark-blue-grey);}", ".side-drawer.open ul .last-one:hover{color:white;border-bottom:2px solid white;}", ".side-drawer.open .sidedrawer-tache-background{position:absolute;left:0;bottom:1O%;width:148px;}"]));
    }
  }]);
}(external_react_default.a.Component);
;
/* harmony default export */ var myNavBar_SlideDrawer_SlideDrawer = (SlideDrawer_SlideDrawer);
// CONCATENATED MODULE: ./components/myNavBar/Backdrop/Backdrop.js








var Backdrop_templateObject;
function Backdrop_callSuper(t, o, e) { return o = Object(getPrototypeOf["a" /* default */])(o), Object(possibleConstructorReturn["a" /* default */])(t, Backdrop_isNativeReflectConstruct() ? construct_default()(o, e || [], Object(getPrototypeOf["a" /* default */])(t).constructor) : o.apply(t, e)); }
function Backdrop_isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(construct_default()(Boolean, [], function () {})); } catch (t) {} return (Backdrop_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }


var Backdrop_Backdrop = /*#__PURE__*/function (_Component) {
  function Backdrop() {
    var _this;
    Object(classCallCheck["a" /* default */])(this, Backdrop);
    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    _this = Backdrop_callSuper(this, Backdrop, [].concat(args));
    Object(defineProperty["a" /* default */])(_this, "state", {});
    return _this;
  }
  Object(inherits["a" /* default */])(Backdrop, _Component);
  return Object(createClass["a" /* default */])(Backdrop, [{
    key: "render",
    value: function render() {
      return /*#__PURE__*/external_react_default.a.createElement(Drop, {
        onClick: this.props.click
      });
    }
  }]);
}(external_react_["Component"]);
/* harmony default export */ var myNavBar_Backdrop_Backdrop = (Backdrop_Backdrop);
var Drop = external_styled_components_default.a.div(Backdrop_templateObject || (Backdrop_templateObject = Object(taggedTemplateLiteral["a" /* default */])(["\n    position: fixed;\n    width: 100vw;\n    height: 100%;\n    background: rgba(0, 0, 0, 0.8);\n    left: 0;\n    top: 0;\n    z-index: 100;\n"])));
// EXTERNAL MODULE: ./components/_Abstract/TagManager/index.js
var TagManager = __webpack_require__("1M0C");

// CONCATENATED MODULE: ./components/_Abstract/TagManager-ScrollLocator/index.js








var TagManager_ScrollLocator_templateObject;
function TagManager_ScrollLocator_callSuper(t, o, e) { return o = Object(getPrototypeOf["a" /* default */])(o), Object(possibleConstructorReturn["a" /* default */])(t, TagManager_ScrollLocator_isNativeReflectConstruct() ? construct_default()(o, e || [], Object(getPrototypeOf["a" /* default */])(t).constructor) : o.apply(t, e)); }
function TagManager_ScrollLocator_isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(construct_default()(Boolean, [], function () {})); } catch (t) {} return (TagManager_ScrollLocator_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }


var TagManager_ScrollLocator_ScrollLocator = /*#__PURE__*/function (_React$Component) {
  function ScrollLocator() {
    var _this;
    Object(classCallCheck["a" /* default */])(this, ScrollLocator);
    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    _this = TagManager_ScrollLocator_callSuper(this, ScrollLocator, [].concat(args));
    Object(defineProperty["a" /* default */])(_this, "mainDiv", null);
    return _this;
  }
  Object(inherits["a" /* default */])(ScrollLocator, _React$Component);
  return Object(createClass["a" /* default */])(ScrollLocator, [{
    key: "componentDidMount",
    value: function componentDidMount() {
      //Retrieves main div when component is mounted
      this.mainDiv = window.document.getElementById("header");
    }
  }, {
    key: "render",
    value: function render() {
      return /*#__PURE__*/external_react_default.a.createElement("span", null, /*#__PURE__*/external_react_default.a.createElement(ScrollLoc, {
        id: "id-scroll-25",
        div: this.mainDiv,
        perCent: 0.25
      }), /*#__PURE__*/external_react_default.a.createElement(ScrollLoc, {
        id: "id-scroll-50",
        div: this.mainDiv,
        perCent: 0.50
      }), /*#__PURE__*/external_react_default.a.createElement(ScrollLoc, {
        id: "id-scroll-75",
        div: this.mainDiv,
        perCent: 0.75
      }));
    }
  }]);
}(external_react_default.a.Component);

var ScrollLoc = external_styled_components_default.a.div(TagManager_ScrollLocator_templateObject || (TagManager_ScrollLocator_templateObject = Object(taggedTemplateLiteral["a" /* default */])(["\n  position: absolute;\n  top: ", ";\n  height: 50px;\n  width: 50px;\n"])), function (props) {
  return props.div && "".concat(props.div.scrollHeight * props.perCent, " px");
});
// EXTERNAL MODULE: external "next/router"
var router_ = __webpack_require__("4Q3z");
var router_default = /*#__PURE__*/__webpack_require__.n(router_);

// CONCATENATED MODULE: ./components/_Abstract/helpers/index.js
function trackPageView(url) {
  try {
    window.gtag('config', 'UA-146911573-1', {
      page_location: url
    });
  } catch (error) {}
}
// CONCATENATED MODULE: ./components/Layout/index.js








var Layout_templateObject, Layout_templateObject2, Layout_templateObject3, Layout_templateObject4, Layout_templateObject5, _templateObject6, _templateObject7, _templateObject8, _templateObject9, _templateObject10, _templateObject11, _templateObject12;

function Layout_callSuper(t, o, e) { return o = Object(getPrototypeOf["a" /* default */])(o), Object(possibleConstructorReturn["a" /* default */])(t, Layout_isNativeReflectConstruct() ? construct_default()(o, e || [], Object(getPrototypeOf["a" /* default */])(t).constructor) : o.apply(t, e)); }
function Layout_isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(construct_default()(Boolean, [], function () {})); } catch (t) {} return (Layout_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }












// 
// GTM-ND5LH2S
var Layout_Layout = /*#__PURE__*/function (_Component) {
  function Layout(props) {
    var _this;
    Object(classCallCheck["a" /* default */])(this, Layout);
    _this = Layout_callSuper(this, Layout, [props]);
    Object(defineProperty["a" /* default */])(_this, "drawerToggleClickHandler", function () {
      _this.setState(function (prevState) {
        return {
          slideDrawerOpen: !prevState.slideDrawerOpen
        };
      });
    });
    Object(defineProperty["a" /* default */])(_this, "backdropClickHandler", function () {
      _this.setState({
        slideDrawerOpen: false
      });
    });
    _this.state = {
      slideDrawerOpen: false,
      displayMobile: false
    }, _this.layoutRef = external_react_default.a.createRef();
    return _this;
  }
  Object(inherits["a" /* default */])(Layout, _Component);
  return Object(createClass["a" /* default */])(Layout, [{
    key: "componentDidMount",
    value: function componentDidMount() {
      if (this.layoutRef.current.clientWidth <= 768) {
        this.setState({
          displayMobile: true
        });
      }
      router_default.a.onRouteChangeStart = function (url) {
        trackPageView(url);
      };
    }
  }, {
    key: "render",
    value: function render() {
      var backdrop;
      var slideDrawer;
      if (this.state.slideDrawerOpen) {
        backdrop = /*#__PURE__*/external_react_default.a.createElement(myNavBar_Backdrop_Backdrop, {
          click: this.backdropClickHandler
        });
      }
      var _this$props = this.props,
        children = _this$props.children,
        title = _this$props.title,
        description = _this$props.description,
        bannerImage = _this$props.bannerImage,
        titleBorder = _this$props.titleBorder,
        bannerImageLeft = _this$props.bannerImageLeft,
        bannerTitle = _this$props.bannerTitle,
        bannerSub = _this$props.bannerSub,
        white = _this$props.white,
        home = _this$props.home,
        ogTitle = _this$props.ogTitle,
        ogDescription = _this$props.ogDescription,
        ogUrl = _this$props.ogUrl,
        ogImage = _this$props.ogImage;
      return /*#__PURE__*/external_react_default.a.createElement(external_react_default.a.Fragment, null, /*#__PURE__*/external_react_default.a.createElement(head_default.a, null, /*#__PURE__*/external_react_default.a.createElement(TagManager_ScrollLocator_ScrollLocator, null), /*#__PURE__*/external_react_default.a.createElement(TagManager["a" /* default */], {
        gtmId: "GTM-ND5LH2S"
      }), /*#__PURE__*/external_react_default.a.createElement("title", {
        className: style_default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      }, title), /*#__PURE__*/external_react_default.a.createElement("meta", {
        name: "description",
        content: description,
        className: style_default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      }), /*#__PURE__*/external_react_default.a.createElement("meta", {
        property: "og:title",
        content: ogTitle,
        className: style_default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      }), /*#__PURE__*/external_react_default.a.createElement("meta", {
        property: "og:description",
        content: ogDescription,
        className: style_default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      }), /*#__PURE__*/external_react_default.a.createElement("meta", {
        property: "og:image",
        content: ogImage && ogImage.url,
        className: style_default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      }), /*#__PURE__*/external_react_default.a.createElement("meta", {
        property: "og:image:alt",
        content: ogImage && ogImage.alt,
        className: style_default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      }), /*#__PURE__*/external_react_default.a.createElement("meta", {
        property: "og:url",
        content: ogUrl,
        className: style_default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      })), /*#__PURE__*/external_react_default.a.createElement("header", {
        id: "header",
        ref: this.layoutRef,
        className: style_default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]]) + " " + "fixed-header"
      }, /*#__PURE__*/external_react_default.a.createElement("div", {
        className: style_default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]]) + " " + "header-wrapper"
      }, /*#__PURE__*/external_react_default.a.createElement(Desktop_navigation, null), /*#__PURE__*/external_react_default.a.createElement(LinkContainer, null, /*#__PURE__*/external_react_default.a.createElement(link_default.a, {
        href: "tel:0546415880"
      }, /*#__PURE__*/external_react_default.a.createElement("a", {
        style: {
          padding: "10px 15px",
          fontSize: "13px"
        },
        className: style_default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]]) + " " + "btn"
      }, "05 46 41 58 80"))), /*#__PURE__*/external_react_default.a.createElement(link_default.a, {
        prefetch: true,
        href: "/"
      }, /*#__PURE__*/external_react_default.a.createElement(ImageLogo, {
        src: "/static/images/Navbar_icon_logo.svg",
        alt: "menu-icon"
      })), /*#__PURE__*/external_react_default.a.createElement(Toolbar, {
        drawerClickHandler: this.drawerToggleClickHandler
      }), /*#__PURE__*/external_react_default.a.createElement(myNavBar_SlideDrawer_SlideDrawer, {
        show: this.state.slideDrawerOpen,
        click: this.backdropClickHandler
      }), backdrop)), /*#__PURE__*/external_react_default.a.createElement("div", {
        className: style_default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]]) + " " + "header-banner-container"
      }, /*#__PURE__*/external_react_default.a.createElement("img", {
        src: bannerImage ? this.state.displayMobile && bannerImage.mobile ? bannerImage.mobile.url : bannerImage.url : "",
        alt: bannerImage ? bannerImage.alt : "banner image",
        className: style_default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]]) + " " + "banner-img-right"
      }), /*#__PURE__*/external_react_default.a.createElement("img", {
        src: bannerImageLeft ? this.state.displayMobile && bannerImageLeft.mobile ? bannerImageLeft.mobile.url : bannerImageLeft.url : "/static/images/HomePage/Section1/Homepage_herosection_img_leftplant.png",
        alt: bannerImageLeft ? bannerImageLeft.alt : "banner image",
        className: style_default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]]) + " " + "banner-img-left"
      }), /*#__PURE__*/external_react_default.a.createElement("div", {
        className: style_default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]]) + " " + "header-title-container"
      }, /*#__PURE__*/external_react_default.a.createElement("h4", {
        className: style_default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      }, bannerSub), /*#__PURE__*/external_react_default.a.createElement("h1", {
        className: style_default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      }, bannerTitle))), children, /*#__PURE__*/external_react_default.a.createElement(Footer, null, /*#__PURE__*/external_react_default.a.createElement(FooterMain, null, /*#__PURE__*/external_react_default.a.createElement(LogoConatiner, null, /*#__PURE__*/external_react_default.a.createElement("img", {
        src: "/static/images/Navbar_icon_logo.svg",
        alt: "logo La rochelle optique",
        className: style_default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      })), /*#__PURE__*/external_react_default.a.createElement(ListConatiner, null, /*#__PURE__*/external_react_default.a.createElement(List, null, /*#__PURE__*/external_react_default.a.createElement(ListTitle, null, "Services"), /*#__PURE__*/external_react_default.a.createElement(link_default.a, {
        href: "/maison"
      }, /*#__PURE__*/external_react_default.a.createElement(ListeElement, null, "La maison")), /*#__PURE__*/external_react_default.a.createElement(link_default.a, {
        href: "/equipe"
      }, /*#__PURE__*/external_react_default.a.createElement(ListeElement, null, "L'\xE9quipe")), /*#__PURE__*/external_react_default.a.createElement(link_default.a, {
        href: "services"
      }, /*#__PURE__*/external_react_default.a.createElement(ListeElement, null, "Services")), /*#__PURE__*/external_react_default.a.createElement(link_default.a, {
        href: "/blog"
      }, /*#__PURE__*/external_react_default.a.createElement(ListeElement, null, "Blog")), /*#__PURE__*/external_react_default.a.createElement(link_default.a, {
        href: "/nous-rejoindre"
      }, /*#__PURE__*/external_react_default.a.createElement(ListeElement, null, "Recrutement")), /*#__PURE__*/external_react_default.a.createElement(link_default.a, {
        href: "/contact"
      }, /*#__PURE__*/external_react_default.a.createElement(ListeElement, null, "Nous contacter"))), /*#__PURE__*/external_react_default.a.createElement(List, null, /*#__PURE__*/external_react_default.a.createElement(ListTitle, null, "Produits"), /*#__PURE__*/external_react_default.a.createElement(link_default.a, {
        href: this.state.displayMobile ? "lunettes-genre-mobile?type=".concat("Homme") : "lunettes-genre?type=".concat("Homme")
      }, /*#__PURE__*/external_react_default.a.createElement(ListeElement, null, "Hommes")), /*#__PURE__*/external_react_default.a.createElement(link_default.a, {
        href: this.state.displayMobile ? "lunettes-genre-mobile?type=".concat("Femme") : "lunettes-genre?type=".concat("Femme")
      }, /*#__PURE__*/external_react_default.a.createElement(ListeElement, null, "Femmes")), /*#__PURE__*/external_react_default.a.createElement(link_default.a, {
        href: this.state.displayMobile ? "lunettes-genre-mobile?type=".concat("Enfant") : "lunettes-genre?type=".concat("Enfant")
      }, /*#__PURE__*/external_react_default.a.createElement(ListeElement, null, "Enfants")), /*#__PURE__*/external_react_default.a.createElement(link_default.a, {
        href: "/marques"
      }, /*#__PURE__*/external_react_default.a.createElement(ListeElement, null, "Marques")), /*#__PURE__*/external_react_default.a.createElement(link_default.a, {
        href: "/verres"
      }, /*#__PURE__*/external_react_default.a.createElement(ListeElement, null, "Verres"))), /*#__PURE__*/external_react_default.a.createElement(List, null, /*#__PURE__*/external_react_default.a.createElement(ListTitle, null, "L\xE9gal"), /*#__PURE__*/external_react_default.a.createElement(link_default.a, {
        href: "/politique-de-confidentialite"
      }, /*#__PURE__*/external_react_default.a.createElement(ListeElement, null, "Confidentialit\xE9")), /*#__PURE__*/external_react_default.a.createElement(link_default.a, {
        href: "/cookies"
      }, /*#__PURE__*/external_react_default.a.createElement(ListeElement, null, "Cookies"))))), /*#__PURE__*/external_react_default.a.createElement(FooterBottom, null, /*#__PURE__*/external_react_default.a.createElement(BottomText, null, "\xA9 2020 La Rochelle Optique \u2022 Tous droits r\xE9serv\xE9s"), /*#__PURE__*/external_react_default.a.createElement(BottomLogos, null, /*#__PURE__*/external_react_default.a.createElement("a", {
        target: "_blank",
        href: "https://www.facebook.com/Larochelleoptique/",
        className: style_default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      }, /*#__PURE__*/external_react_default.a.createElement("img", {
        src: "/static/images/Footer/Homepage_footersection_icon_facebook.png",
        alt: "facebook logo",
        className: style_default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      })), /*#__PURE__*/external_react_default.a.createElement("a", {
        target: "_blank",
        href: "https://instagram.com/larochelleoptique?igshid=1pb9rz4jrduwg",
        className: style_default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      }, /*#__PURE__*/external_react_default.a.createElement("img", {
        src: "/static/images/Footer/Homepage_footersection_icon_instagram.png",
        alt: "instagram logo",
        className: style_default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      }))))), /*#__PURE__*/external_react_default.a.createElement(style_default.a, {
        id: "95390794",
        dynamic: [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']
      }, ["body{background-color:transparent;margin:0;}", "header{display:block;width:100vw;z-index:2;-webkit-transition:all 0.5s;transition:all 0.5s;background-color:#f2f2ed;}", ".header-wrapper{width:100%;margin:0;background-color:#f2f2ed;}", ".header-banner-container{display:".concat(home ? 'none' : 'block', ";height:430px;background-color:").concat(white ? 'white' : '#f2f2ed', ";background-image:url('/static/images/Beige_background-min.png');background-position:cover;background-size:cover;width:100vw;position:relative;}"), ".header-banner-container .banner-img-right{position:absolute;right:0;top:0;width:484px;}", ".header-banner-container .banner-img-left{position:absolute;left:0;top:0;width:264px;height:430px;}", ".header-title-container{display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-box-pack:center;-webkit-justify-content:center;-ms-flex-pack:center;justify-content:center;-webkit-align-items:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-flex-direction:column;-ms-flex-direction:column;flex-direction:column;width:100%;height:100%;}", ".header-title-container h1{margin:0;font-family:Averta;font-size:66px;font-weight:900;font-style:normal;font-stretch:normal;line-height:1.03;-webkit-letter-spacing:normal;-moz-letter-spacing:normal;-ms-letter-spacing:normal;letter-spacing:normal;text-align:center;color:var(--dark-blue-grey);border-bottom:40px solid;border-image:url(".concat(titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg', ") 40;}"), ".header-title-container h4{margin-top:0;font-family:GTSectraDisplayTrial;font-size:20px;font-weight:bold;font-style:normal;font-stretch:normal;line-height:normal;-webkit-letter-spacing:6.3px;-moz-letter-spacing:6.3px;-ms-letter-spacing:6.3px;letter-spacing:6.3px;text-align:center;color:var(--pastel-red);}", ".header-wrapper .btn{display:none;}", "@media (max-width:768px){header .logo-home{padding-left:0;}header .logo-home img{width:150px;}.header-wrapper{height:90px;background-color:white;position:fixed;top:0;left:0;z-index:1000;display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-box-pack:end;-webkit-justify-content:flex-end;-ms-flex-pack:end;justify-content:flex-end;-webkit-align-items:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;}.header-title-container{-webkit-box-pack:start;-webkit-justify-content:flex-start;-ms-flex-pack:start;justify-content:flex-start;}.header-title-container h4{margin-top:60px;}.header-banner-container{margin-top:90px;height:475px;background-image:url('/static/images/background_mobile.png');background-size:cover;}.header-banner-container .banner-img-right{position:absolute;right:0;top:142px;width:375px;}.header-banner-container .banner-img-left{display:none;position:absolute;left:0;top:auto;bottom:10%;width:90px;height:auto;}.header-title-container h1{font-size:45px;}.header-title-container h4{font-size:15px;}.header-wrapper .btn{display:block;border:solid 1px var(--dark-blue-grey);color:var(--dark-blue-grey);}.header-wrapper .btn:hover{color:white;}}"]));
    }
  }]);
}(external_react_["Component"]);
/* harmony default export */ var components_Layout = __webpack_exports__["a"] = (Layout_Layout);
var Footer = external_styled_components_default.a.footer(Layout_templateObject || (Layout_templateObject = Object(taggedTemplateLiteral["a" /* default */])(["\nheight: 450px;\nwidth: 100vw;\ndisplay: flex;\nflex-direction:column;\nalign-items: center;\njustify-content: flex-end;\n@media (max-width: 768px){\n height: auto;\n}\n\n"])));
var FooterMain = external_styled_components_default.a.div(Layout_templateObject2 || (Layout_templateObject2 = Object(taggedTemplateLiteral["a" /* default */])(["\nwidth: 70%;\npadding: 0 15%;\nheight: 350px;\nbackground-image: url('/static/images/Beige_background-min.png');\nbackground-position: cover;\ndisplay: flex;\njustify-content: space-between;\nalign-items: center;\n@media (max-width: 768px){\n  height: 640px;\n  flex-direction: column;\n  width: 100%;\njustify-content: space-evenly;\n}\n"])));
var LogoConatiner = external_styled_components_default.a.div(Layout_templateObject3 || (Layout_templateObject3 = Object(taggedTemplateLiteral["a" /* default */])(["\nwidth: 40%;\n@media (max-width: 768px){\n  width: auto;\n  flex-wrap: wrap;\n}\n"])));
var ListConatiner = external_styled_components_default.a.div(Layout_templateObject4 || (Layout_templateObject4 = Object(taggedTemplateLiteral["a" /* default */])(["\nwidth: 60%;\ndisplay: flex;\njustify-content: space-between;\n@media (max-width: 768px){\nwidth: auto;\njustify-content: flex-start;\n  flex-wrap: wrap;\n}\n"])));
var List = external_styled_components_default.a.ul(Layout_templateObject5 || (Layout_templateObject5 = Object(taggedTemplateLiteral["a" /* default */])(["\ndisplay: flex;\nflex-direction: column;\n@media (max-width: 768px){\n  width: 45%;\n  padding: 0;\n  margin-left: 5%;\n}\n"])));
var ListTitle = external_styled_components_default.a.p(_templateObject6 || (_templateObject6 = Object(taggedTemplateLiteral["a" /* default */])(["\nmargin-top: 0;\nfont-family: Averta;\n  font-size: 17px;\n  font-weight: bold;\n  font-style: normal;\n  font-stretch: normal;\n  line-height: 1.24;\n  letter-spacing: normal;\n  color: var(--dark-grey);\n"])));
var ListeElement = external_styled_components_default.a.a(_templateObject7 || (_templateObject7 = Object(taggedTemplateLiteral["a" /* default */])(["\ntext-decoration: none;\n  font-family: Averta;\n  font-size: 17px;\n  font-weight: normal;\n  font-style: normal;\n  font-stretch: normal;\n  line-height: 1.71;\n  letter-spacing: normal;\n  color: var(--dark-grey);\n  list-style-type: none;\n  cursor: pointer;\n  "])));
var FooterBottom = external_styled_components_default.a.div(_templateObject8 || (_templateObject8 = Object(taggedTemplateLiteral["a" /* default */])(["\nheight: 100px;\nwidth: 70%;\ndisplay: flex;\njustify-content: space-between;\nalign-items: center;\n@media (max-width: 768px){\nflex-direction: column;\nheight: 167px;\njustify-content: space-evenly;\nwidth: 80%;\n}\n\n"])));
var BottomText = external_styled_components_default.a.p(_templateObject9 || (_templateObject9 = Object(taggedTemplateLiteral["a" /* default */])(["\n  font-family: Averta;\n  font-size: 13px;\n  font-weight: normal;\n  font-style: normal;\n  font-stretch: normal;\n  line-height: 2.23;\n  letter-spacing: normal;\n  color: var(--dark-grey);\n"])));
var BottomLogos = external_styled_components_default.a.div(_templateObject10 || (_templateObject10 = Object(taggedTemplateLiteral["a" /* default */])(["\ndisplay: flex;\njustify-content: space-between;\nwidth: 20%;\n@media (max-width: 768px){\nwidth: 60%;\n}\n"])));
var ImageLogo = external_styled_components_default.a.img(_templateObject11 || (_templateObject11 = Object(taggedTemplateLiteral["a" /* default */])(["\ndisplay: none;\n@media (max-width: 768px){\ndisplay: block;\nwidth: 70px;\nposition: absolute;\ntop: 20px;\nleft: 20px;\n}\n"])));
var LinkContainer = external_styled_components_default.a.div(_templateObject12 || (_templateObject12 = Object(taggedTemplateLiteral["a" /* default */])(["\nmargin-left: 20%;\n@media (max-width: 768px){\n  margin-left: 0;\n  margin-right: 55px;\n  margin-top: -5px;\n}\n"])));

/***/ }),

/***/ "Gf4D":
/***/ (function(module, exports) {

module.exports = require("core-js/library/fn/object/freeze");

/***/ }),

/***/ "K47E":
/***/ (function(module, exports) {

function _assertThisInitialized(self) {
  if (self === void 0) {
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  }

  return self;
}

module.exports = _assertThisInitialized;

/***/ }),

/***/ "KI45":
/***/ (function(module, exports) {

function _interopRequireDefault(obj) {
  return obj && obj.__esModule ? obj : {
    default: obj
  };
}

module.exports = _interopRequireDefault;

/***/ }),

/***/ "MGOM":
/***/ (function(module, exports) {

module.exports = require("intersection-observer");

/***/ }),

/***/ "MI3g":
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";

// EXTERNAL MODULE: ./node_modules/@babel/runtime-corejs2/helpers/esm/typeof.js
var esm_typeof = __webpack_require__("dhhW");

// CONCATENATED MODULE: ./node_modules/@babel/runtime-corejs2/helpers/esm/assertThisInitialized.js
function _assertThisInitialized(self) {
  if (self === void 0) {
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  }

  return self;
}
// CONCATENATED MODULE: ./node_modules/@babel/runtime-corejs2/helpers/esm/possibleConstructorReturn.js
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return _possibleConstructorReturn; });


function _possibleConstructorReturn(self, call) {
  if (call && (Object(esm_typeof["a" /* default */])(call) === "object" || typeof call === "function")) {
    return call;
  }

  return _assertThisInitialized(self);
}

/***/ }),

/***/ "MX0m":
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__("3niX")


/***/ }),

/***/ "N9n2":
/***/ (function(module, exports, __webpack_require__) {

var _Object$create = __webpack_require__("SqZg");

var setPrototypeOf = __webpack_require__("vjea");

function _inherits(subClass, superClass) {
  if (typeof superClass !== "function" && superClass !== null) {
    throw new TypeError("Super expression must either be null or a function");
  }

  subClass.prototype = _Object$create(superClass && superClass.prototype, {
    constructor: {
      value: subClass,
      writable: true,
      configurable: true
    }
  });
  if (superClass) setPrototypeOf(subClass, superClass);
}

module.exports = _inherits;

/***/ }),

/***/ "O40h":
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return _asyncToGenerator; });
/* harmony import */ var _core_js_promise__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__("eVuF");
/* harmony import */ var _core_js_promise__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_core_js_promise__WEBPACK_IMPORTED_MODULE_0__);


function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) {
  try {
    var info = gen[key](arg);
    var value = info.value;
  } catch (error) {
    reject(error);
    return;
  }

  if (info.done) {
    resolve(value);
  } else {
    _core_js_promise__WEBPACK_IMPORTED_MODULE_0___default.a.resolve(value).then(_next, _throw);
  }
}

function _asyncToGenerator(fn) {
  return function () {
    var self = this,
        args = arguments;
    return new _core_js_promise__WEBPACK_IMPORTED_MODULE_0___default.a(function (resolve, reject) {
      var gen = fn.apply(self, args);

      function _next(value) {
        asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value);
      }

      function _throw(err) {
        asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err);
      }

      _next(undefined);
    });
  };
}

/***/ }),

/***/ "R18i":
/***/ (function(module, exports) {

module.exports = require("react-pose");

/***/ }),

/***/ "R4Or":
/***/ (function(module) {

module.exports = {"v":"5.5.7","fr":60,"ip":0,"op":300,"w":824,"h":1646,"nm":"Composition 2","ddd":0,"assets":[{"id":"comp_0","layers":[{"ddd":0,"ind":1,"ty":4,"nm":"triangle","sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":1,"k":[{"i":{"x":[0.637],"y":[1]},"o":{"x":[0.161],"y":[0]},"t":140,"s":[30]},{"i":{"x":[0.833],"y":[1]},"o":{"x":[0.167],"y":[0]},"t":182,"s":[115]},{"i":{"x":[0.833],"y":[1]},"o":{"x":[0.167],"y":[0]},"t":320,"s":[137]},{"t":420,"s":[161]}],"ix":10},"p":{"a":1,"k":[{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":142,"s":[937,1935.52,0],"to":[0,-342.667,0],"ti":[0,369.333,0]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":176,"s":[937,-120.48,0],"to":[0,-369.333,0],"ti":[0,26.667,0]},{"t":182,"s":[937,-280.48,0]}],"ix":2},"a":{"a":0,"k":[-21,-277.351,0],"ix":1},"s":{"a":0,"k":[199.19,199.19,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"sr","sy":2,"d":1,"pt":{"a":0,"k":3,"ix":3},"p":{"a":0,"k":[0,0],"ix":4},"r":{"a":0,"k":0,"ix":5},"or":{"a":0,"k":173.404,"ix":7},"os":{"a":0,"k":0,"ix":9},"ix":1,"nm":"Tracé polyétoile 1","mn":"ADBE Vector Shape - Star","hd":false},{"ty":"fl","c":{"a":0,"k":[0.996078431373,0.709803921569,0.137254901961,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[-21,-234],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Polyétoile 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":100,"op":430,"st":0,"bm":0},{"ddd":0,"ind":2,"ty":4,"nm":"circle","sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.435,"y":0},"t":105,"s":[314.869,2417.967,0],"to":[0,-104,0],"ti":[0,209.333,0]},{"i":{"x":0.059,"y":0.897},"o":{"x":0.435,"y":0},"t":132,"s":[314.869,1793.967,0],"to":[0,-204.185,0],"ti":[0,233.576,0]},{"i":{"x":0.634,"y":1},"o":{"x":0.301,"y":0.314},"t":220,"s":[314.869,354.534,0],"to":[0,-5.89,0],"ti":[0,5.149,0]},{"i":{"x":0.634,"y":1},"o":{"x":0.167,"y":0},"t":320,"s":[314.869,525.967,0],"to":[0,-209.333,0],"ti":[0,6.667,0]},{"t":420,"s":[314.869,245.967,0]}],"ix":2},"a":{"a":0,"k":[-297,660.589,0],"ix":1},"s":{"a":0,"k":[79.94,79.94,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"d":1,"ty":"el","s":{"a":0,"k":[228,228],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"nm":"Tracé d'ellipse 1","mn":"ADBE Vector Shape - Ellipse","hd":false},{"ty":"fl","c":{"a":0,"k":[0,0.203921568627,0.835294117647,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[-297,-120],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Ellipse 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":104,"op":430,"st":4,"bm":0},{"ddd":0,"ind":3,"ty":4,"nm":"square","parent":2,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":1,"k":[{"i":{"x":[0.11],"y":[1]},"o":{"x":[0.14],"y":[0]},"t":124,"s":[92]},{"i":{"x":[0.833],"y":[1]},"o":{"x":[0.167],"y":[0]},"t":240,"s":[27]},{"i":{"x":[0.833],"y":[1]},"o":{"x":[0.81],"y":[0]},"t":340,"s":[21]},{"t":400,"s":[0]}],"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.38,"y":0},"t":124,"s":[-522.631,52.046,0],"to":[0,-127.33,0],"ti":[0,-2.769,0]},{"i":{"x":0.46,"y":1},"o":{"x":0.38,"y":0},"t":260,"s":[-522.631,-728.543,0],"to":[0,2.502,0],"ti":[0,0,0]},{"i":{"x":0.46,"y":1},"o":{"x":0.98,"y":0},"t":310,"s":[-522.631,-728.543,0],"to":[0,0,0],"ti":[0,0,0]},{"t":412,"s":[-522.631,-2079.563,0]}],"ix":2},"a":{"a":0,"k":[-271.5,-19.5,0],"ix":1},"s":{"a":0,"k":[130.573,130.573,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[273,273],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[0.964705882353,0.266666666667,0.239215686275,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[-271.5,-19.5],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":100,"op":430,"st":0,"bm":0}]},{"id":"comp_1","layers":[{"ddd":0,"ind":1,"ty":4,"nm":"Calque 8/LRO_logo Silhouettes","td":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[540.32,611.42,0],"ix":2},"a":{"a":0,"k":[180.32,199.92,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[-0.136,0.081],[-3.953,1.675],[-4.444,1.292],[-4.757,0.939],[-4.716,0.654],[-4.499,0.422],[-3.926,0.245],[3.355,0.014],[3.408,-0.272],[3.244,-0.436],[2.644,-0.408],[0.409,0],[0.218,0.109],[-0.218,0.327],[-0.736,0.326],[-1.036,0.34],[-1.2,0.326],[-1.105,0.273],[-0.873,0.176],[-0.382,0.081],[-3.163,0.327],[-3.559,0.163],[-3.762,-0.041],[-3.504,-0.327],[-3.013,-0.654],[-2.072,-1.062],[0,0],[0.247,-0.299],[0.273,0.19],[0.49,0.286],[0.477,0.218],[0.56,0.19],[0.79,0.218],[3.341,0.463],[3.722,0.164],[3.926,-0.109],[3.804,-0.395],[3.517,-0.708],[2.863,-0.98],[-2.25,0.301],[-2.372,0.218],[-2.399,0.122],[-2.29,-0.055],[-2.126,-0.258],[-1.799,-0.517],[0,0],[0,0],[0.055,0.014],[0.054,0.028],[0,0],[4.567,-0.381],[4.867,-0.639],[4.99,-0.925],[4.663,-1.294],[4.144,-1.727],[3.218,-2.205],[0.15,0.014],[0.082,0.137],[-0.013,0.149]],"o":[[3.108,-2.151],[3.953,-1.674],[4.444,-1.294],[4.758,-0.939],[4.717,-0.654],[4.498,-0.422],[-2.863,-0.49],[-3.352,-0.014],[-3.408,0.272],[-3.244,0.435],[-0.628,0.137],[-0.381,0],[-0.218,-0.108],[0.163,-0.272],[0.736,-0.327],[1.036,-0.34],[1.2,-0.327],[1.104,-0.272],[0.872,-0.177],[2.263,-0.409],[3.162,-0.326],[3.558,-0.163],[3.762,0.041],[3.503,0.326],[3.012,0.654],[0,0],[0.3,0.218],[-0.244,0.245],[-0.682,-0.436],[-0.491,-0.286],[-0.477,-0.218],[-0.558,-0.191],[-2.646,-0.735],[-3.339,-0.462],[-3.721,-0.163],[-3.926,0.108],[-3.804,0.395],[-3.517,0.708],[2.018,-0.3],[2.249,-0.299],[2.372,-0.217],[2.399,-0.122],[2.29,0.054],[2.127,0.259],[0,0],[0,0],[-0.055,-0.027],[-0.054,-0.014],[0,0],[-3.845,0.218],[-4.567,0.381],[-4.866,0.64],[-4.989,0.926],[-4.662,1.293],[-4.144,1.729],[-0.136,0.082],[-0.15,-0.014],[-0.109,-0.136],[0.014,-0.15]],"v":[[-56.256,11.55],[-45.664,5.812],[-33.068,1.362],[-19.266,-1.987],[-5.055,-4.376],[8.768,-5.989],[21.406,-6.99],[12.079,-7.745],[1.938,-7.357],[-8.04,-6.295],[-16.873,-5.03],[-18.428,-4.825],[-19.327,-4.989],[-19.327,-5.642],[-17.978,-6.54],[-15.319,-7.541],[-11.965,-8.541],[-8.51,-9.44],[-5.545,-10.113],[-3.664,-10.501],[4.474,-11.604],[14.555,-12.339],[25.535,-12.523],[36.434,-11.971],[46.208,-10.501],[53.835,-7.929],[56.166,-6.459],[56.246,-5.683],[55.47,-5.601],[53.712,-6.683],[52.26,-7.439],[50.705,-8.051],[48.682,-8.664],[39.704,-10.461],[29.113,-11.4],[17.643,-11.481],[6.048,-10.726],[-4.932,-9.072],[-14.502,-6.54],[-8.101,-7.439],[-1.17,-8.215],[5.987,-8.725],[13.021,-8.827],[19.646,-8.358],[25.535,-7.194],[25.003,-6.459],[25.167,-6.132],[25.003,-6.193],[24.84,-6.255],[24.717,-6.091],[12.102,-5.193],[-2.049,-3.662],[-16.833,-1.314],[-31.31,2.015],[-44.519,6.547],[-55.561,12.448],[-55.99,12.55],[-56.338,12.325],[-56.481,11.897]],"c":true},"ix":2},"nm":"Tracé 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0.995999983245,0.709999952129,0.136999990426,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[180.355,199.911],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Groupe 1","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":0,"op":430,"st":0,"bm":0},{"ddd":0,"ind":2,"ty":4,"nm":"Calque de forme 3","tt":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[540,960,0],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[-30.625,6.25],[0,0],[18.75,-3.875],[-22.625,-16.125]],"o":[[0,0],[30.625,-6.25],[0,0],[-18.75,3.875],[22.625,16.125]],"v":[[-56.75,-335.625],[-20.375,-349.375],[26,-354.875],[-17.75,-354.625],[56.75,-354.25]],"c":false},"ix":2},"nm":"Tracé 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"st","c":{"a":0,"k":[0.996078431373,0.709803921569,0.137254901961,1],"ix":3},"o":{"a":0,"k":100,"ix":4},"w":{"a":0,"k":4,"ix":5},"lc":1,"lj":1,"ml":4,"bm":0,"nm":"Contour 1","mn":"ADBE Vector Graphic - Stroke","hd":false},{"ty":"tr","p":{"a":0,"k":[0,0],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Forme 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false},{"ty":"tm","s":{"a":1,"k":[{"i":{"x":[0],"y":[1]},"o":{"x":[0.64],"y":[0]},"t":100,"s":[100]},{"t":168,"s":[0]}],"ix":1},"e":{"a":0,"k":100,"ix":2},"o":{"a":0,"k":0,"ix":3},"m":1,"ix":2,"nm":"Raccorder les tracés 1","mn":"ADBE Vector Filter - Trim","hd":false}],"ip":-85,"op":430,"st":0,"bm":0},{"ddd":0,"ind":3,"ty":4,"nm":"Optique/LRO_logo Silhouettes","td":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.03,"y":0},"t":92,"s":[540.983,536.105,0],"to":[0,6.333,0],"ti":[0,-6.333,0]},{"t":140,"s":[540.983,574.105,0]}],"ix":2},"a":{"a":0,"k":[180.983,122.105,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[101.988,11.68],[101.988,4.648],[89.638,4.648],[89.638,0.161],[100.693,0.161],[100.693,-6.777],[89.638,-6.777],[89.638,-10.848],[101.572,-10.848],[101.572,-17.693],[80.803,-17.693],[80.803,11.68]],"c":true},"ix":2},"nm":"Tracé 1","mn":"ADBE Vector Shape - Group","hd":false},{"ind":1,"ty":"sh","ix":2,"ks":{"a":0,"k":{"i":[[0,0],[0.74,-0.647],[1.017,0],[0.741,0.648],[0,1.619],[0,0],[0,0],[0,0],[-2.081,-2.081],[-4.626,0],[-2.082,2.081],[0,4.393],[0,0],[0,0]],"o":[[0,1.619],[-0.74,0.648],[-1.017,0],[-0.74,-0.647],[0,0],[0,0],[0,0],[0,4.393],[2.082,2.081],[4.625,0],[2.081,-2.081],[0,0],[0,0],[0,0]],"v":[[63.507,0.346],[62.442,3.492],[59.436,4.417],[56.429,3.492],[55.365,0.346],[55.365,-17.693],[46.53,-17.693],[46.53,-0.023],[49.63,9.043],[59.436,12.142],[69.242,9.043],[72.342,-0.023],[72.342,-17.693],[63.507,-17.693]],"c":true},"ix":2},"nm":"Tracé 2","mn":"ADBE Vector Shape - Group","hd":false},{"ind":2,"ty":"sh","ix":3,"ks":{"a":0,"k":{"i":[[0,-4.395],[4.163,0],[0,4.394],[-4.163,0]],"o":[[0,4.394],[-4.163,0],[0,-4.395],[4.163,0]],"v":[[30.564,-3.122],[24.597,4.741],[18.631,-3.122],[24.597,-10.939]],"c":true},"ix":2},"nm":"Tracé 3","mn":"ADBE Vector Shape - Group","hd":false},{"ind":3,"ty":"sh","ix":4,"ks":{"a":0,"k":{"i":[[0,9.39],[9.251,0],[0,-9.391],[-9.251,0],[0,0],[-1.851,-1.158],[0,0],[0.463,1.388]],"o":[[0,-9.391],[-9.251,0],[0,9.39],[0.462,0],[0.695,2.774],[0,0],[-1.155,-0.694],[0,0]],"v":[[39.585,-3.031],[24.597,-18.156],[9.61,-3.031],[24.597,12.142],[25.522,12.095],[29.547,18.156],[36.947,13.53],[33.71,9.598]],"c":true},"ix":2},"nm":"Tracé 4","mn":"ADBE Vector Shape - Group","hd":false},{"ind":4,"ty":"sh","ix":5,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0]],"v":[[2.507,-17.693],[-6.327,-17.693],[-6.327,11.68],[2.507,11.68]],"c":true},"ix":2},"nm":"Tracé 5","mn":"ADBE Vector Shape - Group","hd":false},{"ind":5,"ty":"sh","ix":6,"ks":{"a":0,"k":{"i":[[0,0]],"o":[[0,0]],"v":[[2.507,11.68]],"c":false},"ix":2},"nm":"Tracé 6","mn":"ADBE Vector Shape - Group","hd":false},{"ind":6,"ty":"sh","ix":7,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[-12.586,-10.848],[-12.586,-17.693],[-36.407,-17.693],[-36.407,-10.848],[-28.914,-10.848],[-28.914,11.68],[-20.079,11.68],[-20.079,-10.848]],"c":true},"ix":2},"nm":"Tracé 7","mn":"ADBE Vector Shape - Group","hd":false},{"ind":7,"ty":"sh","ix":8,"ks":{"a":0,"k":{"i":[[0,-1.387],[0.925,-0.695],[1.573,0],[0,0],[0,0],[0,0],[-0.694,-0.508]],"o":[[0,1.249],[-0.647,0.508],[0,0],[0,0],[0,0],[1.758,0],[0.925,0.694]],"v":[[-49.757,-7.518],[-51.099,-4.603],[-54.244,-3.956],[-56.048,-3.956],[-56.048,-11.079],[-54.244,-11.079],[-51.099,-10.432]],"c":true},"ix":2},"nm":"Tracé 8","mn":"ADBE Vector Shape - Group","hd":false},{"ind":8,"ty":"sh","ix":9,"ks":{"a":0,"k":{"i":[[0,3.931],[2.267,1.666],[2.775,0],[0,0],[0,0],[0,0],[0,0],[0,0],[-2.266,1.666]],"o":[[0,-3.931],[-2.266,-1.665],[0,0],[0,0],[0,0],[0,0],[0,0],[2.312,0],[2.267,-1.665]],"v":[[-40.922,-7.518],[-44.438,-15.474],[-53.041,-17.693],[-64.883,-17.693],[-64.883,11.68],[-56.048,11.68],[-56.048,2.659],[-53.041,2.659],[-44.438,0.439]],"c":true},"ix":2},"nm":"Tracé 9","mn":"ADBE Vector Shape - Group","hd":false},{"ind":9,"ty":"sh","ix":10,"ks":{"a":0,"k":{"i":[[0,-4.395],[4.163,0],[0,4.394],[-4.163,0]],"o":[[0,4.394],[-4.163,0],[0,-4.395],[4.163,0]],"v":[[-81.034,-3.122],[-87.001,4.741],[-92.968,-3.122],[-87.001,-10.939]],"c":true},"ix":2},"nm":"Tracé 10","mn":"ADBE Vector Shape - Group","hd":false},{"ind":10,"ty":"sh","ix":11,"ks":{"a":0,"k":{"i":[[0,9.39],[9.251,0],[0,-9.391],[-9.251,0]],"o":[[0,-9.391],[-9.251,0],[0,9.39],[9.251,0]],"v":[[-72.013,-3.031],[-87.001,-18.156],[-101.988,-3.031],[-87.001,12.142]],"c":true},"ix":2},"nm":"Tracé 11","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"mm","mm":1,"nm":"Fusionner les tracés 1","mn":"ADBE Vector Filter - Merge","hd":false},{"ty":"fl","c":{"a":0,"k":[1,1,1,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[180.983,122.105],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Groupe 1","np":13,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":92,"op":430,"st":0,"bm":0},{"ddd":0,"ind":4,"ty":4,"nm":"Calque de forme 2","tt":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[541.077,965.5,0],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[107.75,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[202,67],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[1,1,1,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[-1,-377.5],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":92,"op":430,"st":0,"bm":0},{"ddd":0,"ind":5,"ty":4,"nm":"La rochelle/LRO_logo Silhouettes","td":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.03,"y":0},"t":92,"s":[540.712,555.669,0],"to":[0,-3.917,0],"ti":[0,3.917,0]},{"t":140,"s":[540.712,532.169,0]}],"ix":2},"a":{"a":0,"k":[180.712,80.669,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[82.626,10.835],[97.02,10.835],[97.02,7.166],[86.513,7.166],[86.513,1.803],[96.611,1.803],[96.611,-1.772],[86.513,-1.772],[86.513,-7.228],[97.02,-7.228],[97.02,-10.803],[82.626,-10.803]],"c":true},"ix":2},"nm":"Tracé 1","mn":"ADBE Vector Shape - Group","hd":false},{"ind":1,"ty":"sh","ix":2,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[66.945,10.835],[80.084,10.835],[80.084,7.166],[70.833,7.166],[70.833,-10.803],[66.945,-10.803]],"c":true},"ix":2},"nm":"Tracé 2","mn":"ADBE Vector Shape - Group","hd":false},{"ind":2,"ty":"sh","ix":3,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[51.266,10.835],[64.404,10.835],[64.404,7.166],[55.154,7.166],[55.154,-10.803],[51.266,-10.803]],"c":true},"ix":2},"nm":"Tracé 3","mn":"ADBE Vector Shape - Group","hd":false},{"ind":3,"ty":"sh","ix":4,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[33.165,10.835],[47.561,10.835],[47.561,7.166],[37.055,7.166],[37.055,1.803],[47.152,1.803],[47.152,-1.772],[37.055,-1.772],[37.055,-7.228],[47.561,-7.228],[47.561,-10.803],[33.165,-10.803]],"c":true},"ix":2},"nm":"Tracé 4","mn":"ADBE Vector Shape - Group","hd":false},{"ind":4,"ty":"sh","ix":5,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[11.208,10.835],[15.096,10.835],[15.096,1.803],[24.566,1.803],[24.566,10.835],[28.456,10.835],[28.456,-10.803],[24.566,-10.803],[24.566,-1.772],[15.096,-1.772],[15.096,-10.803],[11.208,-10.803]],"c":true},"ix":2},"nm":"Tracé 5","mn":"ADBE Vector Shape - Group","hd":false},{"ind":5,"ty":"sh","ix":6,"ks":{"a":0,"k":{"i":[[-7.119,0],[-1.725,4.045],[0,0],[2.791,0],[0,4.296],[-4.579,0],[-0.815,-2.854],[0,0],[4.298,0],[0,-5.927]],"o":[[4.296,0],[0,0],[-1.16,2.917],[-4.642,0],[0,-4.014],[2.822,0],[0,0],[-1.756,-4.045],[-7.119,0],[0,5.927]],"v":[[-1.37,11.148],[8.1,4.908],[4.493,3.434],[-1.37,7.448],[-7.988,-0.141],[-1.434,-7.448],[4.43,-3.497],[8.068,-4.939],[-1.402,-11.148],[-11.846,0.016]],"c":true},"ix":2},"nm":"Tracé 6","mn":"ADBE Vector Shape - Group","hd":false},{"ind":6,"ty":"sh","ix":7,"ks":{"a":0,"k":{"i":[[4.641,0],[0,4.077],[-4.641,0],[0,-4.077]],"o":[[-4.641,0],[0,-4.077],[4.641,0],[0,4.077]],"v":[[-24.896,7.699],[-31.23,0.016],[-24.896,-7.667],[-18.561,0.016]],"c":true},"ix":2},"nm":"Tracé 7","mn":"ADBE Vector Shape - Group","hd":false},{"ind":7,"ty":"sh","ix":8,"ks":{"a":0,"k":{"i":[[-7.15,0],[0,5.896],[7.15,0],[0,-5.896]],"o":[[7.15,0],[0,-5.896],[-7.15,0],[0,5.896]],"v":[[-24.896,11.148],[-14.452,0.016],[-24.896,-11.117],[-35.339,0.016]],"c":true},"ix":2},"nm":"Tracé 8","mn":"ADBE Vector Shape - Group","hd":false},{"ind":8,"ty":"sh","ix":9,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,-1.757],[2.07,-0.095]],"o":[[0,0],[0,0],[2.227,0],[0,1.63],[0,0]],"v":[[-48.449,-1.583],[-48.449,-7.291],[-45.346,-7.291],[-41.738,-4.374],[-45.031,-1.583]],"c":true},"ix":2},"nm":"Tracé 9","mn":"ADBE Vector Shape - Group","hd":false},{"ind":9,"ty":"sh","ix":10,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,2.728],[4.045,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[2.446,-0.847],[0,-4.015],[0,0],[0,0]],"v":[[-52.369,10.866],[-48.481,10.866],[-48.481,1.584],[-45.848,1.584],[-40.516,10.866],[-36.094,10.866],[-42.115,1.208],[-37.882,-4.437],[-45.376,-10.772],[-52.369,-10.772]],"c":true},"ix":2},"nm":"Tracé 10","mn":"ADBE Vector Shape - Group","hd":false},{"ind":10,"ty":"sh","ix":11,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0]],"v":[[-76.292,2.807],[-73.408,-5.064],[-70.521,2.807]],"c":true},"ix":2},"nm":"Tracé 11","mn":"ADBE Vector Shape - Group","hd":false},{"ind":11,"ty":"sh","ix":12,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[-83.536,10.835],[-79.302,10.835],[-77.609,6.131],[-69.204,6.131],[-67.542,10.835],[-63.34,10.835],[-71.964,-10.803],[-74.88,-10.803]],"c":true},"ix":2},"nm":"Tracé 12","mn":"ADBE Vector Shape - Group","hd":false},{"ind":12,"ty":"sh","ix":13,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[-97.02,10.835],[-83.882,10.835],[-83.882,7.166],[-93.132,7.166],[-93.132,-10.803],[-97.02,-10.803]],"c":true},"ix":2},"nm":"Tracé 13","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"mm","mm":1,"nm":"Fusionner les tracés 1","mn":"ADBE Vector Filter - Merge","hd":false},{"ty":"fl","c":{"a":0,"k":[0.2,0.2,0.2,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[180.712,80.669],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Groupe 1","np":15,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":92,"op":430,"st":0,"bm":0},{"ddd":0,"ind":6,"ty":4,"nm":"Calque de forme 1","tt":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[537,955,0],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[212,44],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[1,1,1,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[3,-433],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":92,"op":430,"st":0,"bm":0},{"ddd":0,"ind":7,"ty":4,"nm":"eye reflect/LRO_logo Silhouettes","sr":1,"ks":{"o":{"a":1,"k":[{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":92,"s":[0]},{"t":96,"s":[100]}],"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[540.32,477.592,0],"ix":2},"a":{"a":0,"k":[180.32,26.092,0],"ix":1},"s":{"a":1,"k":[{"i":{"x":[0.08,0.08,0.08],"y":[1,1,1]},"o":{"x":[0.37,0.37,0.37],"y":[0,0,0]},"t":92,"s":[100,0,100]},{"t":140,"s":[100,100,100]}],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[-1.674,0],[0,1.662],[1.674,0],[0,-1.663]],"o":[[1.674,0],[0,-1.663],[-1.674,0],[0,1.662]],"v":[[0,3.01],[3.032,0.001],[0,-3.01],[-3.031,0.001]],"c":true},"ix":2},"nm":"Tracé 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[1,1,1,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[180.32,26.092],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Groupe 1","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":92,"op":430,"st":0,"bm":0},{"ddd":0,"ind":8,"ty":4,"nm":"black eye/LRO_logo Silhouettes","sr":1,"ks":{"o":{"a":1,"k":[{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":92,"s":[0]},{"t":96,"s":[100]}],"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[540.572,482.86,0],"ix":2},"a":{"a":0,"k":[180.572,31.36,0],"ix":1},"s":{"a":1,"k":[{"i":{"x":[0.08,0.08,0.08],"y":[1,1,1]},"o":{"x":[0.37,0.37,0.37],"y":[0,0,0]},"t":92,"s":[100,0,100]},{"t":140,"s":[100,100,100]}],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[-3.488,0],[0,3.464],[3.487,0],[0,-3.464]],"o":[[3.487,0],[0,-3.464],[-3.488,0],[0,3.464]],"v":[[0.001,6.272],[6.315,0],[0.001,-6.272],[-6.315,0]],"c":true},"ix":2},"nm":"Tracé 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0.2,0.2,0.2,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[180.572,31.36],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Groupe 1","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":92,"op":430,"st":0,"bm":0},{"ddd":0,"ind":9,"ty":4,"nm":"white eye/LRO_logo Silhouettes","sr":1,"ks":{"o":{"a":1,"k":[{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":92,"s":[0]},{"t":96,"s":[100]}],"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[540.572,482.86,0],"ix":2},"a":{"a":0,"k":[180.572,31.36,0],"ix":1},"s":{"a":1,"k":[{"i":{"x":[0.08,0.08,0.08],"y":[1,1,1]},"o":{"x":[0.37,0.37,0.37],"y":[0,0,0]},"t":92,"s":[100,0,100]},{"t":140,"s":[100,100,100]}],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[-6,0],[0,5.958],[5.999,0],[0,-5.958]],"o":[[5.999,0],[0,-5.958],[-6,0],[0,5.958]],"v":[[0.001,10.788],[10.862,0],[0.001,-10.788],[-10.862,0]],"c":true},"ix":2},"nm":"Tracé 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[1,1,1,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[180.572,31.36],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Groupe 1","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":92,"op":430,"st":0,"bm":0},{"ddd":0,"ind":10,"ty":4,"nm":"house/LRO_logo Silhouettes","sr":1,"ks":{"o":{"a":1,"k":[{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":40,"s":[0]},{"t":80,"s":[100]}],"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[540.32,477.416,0],"ix":2},"a":{"a":0,"k":[180.32,25.916,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[-1.133,1.045],[0,0],[-2.113,-1.951],[0,0],[0,-1.541],[0,0],[3.048,0],[0,0],[0,3.048]],"o":[[0,-1.541],[0,0],[2.114,-1.951],[0,0],[1.132,1.045],[0,0],[0,3.048],[0,0],[-3.048,0],[0,0]],"v":[[-22.736,-2.277],[-20.959,-6.333],[-3.741,-22.218],[3.744,-22.218],[20.96,-6.333],[22.736,-2.277],[22.736,18.65],[17.217,24.169],[-17.217,24.169],[-22.736,18.65]],"c":true},"ix":2},"nm":"Tracé 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0.995999983245,0.709999952129,0.136999990426,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[180.32,25.673],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Groupe 1","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":0,"op":430,"st":0,"bm":0}]},{"id":"comp_2","layers":[{"ddd":0,"ind":1,"ty":5,"nm":"e","td":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.62,"y":0},"t":232,"s":[692.825,1045.112,0],"to":[0,-10,0],"ti":[0,10,0]},{"i":{"x":0.09,"y":0.09},"o":{"x":0.62,"y":0.62},"t":272,"s":[692.825,985.112,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.09,"y":1},"o":{"x":0.21,"y":0},"t":360,"s":[692.825,985.112,0],"to":[0,-16.667,0],"ti":[0,16.667,0]},{"t":414,"s":[692.825,885.112,0]}],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"t":{"d":{"k":[{"s":{"s":73,"f":"GTSectraDisplay-Super","t":"e","j":2,"tr":0,"lh":87.6,"ls":0,"fc":[0.2,0.2,0.2]},"t":0}]},"p":{},"m":{"g":1,"a":{"a":0,"k":[0,0],"ix":2}},"a":[]},"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":2,"ty":4,"nm":"bienvenue mask 9","tt":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[526.5,960,0],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[383,71],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[0.2,0.2,0.2,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[13.5,-8.5],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":3,"ty":5,"nm":"u","td":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.39,"y":0},"t":228,"s":[654.063,1045.112,0],"to":[0,-10,0],"ti":[0,10,0]},{"i":{"x":0.09,"y":0.09},"o":{"x":0.167,"y":0.167},"t":268,"s":[654.063,985.112,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.09,"y":1},"o":{"x":0.21,"y":0},"t":360,"s":[654.063,985.112,0],"to":[0,-16.667,0],"ti":[0,16.667,0]},{"t":414,"s":[654.063,885.112,0]}],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"t":{"d":{"k":[{"s":{"s":73,"f":"GTSectraDisplay-Super","t":"u","j":2,"tr":0,"lh":87.6,"ls":0,"fc":[0.2,0.2,0.2]},"t":0}]},"p":{},"m":{"g":1,"a":{"a":0,"k":[0,0],"ix":2}},"a":[]},"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":4,"ty":4,"nm":"bienvenue mask 8","tt":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[526.5,960,0],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[383,71],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[0.2,0.2,0.2,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[13.5,-8.5],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":5,"ty":5,"nm":"n","td":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.39,"y":0},"t":224,"s":[610.445,1045.112,0],"to":[0,-10,0],"ti":[0,10,0]},{"i":{"x":0.09,"y":0.09},"o":{"x":0.167,"y":0.167},"t":264,"s":[610.445,985.112,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.09,"y":1},"o":{"x":0.21,"y":0},"t":360,"s":[610.445,985.112,0],"to":[0,-16.667,0],"ti":[0,16.667,0]},{"t":414,"s":[610.445,885.112,0]}],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"t":{"d":{"k":[{"s":{"s":73,"f":"GTSectraDisplay-Super","t":"n","j":2,"tr":0,"lh":87.6,"ls":0,"fc":[0.2,0.2,0.2]},"t":0}]},"p":{},"m":{"g":1,"a":{"a":0,"k":[0,0],"ix":2}},"a":[]},"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":6,"ty":4,"nm":"bienvenue mask 7","tt":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[526.5,960,0],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[383,71],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[0.2,0.2,0.2,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[13.5,-8.5],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":7,"ty":5,"nm":"e","td":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.39,"y":0},"t":220,"s":[570.258,1045.112,0],"to":[0,-10,0],"ti":[0,10,0]},{"i":{"x":0.09,"y":0.09},"o":{"x":0.167,"y":0.167},"t":260,"s":[570.258,985.112,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.09,"y":1},"o":{"x":0.21,"y":0},"t":360,"s":[570.258,985.112,0],"to":[0,-16.667,0],"ti":[0,16.667,0]},{"t":414,"s":[570.258,885.112,0]}],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"t":{"d":{"k":[{"s":{"s":73,"f":"GTSectraDisplay-Super","t":"e","j":2,"tr":0,"lh":87.6,"ls":0,"fc":[0.2,0.2,0.2]},"t":0}]},"p":{},"m":{"g":1,"a":{"a":0,"k":[0,0],"ix":2}},"a":[]},"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":8,"ty":4,"nm":"bienvenue mask 6","tt":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[526.5,960,0],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[383,71],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[0.2,0.2,0.2,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[13.5,-8.5],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":9,"ty":5,"nm":"v","td":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.39,"y":0},"t":216,"s":[535.584,1045.112,0],"to":[0,-10,0],"ti":[0,10,0]},{"i":{"x":0.09,"y":0.09},"o":{"x":0.167,"y":0.167},"t":256,"s":[535.584,985.112,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.09,"y":1},"o":{"x":0.21,"y":0},"t":360,"s":[535.584,985.112,0],"to":[0,-16.667,0],"ti":[0,16.667,0]},{"t":414,"s":[535.584,885.112,0]}],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"t":{"d":{"k":[{"s":{"s":73,"f":"GTSectraDisplay-Super","t":"v","j":2,"tr":0,"lh":87.6,"ls":0,"fc":[0.2,0.2,0.2]},"t":0}]},"p":{},"m":{"g":1,"a":{"a":0,"k":[0,0],"ix":2}},"a":[]},"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":10,"ty":4,"nm":"bienvenue mask 5","tt":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[526.5,960,0],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[383,71],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[0.2,0.2,0.2,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[13.5,-8.5],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":11,"ty":5,"nm":"n","td":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.39,"y":0},"t":212,"s":[497.441,1045.112,0],"to":[0,-10,0],"ti":[0,10,0]},{"i":{"x":0.09,"y":0.09},"o":{"x":0.167,"y":0.167},"t":252,"s":[497.441,985.112,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.09,"y":1},"o":{"x":0.21,"y":0},"t":360,"s":[497.441,985.112,0],"to":[0,-16.667,0],"ti":[0,16.667,0]},{"t":414,"s":[497.441,885.112,0]}],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"t":{"d":{"k":[{"s":{"s":73,"f":"GTSectraDisplay-Super","t":"n","j":2,"tr":0,"lh":87.6,"ls":0,"fc":[0.2,0.2,0.2]},"t":0}]},"p":{},"m":{"g":1,"a":{"a":0,"k":[0,0],"ix":2}},"a":[]},"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":12,"ty":4,"nm":"bienvenue mask 4","tt":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[526.5,960,0],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[383,71],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[0.2,0.2,0.2,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[13.5,-8.5],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":13,"ty":5,"nm":"e","td":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.39,"y":0},"t":208,"s":[457.254,1045.112,0],"to":[0,-10,0],"ti":[0,10,0]},{"i":{"x":0.09,"y":0.09},"o":{"x":0.167,"y":0.167},"t":248,"s":[457.254,985.112,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.09,"y":1},"o":{"x":0.21,"y":0},"t":360,"s":[457.254,985.112,0],"to":[0,-16.667,0],"ti":[0,16.667,0]},{"t":414,"s":[457.254,885.112,0]}],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"t":{"d":{"k":[{"s":{"s":73,"f":"GTSectraDisplay-Super","t":"e","j":2,"tr":0,"lh":87.6,"ls":0,"fc":[0.2,0.2,0.2]},"t":0}]},"p":{},"m":{"g":1,"a":{"a":0,"k":[0,0],"ix":2}},"a":[]},"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":14,"ty":4,"nm":"bienvenue mask 3","tt":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[526.5,960,0],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[383,71],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[0.2,0.2,0.2,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[13.5,-8.5],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":15,"ty":5,"nm":"i","td":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.39,"y":0},"t":204,"s":[427.835,1045.112,0],"to":[0,-10,0],"ti":[0,10,0]},{"i":{"x":0.09,"y":0.09},"o":{"x":0.167,"y":0.167},"t":244,"s":[427.835,985.112,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.09,"y":1},"o":{"x":0.21,"y":0},"t":360,"s":[427.835,985.112,0],"to":[0,-16.667,0],"ti":[0,16.667,0]},{"t":414,"s":[427.835,885.112,0]}],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"t":{"d":{"k":[{"s":{"s":73,"f":"GTSectraDisplay-Super","t":"i","j":2,"tr":0,"lh":87.6,"ls":0,"fc":[0.2,0.2,0.2]},"t":0}]},"p":{},"m":{"g":1,"a":{"a":0,"k":[0,0],"ix":2}},"a":[]},"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":16,"ty":4,"nm":"bienvenue mask 2","tt":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[526.5,960,0],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[383,71],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[0.2,0.2,0.2,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[13.5,-8.5],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":17,"ty":5,"nm":"B","td":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.39,"y":0},"t":200,"s":[392.248,1045.112,0],"to":[0,-10,0],"ti":[0,10,0]},{"i":{"x":0.09,"y":0.09},"o":{"x":0.39,"y":0.39},"t":240,"s":[392.248,985.112,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.09,"y":1},"o":{"x":0.21,"y":0},"t":360,"s":[392.248,985.112,0],"to":[0,-16.667,0],"ti":[0,16.667,0]},{"t":414,"s":[392.248,885.112,0]}],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"t":{"d":{"k":[{"s":{"s":73,"f":"GTSectraDisplay-Super","t":"B","j":2,"tr":0,"lh":87.6,"ls":0,"fc":[0.2,0.2,0.2]},"t":0}]},"p":{},"m":{"g":1,"a":{"a":0,"k":[0,0],"ix":2}},"a":[]},"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":18,"ty":4,"nm":"bienvenue mask","tt":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[526.5,960,0],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[383,71],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[0.2,0.2,0.2,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[13.5,-8.5],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":210,"op":430,"st":0,"bm":0}]}],"fonts":{"list":[{"fName":"GTSectraDisplay-Super","fFamily":"GT Sectra Display","fStyle":"Super","ascent":70.9991455078125}]},"layers":[{"ddd":0,"ind":1,"ty":0,"nm":"Précomp. 3","refId":"comp_0","sr":2,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[412,823,0],"ix":2},"a":{"a":0,"k":[412,823,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"w":824,"h":1646,"ip":-152,"op":708,"st":-152,"bm":0},{"ddd":0,"ind":2,"ty":0,"nm":"Précomp. 1","refId":"comp_1","sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[412,878,0],"ix":2},"a":{"a":0,"k":[540,960,0],"ix":1},"s":{"a":0,"k":[124.444,124.444,100],"ix":6}},"ao":0,"w":1080,"h":1920,"ip":0,"op":430,"st":0,"bm":0},{"ddd":0,"ind":3,"ty":0,"nm":"Précomp. 2","refId":"comp_2","sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[412,823,0],"ix":2},"a":{"a":0,"k":[540,960,0],"ix":1},"s":{"a":0,"k":[120,120,100],"ix":6}},"ao":0,"w":1080,"h":1920,"ip":-23,"op":380,"st":-50,"bm":0},{"ddd":0,"ind":4,"ty":4,"nm":"Overlay","sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0.03,"y":1},"o":{"x":0.5,"y":0},"t":140,"s":[412,823,0],"to":[0,-185.333,0],"ti":[0,185.333,0]},{"t":210,"s":[412,-289,0]}],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[114,129,100],"ix":6}},"ao":0,"ef":[{"ty":5,"nm":"Bruit TLS","np":8,"mn":"ADBE Noise HLS2","ix":1,"en":1,"ef":[{"ty":7,"nm":"Bruit","mn":"ADBE Noise HLS2-0001","ix":1,"v":{"a":0,"k":1,"ix":1}},{"ty":0,"nm":"Teinte","mn":"ADBE Noise HLS2-0002","ix":2,"v":{"a":0,"k":0,"ix":2}},{"ty":0,"nm":"Luminosité","mn":"ADBE Noise HLS2-0003","ix":3,"v":{"a":0,"k":3,"ix":3}},{"ty":0,"nm":"Saturation","mn":"ADBE Noise HLS2-0004","ix":4,"v":{"a":0,"k":0,"ix":4}},{"ty":0,"nm":"Taille du grain","mn":"ADBE Noise HLS2-0005","ix":5,"v":{"a":0,"k":0.24,"ix":5}},{"ty":0,"nm":"Phase de bruit","mn":"ADBE Noise HLS2-0006","ix":6,"v":{"a":0,"k":0,"ix":6}}]}],"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[750,1334],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[0.078431372549,0.223529411765,0.192156862745,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[0,0],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":0,"op":306,"st":0,"bm":0}],"markers":[],"chars":[{"ch":"B","size":73,"style":"Super","w":61.3,"data":{"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[-4.4,3.28],[0,6.025],[0.866,2.041],[2.1,1.606],[3.466,1.072],[5.2,0.234],[-3.234,0.939],[-2,1.477],[-0.9,2.012],[0,2.348],[0.833,1.845],[1.633,1.475],[2.433,0.906],[3.266,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[8.066,-0.803],[4.4,-3.28],[0,-2.075],[-0.867,-2.041],[-2.1,-1.606],[-3.467,-1.07],[4.666,0],[3.233,-0.939],[2,-1.475],[0.9,-2.012],[0,-1.878],[-0.834,-1.844],[-1.634,-1.475],[-2.434,-0.906],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[36,0],[54.7,-6.123],[61.3,-20.081],[60,-26.255],[55.55,-31.727],[47.2,-35.744],[34.2,-37.7],[46.05,-39.108],[53.9,-42.731],[58.25,-47.964],[59.6,-54.505],[58.35,-60.089],[54.65,-65.069],[48.55,-68.641],[40,-70],[2,-70],[2,-67.5],[6,-66.5],[6,-3.5],[2,-2.5],[2,0]],"c":true},"ix":2},"nm":"B","mn":"ADBE Vector Shape - Group","hd":false},{"ind":1,"ty":"sh","ix":2,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[-1.867,-2.633],[0,-5.533],[0.4,-2.1],[0.733,-1.566],[1.033,-0.866],[1.2,0]],"o":[[0,0],[0,0],[2.4,0],[1.866,2.634],[0,2.467],[-0.4,2.1],[-0.734,1.567],[-1.034,0.867],[0,0]],"v":[[28,-3.5],[28,-36],[30.1,-36],[36.5,-32.05],[39.3,-19.8],[38.7,-12.95],[37,-7.45],[34.35,-3.8],[31,-2.5]],"c":true},"ix":2},"nm":"B","mn":"ADBE Vector Shape - Group","hd":false},{"ind":2,"ty":"sh","ix":3,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[-1.067,-2.3],[0,-4.066],[1.466,-2.9],[2.066,0]],"o":[[0,0],[0,0],[2.266,0],[1.066,2.3],[0,4.867],[-1.467,2.9],[0,0]],"v":[[28,-38.5],[28,-66.5],[31,-67.5],[36,-64.05],[37.6,-54.5],[35.4,-42.85],[30.1,-38.5]],"c":true},"ix":2},"nm":"B","mn":"ADBE Vector Shape - Group","hd":false}],"nm":"B","np":6,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}]},"fFamily":"GT Sectra Display"},{"ch":"i","size":73,"style":"Super","w":33.2,"data":{"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[31.2,0],[31.2,-2.5],[27.2,-3.5],[27.2,-49.5],[24.7,-49.5],[3,-45.856],[3.3,-43.1],[7.2,-43.1],[7.2,-3.5],[3.2,-2.5],[3.2,0]],"c":true},"ix":2},"nm":"i","mn":"ADBE Vector Shape - Group","hd":false},{"ind":1,"ty":"sh","ix":2,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[8.7,-63.4],[9.7,-54.767],[13.7,-54],[25.3,-54],[26.8,-62.2],[26.1,-70.4],[21.7,-71.3],[10.2,-70.4]],"c":true},"ix":2},"nm":"i","mn":"ADBE Vector Shape - Group","hd":false}],"nm":"i","np":5,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}]},"fFamily":"GT Sectra Display"},{"ch":"e","size":73,"style":"Super","w":50.9,"data":{"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[-1.834,1.067],[-1.667,1.234],[-1.6,1.534],[-1.734,1.934],[0,0],[1.5,-0.366],[2.266,0],[1.6,0.5],[1.4,1.067],[1.066,1.634],[0.6,2.267],[0,0],[0,0],[1.266,2.3],[1.9,1.434],[2.3,0.634],[2.066,0],[3.266,-1.6],[2.433,-2.4],[1.433,-3.2],[0,-3.866],[-1.267,-2.833],[-2.2,-2.033],[-3.067,-1.1],[-3.6,0]],"o":[[1.833,-1.066],[1.666,-1.233],[1.6,-1.533],[0,0],[-1.867,0.934],[-1.5,0.367],[-1.734,0],[-1.6,-0.5],[-1.4,-1.066],[-1.067,-1.633],[0,0],[0,0],[0,-3.333],[-1.267,-2.3],[-1.9,-1.433],[-2.3,-0.633],[-3.667,0.667],[-3.267,1.6],[-2.434,2.4],[-1.434,3.2],[0,3.467],[1.266,2.834],[2.2,2.034],[3.066,1.1],[2.066,-1]],"v":[[33.35,-1.6],[38.6,-5.05],[43.5,-9.2],[48.5,-14.4],[47.1,-16.3],[42.05,-14.35],[36.4,-13.8],[31.4,-14.55],[26.9,-16.9],[23.2,-20.95],[20.7,-26.8],[48.9,-26.8],[48.9,-31.9],[47,-40.35],[42.25,-45.95],[35.95,-49.05],[29.4,-50],[19,-46.6],[10.45,-40.6],[4.65,-32.2],[2.5,-21.6],[4.4,-12.15],[9.6,-4.85],[17.5,-0.15],[27.5,1.5]],"c":true},"ix":2},"nm":"e","mn":"ADBE Vector Shape - Group","hd":false},{"ind":1,"ty":"sh","ix":2,"ks":{"a":0,"k":{"i":[[-0.767,1.767],[-1.534,0],[-0.634,-1.333],[0,-3.666],[0,0],[0,0],[0,1.867]],"o":[[0.766,-1.766],[1.333,0],[0.633,1.334],[0,0],[0,0],[-0.2,-1.466],[0,-4.466]],"v":[[21.05,-43.65],[24.5,-46.3],[27.45,-44.3],[28.4,-36.8],[28.4,-29.3],[20.2,-29.3],[19.9,-34.3]],"c":true},"ix":2},"nm":"e","mn":"ADBE Vector Shape - Group","hd":false}],"nm":"e","np":5,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}]},"fFamily":"GT Sectra Display"},{"ch":"n","size":73,"style":"Super","w":61.7,"data":{"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[-0.734,0.3],[-1,0],[-0.434,-0.666],[0,-1],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0.033,1.134],[0.166,0.867],[0.333,0.634],[0.6,0.6],[1.466,0.567],[3,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0.733,-0.466],[0.733,-0.3],[0.933,0],[0.433,0.667],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,-1.666],[-0.034,-1.133],[-0.167,-0.866],[-0.334,-0.633],[-1,-1.066],[-1.467,-0.566],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[29.7,0],[29.7,-2.5],[27.2,-3.5],[27.2,-36.8],[28.7,-37.7],[30.9,-38.85],[33.5,-39.3],[35.55,-38.3],[36.2,-35.8],[36.2,-3.5],[33.7,-2.5],[33.7,0],[61.2,0],[61.2,-2.5],[57.2,-3.5],[57.2,-35.4],[57.15,-39.6],[56.85,-42.6],[56.1,-44.85],[54.7,-46.7],[51,-49.15],[44.3,-50],[27.2,-39.4],[27.2,-49.5],[24.7,-49.5],[3,-45.856],[3.3,-43.1],[7.2,-43.1],[7.2,-3.5],[3.2,-2.5],[3.2,0]],"c":true},"ix":2},"nm":"n","mn":"ADBE Vector Shape - Group","hd":false}],"nm":"n","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}]},"fFamily":"GT Sectra Display"},{"ch":"v","size":73,"style":"Super","w":54.8,"data":{"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[36.7,-11.3],[25.2,-45],[29.8,-46],[29.8,-48.5],[0.5,-48.5],[0.5,-46],[3,-45],[19.7,2.5],[37.4,-2],[51.3,-45],[54.3,-46],[54.3,-48.5],[43,-48.5],[43,-46],[47.6,-45]],"c":true},"ix":2},"nm":"v","mn":"ADBE Vector Shape - Group","hd":false}],"nm":"v","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}]},"fFamily":"GT Sectra Display"},{"ch":"u","size":73,"style":"Super","w":60.8,"data":{"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0.133,1.067],[0,1.934],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0.7,-0.3],[0.733,0],[0,2.6],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[-0.067,-1.197],[-0.2,-0.897],[-0.367,-0.666],[-0.6,-0.598],[-1.767,-0.631],[-2.534,0],[0,0],[0,0],[0,0]],"o":[[0,0],[-0.334,-1.333],[-0.134,-1.066],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[-0.667,0.334],[-0.7,0.3],[-2.467,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,1.663],[0.066,1.197],[0.2,0.898],[0.366,0.666],[1,0.998],[1.766,0.63],[0,0],[0,0],[0,0],[0,0]],"v":[[58.5,-6.1],[55.4,-6.1],[54.7,-9.7],[54.5,-14.2],[54.5,-49.5],[52.1,-49.5],[31,-45.4],[31,-43],[34.5,-43],[34.5,-11.3],[33.9,-11],[31.85,-10.05],[29.7,-9.6],[26,-13.5],[26,-49.5],[23.5,-49.5],[1.5,-45.4],[1.5,-43],[5,-43],[5,-13.566],[5.1,-9.275],[5.5,-6.133],[6.35,-3.788],[7.8,-1.892],[11.95,0.553],[18.4,1.5],[35,-8.8],[37,0.8],[58.8,-3.6]],"c":true},"ix":2},"nm":"u","mn":"ADBE Vector Shape - Group","hd":false}],"nm":"u","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}]},"fFamily":"GT Sectra Display"}]};

/***/ }),

/***/ "RNiq":
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);

// EXTERNAL MODULE: ./node_modules/@babel/runtime-corejs2/core-js/promise.js
var promise = __webpack_require__("eVuF");
var promise_default = /*#__PURE__*/__webpack_require__.n(promise);

// EXTERNAL MODULE: ./node_modules/@babel/runtime-corejs2/core-js/object/set-prototype-of.js
var set_prototype_of = __webpack_require__("TRZx");
var set_prototype_of_default = /*#__PURE__*/__webpack_require__.n(set_prototype_of);

// EXTERNAL MODULE: ./node_modules/@babel/runtime-corejs2/helpers/esm/typeof.js
var esm_typeof = __webpack_require__("dhhW");

// EXTERNAL MODULE: ./node_modules/@babel/runtime-corejs2/core-js/object/get-prototype-of.js
var get_prototype_of = __webpack_require__("Bhuq");
var get_prototype_of_default = /*#__PURE__*/__webpack_require__.n(get_prototype_of);

// EXTERNAL MODULE: ./node_modules/@babel/runtime-corejs2/core-js/object/create.js
var create = __webpack_require__("SqZg");
var create_default = /*#__PURE__*/__webpack_require__.n(create);

// EXTERNAL MODULE: ./node_modules/@babel/runtime-corejs2/core-js/symbol.js
var symbol = __webpack_require__("Z7t5");
var symbol_default = /*#__PURE__*/__webpack_require__.n(symbol);

// EXTERNAL MODULE: ./node_modules/@babel/runtime-corejs2/core-js/object/define-property.js
var define_property = __webpack_require__("hfKm");
var define_property_default = /*#__PURE__*/__webpack_require__.n(define_property);

// EXTERNAL MODULE: ./node_modules/@babel/runtime-corejs2/core-js/reflect/construct.js
var construct = __webpack_require__("pbKT");
var construct_default = /*#__PURE__*/__webpack_require__.n(construct);

// EXTERNAL MODULE: ./node_modules/@babel/runtime-corejs2/helpers/esm/asyncToGenerator.js
var asyncToGenerator = __webpack_require__("O40h");

// EXTERNAL MODULE: ./node_modules/@babel/runtime-corejs2/helpers/esm/classCallCheck.js
var classCallCheck = __webpack_require__("0iUn");

// EXTERNAL MODULE: ./node_modules/@babel/runtime-corejs2/helpers/esm/createClass.js
var createClass = __webpack_require__("sLSF");

// EXTERNAL MODULE: ./node_modules/@babel/runtime-corejs2/helpers/esm/possibleConstructorReturn.js + 1 modules
var possibleConstructorReturn = __webpack_require__("MI3g");

// EXTERNAL MODULE: ./node_modules/@babel/runtime-corejs2/helpers/esm/getPrototypeOf.js
var getPrototypeOf = __webpack_require__("a7VT");

// EXTERNAL MODULE: ./node_modules/@babel/runtime-corejs2/helpers/esm/inherits.js + 1 modules
var inherits = __webpack_require__("Tit0");

// EXTERNAL MODULE: external "react"
var external_react_ = __webpack_require__("cDcd");
var external_react_default = /*#__PURE__*/__webpack_require__.n(external_react_);

// EXTERNAL MODULE: external "prismic-javascript"
var external_prismic_javascript_ = __webpack_require__("vNl1");
var external_prismic_javascript_default = /*#__PURE__*/__webpack_require__.n(external_prismic_javascript_);

// EXTERNAL MODULE: external "next/dynamic"
var dynamic_ = __webpack_require__("/T1H");
var dynamic_default = /*#__PURE__*/__webpack_require__.n(dynamic_);

// EXTERNAL MODULE: ./static/Preloader/LRO-preloader-desktop.json
var LRO_preloader_desktop = __webpack_require__("COUC");

// EXTERNAL MODULE: ./static/Preloader/LRO-preloader-mobile.json
var LRO_preloader_mobile = __webpack_require__("R4Or");

// EXTERNAL MODULE: ./components/Layout/index.js + 7 modules
var Layout = __webpack_require__("G9T2");

// EXTERNAL MODULE: ./node_modules/@babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral.js
var taggedTemplateLiteral = __webpack_require__("rt45");

// EXTERNAL MODULE: ./node_modules/@babel/runtime-corejs2/helpers/esm/defineProperty.js
var defineProperty = __webpack_require__("vYYK");

// EXTERNAL MODULE: ./node_modules/styled-jsx/style.js
var style = __webpack_require__("MX0m");
var style_default = /*#__PURE__*/__webpack_require__.n(style);

// EXTERNAL MODULE: external "react-pose"
var external_react_pose_ = __webpack_require__("R18i");
var external_react_pose_default = /*#__PURE__*/__webpack_require__.n(external_react_pose_);

// EXTERNAL MODULE: external "styled-components"
var external_styled_components_ = __webpack_require__("Dtiu");
var external_styled_components_default = /*#__PURE__*/__webpack_require__.n(external_styled_components_);

// EXTERNAL MODULE: external "react-plx"
var external_react_plx_ = __webpack_require__("Uj1u");
var external_react_plx_default = /*#__PURE__*/__webpack_require__.n(external_react_plx_);

// EXTERNAL MODULE: ./node_modules/next/link.js
var next_link = __webpack_require__("YFqc");
var link_default = /*#__PURE__*/__webpack_require__.n(next_link);

// CONCATENATED MODULE: ./components/HomePage/Sections/HeroSection.js








var _templateObject, _templateObject2, _templateObject3, _templateObject4, _templateObject5, _templateObject6, _templateObject7, _templateObject8, _templateObject9, _templateObject10, _templateObject11, _templateObject12, _templateObject13, _templateObject14, _templateObject15, _templateObject16;

function _callSuper(t, o, e) { return o = Object(getPrototypeOf["a" /* default */])(o), Object(possibleConstructorReturn["a" /* default */])(t, _isNativeReflectConstruct() ? construct_default()(o, e || [], Object(getPrototypeOf["a" /* default */])(t).constructor) : o.apply(t, e)); }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(construct_default()(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }





var AnimatedTitleContainer = external_react_pose_default.a.div({
  open: {
    delayChildren: 1000,
    staggerChildren: 200
  },
  closed: {
    delay: 300
  }
});
var AnimatedTitle = external_react_pose_default.a.h1({
  open: {
    y: '0%',
    opacity: 1
  },
  closed: {
    y: '30%',
    opacity: 0
  }
});
var AnimatedSubtitle = external_react_pose_default.a.h4({
  open: {
    y: '0%',
    opacity: 1
  },
  closed: {
    y: '100%',
    opacity: 0
  }
});
var AnimatedLinkContainer = external_react_pose_default.a.div({
  open: {
    y: '0%',
    opacity: 1
  },
  closed: {
    y: '-100%',
    opacity: 0
  }
});
var AnimatedMonture = external_react_pose_default.a.img({
  open: {
    y: '0%',
    opacity: 1,
    delay: 1000
  },
  closed: {
    y: '-100%',
    opacity: 0
  }
});
var parallaxData = [{
  start: 'self',
  duration: 500,
  properties: [{
    startValue: 1,
    endValue: 0.225,
    property: 'scale'
  }, {
    startValue: 40,
    endValue: 535,
    property: 'translateY'
  }]
}];
var parallaxLeftTree = [{
  start: 'self',
  duration: 800,
  properties: [{
    startValue: 0,
    endValue: -450,
    property: 'translateX'
  }, {
    startValue: 0,
    endValue: 300,
    property: 'translateY'
  }, {
    startValue: 0,
    endValue: -50,
    property: 'rotate'
  }]
}];
var parallaxRightTree = [{
  start: 'self',
  duration: 800,
  properties: [{
    startValue: 0,
    endValue: 450,
    property: 'translateX'
  }, {
    startValue: 0,
    endValue: 300,
    property: 'translateY'
  }, {
    startValue: 0,
    endValue: 50,
    property: 'rotate'
  }]
}];
var HeroSection_HeroSection = /*#__PURE__*/function (_Component) {
  function HeroSection(props) {
    var _this;
    Object(classCallCheck["a" /* default */])(this, HeroSection);
    _this = _callSuper(this, HeroSection, [props]);
    Object(defineProperty["a" /* default */])(_this, "animate", function () {
      return _this.setState({
        isOpen: !_this.state.isOpen
      });
    });
    _this.state = {};
    return _this;
  }
  Object(inherits["a" /* default */])(HeroSection, _Component);
  return Object(createClass["a" /* default */])(HeroSection, [{
    key: "componentDidMount",
    value: function componentDidMount() {
      setTimeout(this.animate, 500);
    }
  }, {
    key: "render",
    value: function render() {
      var HeroSectionData = this.props.HeroSectionData;
      var isOpen = this.state.isOpen;
      return /*#__PURE__*/external_react_default.a.createElement(Section, null, /*#__PURE__*/external_react_default.a.createElement(Wrapper, null, /*#__PURE__*/external_react_default.a.createElement(Topblock, null, /*#__PURE__*/external_react_default.a.createElement(TitleContainer, {
        pose: isOpen ? 'open' : 'closed'
      }, /*#__PURE__*/external_react_default.a.createElement(Subtitle, null, HeroSectionData.primary.page_subtitle[0].text), /*#__PURE__*/external_react_default.a.createElement(Title, null, HeroSectionData.primary.page_title[0].text, " ", /*#__PURE__*/external_react_default.a.createElement("span", {
        className: "jsx-626952044" + " " + "underlined"
      }, HeroSectionData.primary.underlined_title_word[0].text), " "), /*#__PURE__*/external_react_default.a.createElement(LinkContainer, null, /*#__PURE__*/external_react_default.a.createElement(link_default.a, {
        href: HeroSectionData.primary.button_href[0].text
      }, /*#__PURE__*/external_react_default.a.createElement("a", {
        style: {
          padding: "17px 45px"
        },
        id: "gtm-hp-marques",
        className: "jsx-626952044" + " " + "btn"
      }, HeroSectionData.primary.button[0].text)))), /*#__PURE__*/external_react_default.a.createElement(external_react_plx_default.a, {
        className: "MyAwesomeParallax",
        parallaxData: parallaxData
      }, /*#__PURE__*/external_react_default.a.createElement(ImageMonture, {
        pose: isOpen ? 'open' : 'closed',
        src: HeroSectionData.primary.central_parallax_image.url,
        alt: HeroSectionData.primary.central_parallax_image.alt
      })), /*#__PURE__*/external_react_default.a.createElement(external_react_plx_default.a, {
        className: "Lefttree",
        parallaxData: parallaxLeftTree
      }, /*#__PURE__*/external_react_default.a.createElement(LeftTree, {
        src: HeroSectionData.primary.left_side_parallax_image.url,
        alt: HeroSectionData.primary.left_side_parallax_image.alt
      })), /*#__PURE__*/external_react_default.a.createElement(external_react_plx_default.a, {
        className: "Righttree",
        parallaxData: parallaxRightTree
      }, /*#__PURE__*/external_react_default.a.createElement(RightTree, {
        src: HeroSectionData.primary.right_side_parallax_image.url,
        alt: HeroSectionData.primary.right_side_parallax_image.alt
      }))), /*#__PURE__*/external_react_default.a.createElement(Bottomblock, null, /*#__PURE__*/external_react_default.a.createElement(MarquesTitle, null, HeroSectionData.primary.products_title[0].text), /*#__PURE__*/external_react_default.a.createElement(MarquesContainer, null, /*#__PURE__*/external_react_default.a.createElement(MarqueElement, null, /*#__PURE__*/external_react_default.a.createElement(Marque, {
        src: HeroSectionData.items[0].product_image.url,
        alt: HeroSectionData.items[0].product_image.alt
      }), /*#__PURE__*/external_react_default.a.createElement(MarqueHover, {
        src: HeroSectionData.items[0].product_image_overlay.url,
        alt: HeroSectionData.items[0].product_image_overlay.alt
      })), /*#__PURE__*/external_react_default.a.createElement(MarqueElement, null, /*#__PURE__*/external_react_default.a.createElement(Marque, {
        src: HeroSectionData.items[1].product_image.url,
        alt: HeroSectionData.items[1].product_image.alt
      }), /*#__PURE__*/external_react_default.a.createElement(MarqueHover, {
        src: HeroSectionData.items[1].product_image_overlay.url,
        alt: HeroSectionData.items[1].product_image_overlay.alt
      })), /*#__PURE__*/external_react_default.a.createElement(MarqueElement, null, /*#__PURE__*/external_react_default.a.createElement(Marque, {
        src: HeroSectionData.items[2].product_image.url,
        alt: HeroSectionData.items[2].product_image.alt
      }), /*#__PURE__*/external_react_default.a.createElement(MarqueHover, {
        src: HeroSectionData.items[2].product_image_overlay.url,
        alt: HeroSectionData.items[2].product_image_overlay.alt
      })), /*#__PURE__*/external_react_default.a.createElement(MarqueElement, null, /*#__PURE__*/external_react_default.a.createElement(Marque, {
        src: HeroSectionData.items[3].product_image.url,
        alt: HeroSectionData.items[3].product_image.alt
      }), /*#__PURE__*/external_react_default.a.createElement(MarqueHover, {
        src: HeroSectionData.items[3].product_image_overlay.url,
        alt: HeroSectionData.items[3].product_image_overlay.alt
      })), /*#__PURE__*/external_react_default.a.createElement(MarqueElement, null, /*#__PURE__*/external_react_default.a.createElement(Marque, {
        src: HeroSectionData.items[4].product_image.url,
        alt: HeroSectionData.items[4].product_image.alt
      }), /*#__PURE__*/external_react_default.a.createElement(MarqueHover, {
        src: HeroSectionData.items[4].product_image_overlay.url,
        alt: HeroSectionData.items[4].product_image_overlay.alt
      }))), /*#__PURE__*/external_react_default.a.createElement(link_default.a, {
        href: HeroSectionData.primary.products_button_href[0].text
      }, /*#__PURE__*/external_react_default.a.createElement("a", {
        style: {
          marginTop: "100px"
        },
        className: "jsx-626952044" + " " + "btn"
      }, HeroSectionData.primary.products_button[0].text)))), /*#__PURE__*/external_react_default.a.createElement(style_default.a, {
        id: "626952044"
      }, [".MyAwesomeParallax{z-index:2;}", "span.underlined{border:none;border-bottom:40px solid;border-image:url('/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg') 40;}", ".Lefttree{position:absolute;bottom:0;left:0;}", ".Righttree{position:absolute;bottom:0;right:0;}"]));
    }
  }]);
}(external_react_["Component"]);
/* harmony default export */ var Sections_HeroSection = (HeroSection_HeroSection);
var Section = external_styled_components_default.a.div(_templateObject || (_templateObject = Object(taggedTemplateLiteral["a" /* default */])(["\nwidth: 100vw;\nheight: 1400px;\n@media (max-width: 768px){\n  height: 570px;\n}\n"])));
var Wrapper = external_styled_components_default.a.div(_templateObject2 || (_templateObject2 = Object(taggedTemplateLiteral["a" /* default */])(["\nwidth: 100%;\nheight: 100%;\ndisplay: flex;\nflex-direction: column;\njustify-content: center;\nalign-items: space-evenly;\n"])));
var Topblock = external_styled_components_default.a.div(_templateObject3 || (_templateObject3 = Object(taggedTemplateLiteral["a" /* default */])(["\nwidth: 100%;\nheight: 691px;\nbackground-image: url('/static/images/Beige_background-min.png');\nbackground-size: cover;\ndisplay: flex;\nflex-direction: column;\nalign-items: center;\nposition: relative;\noverflow: visible;\n"])));
var TitleContainer = external_styled_components_default()(AnimatedTitleContainer)(_templateObject4 || (_templateObject4 = Object(taggedTemplateLiteral["a" /* default */])(["\nwidth: 50%;\ndisplay: flex;\nflex-direction: column;\nalign-items: center;\n"])));
var Title = external_styled_components_default()(AnimatedTitle)(_templateObject5 || (_templateObject5 = Object(taggedTemplateLiteral["a" /* default */])(["\nmargin-top: 0;\nmargin-bottom: 90px;\nfont-size: 66px;\nfont-weight: 900;\nfont-style: normal;\nfont-stretch: normal;\nline-height: 1.03;\nletter-spacing: normal;\ntext-align: center;\nopacity: 0;\ncolor: var(--dark-blue-grey);"])));
var Subtitle = external_styled_components_default()(AnimatedSubtitle)(_templateObject6 || (_templateObject6 = Object(taggedTemplateLiteral["a" /* default */])(["\nmargin-top: 90px;\nopacity: 0;\n"])));
var LinkContainer = external_styled_components_default()(AnimatedLinkContainer)(_templateObject7 || (_templateObject7 = Object(taggedTemplateLiteral["a" /* default */])(["\nopacity: 0;\n"])));
var ImageMonture = external_styled_components_default()(AnimatedMonture)(_templateObject8 || (_templateObject8 = Object(taggedTemplateLiteral["a" /* default */])(["\n/* width: 817px; */\nheight: 302px;\n"])));
var LeftTree = external_styled_components_default.a.img(_templateObject9 || (_templateObject9 = Object(taggedTemplateLiteral["a" /* default */])(["\ndisplay: block;\n"])));
var RightTree = external_styled_components_default.a.img(_templateObject10 || (_templateObject10 = Object(taggedTemplateLiteral["a" /* default */])(["\ndisplay: block;\n"])));
var Bottomblock = external_styled_components_default.a.div(_templateObject11 || (_templateObject11 = Object(taggedTemplateLiteral["a" /* default */])(["\nwidth: 100%;\nheight: 800px;\ndisplay: flex;\nflex-direction: column;\njustify-content: center;\nalign-items: center;\n"])));
var MarquesTitle = external_styled_components_default.a.h3(_templateObject12 || (_templateObject12 = Object(taggedTemplateLiteral["a" /* default */])([""])));
var MarquesContainer = external_styled_components_default.a.div(_templateObject13 || (_templateObject13 = Object(taggedTemplateLiteral["a" /* default */])(["\ndisplay: flex;\n"])));
var MarqueElement = external_styled_components_default.a.div(_templateObject14 || (_templateObject14 = Object(taggedTemplateLiteral["a" /* default */])(["\nmargin: 25px;\nposition: relative;\nbox-shadow: 0px 10px 30px -5px rgba(0, 0, 0, 0.3);\ntransition: all 0.5s ease;\n/* &:hover{\nbox-shadow: 0px 30px 100px -10px rgba(0, 0, 0, 0.4);\n} */\n"])));
var Marque = external_styled_components_default.a.img(_templateObject15 || (_templateObject15 = Object(taggedTemplateLiteral["a" /* default */])(["\ndisplay: block;\nwidth: 223px;\n"])));
var MarqueHover = external_styled_components_default.a.img(_templateObject16 || (_templateObject16 = Object(taggedTemplateLiteral["a" /* default */])(["\ndisplay: block;\nwidth: 223px;\nposition: absolute;\ntop: 0;\nbottom: 0;\nright: 0;\nleft: 0;\nopacity: 0;\nz-index: 3;\n&:hover{\n    opacity: 1;\n}\n"])));
// EXTERNAL MODULE: ./components/HomePage/Sections/Section2.js
var Sections_Section2 = __webpack_require__("VnoI");

// EXTERNAL MODULE: ./components/BottomTextSlider/Slider.js + 2 modules
var BottomTextSlider_Slider = __webpack_require__("2QFg");

// EXTERNAL MODULE: external "react-intersection-observer"
var external_react_intersection_observer_ = __webpack_require__("p1tF");

// CONCATENATED MODULE: ./components/HomePage/Sections/Section4.js








var Section4_templateObject, Section4_templateObject2, Section4_templateObject3, Section4_templateObject4, Section4_templateObject5, Section4_templateObject6, Section4_templateObject7, Section4_templateObject8, Section4_templateObject9, Section4_templateObject10, Section4_templateObject11;

function Section4_callSuper(t, o, e) { return o = Object(getPrototypeOf["a" /* default */])(o), Object(possibleConstructorReturn["a" /* default */])(t, Section4_isNativeReflectConstruct() ? construct_default()(o, e || [], Object(getPrototypeOf["a" /* default */])(t).constructor) : o.apply(t, e)); }
function Section4_isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(construct_default()(Boolean, [], function () {})); } catch (t) {} return (Section4_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }





var parallaxBlueCadreAsset = [{
  start: 'self',
  duration: 600,
  properties: [{
    startValue: 0,
    endValue: 150,
    property: 'translateY'
  }]
}];
var Section4_Section4 = /*#__PURE__*/function (_Component) {
  function Section4(props) {
    var _this;
    Object(classCallCheck["a" /* default */])(this, Section4);
    _this = Section4_callSuper(this, Section4, [props]);
    _this.state = {
      Cadre1: false,
      Cadre2: false,
      Cadre3: false,
      Cadre4: false,
      Cadre5: false,
      Cadre6: false,
      Cadre7: false
    };
    return _this;
  }
  Object(inherits["a" /* default */])(Section4, _Component);
  return Object(createClass["a" /* default */])(Section4, [{
    key: "handleCadre",
    value: function handleCadre(inView, entry) {
      this.setState(Object(defineProperty["a" /* default */])({}, entry.target.id, inView));
    }
  }, {
    key: "render",
    value: function render() {
      var _this2 = this;
      var Section4Data = this.props.Section4Data;
      return /*#__PURE__*/external_react_default.a.createElement(Section4_Section, null, /*#__PURE__*/external_react_default.a.createElement(Section4_Wrapper, null, /*#__PURE__*/external_react_default.a.createElement(Paragraph, null, Section4Data.primary.section_title[0].text), /*#__PURE__*/external_react_default.a.createElement(external_react_plx_default.a, {
        className: "BlueCadreAsset",
        parallaxData: parallaxBlueCadreAsset
      }, /*#__PURE__*/external_react_default.a.createElement("img", {
        src: "/static/images/HomePage/Section4/Homepage_section4_icon_parallaxtriangle.svg",
        className: "jsx-3779201099"
      })), /*#__PURE__*/external_react_default.a.createElement(WallContainer, null, /*#__PURE__*/external_react_default.a.createElement(WallColumn1, null, /*#__PURE__*/external_react_default.a.createElement(external_react_intersection_observer_["InView"], {
        id: "Cadre1",
        threshold: "0.5",
        onChange: function onChange(inView, entry) {
          return _this2.handleCadre(inView, entry);
        }
      }, /*#__PURE__*/external_react_default.a.createElement(CadreItem, {
        style: {
          opacity: this.state.Cadre1 ? "1" : "0",
          transform: this.state.Cadre1 ? 'translateY(-50px)' : 'translateY(0px)',
          transition: "all 1s ease"
        }
      }, /*#__PURE__*/external_react_default.a.createElement(CadreImage, {
        src: Section4Data.items[0].item_image.url,
        alt: Section4Data.items[0].item_image.alt
      }), /*#__PURE__*/external_react_default.a.createElement(CadreImageHover, {
        src: Section4Data.items[0].item_image_overlay.url,
        alt: Section4Data.items[0].item_image_overlay.alt
      })))), /*#__PURE__*/external_react_default.a.createElement(WallColumn2, null, /*#__PURE__*/external_react_default.a.createElement(external_react_intersection_observer_["InView"], {
        id: "Cadre2",
        threshold: "0.5",
        onChange: function onChange(inView, entry) {
          return _this2.handleCadre(inView, entry);
        }
      }, /*#__PURE__*/external_react_default.a.createElement(CadreItem, {
        style: {
          opacity: this.state.Cadre2 ? "1" : "0",
          transform: this.state.Cadre2 ? 'translateY(-50px)' : 'translateY(0px)',
          transition: "all 1s ease"
        }
      }, /*#__PURE__*/external_react_default.a.createElement(CadreImage, {
        src: Section4Data.items[1].item_image.url,
        alt: Section4Data.items[1].item_image.alt
      }), /*#__PURE__*/external_react_default.a.createElement(CadreImageHover, {
        src: Section4Data.items[1].item_image_overlay.url,
        alt: Section4Data.items[1].item_image_overlay.alt
      }))), /*#__PURE__*/external_react_default.a.createElement(external_react_intersection_observer_["InView"], {
        id: "Cadre3",
        threshold: "0.5",
        onChange: function onChange(inView, entry) {
          return _this2.handleCadre(inView, entry);
        }
      }, /*#__PURE__*/external_react_default.a.createElement(CadreItem, {
        style: {
          opacity: this.state.Cadre3 ? "1" : "0",
          transform: this.state.Cadre3 ? 'translateY(-50px)' : 'translateY(0px)',
          transition: "all 1s ease"
        }
      }, /*#__PURE__*/external_react_default.a.createElement(CadreImage, {
        src: Section4Data.items[2].item_image.url,
        alt: Section4Data.items[2].item_image.alt
      }), /*#__PURE__*/external_react_default.a.createElement(CadreImageHover, {
        src: Section4Data.items[2].item_image_overlay.url,
        alt: Section4Data.items[2].item_image_overlay.alt
      })))), /*#__PURE__*/external_react_default.a.createElement(WallColumn3, null, /*#__PURE__*/external_react_default.a.createElement(external_react_intersection_observer_["InView"], {
        id: "Cadre4",
        threshold: "0.5",
        onChange: function onChange(inView, entry) {
          return _this2.handleCadre(inView, entry);
        }
      }, /*#__PURE__*/external_react_default.a.createElement(CadreItem, {
        style: {
          opacity: this.state.Cadre4 ? "1" : "0",
          transform: this.state.Cadre4 ? 'translateY(-50px)' : 'translateY(0px)',
          transition: "all 1s ease"
        }
      }, /*#__PURE__*/external_react_default.a.createElement(CadreImage, {
        src: Section4Data.items[3].item_image.url,
        alt: Section4Data.items[3].item_image.alt
      }), /*#__PURE__*/external_react_default.a.createElement(CadreImageHover, {
        src: Section4Data.items[3].item_image_overlay.url,
        alt: Section4Data.items[3].item_image_overlay.alt
      }))), /*#__PURE__*/external_react_default.a.createElement(external_react_intersection_observer_["InView"], {
        id: "Cadre5",
        threshold: "0.5",
        onChange: function onChange(inView, entry) {
          return _this2.handleCadre(inView, entry);
        }
      }, /*#__PURE__*/external_react_default.a.createElement(CadreItem, {
        style: {
          opacity: this.state.Cadre5 ? "1" : "0",
          transform: this.state.Cadre5 ? 'translateY(-50px)' : 'translateY(0px)',
          transition: "all 1s ease"
        }
      }, /*#__PURE__*/external_react_default.a.createElement(CadreImage, {
        src: Section4Data.items[4].item_image.url,
        alt: Section4Data.items[4].item_image.alt
      }), /*#__PURE__*/external_react_default.a.createElement(CadreImageHover, {
        src: Section4Data.items[4].item_image_overlay.url,
        alt: Section4Data.items[4].item_image_overlay.alt
      })))), /*#__PURE__*/external_react_default.a.createElement(WallColumn4, null, /*#__PURE__*/external_react_default.a.createElement(external_react_intersection_observer_["InView"], {
        id: "Cadre6",
        threshold: "0.5",
        onChange: function onChange(inView, entry) {
          return _this2.handleCadre(inView, entry);
        }
      }, /*#__PURE__*/external_react_default.a.createElement(CadreItem, {
        style: {
          opacity: this.state.Cadre6 ? "1" : "0",
          transform: this.state.Cadre6 ? 'translateY(-50px)' : 'translateY(0px)',
          transition: "all 1s ease"
        }
      }, /*#__PURE__*/external_react_default.a.createElement(CadreImage, {
        src: Section4Data.items[5].item_image.url,
        alt: Section4Data.items[5].item_image.alt
      }), /*#__PURE__*/external_react_default.a.createElement(CadreImageHover, {
        src: Section4Data.items[5].item_image_overlay.url,
        alt: Section4Data.items[5].item_image_overlay.alt
      }))), /*#__PURE__*/external_react_default.a.createElement(external_react_intersection_observer_["InView"], {
        id: "Cadre7",
        threshold: "0.5",
        onChange: function onChange(inView, entry) {
          return _this2.handleCadre(inView, entry);
        }
      }, /*#__PURE__*/external_react_default.a.createElement(CadreItem, {
        style: {
          opacity: this.state.Cadre7 ? "1" : "0",
          transform: this.state.Cadre7 ? 'translateY(-50px)' : 'translateY(0px)',
          transition: "all 1s ease"
        }
      }, /*#__PURE__*/external_react_default.a.createElement(CadreImage, {
        src: Section4Data.items[6].item_image.url,
        alt: Section4Data.items[6].item_image.alt
      }), /*#__PURE__*/external_react_default.a.createElement(CadreImageHover, {
        src: Section4Data.items[6].item_image_overlay.url,
        alt: Section4Data.items[6].item_image_overlay.alt
      })))))), /*#__PURE__*/external_react_default.a.createElement(style_default.a, {
        id: "3779201099"
      }, [".BlueCadreAsset{position:absolute;top:0;left:0;}"]));
    }
  }]);
}(external_react_["Component"]);
/* harmony default export */ var Sections_Section4 = (Section4_Section4);
var Section4_Section = external_styled_components_default.a.div(Section4_templateObject || (Section4_templateObject = Object(taggedTemplateLiteral["a" /* default */])(["\nwidth: 100vw;\nheight: 1600px;\nbackground-image: url('/static/images/Beige_background-min.png');\nbackground-size: cover;\nposition: relative;\noverflow: visible;\nz-index: 0;\n@media (max-width: 768px){\n  height: 570px;\n}\n"])));
var Section4_Wrapper = external_styled_components_default.a.div(Section4_templateObject2 || (Section4_templateObject2 = Object(taggedTemplateLiteral["a" /* default */])(["\nwidth: 90%;\nheight: 100%;\nmargin-left: 10%;\ndisplay: flex;\nflex-direction: column;\njustify-content: flex-end;\n"])));
var Paragraph = external_styled_components_default.a.p(Section4_templateObject3 || (Section4_templateObject3 = Object(taggedTemplateLiteral["a" /* default */])(["\nwidth: 45%;\nfont-family: GTSectraDisplayTrial-Super;\nfont-size: 43px;\nfont-weight: normal;\nfont-style: normal;\nfont-stretch: normal;\nline-height: 1.33;\nletter-spacing: normal;\ncolor: var(--dark-grey);\n"])));
var WallContainer = external_styled_components_default.a.div(Section4_templateObject4 || (Section4_templateObject4 = Object(taggedTemplateLiteral["a" /* default */])(["\ndisplay: flex;\njustify-content: space-evenly;\nmargin-bottom: 150px;\n"])));
var WallColumn1 = external_styled_components_default.a.div(Section4_templateObject5 || (Section4_templateObject5 = Object(taggedTemplateLiteral["a" /* default */])(["\ndisplay: flex;\nflex-direction: column;\njustify-content: center;\n"])));
var WallColumn2 = external_styled_components_default.a.div(Section4_templateObject6 || (Section4_templateObject6 = Object(taggedTemplateLiteral["a" /* default */])(["\ndisplay: flex;\nflex-direction: column;\njustify-content: center;\n"])));
var WallColumn3 = external_styled_components_default.a.div(Section4_templateObject7 || (Section4_templateObject7 = Object(taggedTemplateLiteral["a" /* default */])(["\ndisplay: flex;\nflex-direction: column;\njustify-content: center;\nmargin-top: -30%;\n"])));
var WallColumn4 = external_styled_components_default.a.div(Section4_templateObject8 || (Section4_templateObject8 = Object(taggedTemplateLiteral["a" /* default */])(["\ndisplay: flex;\nflex-direction: column;\njustify-content: center;\n"])));
var CadreItem = external_styled_components_default.a.div(Section4_templateObject9 || (Section4_templateObject9 = Object(taggedTemplateLiteral["a" /* default */])(["\nposition: relative;\nmargin: 15px;\n"])));
var CadreImage = external_styled_components_default.a.img(Section4_templateObject10 || (Section4_templateObject10 = Object(taggedTemplateLiteral["a" /* default */])(["\n"])));
var CadreImageHover = external_styled_components_default.a.img(Section4_templateObject11 || (Section4_templateObject11 = Object(taggedTemplateLiteral["a" /* default */])(["\nposition: absolute;\ntop: 0;\nleft: 0;\nright: 0;\nbottom: 0;\nopacity: 0;\ntransition: all 0.5s ease;\n&:hover{\n    opacity: 1;\n}\n"])));
// CONCATENATED MODULE: ./components/TextSlider/Slide.js







var Slide_templateObject, Slide_templateObject2, Slide_templateObject3;
function Slide_callSuper(t, o, e) { return o = Object(getPrototypeOf["a" /* default */])(o), Object(possibleConstructorReturn["a" /* default */])(t, Slide_isNativeReflectConstruct() ? construct_default()(o, e || [], Object(getPrototypeOf["a" /* default */])(t).constructor) : o.apply(t, e)); }
function Slide_isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(construct_default()(Boolean, [], function () {})); } catch (t) {} return (Slide_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }


var Slide_ImageSlide = /*#__PURE__*/function (_Component) {
  function ImageSlide(props) {
    var _this;
    Object(classCallCheck["a" /* default */])(this, ImageSlide);
    _this = Slide_callSuper(this, ImageSlide, [props]);
    _this.state = {
      displayMobile: false
    };
    return _this;
  }
  Object(inherits["a" /* default */])(ImageSlide, _Component);
  return Object(createClass["a" /* default */])(ImageSlide, [{
    key: "componentDidMount",
    value: function componentDidMount() {
      window.addEventListener("resize", this.resize.bind(this));
      this.resize();
    }
  }, {
    key: "resize",
    value: function resize() {
      this.setState({
        displayMobile: window.innerWidth <= 760
      });
    }
  }, {
    key: "render",
    value: function render() {
      return /*#__PURE__*/external_react_default.a.createElement(external_react_default.a.Fragment, null, /*#__PURE__*/external_react_default.a.createElement("div", {
        className: "text-slide"
      }, /*#__PURE__*/external_react_default.a.createElement("img", {
        style: {
          display: 'block',
          width: '100%',
          height: '100%'
        },
        src: this.state.displayMobile ? this.props.content.image_mobile : this.props.content.image,
        alt: "slide"
      }), /*#__PURE__*/external_react_default.a.createElement(SlideOverlay, null, /*#__PURE__*/external_react_default.a.createElement(Slide_Title, null, this.props.content.title), /*#__PURE__*/external_react_default.a.createElement(Slide_Paragraph, null, this.props.content.description))));
    }
  }]);
}(external_react_["Component"]);
/* harmony default export */ var Slide = (Slide_ImageSlide);
var SlideOverlay = external_styled_components_default.a.div(Slide_templateObject || (Slide_templateObject = Object(taggedTemplateLiteral["a" /* default */])(["\nposition: absolute;\ntop: 0;\nleft: 0;\nright: 0;\nbottom: 0;\ndisplay: flex;\nflex-direction: column;\njustify-content: center;\nalign-items: center;\n@media (max-width: 768px){\njustify-content: flex-start;\n\n}\n"])));
var Slide_Title = external_styled_components_default.a.h2(Slide_templateObject2 || (Slide_templateObject2 = Object(taggedTemplateLiteral["a" /* default */])(["\nmargin-top: -10%;\ntext-align: center;\ncolor: var(--mango);\n@media (max-width: 768px){\nmargin-top: 10%;\nwhite-space: pre-wrap;\nwidth: 80%;\n}\n"])));
var Slide_Paragraph = external_styled_components_default.a.p(Slide_templateObject3 || (Slide_templateObject3 = Object(taggedTemplateLiteral["a" /* default */])(["\nwidth: 40%;\ntext-align: center;\ncolor: #ffffff;\nwhite-space: pre-wrap;\n@media (max-width: 768px){\n  width: 90%;\n}\n"])));
// CONCATENATED MODULE: ./components/TextSlider/Dots.js







var Dots_templateObject, Dots_templateObject2, Dots_templateObject3, Dots_templateObject4, Dots_templateObject5;
function Dots_callSuper(t, o, e) { return o = Object(getPrototypeOf["a" /* default */])(o), Object(possibleConstructorReturn["a" /* default */])(t, Dots_isNativeReflectConstruct() ? construct_default()(o, e || [], Object(getPrototypeOf["a" /* default */])(t).constructor) : o.apply(t, e)); }
function Dots_isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(construct_default()(Boolean, [], function () {})); } catch (t) {} return (Dots_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }


var Dots_ImageDots = /*#__PURE__*/function (_Component) {
  function ImageDots(props) {
    var _this;
    Object(classCallCheck["a" /* default */])(this, ImageDots);
    _this = Dots_callSuper(this, ImageDots, [props]);
    _this.state = {};
    return _this;
  }
  Object(inherits["a" /* default */])(ImageDots, _Component);
  return Object(createClass["a" /* default */])(ImageDots, [{
    key: "render",
    value: function render() {
      var _this2 = this;
      var Positions = this.props.elements.map(function (el, index) {
        return /*#__PURE__*/external_react_default.a.createElement(Position, {
          length: _this2.props.length,
          color: _this2.props.currentIndex == index ? 'white' : 'grey'
        });
      });
      return /*#__PURE__*/external_react_default.a.createElement("div", {
        className: "text-dots-container"
      }, /*#__PURE__*/external_react_default.a.createElement(TextNextDot, {
        onClick: this.props.goToNext
      }, /*#__PURE__*/external_react_default.a.createElement("img", {
        src: "/static/images/HomePage/Section5/icon_white_rightarrow.svg",
        alt: "right arrow"
      })), /*#__PURE__*/external_react_default.a.createElement(TextPreviousDot, {
        onClick: this.props.goToPrevious
      }, /*#__PURE__*/external_react_default.a.createElement("img", {
        src: "/static/images/HomePage/Section5/icon_white_leftarrow.svg",
        alt: "left arrow"
      })), /*#__PURE__*/external_react_default.a.createElement(SlidePositionContainer, null, Positions));
    }
  }]);
}(external_react_["Component"]);
/* harmony default export */ var Dots = (Dots_ImageDots);
var TextDotsContainer = external_styled_components_default.a.div(Dots_templateObject || (Dots_templateObject = Object(taggedTemplateLiteral["a" /* default */])(["                       \n"])));
var TextNextDot = external_styled_components_default.a.div(Dots_templateObject2 || (Dots_templateObject2 = Object(taggedTemplateLiteral["a" /* default */])(["\n  position: absolute;\n  bottom: 50%;\n  right: 4.5%;\n  cursor: pointer;\n  stroke: black;\n  @media (max-width: 768px){\n  bottom: 15%;\n  right: 7%;\n}\n"])));
var TextPreviousDot = external_styled_components_default.a.div(Dots_templateObject3 || (Dots_templateObject3 = Object(taggedTemplateLiteral["a" /* default */])(["\n  position: absolute;\n  bottom: 50%;\n  left: 4.5%;\n  stroke: red;\n  cursor: pointer;\n  @media (max-width: 768px){\n  bottom: 15%;\n  left: 7%;\n}\n  "])));
var SlidePositionContainer = external_styled_components_default.a.div(Dots_templateObject4 || (Dots_templateObject4 = Object(taggedTemplateLiteral["a" /* default */])(["\nposition: absolute;\nbottom: 15%;\nright: 0;\nleft: 0;\nmargin-right: auto;\nmargin-left: auto;\nwidth: 30%;\ndisplay: flex;\njustify-content: space-evenly;\n@media (max-width: 768px){\nwidth: 90%;\nbottom: 10%;\n\n}\n"])));
var Position = external_styled_components_default.a.div(Dots_templateObject5 || (Dots_templateObject5 = Object(taggedTemplateLiteral["a" /* default */])(["\nwidth: ", " ;\nheight: 2px;\nbackground-color: ", ";\n@media (max-width: 768px){\n  width: ", " ;\n}\n"])), function (props) {
  return "calc(100% / (".concat(props.length, " + 1))");
}, function (props) {
  return props.color;
}, function (props) {
  return "calc(100% / (".concat(props.length, " + 1))");
});
// CONCATENATED MODULE: ./components/TextSlider/Slider.js








var Slider_templateObject, Slider_templateObject2;
function Slider_callSuper(t, o, e) { return o = Object(getPrototypeOf["a" /* default */])(o), Object(possibleConstructorReturn["a" /* default */])(t, Slider_isNativeReflectConstruct() ? construct_default()(o, e || [], Object(getPrototypeOf["a" /* default */])(t).constructor) : o.apply(t, e)); }
function Slider_isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(construct_default()(Boolean, [], function () {})); } catch (t) {} return (Slider_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }




var Slider_Slider = /*#__PURE__*/function (_Component) {
  function Slider(props) {
    var _this;
    Object(classCallCheck["a" /* default */])(this, Slider);
    _this = Slider_callSuper(this, Slider, [props]);
    Object(defineProperty["a" /* default */])(_this, "goToPrevious", function () {
      if (_this.state.currentIndex === 0) return;
      _this.setState(function (prevState) {
        return {
          currentIndex: prevState.currentIndex - 1,
          translateValue: prevState.translateValue + _this.slideWidth()
        };
      });
    });
    Object(defineProperty["a" /* default */])(_this, "goToNext", function () {
      if (_this.state.currentIndex === _this.state.content.length - 1) {
        return _this.setState({
          currentIndex: 0,
          translateValue: 0
        });
      }

      // This will not run if we met the if condition above
      _this.setState(function (prevState) {
        return {
          currentIndex: prevState.currentIndex + 1,
          translateValue: prevState.translateValue - _this.slideWidth()
        };
      });
    });
    Object(defineProperty["a" /* default */])(_this, "slideWidth", function () {
      return document.querySelector('.text-slide').clientWidth;
    });
    _this.state = {
      displayMobile: false,
      content: [],
      translateValue: 0,
      currentIndex: 0,
      doc: []
    };
    return _this;
  }
  Object(inherits["a" /* default */])(Slider, _Component);
  return Object(createClass["a" /* default */])(Slider, [{
    key: "resize",
    value: function resize() {
      this.setState({
        displayMobile: window.innerWidth <= 760
      });
    }
  }, {
    key: "componentDidMount",
    value: function componentDidMount() {
      window.addEventListener("resize", this.resize.bind(this));
      this.resize();
      var content = this.props.data.items.map(function (el) {
        return {
          image: el.item_image.url,
          image_mobile: el.item_image_mobile.url,
          title: el.item_title[0].text,
          description: el.item_description[0].text
        };
      });
      this.setState({
        content: content
      });
    }
  }, {
    key: "render",
    value: function render() {
      var _this2 = this;
      return /*#__PURE__*/external_react_default.a.createElement(TextSlider, null, /*#__PURE__*/external_react_default.a.createElement(external_react_default.a.Fragment, null, /*#__PURE__*/external_react_default.a.createElement(TextSliderWrapper, {
        style: {
          transform: "translateX(".concat(this.state.translateValue, "px)"),
          transition: 'transform ease-out 0.4s'
        }
      }, this.state.content.map(function (oneContent, i) {
        return /*#__PURE__*/external_react_default.a.createElement(Slide, {
          key: i,
          content: oneContent,
          displayMobile: _this2.state.displayMobile
        });
      })), /*#__PURE__*/external_react_default.a.createElement("div", {
        className: "text-dots-container"
      }, /*#__PURE__*/external_react_default.a.createElement(Dots, {
        goToNext: this.goToNext,
        goToPrevious: this.goToPrevious,
        currentIndex: this.state.currentIndex,
        elements: this.state.content,
        length: this.state.content.length
      })), /*#__PURE__*/external_react_default.a.createElement("style", null, "            \n            .text-slide {\n              position: relative;\n              display: inline-block;\n              width: 100%;\n              position: relative;\n              margin-bottom: -5px;\n            }                                                                                                                                                                                      \n          ")));
    }
  }]);
}(external_react_["Component"]);

var TextSlider = external_styled_components_default.a.div(Slider_templateObject || (Slider_templateObject = Object(taggedTemplateLiteral["a" /* default */])(["\n  position: relative;\n  width: 100vw;\n  margin: 0 auto;                                    \n  overflow: hidden;\n  white-space: nowrap;\n  display: flex;\n  flex-direction: column;\n"])));
var TextSliderWrapper = external_styled_components_default.a.div(Slider_templateObject2 || (Slider_templateObject2 = Object(taggedTemplateLiteral["a" /* default */])(["\n  position: relative;\n  height: 100%;\n  width: 100%;\n"])));
// CONCATENATED MODULE: ./components/LunettesSlider/Slide.js







var LunettesSlider_Slide_templateObject, LunettesSlider_Slide_templateObject2, LunettesSlider_Slide_templateObject3;
function LunettesSlider_Slide_callSuper(t, o, e) { return o = Object(getPrototypeOf["a" /* default */])(o), Object(possibleConstructorReturn["a" /* default */])(t, LunettesSlider_Slide_isNativeReflectConstruct() ? construct_default()(o, e || [], Object(getPrototypeOf["a" /* default */])(t).constructor) : o.apply(t, e)); }
function LunettesSlider_Slide_isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(construct_default()(Boolean, [], function () {})); } catch (t) {} return (LunettesSlider_Slide_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }




var Item = external_react_pose_default.a.p({
  open: {
    y: 0
  },
  closed: {
    y: "-100%"
  }
});
var LunettesSlider_Slide_ImageSlide = /*#__PURE__*/function (_Component) {
  function ImageSlide(props) {
    var _this;
    Object(classCallCheck["a" /* default */])(this, ImageSlide);
    _this = LunettesSlider_Slide_callSuper(this, ImageSlide, [props]);
    _this.state = {};
    return _this;
  }
  Object(inherits["a" /* default */])(ImageSlide, _Component);
  return Object(createClass["a" /* default */])(ImageSlide, [{
    key: "render",
    value: function render() {
      var displayMobile = this.props.displayMobile;
      return /*#__PURE__*/external_react_default.a.createElement(external_react_default.a.Fragment, null, /*#__PURE__*/external_react_default.a.createElement("div", {
        className: "lunettes-slide"
      }, /*#__PURE__*/external_react_default.a.createElement(SlideTitle, null, /*#__PURE__*/external_react_default.a.createElement(LunettesSlider_Slide_Title, {
        style: {
          opacity: this.props.shineYou ? "1" : 0
        }
      }, displayMobile ? this.props.content.prenom_mobile[0].text : this.props.content.prenom[0].text), /*#__PURE__*/external_react_default.a.createElement(LunettesSlider_Slide_Paragraph, {
        style: {
          opacity: this.props.shineYou ? "1" : 0
        }
      }, displayMobile ? this.props.content.marque_mobile[0].text : this.props.content.marque[0].text)), /*#__PURE__*/external_react_default.a.createElement("div", null, /*#__PURE__*/external_react_default.a.createElement("img", {
        style: {
          display: 'block',
          width: displayMobile ? "236px" : '100%',
          height: "auto",
          margin: 'auto'
        },
        src: displayMobile ? this.props.content.imageMobile : this.props.content.image,
        alt: "slide"
      }))));
    }
  }]);
}(external_react_["Component"]);
/* harmony default export */ var LunettesSlider_Slide = (LunettesSlider_Slide_ImageSlide);
var SlideTitle = external_styled_components_default.a.div(LunettesSlider_Slide_templateObject || (LunettesSlider_Slide_templateObject = Object(taggedTemplateLiteral["a" /* default */])(["\ndisplay: flex;\nflex-direction: column;\njustify-content: space-evenly;\nalign-items: center;\nbackground-color: transparent;\nwhite-space: pre-line;\n@media (max-width: 760px){\njustify-content: center;\nalign-items: center;\n}\n"])));
var LunettesSlider_Slide_Title = external_styled_components_default.a.h2(LunettesSlider_Slide_templateObject2 || (LunettesSlider_Slide_templateObject2 = Object(taggedTemplateLiteral["a" /* default */])(["\nmargin: 0;\nfont-family: GTSectraDisplayTrial-Super;\nfont-size: 20px;\nfont-weight: bold;\nfont-stretch: normal;\nfont-style: normal;\nline-height: normal;\nletter-spacing: 6.3px;\nmargin-right: -6.3px;\ntext-align: center;\ncolor: var(--dark-blue-grey);\n"])));
var LunettesSlider_Slide_Paragraph = external_styled_components_default()(Item)(LunettesSlider_Slide_templateObject3 || (LunettesSlider_Slide_templateObject3 = Object(taggedTemplateLiteral["a" /* default */])(["\nwidth: 100%;\nfont-family: Averta;\nfont-size: 17px;\nfont-weight: normal;\nfont-stretch: normal;\nfont-style: normal;\nline-height: 1;\nletter-spacing: normal;\ncolor: var(--dark-blue-grey);\ntext-align: center;\nwhite-space: nowrap;\n@media (max-width: 760px){\nwidth: 100%;\n}\n"])));
// CONCATENATED MODULE: ./components/LunettesSlider/Dots.js







var LunettesSlider_Dots_templateObject, LunettesSlider_Dots_templateObject2, LunettesSlider_Dots_templateObject3;
function LunettesSlider_Dots_callSuper(t, o, e) { return o = Object(getPrototypeOf["a" /* default */])(o), Object(possibleConstructorReturn["a" /* default */])(t, LunettesSlider_Dots_isNativeReflectConstruct() ? construct_default()(o, e || [], Object(getPrototypeOf["a" /* default */])(t).constructor) : o.apply(t, e)); }
function LunettesSlider_Dots_isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(construct_default()(Boolean, [], function () {})); } catch (t) {} return (LunettesSlider_Dots_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }


var LunettesSlider_Dots_ImageDots = /*#__PURE__*/function (_Component) {
  function ImageDots(props) {
    var _this;
    Object(classCallCheck["a" /* default */])(this, ImageDots);
    _this = LunettesSlider_Dots_callSuper(this, ImageDots, [props]);
    _this.state = {};
    return _this;
  }
  Object(inherits["a" /* default */])(ImageDots, _Component);
  return Object(createClass["a" /* default */])(ImageDots, [{
    key: "render",
    value: function render() {
      return /*#__PURE__*/external_react_default.a.createElement("div", {
        style: {
          opacity: this.props.shineYou ? "1" : "0"
        },
        className: "lunettes-dots-container"
      }, /*#__PURE__*/external_react_default.a.createElement(Dots_TextNextDot, {
        onClick: this.props.goToNext
      }, /*#__PURE__*/external_react_default.a.createElement("img", {
        src: "/static/images/PageEquipe/icon_green_rightarrow.svg",
        alt: "left arrow"
      })), /*#__PURE__*/external_react_default.a.createElement(Dots_TextPreviousDot, {
        onClick: this.props.goToPrevious
      }, /*#__PURE__*/external_react_default.a.createElement("img", {
        src: "/static/images/PageEquipe/icon_green_leftarrow.svg",
        alt: "right arrow"
      })));
    }
  }]);
}(external_react_["Component"]);
/* harmony default export */ var LunettesSlider_Dots = (LunettesSlider_Dots_ImageDots);
var Dots_TextDotsContainer = external_styled_components_default.a.div(LunettesSlider_Dots_templateObject || (LunettesSlider_Dots_templateObject = Object(taggedTemplateLiteral["a" /* default */])(["                       \n"])));
var Dots_TextNextDot = external_styled_components_default.a.div(LunettesSlider_Dots_templateObject2 || (LunettesSlider_Dots_templateObject2 = Object(taggedTemplateLiteral["a" /* default */])(["\n  position: absolute;\n  top: 15%;\n  right: 4.5%;\n  cursor: pointer;\n  stroke: black;\n  @media (max-width: 768px){\n  top: 55%;\n  right: 0.5%;\n  }\n"])));
var Dots_TextPreviousDot = external_styled_components_default.a.div(LunettesSlider_Dots_templateObject3 || (LunettesSlider_Dots_templateObject3 = Object(taggedTemplateLiteral["a" /* default */])(["\n  position: absolute;\n  top: 15%;\n  left: 4.5%;\n  stroke: red;\n  cursor: pointer;\n  @media (max-width: 768px){\n  top: 55%;\n  left: 0.5%;\n  }\n  "])));
// CONCATENATED MODULE: ./components/LunettesSlider/Slider.js








var LunettesSlider_Slider_templateObject, LunettesSlider_Slider_templateObject2;
function LunettesSlider_Slider_callSuper(t, o, e) { return o = Object(getPrototypeOf["a" /* default */])(o), Object(possibleConstructorReturn["a" /* default */])(t, LunettesSlider_Slider_isNativeReflectConstruct() ? construct_default()(o, e || [], Object(getPrototypeOf["a" /* default */])(t).constructor) : o.apply(t, e)); }
function LunettesSlider_Slider_isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(construct_default()(Boolean, [], function () {})); } catch (t) {} return (LunettesSlider_Slider_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }




// import { url } from 'inspector';
var LunettesSlider_Slider_Slider = /*#__PURE__*/function (_Component) {
  function Slider(props) {
    var _this;
    Object(classCallCheck["a" /* default */])(this, Slider);
    _this = LunettesSlider_Slider_callSuper(this, Slider, [props]);
    Object(defineProperty["a" /* default */])(_this, "goToPrevious", function () {
      if (_this.state.currentIndex === 0) return;
      _this.setState(function (prevState) {
        return {
          currentIndex: prevState.currentIndex - 1,
          translateValue: prevState.translateValue + _this.slideWidth()
        };
      });
      _this.setState({
        isOpen: !_this.state.isOpen
      });
    });
    Object(defineProperty["a" /* default */])(_this, "goToNext", function () {
      if (_this.state.currentIndex === _this.state.content.length - 1) {
        return _this.setState({
          currentIndex: 0,
          translateValue: 0
        });
      }

      // This will not run if we met the if condition above
      _this.setState(function (prevState) {
        return {
          currentIndex: prevState.currentIndex + 1,
          translateValue: prevState.translateValue - _this.slideWidth()
        };
      });
    });
    Object(defineProperty["a" /* default */])(_this, "slideWidth", function () {
      return document.querySelector('.lunettes-slide').clientWidth;
    });
    _this.state = {
      displayMobile: false,
      content: [],
      translateValue: 0,
      currentIndex: 0,
      doc: [],
      isOpen: false
    };
    return _this;
  }
  Object(inherits["a" /* default */])(Slider, _Component);
  return Object(createClass["a" /* default */])(Slider, [{
    key: "resize",
    value: function resize() {
      this.setState({
        displayMobile: window.innerWidth <= 760
      });
    }
  }, {
    key: "componentDidMount",
    value: function componentDidMount() {
      window.addEventListener("resize", this.resize.bind(this));
      this.resize();
      var content = [{
        image: this.props.data.item_image.url,
        prenom: this.props.data.item_title,
        marque: this.props.data.item_title_hover1,
        imageMobile: this.props.data.item_image_mobile.url,
        prenom_mobile: this.props.data.item_title_mobile,
        marque_mobile: this.props.data.item_title_hover1_mobile
      }, {
        image: this.props.data.item_image_hover1.url,
        prenom: this.props.data.item_title,
        marque: this.props.data.item_title_hover2,
        imageMobile: this.props.data.item_image_hover1_mobile.url,
        prenom_mobile: this.props.data.item_title_mobile,
        marque_mobile: this.props.data.item_title_hover2_mobile
      }, {
        image: this.props.data.item_image_hover2.url,
        prenom: this.props.data.item_title,
        marque: this.props.data.item_title_hover3,
        imageMobile: this.props.data.item_image_hover2_mobile.url,
        prenom_mobile: this.props.data.item_title_mobile,
        marque_mobile: this.props.data.item_title_hover3_mobile
      }];
      this.setState({
        content: content
      });
    }
  }, {
    key: "render",
    value: function render() {
      var _this2 = this;
      return /*#__PURE__*/external_react_default.a.createElement(Slider_TextSlider, null, /*#__PURE__*/external_react_default.a.createElement(Slider_TextSliderWrapper, {
        style: {
          transform: "translateX(".concat(this.state.translateValue, "px)"),
          transition: 'transform ease-out 0s'
        }
      }, this.state.content.map(function (oneContent, i) {
        return /*#__PURE__*/external_react_default.a.createElement(LunettesSlider_Slide, {
          key: i,
          content: oneContent,
          displayMobile: _this2.state.displayMobile,
          currentIndex: _this2.state.currentIndex,
          isOpen: _this2.state.isOpen,
          shineYou: _this2.props.shineYou
        });
      })), /*#__PURE__*/external_react_default.a.createElement("div", {
        className: "text-dots-container"
      }, /*#__PURE__*/external_react_default.a.createElement(LunettesSlider_Dots, {
        shineYou: this.props.shineYou,
        goToNext: this.goToNext,
        goToPrevious: this.goToPrevious
      })), /*#__PURE__*/external_react_default.a.createElement("style", null, "            \n            .lunettes-slide {\n              position: relative;\n              display: inline-block;\n              width: 100%;\n            }                                                                                                                                                                                      \n          "));
    }
  }]);
}(external_react_["Component"]);

var Slider_TextSlider = external_styled_components_default.a.div(LunettesSlider_Slider_templateObject || (LunettesSlider_Slider_templateObject = Object(taggedTemplateLiteral["a" /* default */])(["\n  position: relative;\n  width: 100%;\n  margin: 0 auto;\n  white-space: nowrap;\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n"])));
var Slider_TextSliderWrapper = external_styled_components_default.a.div(LunettesSlider_Slider_templateObject2 || (LunettesSlider_Slider_templateObject2 = Object(taggedTemplateLiteral["a" /* default */])(["\n  position: relative;\n  height: 100%;\n  width: 100%;\n"])));
// CONCATENATED MODULE: ./components/HomePage/Sections/Section6.js







var Section6_templateObject, Section6_templateObject2, Section6_templateObject3, Section6_templateObject4, Section6_templateObject5, Section6_templateObject6, Section6_templateObject7, Section6_templateObject8;
function Section6_callSuper(t, o, e) { return o = Object(getPrototypeOf["a" /* default */])(o), Object(possibleConstructorReturn["a" /* default */])(t, Section6_isNativeReflectConstruct() ? construct_default()(o, e || [], Object(getPrototypeOf["a" /* default */])(t).constructor) : o.apply(t, e)); }
function Section6_isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(construct_default()(Boolean, [], function () {})); } catch (t) {} return (Section6_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }



var Section6_Section6 = /*#__PURE__*/function (_Component) {
  function Section6(props) {
    var _this;
    Object(classCallCheck["a" /* default */])(this, Section6);
    _this = Section6_callSuper(this, Section6, [props]);
    _this.state = {
      shineYou1: false,
      shineYou2: false,
      shineYou3: false,
      shineYou4: false,
      shineYou5: false,
      shineYou6: false,
      shineYou7: false,
      shineAll: true
    };
    return _this;
  }
  Object(inherits["a" /* default */])(Section6, _Component);
  return Object(createClass["a" /* default */])(Section6, [{
    key: "render",
    value: function render() {
      var _this2 = this;
      var data = this.props.data;
      return /*#__PURE__*/external_react_default.a.createElement(Section6_Section, null, /*#__PURE__*/external_react_default.a.createElement(Section6_Wrapper, null, /*#__PURE__*/external_react_default.a.createElement(Section6_TitleContainer, null, /*#__PURE__*/external_react_default.a.createElement(Section6_Subtitle, null, "Une \xC9quipe de"), /*#__PURE__*/external_react_default.a.createElement(UnderlinedTitle, null, "CHOC")), /*#__PURE__*/external_react_default.a.createElement(BottomContainer, null, /*#__PURE__*/external_react_default.a.createElement(ImageContainer, {
        onMouseEnter: function onMouseEnter() {
          return _this2.setState({
            shineAll: false,
            shineYou1: true
          });
        },
        onMouseLeave: function onMouseLeave() {
          return _this2.setState({
            shineAll: true,
            shineYou1: false
          });
        },
        style: {
          marginLeft: this.state.shineYou1 ? "0%" : "-2%",
          zIndex: this.state.shineYou1 ? "2" : "0",
          transition: "0.5s ease margin-left"
        }
      }, /*#__PURE__*/external_react_default.a.createElement(AnimationSliderContainer, {
        onMouseEnter: function onMouseEnter() {
          return _this2.setState({
            shineAll: false,
            shineYou1: true
          });
        },
        shineAll: this.state.shineAll,
        shineYou: this.state.shineYou1
      }, /*#__PURE__*/external_react_default.a.createElement(LunettesSlider_Slider_Slider, {
        shineYou: this.state.shineYou1,
        data: data.items[0]
      }))), /*#__PURE__*/external_react_default.a.createElement(ImageContainer, {
        onMouseEnter: function onMouseEnter() {
          return _this2.setState({
            shineAll: false,
            shineYou2: true
          });
        },
        onMouseLeave: function onMouseLeave() {
          return _this2.setState({
            shineAll: true,
            shineYou2: false
          });
        },
        style: {
          marginLeft: this.state.shineYou7 ? "-6.5%" : "-5%",
          zIndex: this.state.shineYou2 ? "2" : "0",
          transition: "0.5s ease margin-left"
        }
      }, /*#__PURE__*/external_react_default.a.createElement(AnimationSliderContainer, {
        onMouseEnter: function onMouseEnter() {
          return _this2.setState({
            shineAll: false,
            shineYou2: true
          });
        },
        shineAll: this.state.shineAll,
        shineYou: this.state.shineYou2
      }, /*#__PURE__*/external_react_default.a.createElement(LunettesSlider_Slider_Slider, {
        shineYou: this.state.shineYou2,
        data: data.items[1]
      }))), /*#__PURE__*/external_react_default.a.createElement(ImageContainer, {
        onMouseEnter: function onMouseEnter() {
          return _this2.setState({
            shineAll: false,
            shineYou3: true
          });
        },
        onMouseLeave: function onMouseLeave() {
          return _this2.setState({
            shineAll: true,
            shineYou3: false
          });
        },
        style: {
          marginLeft: this.state.shineYou7 ? "-6.5%" : "-5%",
          zIndex: this.state.shineYou3 ? "2" : "0",
          transition: "0.5s ease margin-left"
        }
      }, /*#__PURE__*/external_react_default.a.createElement(AnimationSliderContainer, {
        onMouseEnter: function onMouseEnter() {
          return _this2.setState({
            shineAll: false,
            shineYou3: true
          });
        },
        shineAll: this.state.shineAll,
        shineYou: this.state.shineYou3
      }, /*#__PURE__*/external_react_default.a.createElement(LunettesSlider_Slider_Slider, {
        shineYou: this.state.shineYou3,
        data: data.items[2]
      }))), /*#__PURE__*/external_react_default.a.createElement(ImageContainer, {
        onMouseEnter: function onMouseEnter() {
          return _this2.setState({
            shineAll: false,
            shineYou4: true
          });
        },
        onMouseLeave: function onMouseLeave() {
          return _this2.setState({
            shineAll: true,
            shineYou4: false
          });
        },
        style: {
          marginLeft: this.state.shineYou7 ? "-6.5%" : "-5%",
          zIndex: this.state.shineYou4 ? "2" : "0",
          transition: "0.5s ease margin-left"
        }
      }, /*#__PURE__*/external_react_default.a.createElement(AnimationSliderContainer, {
        onMouseEnter: function onMouseEnter() {
          return _this2.setState({
            shineAll: false,
            shineYou4: true
          });
        },
        shineAll: this.state.shineAll,
        shineYou: this.state.shineYou4
      }, /*#__PURE__*/external_react_default.a.createElement(LunettesSlider_Slider_Slider, {
        shineYou: this.state.shineYou4,
        data: data.items[3]
      }))), /*#__PURE__*/external_react_default.a.createElement(ImageContainer, {
        onMouseEnter: function onMouseEnter() {
          return _this2.setState({
            shineAll: false,
            shineYou5: true
          });
        },
        onMouseLeave: function onMouseLeave() {
          return _this2.setState({
            shineAll: true,
            shineYou5: false
          });
        },
        style: {
          marginLeft: this.state.shineYou7 ? "-6.5%" : "-5%",
          zIndex: this.state.shineYou5 ? "2" : "0",
          transition: "0.5s ease margin-left"
        }
      }, /*#__PURE__*/external_react_default.a.createElement(AnimationSliderContainer, {
        onMouseEnter: function onMouseEnter() {
          return _this2.setState({
            shineAll: false,
            shineYou5: true
          });
        },
        shineAll: this.state.shineAll,
        shineYou: this.state.shineYou5
      }, /*#__PURE__*/external_react_default.a.createElement(LunettesSlider_Slider_Slider, {
        shineYou: this.state.shineYou5,
        data: data.items[4]
      }))), /*#__PURE__*/external_react_default.a.createElement(ImageContainer, {
        onMouseEnter: function onMouseEnter() {
          return _this2.setState({
            shineAll: false,
            shineYou6: true
          });
        },
        onMouseLeave: function onMouseLeave() {
          return _this2.setState({
            shineAll: true,
            shineYou6: false
          });
        },
        style: {
          marginLeft: this.state.shineYou7 ? "-7%" : "-5%",
          zIndex: this.state.shineYou6 ? "2" : "1",
          transition: "0.5s ease margin-left"
        }
      }, /*#__PURE__*/external_react_default.a.createElement(AnimationSliderContainer, {
        onMouseEnter: function onMouseEnter() {
          return _this2.setState({
            shineAll: false,
            shineYou6: true
          });
        },
        shineAll: this.state.shineAll,
        shineYou: this.state.shineYou6
      }, /*#__PURE__*/external_react_default.a.createElement(LunettesSlider_Slider_Slider, {
        shineYou: this.state.shineYou6,
        data: data.items[5]
      }))), /*#__PURE__*/external_react_default.a.createElement(ImageContainer, {
        onMouseEnter: function onMouseEnter() {
          return _this2.setState({
            shineAll: false,
            shineYou8: true
          });
        },
        onMouseLeave: function onMouseLeave() {
          return _this2.setState({
            shineAll: true,
            shineYou8: false
          });
        },
        style: {
          marginLeft: this.state.shineYou7 ? "-6.5%" : "-5%",
          zIndex: this.state.shineYou8 ? "2" : "1",
          transition: "0.5s ease margin-left"
        }
      }, /*#__PURE__*/external_react_default.a.createElement(AnimationSliderContainer, {
        onMouseEnter: function onMouseEnter() {
          return _this2.setState({
            shineAll: false,
            shineYou8: true
          });
        },
        shineAll: this.state.shineAll,
        shineYou: this.state.shineYou8
      }, /*#__PURE__*/external_react_default.a.createElement(LunettesSlider_Slider_Slider, {
        shineYou: this.state.shineYou8,
        data: data.items[7]
      }))), /*#__PURE__*/external_react_default.a.createElement(ImageContainer, {
        onMouseEnter: function onMouseEnter() {
          return _this2.setState({
            shineAll: false,
            shineYou7: true
          });
        },
        onMouseLeave: function onMouseLeave() {
          return _this2.setState({
            shineAll: true,
            shineYou7: false
          });
        },
        style: {
          marginLeft: this.state.shineYou7 ? "-1.1%" : "-5%",
          zIndex: this.state.shineYou7 ? "0" : "0",
          transition: "0.5s ease margin-left"
        }
      }, /*#__PURE__*/external_react_default.a.createElement(AnimationSliderContainer, {
        onMouseEnter: function onMouseEnter() {
          return _this2.setState({
            shineAll: false,
            shineYou7: true
          });
        },
        shineAll: this.state.shineAll,
        shineYou: this.state.shineYou7
      }, /*#__PURE__*/external_react_default.a.createElement(LunettesSlider_Slider_Slider, {
        shineYou: this.state.shineYou7,
        data: data.items[6]
      }))))));
    }
  }]);
}(external_react_["Component"]);
/* harmony default export */ var Sections_Section6 = (Section6_Section6);
var Section6_Section = external_styled_components_default.a.div(Section6_templateObject || (Section6_templateObject = Object(taggedTemplateLiteral["a" /* default */])(["\nwidth: 100vw;\nheight: 900px;\nbackground-color: #f2f2ed;\nposition: relative;\noverflow: visible;\n@media (max-width: 1440px){\nheight: 700px;\n}\n"])));
var Section6_Wrapper = external_styled_components_default.a.div(Section6_templateObject2 || (Section6_templateObject2 = Object(taggedTemplateLiteral["a" /* default */])(["\nwidth: 100%;\nheight: 100%;\ndisplay: flex;\nflex-direction: column;\njustify-content: space-between;\npadding-top: 5%;\nbackground-image: url('/static/images/Beige_background-min.png');\nbackground-size: cover;\n"])));
var Section6_TitleContainer = external_styled_components_default.a.div(Section6_templateObject3 || (Section6_templateObject3 = Object(taggedTemplateLiteral["a" /* default */])(["\ndisplay: flex;\nflex-direction: column;\njustify-content: center;\nalign-items: center;"])));
var Section6_Subtitle = external_styled_components_default.a.h3(Section6_templateObject4 || (Section6_templateObject4 = Object(taggedTemplateLiteral["a" /* default */])(["\nmargin-top: 0;\ntext-align: center;\n@media (max-width: 768px){\n    line-height: 1.2;\n}\n"])));
var UnderlinedTitle = external_styled_components_default.a.h2(Section6_templateObject5 || (Section6_templateObject5 = Object(taggedTemplateLiteral["a" /* default */])(["\nmargin: 0;\nfont-family: GTSectraDisplayTrial-Super;\nfont-size: 100px;\nfont-weight: normal;\nfont-style: normal;\nfont-stretch: normal;\nline-height: 0.57;\nletter-spacing: normal;\ncolor: var(--pastel-red);\ntext-align: center;\npadding-bottom: 20px;\nborder-bottom: 40px solid;\nborder-image: url('/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg') 40;\n@media (max-width: 768px){\n    line-height: 1.2;\n}\n"])));
var BottomContainer = external_styled_components_default.a.div(Section6_templateObject6 || (Section6_templateObject6 = Object(taggedTemplateLiteral["a" /* default */])(["\nwidth: 100%;\ndisplay: flex;\n/* justify-content: flex-start; */\nmargin-top: -5%;\n"])));
var ImageContainer = external_styled_components_default.a.div(Section6_templateObject7 || (Section6_templateObject7 = Object(taggedTemplateLiteral["a" /* default */])(["\nwidth: calc(100vw / 5.9);\ndisplay: flex;\nflex-direction: column;\njustify-content: flex-end;\nposition: relative;\n\n"])));
var AnimationSliderContainer = external_styled_components_default.a.div(Section6_templateObject8 || (Section6_templateObject8 = Object(taggedTemplateLiteral["a" /* default */])(["\nwidth: calc(100vw / 5);\noverflow: hidden;\nfilter: ", ";\ntransition: all ease 0.5s;\n"])), function (props) {
  return props.shineAll || props.shineYou ? "grayscale(0%)" : "grayscale(100%)";
});

// const ImageAsset = styled.img`
// width: 100%;
// opacity: ${props => props.shineAll || props.shineYou ? 1 : 0.3};
// transition: margin-left ease 0.5s;
// margin: 0;
// display: block;
// `
// CONCATENATED MODULE: ./components/EquipeSlider/Slide.js







var EquipeSlider_Slide_templateObject, EquipeSlider_Slide_templateObject2, EquipeSlider_Slide_templateObject3;
function EquipeSlider_Slide_callSuper(t, o, e) { return o = Object(getPrototypeOf["a" /* default */])(o), Object(possibleConstructorReturn["a" /* default */])(t, EquipeSlider_Slide_isNativeReflectConstruct() ? construct_default()(o, e || [], Object(getPrototypeOf["a" /* default */])(t).constructor) : o.apply(t, e)); }
function EquipeSlider_Slide_isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(construct_default()(Boolean, [], function () {})); } catch (t) {} return (EquipeSlider_Slide_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }


var EquipeSlider_Slide_ImageSlide = /*#__PURE__*/function (_Component) {
  function ImageSlide(props) {
    var _this;
    Object(classCallCheck["a" /* default */])(this, ImageSlide);
    _this = EquipeSlider_Slide_callSuper(this, ImageSlide, [props]);
    _this.state = {
      displayMobile: false
    };
    return _this;
  }
  Object(inherits["a" /* default */])(ImageSlide, _Component);
  return Object(createClass["a" /* default */])(ImageSlide, [{
    key: "componentDidMount",
    value: function componentDidMount() {
      window.addEventListener("resize", this.resize.bind(this));
      this.resize();
    }
  }, {
    key: "resize",
    value: function resize() {
      this.setState({
        displayMobile: window.innerWidth <= 760
      });
    }
  }, {
    key: "render",
    value: function render() {
      return /*#__PURE__*/external_react_default.a.createElement(external_react_default.a.Fragment, null, /*#__PURE__*/external_react_default.a.createElement("div", {
        className: "equipe-slide"
      }, /*#__PURE__*/external_react_default.a.createElement("img", {
        style: {
          display: 'block',
          width: '100%',
          height: '100%'
        },
        src: this.props.content.image,
        alt: "slide"
      })));
    }
  }]);
}(external_react_["Component"]);
/* harmony default export */ var EquipeSlider_Slide = (EquipeSlider_Slide_ImageSlide);
var Slide_SlideOverlay = external_styled_components_default.a.div(EquipeSlider_Slide_templateObject || (EquipeSlider_Slide_templateObject = Object(taggedTemplateLiteral["a" /* default */])(["\nposition: absolute;\ntop: 0;\nleft: 0;\nright: 0;\nbottom: 0;\ndisplay: flex;\nflex-direction: column;\njustify-content: center;\nalign-items: center;\n@media (max-width: 768px){\njustify-content: flex-start;\n\n}\n"])));
var EquipeSlider_Slide_Title = external_styled_components_default.a.h2(EquipeSlider_Slide_templateObject2 || (EquipeSlider_Slide_templateObject2 = Object(taggedTemplateLiteral["a" /* default */])(["\nmargin-top: -10%;\ntext-align: center;\ncolor: var(--mango);\n@media (max-width: 768px){\nmargin-top: 10%;\nwhite-space: pre-wrap;\nwidth: 80%;\n}\n"])));
var EquipeSlider_Slide_Paragraph = external_styled_components_default.a.p(EquipeSlider_Slide_templateObject3 || (EquipeSlider_Slide_templateObject3 = Object(taggedTemplateLiteral["a" /* default */])(["\nwidth: 40%;\ntext-align: center;\ncolor: #ffffff;\nwhite-space: pre-wrap;\n@media (max-width: 768px){\n  width: 90%;\n}\n"])));
// EXTERNAL MODULE: external "lodash"
var external_lodash_ = __webpack_require__("YLtl");

// CONCATENATED MODULE: ./components/EquipeSlider/Dots.js







var EquipeSlider_Dots_templateObject, EquipeSlider_Dots_templateObject2;
function EquipeSlider_Dots_callSuper(t, o, e) { return o = Object(getPrototypeOf["a" /* default */])(o), Object(possibleConstructorReturn["a" /* default */])(t, EquipeSlider_Dots_isNativeReflectConstruct() ? construct_default()(o, e || [], Object(getPrototypeOf["a" /* default */])(t).constructor) : o.apply(t, e)); }
function EquipeSlider_Dots_isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(construct_default()(Boolean, [], function () {})); } catch (t) {} return (EquipeSlider_Dots_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }



var EquipeSlider_Dots_ImageDots = /*#__PURE__*/function (_Component) {
  function ImageDots(props) {
    var _this;
    Object(classCallCheck["a" /* default */])(this, ImageDots);
    _this = EquipeSlider_Dots_callSuper(this, ImageDots, [props]);
    _this.state = {};
    return _this;
  }
  Object(inherits["a" /* default */])(ImageDots, _Component);
  return Object(createClass["a" /* default */])(ImageDots, [{
    key: "render",
    value: function render() {
      return /*#__PURE__*/external_react_default.a.createElement("div", {
        className: "text-dots-container"
      }, /*#__PURE__*/external_react_default.a.createElement(EquipeSlider_Dots_TextNextDot, {
        onClick: this.props.goToNext
      }, /*#__PURE__*/external_react_default.a.createElement("img", {
        src: "/static/images/equipe-slider-next.svg",
        alt: "right arrow"
      })), /*#__PURE__*/external_react_default.a.createElement(EquipeSlider_Dots_TextPreviousDot, {
        onClick: this.props.goToPrevious
      }, /*#__PURE__*/external_react_default.a.createElement("img", {
        style: {
          transform: 'rotate(180deg)'
        },
        src: "/static/images/equipe-slider-next.svg",
        alt: "left arrow"
      })));
    }
  }]);
}(external_react_["Component"]);
/* harmony default export */ var EquipeSlider_Dots = (EquipeSlider_Dots_ImageDots);
var EquipeSlider_Dots_TextNextDot = external_styled_components_default.a.div(EquipeSlider_Dots_templateObject || (EquipeSlider_Dots_templateObject = Object(taggedTemplateLiteral["a" /* default */])(["\n  position: absolute;\n  bottom: 50%;\n  right: 4.5%;\n  cursor: pointer;\n  stroke: black;\n  @media (max-width: 768px){\n  /* bottom: 15%; */\n  right: 7%;\n}\n"])));
var EquipeSlider_Dots_TextPreviousDot = external_styled_components_default.a.div(EquipeSlider_Dots_templateObject2 || (EquipeSlider_Dots_templateObject2 = Object(taggedTemplateLiteral["a" /* default */])(["\n  position: absolute;\n  bottom: 50%;\n  left: 4.5%;\n  stroke: red;\n  cursor: pointer;\n  @media (max-width: 768px){\n  /* bottom: 15%; */\n  left: 7%;\n}\n  "])));
// CONCATENATED MODULE: ./components/EquipeSlider/Slider.js








var EquipeSlider_Slider_templateObject, EquipeSlider_Slider_templateObject2;
function EquipeSlider_Slider_callSuper(t, o, e) { return o = Object(getPrototypeOf["a" /* default */])(o), Object(possibleConstructorReturn["a" /* default */])(t, EquipeSlider_Slider_isNativeReflectConstruct() ? construct_default()(o, e || [], Object(getPrototypeOf["a" /* default */])(t).constructor) : o.apply(t, e)); }
function EquipeSlider_Slider_isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(construct_default()(Boolean, [], function () {})); } catch (t) {} return (EquipeSlider_Slider_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }




var EquipeSlider_Slider_Slider = /*#__PURE__*/function (_Component) {
  function Slider(props) {
    var _this;
    Object(classCallCheck["a" /* default */])(this, Slider);
    _this = EquipeSlider_Slider_callSuper(this, Slider, [props]);
    Object(defineProperty["a" /* default */])(_this, "goToPrevious", function () {
      if (_this.state.currentIndex === 0) return;
      _this.setState(function (prevState) {
        return {
          currentIndex: prevState.currentIndex - 1,
          translateValue: prevState.translateValue + _this.slideWidth()
        };
      });
    });
    Object(defineProperty["a" /* default */])(_this, "goToNext", function () {
      if (_this.state.currentIndex === _this.state.content.length - 1) {
        return _this.setState({
          currentIndex: 0,
          translateValue: 0
        });
      }

      // This will not run if we met the if condition above
      _this.setState(function (prevState) {
        return {
          currentIndex: prevState.currentIndex + 1,
          translateValue: prevState.translateValue - _this.slideWidth()
        };
      });
    });
    Object(defineProperty["a" /* default */])(_this, "slideWidth", function () {
      return document.querySelector('.equipe-slide').clientWidth;
    });
    _this.state = {
      displayMobile: false,
      content: [],
      translateValue: 0,
      currentIndex: 0,
      doc: []
    };
    return _this;
  }
  Object(inherits["a" /* default */])(Slider, _Component);
  return Object(createClass["a" /* default */])(Slider, [{
    key: "resize",
    value: function resize() {
      this.setState({
        displayMobile: window.innerWidth <= 760
      });
    }
  }, {
    key: "componentDidMount",
    value: function componentDidMount() {
      window.addEventListener("resize", this.resize.bind(this));
      this.resize();
      var content = this.props.data.items.map(function (el) {
        return {
          image: el.item_image
          // image_mobile: el.item_image_mobile.url,
          // title: el.item_title[0].text,
          // description: el.item_description[0].text,
        };
      });
      this.setState({
        content: content
      });
    }
  }, {
    key: "render",
    value: function render() {
      var _this2 = this;
      return /*#__PURE__*/external_react_default.a.createElement(EquipeSlider_Slider_TextSlider, null, /*#__PURE__*/external_react_default.a.createElement(external_react_default.a.Fragment, null, /*#__PURE__*/external_react_default.a.createElement(EquipeSlider_Slider_TextSliderWrapper, {
        style: {
          transform: "translateX(".concat(this.state.translateValue, "px)"),
          transition: 'transform ease-out 0.4s'
        }
      }, this.state.content.map(function (oneContent, i) {
        return /*#__PURE__*/external_react_default.a.createElement(EquipeSlider_Slide, {
          key: i,
          content: oneContent,
          displayMobile: _this2.state.displayMobile
        });
      })), /*#__PURE__*/external_react_default.a.createElement("div", {
        className: "text-dots-container"
      }, /*#__PURE__*/external_react_default.a.createElement(EquipeSlider_Dots, {
        goToNext: this.goToNext,
        goToPrevious: this.goToPrevious,
        currentIndex: this.state.currentIndex,
        elements: this.state.content,
        length: this.state.content.length
      })), /*#__PURE__*/external_react_default.a.createElement("style", null, "            \n            .equipe-slide {\n              position: relative;\n              display: inline-block;\n              width: 100%;\n              position: relative;\n              margin-bottom: -5px;\n            }                                                                                                                                                                                      \n          ")));
    }
  }]);
}(external_react_["Component"]);

var EquipeSlider_Slider_TextSlider = external_styled_components_default.a.div(EquipeSlider_Slider_templateObject || (EquipeSlider_Slider_templateObject = Object(taggedTemplateLiteral["a" /* default */])(["\n  position: relative;\n  width: 100vw;\n  margin: 0 auto;                                    \n  overflow: hidden;\n  white-space: nowrap;\n  display: flex;\n  flex-direction: column;\n"])));
var EquipeSlider_Slider_TextSliderWrapper = external_styled_components_default.a.div(EquipeSlider_Slider_templateObject2 || (EquipeSlider_Slider_templateObject2 = Object(taggedTemplateLiteral["a" /* default */])(["\n  position: relative;\n  height: 100%;\n  width: 100%;\n"])));
// CONCATENATED MODULE: ./components/EquipeSlider/MobileSlider.js








var MobileSlider_templateObject, MobileSlider_templateObject2;
function MobileSlider_callSuper(t, o, e) { return o = Object(getPrototypeOf["a" /* default */])(o), Object(possibleConstructorReturn["a" /* default */])(t, MobileSlider_isNativeReflectConstruct() ? construct_default()(o, e || [], Object(getPrototypeOf["a" /* default */])(t).constructor) : o.apply(t, e)); }
function MobileSlider_isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(construct_default()(Boolean, [], function () {})); } catch (t) {} return (MobileSlider_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }




var MobileSlider_Slider = /*#__PURE__*/function (_Component) {
  function Slider(props) {
    var _this;
    Object(classCallCheck["a" /* default */])(this, Slider);
    _this = MobileSlider_callSuper(this, Slider, [props]);
    Object(defineProperty["a" /* default */])(_this, "goToPrevious", function () {
      if (_this.state.currentIndex === 0) return;
      _this.setState(function (prevState) {
        return {
          currentIndex: prevState.currentIndex - 1,
          translateValue: prevState.translateValue + _this.slideWidth()
        };
      });
    });
    Object(defineProperty["a" /* default */])(_this, "goToNext", function () {
      if (_this.state.currentIndex === _this.state.content.length - 1) {
        return _this.setState({
          currentIndex: 0,
          translateValue: 0
        });
      }

      // This will not run if we met the if condition above
      _this.setState(function (prevState) {
        return {
          currentIndex: prevState.currentIndex + 1,
          translateValue: prevState.translateValue - _this.slideWidth()
        };
      });
    });
    Object(defineProperty["a" /* default */])(_this, "slideWidth", function () {
      return document.querySelector('.equipe-slide').clientWidth;
    });
    _this.state = {
      displayMobile: false,
      content: [],
      translateValue: 0,
      currentIndex: 0,
      doc: []
    };
    return _this;
  }
  Object(inherits["a" /* default */])(Slider, _Component);
  return Object(createClass["a" /* default */])(Slider, [{
    key: "resize",
    value: function resize() {
      this.setState({
        displayMobile: window.innerWidth <= 760
      });
    }
  }, {
    key: "componentDidMount",
    value: function componentDidMount() {
      window.addEventListener("resize", this.resize.bind(this));
      this.resize();
      var content = this.props.data.items.map(function (el) {
        return {
          image: el.item_image
          // image_mobile: el.item_image_mobile.url,
          // title: el.item_title[0].text,
          // description: el.item_description[0].text,
        };
      });
      this.setState({
        content: content
      });
    }
  }, {
    key: "render",
    value: function render() {
      var _this2 = this;
      return /*#__PURE__*/external_react_default.a.createElement(MobileSlider_TextSlider, null, /*#__PURE__*/external_react_default.a.createElement(external_react_default.a.Fragment, null, /*#__PURE__*/external_react_default.a.createElement(MobileSlider_TextSliderWrapper, {
        style: {
          transform: "translateX(".concat(this.state.translateValue, "px)"),
          transition: 'transform ease-out 0.4s'
        }
      }, this.state.content.map(function (oneContent, i) {
        return /*#__PURE__*/external_react_default.a.createElement(EquipeSlider_Slide, {
          key: i,
          content: oneContent,
          displayMobile: _this2.state.displayMobile
        });
      })), /*#__PURE__*/external_react_default.a.createElement("div", {
        className: "text-dots-container"
      }, /*#__PURE__*/external_react_default.a.createElement(EquipeSlider_Dots, {
        goToNext: this.goToNext,
        goToPrevious: this.goToPrevious,
        currentIndex: this.state.currentIndex,
        elements: this.state.content,
        length: this.state.content.length
      })), /*#__PURE__*/external_react_default.a.createElement("style", null, "            \n            .equipe-slide {\n              position: relative;\n              display: inline-block;\n              width: 100%;\n              position: relative;\n              margin-bottom: -5px;\n            }                                                                                                                                                                                      \n          ")));
    }
  }]);
}(external_react_["Component"]);

var MobileSlider_TextSlider = external_styled_components_default.a.div(MobileSlider_templateObject || (MobileSlider_templateObject = Object(taggedTemplateLiteral["a" /* default */])(["\n  position: relative;\n  width: 100vw;\n  margin: 0 auto;                                    \n  overflow: hidden;\n  white-space: nowrap;\n  display: flex;\n  flex-direction: column;\n"])));
var MobileSlider_TextSliderWrapper = external_styled_components_default.a.div(MobileSlider_templateObject2 || (MobileSlider_templateObject2 = Object(taggedTemplateLiteral["a" /* default */])(["\n  position: relative;\n  height: 100%;\n  width: 100%;\n"])));
// CONCATENATED MODULE: ./components/HomePage/Sections/Section6bis.js







var Section6bis_templateObject, Section6bis_templateObject2, Section6bis_templateObject3, Section6bis_templateObject4, Section6bis_templateObject5;
function Section6bis_callSuper(t, o, e) { return o = Object(getPrototypeOf["a" /* default */])(o), Object(possibleConstructorReturn["a" /* default */])(t, Section6bis_isNativeReflectConstruct() ? construct_default()(o, e || [], Object(getPrototypeOf["a" /* default */])(t).constructor) : o.apply(t, e)); }
function Section6bis_isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(construct_default()(Boolean, [], function () {})); } catch (t) {} return (Section6bis_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }




var Section6bis_Section6 = /*#__PURE__*/function (_Component) {
  function Section6(props) {
    var _this;
    Object(classCallCheck["a" /* default */])(this, Section6);
    _this = Section6bis_callSuper(this, Section6, [props]);
    _this.state = {
      displayMobile: false
    };
    return _this;
  }
  Object(inherits["a" /* default */])(Section6, _Component);
  return Object(createClass["a" /* default */])(Section6, [{
    key: "componentDidMount",
    value: function componentDidMount() {
      window.addEventListener("resize", this.resize.bind(this));
      this.resize();
    }
  }, {
    key: "resize",
    value: function resize() {
      this.setState({
        displayMobile: window.innerWidth <= 760
      });
    }
  }, {
    key: "render",
    value: function render() {
      // const { data } = this.props;
      var displayMobile = this.state.displayMobile;
      var data = {
        items: [{
          item_image: '/static/images/Equipe/Homepage_equipe_slider_img_slide01.png'
        }, {
          item_image: '/static/images/Equipe/Homepage_equipe_slider_img_slide02.png'
        }, {
          item_image: '/static/images/Equipe/Homepage_equipe_slider_img_slide03.png'
        }]
      };
      var Mobiledata = {
        items: [{
          item_image: '/static/images/Equipe/Mobile/slide01-elodie.png'
        }, {
          item_image: '/static/images/Equipe/Mobile/slide02-erwan.png'
        }, {
          item_image: '/static/images/Equipe/Mobile/slide03-davy.png'
        }, {
          item_image: '/static/images/Equipe/Mobile/slide04-jeremie.png'
        }, {
          item_image: '/static/images/Equipe/Mobile/slide05-segolene.png'
        }, {
          item_image: '/static/images/Equipe/Mobile/slide07-emma.png'
        }, {
          item_image: '/static/images/Equipe/Mobile/slide08-alexandre.png'
        }, {
          item_image: '/static/images/Equipe/Mobile/slide09-claire.png'
        }, {
          item_image: '/static/images/Equipe/Mobile/slide10-katia.png'
        }, {
          item_image: '/static/images/Equipe/Mobile/slide11-pauline.png'
        }]
      };
      return /*#__PURE__*/external_react_default.a.createElement(Section6bis_Section, null, /*#__PURE__*/external_react_default.a.createElement(Section6bis_Wrapper, null, /*#__PURE__*/external_react_default.a.createElement(Section6bis_TitleContainer, null, /*#__PURE__*/external_react_default.a.createElement(Section6bis_Subtitle, null, "Une \xC9quipe de"), /*#__PURE__*/external_react_default.a.createElement(Section6bis_UnderlinedTitle, null, "CHOC")), displayMobile ? /*#__PURE__*/external_react_default.a.createElement(MobileSlider_Slider, {
        data: Mobiledata
      }) : /*#__PURE__*/external_react_default.a.createElement(EquipeSlider_Slider_Slider, {
        data: data
      })));
    }
  }]);
}(external_react_["Component"]);
/* harmony default export */ var Section6bis = (Section6bis_Section6);
var Section6bis_Section = external_styled_components_default.a.div(Section6bis_templateObject || (Section6bis_templateObject = Object(taggedTemplateLiteral["a" /* default */])(["\nwidth: 100vw;\nheight: 900px;\nbackground-color: #f2f2ed;\nposition: relative;\noverflow: visible;\n@media (max-width: 1440px){\nheight: 900px;\npadding-top: 50px;\n}\n"])));
var Section6bis_Wrapper = external_styled_components_default.a.div(Section6bis_templateObject2 || (Section6bis_templateObject2 = Object(taggedTemplateLiteral["a" /* default */])(["\nwidth: 100%;\nheight: 100%;\ndisplay: flex;\nflex-direction: column;\njustify-content: space-between;\npadding-top: 5%;\nbackground-image: url('/static/images/Beige_background-min.png');\nbackground-size: cover;\n"])));
var Section6bis_TitleContainer = external_styled_components_default.a.div(Section6bis_templateObject3 || (Section6bis_templateObject3 = Object(taggedTemplateLiteral["a" /* default */])(["\ndisplay: flex;\nflex-direction: column;\njustify-content: center;\nalign-items: center;"])));
var Section6bis_Subtitle = external_styled_components_default.a.h3(Section6bis_templateObject4 || (Section6bis_templateObject4 = Object(taggedTemplateLiteral["a" /* default */])(["\nmargin-top: 0;\ntext-align: center;\n@media (max-width: 768px){\n    line-height: 1.2;\n}\n"])));
var Section6bis_UnderlinedTitle = external_styled_components_default.a.h2(Section6bis_templateObject5 || (Section6bis_templateObject5 = Object(taggedTemplateLiteral["a" /* default */])(["\nmargin: 0;\nfont-family: GTSectraDisplayTrial-Super;\nfont-size: 100px;\nfont-weight: normal;\nfont-style: normal;\nfont-stretch: normal;\nline-height: 0.57;\nletter-spacing: normal;\ncolor: var(--pastel-red);\ntext-align: center;\npadding-bottom: 20px;\n/* border-bottom: 40px solid; */\n/* border-image: url('/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg') 40; */\n@media (max-width: 768px){\n    line-height: 1.2;\n}\n"])));
// CONCATENATED MODULE: ./components/HomePage/Sections/Section7.js







var Section7_templateObject, Section7_templateObject2, Section7_templateObject3, Section7_templateObject4, Section7_templateObject5, Section7_templateObject6, Section7_templateObject7, Section7_templateObject8, Section7_templateObject9;

function Section7_callSuper(t, o, e) { return o = Object(getPrototypeOf["a" /* default */])(o), Object(possibleConstructorReturn["a" /* default */])(t, Section7_isNativeReflectConstruct() ? construct_default()(o, e || [], Object(getPrototypeOf["a" /* default */])(t).constructor) : o.apply(t, e)); }
function Section7_isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(construct_default()(Boolean, [], function () {})); } catch (t) {} return (Section7_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }




var parallaxRedAsset = [{
  start: 'self',
  duration: 800,
  properties: [{
    startValue: 0,
    endValue: -350,
    property: 'translateY'
  }]
}];
var parallaxYellowAsset = [{
  start: 'self',
  duration: 800,
  properties: [{
    startValue: 0,
    endValue: 150,
    property: 'translateY'
  }]
}];
var Section7_Section2 = /*#__PURE__*/function (_Component) {
  function Section2(props) {
    var _this;
    Object(classCallCheck["a" /* default */])(this, Section2);
    _this = Section7_callSuper(this, Section2, [props]);
    _this.state = {
      displayMobile: false
    };
    return _this;
  }
  Object(inherits["a" /* default */])(Section2, _Component);
  return Object(createClass["a" /* default */])(Section2, [{
    key: "componentDidMount",
    value: function componentDidMount() {
      window.addEventListener("resize", this.resize.bind(this));
      this.resize();
    }
  }, {
    key: "resize",
    value: function resize() {
      this.setState({
        displayMobile: window.innerWidth <= 760
      });
    }
  }, {
    key: "render",
    value: function render() {
      var data = this.props.data;
      return /*#__PURE__*/external_react_default.a.createElement(Section7_Section, null, /*#__PURE__*/external_react_default.a.createElement(Section7_Wrapper, null, /*#__PURE__*/external_react_default.a.createElement(BlurredDiv, null), /*#__PURE__*/external_react_default.a.createElement(external_react_plx_default.a, {
        className: "Contact-RedAsset",
        parallaxData: parallaxRedAsset
      }, /*#__PURE__*/external_react_default.a.createElement(ImageAsset, {
        src: "/static/images/HomePage/Section2/Homepage_section2_icon_parallaxsquare.svg"
      })), /*#__PURE__*/external_react_default.a.createElement(external_react_plx_default.a, {
        className: "Contact-YellowAsset",
        parallaxData: parallaxYellowAsset
      }, /*#__PURE__*/external_react_default.a.createElement(ImageAsset, {
        src: "/static/images/HomePage/Section7/Homepage_section7_icon_parallaxsquare.svg"
      })), /*#__PURE__*/external_react_default.a.createElement(Section7_Title, null, data.primary.section7_title[0].text), /*#__PURE__*/external_react_default.a.createElement(Description, null, data.primary.section7_description[0].text), /*#__PURE__*/external_react_default.a.createElement(Button, null, /*#__PURE__*/external_react_default.a.createElement(LinkButtonA, {
        href: "tel:".concat(data.primary.section7_button[0].text)
      }, data.primary.section7_button[0].text)), /*#__PURE__*/external_react_default.a.createElement(MapImage, {
        src: this.state.displayMobile ? data.primary.section7_image.mobile.url : data.primary.section7_image.url,
        alt: data.primary.section7_image.alt
      })), /*#__PURE__*/external_react_default.a.createElement(style_default.a, {
        id: "2890593221"
      }, ["span.section2-underlined{border:none;border-bottom:15px solid;padding:0;color:var(--mango);border-image:url('/static/images/HomePage/Section2/Homepage_section2_icon_wordline.svg') 40;}", ".Contact-YellowAsset{position:absolute;top:0;left:0;}", ".Contact-RedAsset{position:absolute;bottom:0;right:50px;}", "@media (max-width:768px){.Contact-YellowAsset{display:none;}}"]));
    }
  }]);
}(external_react_["Component"]);
/* harmony default export */ var Section7 = (Section7_Section2);
var Section7_Section = external_styled_components_default.a.div(Section7_templateObject || (Section7_templateObject = Object(taggedTemplateLiteral["a" /* default */])(["\nmargin-top: 5%;\npadding-bottom: 10%;\nwidth: 100vw;\nbackground-color: var(--dark-blue-grey);\nposition: relative;\noverflow: visible;\n@media (max-width: 768px){\npadding-bottom: 0;\nmargin-top: 0;\n}\n"])));
var Section7_Wrapper = external_styled_components_default.a.div(Section7_templateObject2 || (Section7_templateObject2 = Object(taggedTemplateLiteral["a" /* default */])(["\nwidth: 100%;\nheight: 100%;\ndisplay: flex;\nflex-direction: column;\njustify-content: center;\nalign-items: center;\nposition: relative;\n@media (max-width: 768px){\n    justify-content: space-between;\n}\n"])));
var ImageAsset = external_styled_components_default.a.img(Section7_templateObject3 || (Section7_templateObject3 = Object(taggedTemplateLiteral["a" /* default */])([""])));
var BlurredDiv = external_styled_components_default.a.div(Section7_templateObject4 || (Section7_templateObject4 = Object(taggedTemplateLiteral["a" /* default */])(["\nmargin-top: -1%;\nmargin-left: -2%;\nz-index: 11;\nheight: 50px;\nwidth: 100vw;\nbackground-color: var(--dark-blue-grey);\nfilter: blur(10px) brightness(95%);\n@media (max-width: 1440px){\nmargin-top: -2%;\n}\n"])));
var MapImage = external_styled_components_default.a.img(Section7_templateObject5 || (Section7_templateObject5 = Object(taggedTemplateLiteral["a" /* default */])(["\n@media (max-width: 768px){\nwidth: 100vw;\n}\n"])));
var Section7_Title = external_styled_components_default.a.h2(Section7_templateObject6 || (Section7_templateObject6 = Object(taggedTemplateLiteral["a" /* default */])(["\nmargin-top: 10%;\ncolor: var(--off-white);\n@media (max-width: 768px){\nmargin-top: 5%;\n}\n"])));
var Description = external_styled_components_default.a.p(Section7_templateObject7 || (Section7_templateObject7 = Object(taggedTemplateLiteral["a" /* default */])(["\nmargin-bottom: 0;\nwidth: 45%;\ntext-align: center;\nfont-size: 31px;\ncolor: var(--off-white);\n@media (max-width: 768px){\nfont-size: 25px;\nwidth: 80%;\n}\n"])));
var Button = external_styled_components_default.a.div(Section7_templateObject8 || (Section7_templateObject8 = Object(taggedTemplateLiteral["a" /* default */])(["\nmargin: 5% 0;\n@media (max-width: 768px){\nmargin: 20%;\n}\n"])));
var LinkButtonA = external_styled_components_default.a.a(Section7_templateObject9 || (Section7_templateObject9 = Object(taggedTemplateLiteral["a" /* default */])(["\ntext-decoration: none;\npadding: 15px 20px;\nfont-size: 17px;\nfont-weight: normal;\nfont-style: normal;\nfont-stretch: normal;\nline-height: 1.06;\nletter-spacing: normal;\ntext-align: center;\nborder: solid 1px #ffffff;\nborder-radius: 15px;\ncolor: #ffffff;\ntransition: all 0.5s ease;\ncursor: pointer;\n&:hover {\nbackground-color: white;\ncolor: var(--dark-blue-grey);\n}\n"])));
// CONCATENATED MODULE: ./components/HomePage/Mobile/Section1.js








var Section1_templateObject, Section1_templateObject2, Section1_templateObject3, Section1_templateObject4, Section1_templateObject5, Section1_templateObject6, Section1_templateObject7, Section1_templateObject8, Section1_templateObject9, Section1_templateObject10, Section1_templateObject11, Section1_templateObject12, Section1_templateObject13, Section1_templateObject14, Section1_templateObject15;

function Section1_callSuper(t, o, e) { return o = Object(getPrototypeOf["a" /* default */])(o), Object(possibleConstructorReturn["a" /* default */])(t, Section1_isNativeReflectConstruct() ? construct_default()(o, e || [], Object(getPrototypeOf["a" /* default */])(t).constructor) : o.apply(t, e)); }
function Section1_isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(construct_default()(Boolean, [], function () {})); } catch (t) {} return (Section1_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }





var Section1_AnimatedTitleContainer = external_react_pose_default.a.div({
  open: {
    delayChildren: 1000,
    staggerChildren: 200
  },
  closed: {
    delay: 300
  }
});
var Section1_AnimatedTitle = external_react_pose_default.a.h1({
  open: {
    y: '0%',
    opacity: 1
  },
  closed: {
    y: '30%',
    opacity: 0
  }
});
var Section1_AnimatedSubtitle = external_react_pose_default.a.h4({
  open: {
    y: '0%',
    opacity: 1
  },
  closed: {
    y: '100%',
    opacity: 0
  }
});
var Section1_AnimatedLinkContainer = external_react_pose_default.a.div({
  open: {
    y: '0%',
    opacity: 1
  },
  closed: {
    y: '-100%',
    opacity: 0
  }
});
var Section1_parallaxData = [{
  start: 'self',
  duration: 500,
  properties: [{
    startValue: 50,
    endValue: 70,
    property: 'translateY'
  }]
}];
var Section1_parallaxLeftTree = [{
  start: 'self',
  duration: 800,
  properties: [{
    startValue: 0,
    endValue: -250,
    property: 'translateX'
  }, {
    startValue: 0,
    endValue: 300,
    property: 'translateY'
  }, {
    startValue: 0,
    endValue: -50,
    property: 'rotate'
  }]
}];
var Section1_parallaxRightTree = [{
  start: 'self',
  duration: 800,
  properties: [{
    startValue: 0,
    endValue: 250,
    property: 'translateX'
  }, {
    startValue: 0,
    endValue: 300,
    property: 'translateY'
  }, {
    startValue: 0,
    endValue: 50,
    property: 'rotate'
  }]
}];
var Section1_HeroSection = /*#__PURE__*/function (_Component) {
  function HeroSection(props) {
    var _this;
    Object(classCallCheck["a" /* default */])(this, HeroSection);
    _this = Section1_callSuper(this, HeroSection, [props]);
    Object(defineProperty["a" /* default */])(_this, "animate", function () {
      return _this.setState({
        isOpen: !_this.state.isOpen
      });
    });
    _this.state = {};
    return _this;
  }
  Object(inherits["a" /* default */])(HeroSection, _Component);
  return Object(createClass["a" /* default */])(HeroSection, [{
    key: "componentDidMount",
    value: function componentDidMount() {
      setTimeout(this.animate, 500);
    }
  }, {
    key: "render",
    value: function render() {
      var HeroSectionData = this.props.HeroSectionData;
      var isOpen = this.state.isOpen;
      var MarquesList = HeroSectionData.items.map(function (el) {
        return /*#__PURE__*/external_react_default.a.createElement(MarquesImage, {
          src: el.mobile_product_image.url,
          alt: el.mobile_product_image.alt
        });
      });
      return /*#__PURE__*/external_react_default.a.createElement(Section1_Section, null, /*#__PURE__*/external_react_default.a.createElement(Section1_Wrapper, null, /*#__PURE__*/external_react_default.a.createElement(Section1_Topblock, null, /*#__PURE__*/external_react_default.a.createElement(Section1_TitleContainer, {
        pose: isOpen ? 'open' : 'closed'
      }, /*#__PURE__*/external_react_default.a.createElement(Section1_Subtitle, null, HeroSectionData.primary.page_subtitle[0].text), /*#__PURE__*/external_react_default.a.createElement(Section1_Title, null, HeroSectionData.primary.page_title[0].text, " ", /*#__PURE__*/external_react_default.a.createElement("span", {
        className: "jsx-3226214676" + " " + "underlined"
      }, HeroSectionData.primary.underlined_title_word[0].text), " "), /*#__PURE__*/external_react_default.a.createElement(Section1_LinkContainer, null, /*#__PURE__*/external_react_default.a.createElement(link_default.a, {
        href: HeroSectionData.primary.button_href[0].text
      }, /*#__PURE__*/external_react_default.a.createElement("a", {
        className: "jsx-3226214676" + " " + "btn"
      }, HeroSectionData.primary.button[0].text)))), /*#__PURE__*/external_react_default.a.createElement(Section1_ImageMonture, {
        src: HeroSectionData.primary.central_parallax_image.url,
        alt: HeroSectionData.primary.central_parallax_image.alt
      }), /*#__PURE__*/external_react_default.a.createElement(external_react_plx_default.a, {
        className: "Lefttree",
        parallaxData: Section1_parallaxLeftTree
      }, /*#__PURE__*/external_react_default.a.createElement(Section1_LeftTree, {
        src: HeroSectionData.primary.left_side_parallax_image_mobile.url,
        alt: HeroSectionData.primary.left_side_parallax_image_mobile.alt
      })), /*#__PURE__*/external_react_default.a.createElement(external_react_plx_default.a, {
        className: "Righttree",
        parallaxData: Section1_parallaxRightTree
      }, /*#__PURE__*/external_react_default.a.createElement(Section1_RightTree, {
        src: HeroSectionData.primary.right_side_parallax_image_mobile.url,
        alt: HeroSectionData.primary.right_side_parallax_image_mobile.alt
      }))), /*#__PURE__*/external_react_default.a.createElement(Section1_Bottomblock, null, /*#__PURE__*/external_react_default.a.createElement(Section1_MarquesTitle, null, HeroSectionData.primary.products_title[0].text), /*#__PURE__*/external_react_default.a.createElement(Section1_MarquesContainer, null, /*#__PURE__*/external_react_default.a.createElement(MarquesSlider, null, MarquesList)), /*#__PURE__*/external_react_default.a.createElement(link_default.a, {
        href: HeroSectionData.primary.products_button_href[0].text
      }, /*#__PURE__*/external_react_default.a.createElement("a", {
        style: {
          marginTop: "50px",
          marginBottom: "50px"
        },
        className: "jsx-3226214676" + " " + "btn"
      }, HeroSectionData.primary.products_button[0].text)))), /*#__PURE__*/external_react_default.a.createElement(style_default.a, {
        id: "3226214676"
      }, [".MyAwesomeParallax{z-index:2;}", "span.underlined{border:none;border-bottom:40px solid;border-image:url('/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg') 40;}", ".Lefttree{position:absolute;bottom:0;left:0;}", ".Righttree{position:absolute;top:15%;right:0;}"]));
    }
  }]);
}(external_react_["Component"]);
/* harmony default export */ var Section1 = (Section1_HeroSection);
var Section1_Section = external_styled_components_default.a.div(Section1_templateObject || (Section1_templateObject = Object(taggedTemplateLiteral["a" /* default */])(["\nwidth: 100vw;\n"])));
var Section1_Wrapper = external_styled_components_default.a.div(Section1_templateObject2 || (Section1_templateObject2 = Object(taggedTemplateLiteral["a" /* default */])(["\nwidth: 100%;\nheight: 100%;\ndisplay: flex;\nflex-direction: column;\njustify-content: center;\nalign-items: space-evenly;\n"])));
var Section1_Topblock = external_styled_components_default.a.div(Section1_templateObject3 || (Section1_templateObject3 = Object(taggedTemplateLiteral["a" /* default */])(["\nwidth: 100%;\nheight: 600px;\nbackground-image: url('/static/images/Beige_background-min.png');\nbackground-size: cover;\ndisplay: flex;\nflex-direction: column;\nalign-items: center;\nposition: relative;\noverflow: visible;\n"])));
var Section1_TitleContainer = external_styled_components_default()(Section1_AnimatedTitleContainer)(Section1_templateObject4 || (Section1_templateObject4 = Object(taggedTemplateLiteral["a" /* default */])(["\nmargin-top: 60px;\nwidth: 90%;\ndisplay: flex;\nflex-direction: column;\nalign-items: center;\n"])));
var Section1_Title = external_styled_components_default()(Section1_AnimatedTitle)(Section1_templateObject5 || (Section1_templateObject5 = Object(taggedTemplateLiteral["a" /* default */])(["\nmargin-top: 0;\nmargin-bottom: 90px;\nfont-size: 45px;\n"])));
var Section1_Subtitle = external_styled_components_default()(Section1_AnimatedSubtitle)(Section1_templateObject6 || (Section1_templateObject6 = Object(taggedTemplateLiteral["a" /* default */])(["\nmargin-top: 100px;\nopacity: 0;\nfont-size: 15px;\n"])));
var Section1_LinkContainer = external_styled_components_default()(Section1_AnimatedLinkContainer)(Section1_templateObject7 || (Section1_templateObject7 = Object(taggedTemplateLiteral["a" /* default */])(["\nopacity: 0;\n"])));
var Section1_ImageMonture = external_styled_components_default.a.img(Section1_templateObject8 || (Section1_templateObject8 = Object(taggedTemplateLiteral["a" /* default */])(["\nposition: absolute;\nbottom: -30px;\nwidth: 337px;\nheight: 108px;\n"])));
var Section1_LeftTree = external_styled_components_default.a.img(Section1_templateObject9 || (Section1_templateObject9 = Object(taggedTemplateLiteral["a" /* default */])(["\n"])));
var Section1_RightTree = external_styled_components_default.a.img(Section1_templateObject10 || (Section1_templateObject10 = Object(taggedTemplateLiteral["a" /* default */])(["\n"])));
var Section1_Bottomblock = external_styled_components_default.a.div(Section1_templateObject11 || (Section1_templateObject11 = Object(taggedTemplateLiteral["a" /* default */])(["\nwidth: 100%;\ndisplay: flex;\nflex-direction: column;\njustify-content: center;\nalign-items: center;\n"])));
var Section1_MarquesTitle = external_styled_components_default.a.h3(Section1_templateObject12 || (Section1_templateObject12 = Object(taggedTemplateLiteral["a" /* default */])(["\nmargin-top: 15%;\nmargin-bottom: 0;\n"])));
var Section1_MarquesContainer = external_styled_components_default.a.div(Section1_templateObject13 || (Section1_templateObject13 = Object(taggedTemplateLiteral["a" /* default */])(["\ndisplay: flex;\n"])));
var MarquesSlider = external_styled_components_default.a.section(Section1_templateObject14 || (Section1_templateObject14 = Object(taggedTemplateLiteral["a" /* default */])(["\n@media (max-width: 768px){\n    margin-top: 10%;\n    width: 95%;\n    /* padding-left: 5%; */\n    overflow-x: scroll;\n    -webkit-overflow-scrolling: touch;\n    scroll-behavior: smooth;\n    white-space: nowrap;\n    margin-left: 5%;\n    margin-right: 5%;\n    justify-content: flex-start;\n    padding-bottom: 10%;\n}\n    ::-webkit-scrollbar{\n        width: 3px;\n        height: 2px;\n      }\n    ::-webkit-scrollbar-thumb {\n        background: var(--dark-blue-grey);\n    }\n    ::-webkit-scrollbar-track-piece {\n        background: rgba(20, 57, 49, 0.3);\n        border-radius: 10px;\n    }\n    \n"])));
var MarquesImage = external_styled_components_default.a.img(Section1_templateObject15 || (Section1_templateObject15 = Object(taggedTemplateLiteral["a" /* default */])(["\n@media (max-width: 768px){\n    width: 60%;\n    padding-right: 7%;\n}\n"])));
// CONCATENATED MODULE: ./components/HomePage/Mobile/Section4.js







var Mobile_Section4_templateObject, Mobile_Section4_templateObject2, Mobile_Section4_templateObject3, Mobile_Section4_templateObject4, Mobile_Section4_templateObject5, Mobile_Section4_templateObject6, Mobile_Section4_templateObject7, Mobile_Section4_templateObject8;
function Mobile_Section4_callSuper(t, o, e) { return o = Object(getPrototypeOf["a" /* default */])(o), Object(possibleConstructorReturn["a" /* default */])(t, Mobile_Section4_isNativeReflectConstruct() ? construct_default()(o, e || [], Object(getPrototypeOf["a" /* default */])(t).constructor) : o.apply(t, e)); }
function Mobile_Section4_isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(construct_default()(Boolean, [], function () {})); } catch (t) {} return (Mobile_Section4_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }


var Mobile_Section4_Section4 = /*#__PURE__*/function (_Component) {
  function Section4(props) {
    var _this;
    Object(classCallCheck["a" /* default */])(this, Section4);
    _this = Mobile_Section4_callSuper(this, Section4, [props]);
    _this.state = {
      currentIndex: 100
    };
    return _this;
  }
  Object(inherits["a" /* default */])(Section4, _Component);
  return Object(createClass["a" /* default */])(Section4, [{
    key: "render",
    value: function render() {
      var _this2 = this;
      var Section4Data = this.props.Section4Data;
      var CadresList = Section4Data.items.map(function (el, index) {
        return /*#__PURE__*/external_react_default.a.createElement(Section4_CadreItem, null, /*#__PURE__*/external_react_default.a.createElement(Section4_CadreImage, {
          src: el.item_image_mobile.url,
          alt: el.item_image_mobile.alt
        }), /*#__PURE__*/external_react_default.a.createElement(Section4_CadreImageHover, {
          src: el.item_image_overlay_mobile.url,
          alt: el.item_image_overlay_mobile.alt,
          style: {
            opacity: _this2.state.currentIndex == index ? '1' : '0'
          }
        }), /*#__PURE__*/external_react_default.a.createElement(ItemButton, {
          onClick: function onClick() {
            return _this2.setState({
              currentIndex: index
            });
          }
        }, "Lire"));
      });
      return /*#__PURE__*/external_react_default.a.createElement(Mobile_Section4_Section, null, /*#__PURE__*/external_react_default.a.createElement(Mobile_Section4_Wrapper, null, /*#__PURE__*/external_react_default.a.createElement(Section4_Paragraph, null, Section4Data.primary.section_title[0].text), /*#__PURE__*/external_react_default.a.createElement(CadreSlider, null, CadresList)));
    }
  }]);
}(external_react_["Component"]);
/* harmony default export */ var Mobile_Section4 = (Mobile_Section4_Section4);
var Mobile_Section4_Section = external_styled_components_default.a.div(Mobile_Section4_templateObject || (Mobile_Section4_templateObject = Object(taggedTemplateLiteral["a" /* default */])(["\nwidth: 100vw;\nbackground-color: #f2f2ed;\nposition: relative;\noverflow: visible;\nz-index: 0;\n@media (max-width: 768px){\n  padding-bottom: 10%;\n\n}\n"])));
var Mobile_Section4_Wrapper = external_styled_components_default.a.div(Mobile_Section4_templateObject2 || (Mobile_Section4_templateObject2 = Object(taggedTemplateLiteral["a" /* default */])(["\nwidth: 100%;\nheight: 100%;\ndisplay: flex;\nflex-direction: column;\njustify-content: flex-end;\n"])));
var Section4_Paragraph = external_styled_components_default.a.p(Mobile_Section4_templateObject3 || (Mobile_Section4_templateObject3 = Object(taggedTemplateLiteral["a" /* default */])(["\nwidth: 45%;\nfont-family: GTSectraDisplayTrial-Super;\nfont-size: 43px;\nfont-weight: normal;\nfont-style: normal;\nfont-stretch: normal;\nline-height: 1.33;\nletter-spacing: normal;\ncolor: var(--dark-grey);\n@media (max-width: 768px){\n    font-size: 30px;\n    width: 90%;\n    margin-left: 5%;\n}\n"])));
var CadreSlider = external_styled_components_default.a.section(Mobile_Section4_templateObject4 || (Mobile_Section4_templateObject4 = Object(taggedTemplateLiteral["a" /* default */])(["\n@media (max-width: 768px){\n    display: flex;\n    margin-top: 10%;\n    width: 90%;\n    margin-left: 5%;\n    margin-right: 5%;\n    overflow-x: scroll;\n    -webkit-overflow-scrolling: touch;\n    scroll-behavior: smooth;\n    white-space: nowrap;\n    justify-content: flex-start;\n    padding-bottom: 10%;\n}\n    ::-webkit-scrollbar{\n        width: 3px;\n        height: 2px;\n      }\n    ::-webkit-scrollbar-thumb {\n        background: var(--dark-blue-grey);;\n    }\n    ::-webkit-scrollbar-track-piece {\n        background: rgba(20, 57, 49, 0.3);\n        border-radius: 10px;\n    }\n"])));

// ------------------------Cadre--------------------

var Section4_CadreItem = external_styled_components_default.a.div(Mobile_Section4_templateObject5 || (Mobile_Section4_templateObject5 = Object(taggedTemplateLiteral["a" /* default */])(["\ndisplay: flex;\nposition: relative;\nwidth: 100%;\n"])));
var Section4_CadreImageHover = external_styled_components_default.a.img(Mobile_Section4_templateObject6 || (Mobile_Section4_templateObject6 = Object(taggedTemplateLiteral["a" /* default */])(["\nwidth: 230px;\nposition: absolute;\ntop: 0;\nleft: 0;\nright: 0;\nbottom: 0;\nopacity: 0;\ntransition: all 0.5s ease;\n&:hover{\n    opacity: 1;\n}\n"])));
var ItemButton = external_styled_components_default.a.button(Mobile_Section4_templateObject7 || (Mobile_Section4_templateObject7 = Object(taggedTemplateLiteral["a" /* default */])(["\nposition: absolute;\nbottom: 20px;\nright: 35px;\ntext-decoration: none;\npadding: 15px 20px;\nfont-size: 17px;\nfont-weight: normal;\nfont-stretch: normal;\nfont-style: normal;\nline-height: 1.06;\nletter-spacing: normal;\ncolor: #ffffff;\ntext-align: center;\nborder: solid 2px #143931;\nborder-radius: 15px;\ncolor: #143931;\ntransition: all 0.5s ease;\ncursor: pointer;\nbackground-color: transparent;\n:focus {\n    outline: 0;\n}\n"])));
var Section4_CadreImage = external_styled_components_default.a.img(Mobile_Section4_templateObject8 || (Mobile_Section4_templateObject8 = Object(taggedTemplateLiteral["a" /* default */])(["\n@media (max-width: 768px){\n    width: 230px;\n    padding-right: 7%;\n}\n"])));
// EXTERNAL MODULE: ./components/UnderlinedTitleTextButton/index.js
var UnderlinedTitleTextButton = __webpack_require__("SaUO");

// CONCATENATED MODULE: ./components/HomePage/Mobile/Section6.js








var Mobile_Section6_templateObject, Mobile_Section6_templateObject2, Mobile_Section6_templateObject3, Mobile_Section6_templateObject4, Mobile_Section6_templateObject5, Mobile_Section6_templateObject6, Mobile_Section6_templateObject7, Mobile_Section6_templateObject8, Section6_templateObject9, Section6_templateObject10, Section6_templateObject11, Section6_templateObject12;
function Mobile_Section6_callSuper(t, o, e) { return o = Object(getPrototypeOf["a" /* default */])(o), Object(possibleConstructorReturn["a" /* default */])(t, Mobile_Section6_isNativeReflectConstruct() ? construct_default()(o, e || [], Object(getPrototypeOf["a" /* default */])(t).constructor) : o.apply(t, e)); }
function Mobile_Section6_isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(construct_default()(Boolean, [], function () {})); } catch (t) {} return (Mobile_Section6_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }





var Mobile_Section6_Section6 = /*#__PURE__*/function (_Component) {
  function Section6(props) {
    var _this;
    Object(classCallCheck["a" /* default */])(this, Section6);
    _this = Mobile_Section6_callSuper(this, Section6, [props]);
    Object(defineProperty["a" /* default */])(_this, "slideWidth", function () {
      return document.querySelector('.one-slide').clientWidth;
    });
    Object(defineProperty["a" /* default */])(_this, "goToPrevious", function () {
      if (_this.state.currentIndex === 0) return;
      _this.setState(function (prevState) {
        return {
          currentIndex: prevState.currentIndex - 1,
          translateValue: prevState.translateValue + _this.slideWidth()
        };
      });
    });
    Object(defineProperty["a" /* default */])(_this, "goToNext", function () {
      if (_this.state.currentIndex === _this.props.data.items.length - 1) {
        return _this.setState({
          currentIndex: 0,
          translateValue: 0
        });
      }

      // This will not run if we met the if condition above
      _this.setState(function (prevState) {
        return {
          currentIndex: prevState.currentIndex + 1,
          translateValue: prevState.translateValue - _this.slideWidth()
        };
      });
    });
    _this.state = {
      translateValue: 0,
      currentIndex: 0
    };
    return _this;
  }
  Object(inherits["a" /* default */])(Section6, _Component);
  return Object(createClass["a" /* default */])(Section6, [{
    key: "render",
    value: function render() {
      var _this2 = this;
      var data = this.props.data;
      var Positions = data.items.map(function (el, index) {
        return /*#__PURE__*/external_react_default.a.createElement(Section6_Position, {
          length: data.items.length,
          color: _this2.state.currentIndex == index ? 'white' : 'grey'
        });
      });
      var Animations = data.items.map(function (el) {
        return /*#__PURE__*/external_react_default.a.createElement(AnimationDivContainer, {
          className: "one-slide"
        }, /*#__PURE__*/external_react_default.a.createElement(LunettesSlider_Slider_Slider, {
          shineYou: true,
          data: el
        }));
      });
      return /*#__PURE__*/external_react_default.a.createElement(Mobile_Section6_Section, null, /*#__PURE__*/external_react_default.a.createElement(Mobile_Section6_Wrapper, null, /*#__PURE__*/external_react_default.a.createElement(Section6_Section7, null, /*#__PURE__*/external_react_default.a.createElement(UnderlinedTitleTextButton["a" /* default */], {
        subtitle: "Une \xE9quipe de",
        title: "Choc",
        align: "center"
      })), /*#__PURE__*/external_react_default.a.createElement(Section6_AnimationSliderContainer, null, /*#__PURE__*/external_react_default.a.createElement(AnimationWrapper, {
        style: {
          transform: "translateX(".concat(this.state.translateValue, "px)"),
          transition: 'transform ease-out 0.5s'
        }
      }, Animations)), /*#__PURE__*/external_react_default.a.createElement(Section6_SlidePositionContainer, null, Positions), /*#__PURE__*/external_react_default.a.createElement(ControlButtonContainer, null, /*#__PURE__*/external_react_default.a.createElement(ButtonLeft, {
        onClick: this.goToPrevious
      }, "Pr\xE9c\xE9dent"), /*#__PURE__*/external_react_default.a.createElement(ButtonRight, {
        onClick: this.goToNext
      }, "Suivant"))));
    }
  }]);
}(external_react_["Component"]);
/* harmony default export */ var Mobile_Section6 = (Mobile_Section6_Section6);
var Section6_Section7 = external_styled_components_default.a.section(Mobile_Section6_templateObject || (Mobile_Section6_templateObject = Object(taggedTemplateLiteral["a" /* default */])(["\nwidth: 100%;\ndisplay: flex;\n@media (max-width: 768px){\n    flex-direction: column;\n    height: auto;\n}\n"])));
var Mobile_Section6_Section = external_styled_components_default.a.div(Mobile_Section6_templateObject2 || (Mobile_Section6_templateObject2 = Object(taggedTemplateLiteral["a" /* default */])(["\nwidth: 100vw;\nbackground-color: #f2f2ed;\nposition: relative;\noverflow: visible;\nz-index: 0;\n"])));
var Mobile_Section6_Wrapper = external_styled_components_default.a.div(Mobile_Section6_templateObject3 || (Mobile_Section6_templateObject3 = Object(taggedTemplateLiteral["a" /* default */])(["\nwidth: 100%;\nheight: 100%;\ndisplay: flex;\nflex-direction: column;\njustify-content: flex-end;\n"])));

// --------------------------Animated Two Slider-------------------------

var Section6_AnimationSliderContainer = external_styled_components_default.a.div(Mobile_Section6_templateObject4 || (Mobile_Section6_templateObject4 = Object(taggedTemplateLiteral["a" /* default */])(["\nwidth: 90vw;\nmargin-left: 5vw;\ntransition: all ease 0.5s;\ndisplay: flex;\noverflow-x: hidden;\n"])));
var AnimationWrapper = external_styled_components_default.a.div(Mobile_Section6_templateObject5 || (Mobile_Section6_templateObject5 = Object(taggedTemplateLiteral["a" /* default */])(["\nwidth: 100%;\ndisplay: flex;\n"])));
var AnimationDivContainer = external_styled_components_default.a.div(Mobile_Section6_templateObject6 || (Mobile_Section6_templateObject6 = Object(taggedTemplateLiteral["a" /* default */])(["\nwidth: 100%;\n"])));

// -------------------Buttons-----------------------------

var ControlButtonContainer = external_styled_components_default.a.div(Mobile_Section6_templateObject7 || (Mobile_Section6_templateObject7 = Object(taggedTemplateLiteral["a" /* default */])(["\nwidth: 100%;\npadding: 5%;\ndisplay: flex;\njustify-content: space-between;\nbackground-color: var(--dark-blue-grey);\nbox-sizing: border-box;\n"])));
var GreenButton = external_styled_components_default.a.button(Mobile_Section6_templateObject8 || (Mobile_Section6_templateObject8 = Object(taggedTemplateLiteral["a" /* default */])(["\nwidth: 115px;\ntext-decoration: none;\npadding: 15px 20px;\nfont-size: 17px;\nfont-weight: normal;\nfont-style: normal;\nfont-stretch: normal;\nline-height: 1.06;\nletter-spacing: normal;\ntext-align: center;\nborder: solid 1px white;\nborder-radius: 15px;\ncolor: white;\ntransition: all 0.5s ease;\ncursor: pointer;\nbackground-color: transparent;\n:focus {\n    outline: 0;\n}\n"])));
var ButtonLeft = external_styled_components_default()(GreenButton)(Section6_templateObject9 || (Section6_templateObject9 = Object(taggedTemplateLiteral["a" /* default */])([""])));
var ButtonRight = external_styled_components_default()(GreenButton)(Section6_templateObject10 || (Section6_templateObject10 = Object(taggedTemplateLiteral["a" /* default */])([""])));

// ----------------------Dots----------------------------

var Section6_SlidePositionContainer = external_styled_components_default.a.div(Section6_templateObject11 || (Section6_templateObject11 = Object(taggedTemplateLiteral["a" /* default */])(["\nbox-sizing: border-box;\ndisplay: flex;\njustify-content: space-between;\nwidth: 100%;\npadding-left: 5%;\npadding-right: 5%;\npadding-top: 30px;\npadding-bottom: 10px;\nbackground-color: var(--dark-blue-grey);\n"])));
var Section6_Position = external_styled_components_default.a.div(Section6_templateObject12 || (Section6_templateObject12 = Object(taggedTemplateLiteral["a" /* default */])(["\nwidth: ", " ;\nheight: 2px;\nbackground-color: ", ";\n@media (max-width: 768px){\n  width: ", " ;\n}\n"])), function (props) {
  return "calc(100% / (".concat(props.length, " + 1))");
}, function (props) {
  return props.color;
}, function (props) {
  return "calc(90% / (".concat(props.length, " + 1))");
});
// EXTERNAL MODULE: external "react-redux"
var external_react_redux_ = __webpack_require__("h74D");

// EXTERNAL MODULE: ./store/actions/homeanimation.js
var homeanimation = __webpack_require__("T3D4");

// CONCATENATED MODULE: ./pages/index.js















function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = define_property_default.a || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof symbol_default.a ? symbol_default.a : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return define_property_default()(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = create_default()(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = get_prototype_of_default.a, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = create_default()(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == Object(esm_typeof["a" /* default */])(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator.return && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(Object(esm_typeof["a" /* default */])(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return set_prototype_of_default.a ? set_prototype_of_default()(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = create_default()(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = promise_default.a); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, catch: function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function pages_callSuper(t, o, e) { return o = Object(getPrototypeOf["a" /* default */])(o), Object(possibleConstructorReturn["a" /* default */])(t, pages_isNativeReflectConstruct() ? construct_default()(o, e || [], Object(getPrototypeOf["a" /* default */])(t).constructor) : o.apply(t, e)); }
function pages_isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(construct_default()(Boolean, [], function () {})); } catch (t) {} return (pages_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
__webpack_require__("MGOM");


// import Lottie from 'lottie-react-web'
var Lottie = dynamic_default()(function () {
  return Promise.resolve(/* import() */).then(__webpack_require__.t.bind(null, "8Lci", 7));
}, {
  ssr: false,
  loadableGenerated: {
    webpack: function webpack() {
      return [/*require.resolve*/("8Lci")];
    },
    modules: ["lottie-react-web"]
  }
});
















function mapStateToProps(state) {
  return {
    count: state.homeAnime.count
  };
}
var pages_Index = /*#__PURE__*/function (_React$Component) {
  function Index(props) {
    var _this;
    Object(classCallCheck["a" /* default */])(this, Index);
    _this = pages_callSuper(this, Index, [props]);
    _this.state = {
      displayMobile: false,
      goAnime: false,
      animationPause: true
    };
    return _this;
  }
  Object(inherits["a" /* default */])(Index, _React$Component);
  return Object(createClass["a" /* default */])(Index, [{
    key: "componentWillMount",
    value: function componentWillMount() {
      this.setState({
        goAnime: true
      });
    }
  }, {
    key: "componentDidMount",
    value: function componentDidMount() {
      var _this2 = this;
      setTimeout(function () {
        _this2.setState({
          AnimationDone: true
        }, function () {
          _this2.props.dispatch(Object(homeanimation["b" /* homeAnimationCount */])(1));
        });
      }, 5500);
      setTimeout(function () {
        _this2.setState({
          animationPause: false
        });
      }, 500);
      window.addEventListener("resize", this.resize.bind(this));
      this.resize();
    }
  }, {
    key: "resize",
    value: function resize() {
      this.setState({
        displayMobile: window.innerWidth <= 760
      });
    }
  }, {
    key: "render",
    value: function render() {
      var _this$props = this.props,
        MetaTitle = _this$props.MetaTitle,
        SocialCardData = _this$props.SocialCardData,
        MetaDescription = _this$props.MetaDescription,
        HeroSectionData = _this$props.HeroSectionData,
        Section2Data = _this$props.Section2Data,
        Section3Data = _this$props.Section3Data,
        Section4Data = _this$props.Section4Data,
        Section5Data = _this$props.Section5Data,
        Section6Data = _this$props.Section6Data,
        Section7Data = _this$props.Section7Data;
      var displayMobile = this.state.displayMobile;
      var count = this.props.count;
      return /*#__PURE__*/external_react_default.a.createElement(external_react_default.a.Fragment, null, /*#__PURE__*/external_react_default.a.createElement("div", {
        ref: this.homeRef,
        style: {
          width: "100vw",
          height: this.state.AnimationDone ? "0" : count === 0 ? "100vh" : "0",
          backgroundColor: "#f2f2ed",
          position: "fixed",
          top: "0",
          zIndex: this.state.goAnime ? "9999" : "0",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          transition: "all ease 1s"
        }
      }, /*#__PURE__*/external_react_default.a.createElement(Lottie, {
        isPaused: this.state.animationPause,
        heigh: "auto",
        options: {
          animationData: this.state.displayMobile ? LRO_preloader_mobile : LRO_preloader_desktop,
          loop: false,
          autoplay: false
        }
      })), /*#__PURE__*/external_react_default.a.createElement(Layout["a" /* default */], {
        home: true,
        title: MetaTitle,
        description: MetaDescription,
        ogTitle: SocialCardData.og_title && SocialCardData.og_title[0].text,
        ogDescription: SocialCardData.og_description && SocialCardData.og_description[0].text,
        ogImage: SocialCardData.og_image,
        ogUrl: SocialCardData.og_url && SocialCardData.og_url[0].text
      }, displayMobile ? /*#__PURE__*/external_react_default.a.createElement(Section1, {
        HeroSectionData: HeroSectionData
      }) : /*#__PURE__*/external_react_default.a.createElement(Sections_HeroSection, {
        HeroSectionData: HeroSectionData
      }), /*#__PURE__*/external_react_default.a.createElement(Sections_Section2["a" /* default */], {
        data: Section2Data
      }), /*#__PURE__*/external_react_default.a.createElement(BottomTextSlider_Slider["a" /* default */], {
        data: Section3Data
      }), displayMobile ? /*#__PURE__*/external_react_default.a.createElement(Mobile_Section4, {
        Section4Data: Section4Data
      }) : /*#__PURE__*/external_react_default.a.createElement(Sections_Section4, {
        Section4Data: Section4Data
      }), /*#__PURE__*/external_react_default.a.createElement(Slider_Slider, {
        data: Section5Data
      }), /*#__PURE__*/external_react_default.a.createElement(Section6bis, null), /*#__PURE__*/external_react_default.a.createElement(Section7, {
        data: Section7Data
      })));
    }
  }], [{
    key: "getInitialProps",
    value: function () {
      var _getInitialProps = Object(asyncToGenerator["a" /* default */])(/*#__PURE__*/_regeneratorRuntime().mark(function _callee(_ref) {
        var req, res, query, apiEndpoint, API, response, HeroSectionData, Section2Data, Section3Data, Section4Data, Section5Data, Section6Data, Section7Data, MetaTitle, MetaDescription, SocialCardData;
        return _regeneratorRuntime().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              req = _ref.req, res = _ref.res, query = _ref.query;
              apiEndpoint = "https://la-rochelle-optique.prismic.io/api/v2";
              _context.next = 4;
              return external_prismic_javascript_default.a.api(apiEndpoint);
            case 4:
              API = _context.sent;
              _context.next = 7;
              return API.query(external_prismic_javascript_default.a.Predicates.at("document.type", "home_page"));
            case 7:
              response = _context.sent;
              _context.next = 10;
              return response.results[0];
            case 10:
              _context.t0 = _context.sent;
              if (!_context.t0) {
                _context.next = 13;
                break;
              }
              _context.t0 = response.results[0].data.body[0];
            case 13:
              HeroSectionData = _context.t0;
              _context.next = 16;
              return response.results[0];
            case 16:
              _context.t1 = _context.sent;
              if (!_context.t1) {
                _context.next = 19;
                break;
              }
              _context.t1 = response.results[0].data.body[1];
            case 19:
              Section2Data = _context.t1;
              _context.next = 22;
              return response.results[0];
            case 22:
              _context.t2 = _context.sent;
              if (!_context.t2) {
                _context.next = 25;
                break;
              }
              _context.t2 = response.results[0].data.body[2];
            case 25:
              Section3Data = _context.t2;
              _context.next = 28;
              return response.results[0];
            case 28:
              _context.t3 = _context.sent;
              if (!_context.t3) {
                _context.next = 31;
                break;
              }
              _context.t3 = response.results[0].data.body[3];
            case 31:
              Section4Data = _context.t3;
              _context.next = 34;
              return response.results[0];
            case 34:
              _context.t4 = _context.sent;
              if (!_context.t4) {
                _context.next = 37;
                break;
              }
              _context.t4 = response.results[0].data.body[4];
            case 37:
              Section5Data = _context.t4;
              _context.next = 40;
              return response.results[0];
            case 40:
              _context.t5 = _context.sent;
              if (!_context.t5) {
                _context.next = 43;
                break;
              }
              _context.t5 = response.results[0].data.body[5];
            case 43:
              Section6Data = _context.t5;
              _context.next = 46;
              return response.results[0];
            case 46:
              _context.t6 = _context.sent;
              if (!_context.t6) {
                _context.next = 49;
                break;
              }
              _context.t6 = response.results[0].data.body[6];
            case 49:
              Section7Data = _context.t6;
              _context.next = 52;
              return response.results[0].data.title;
            case 52:
              _context.t7 = _context.sent;
              if (!_context.t7) {
                _context.next = 55;
                break;
              }
              _context.t7 = response.results[0].data.title[0].text;
            case 55:
              MetaTitle = _context.t7;
              _context.next = 58;
              return response.results[0].data.meta_description;
            case 58:
              _context.t8 = _context.sent;
              if (!_context.t8) {
                _context.next = 61;
                break;
              }
              _context.t8 = response.results[0].data.meta_description[0].text;
            case 61:
              MetaDescription = _context.t8;
              _context.next = 64;
              return response.results[0].data.body1;
            case 64:
              _context.t9 = _context.sent;
              if (!_context.t9) {
                _context.next = 67;
                break;
              }
              _context.t9 = response.results[0].data.body1[0].primary;
            case 67:
              SocialCardData = _context.t9;
              return _context.abrupt("return", {
                HeroSectionData: HeroSectionData,
                Section2Data: Section2Data,
                Section3Data: Section3Data,
                Section4Data: Section4Data,
                Section5Data: Section5Data,
                Section6Data: Section6Data,
                Section7Data: Section7Data,
                MetaTitle: MetaTitle,
                MetaDescription: MetaDescription,
                SocialCardData: SocialCardData
              });
            case 69:
            case "end":
              return _context.stop();
          }
        }, _callee);
      }));
      function getInitialProps(_x) {
        return _getInitialProps.apply(this, arguments);
      }
      return getInitialProps;
    }()
  }]);
}(external_react_default.a.Component);
/* harmony default export */ var pages = __webpack_exports__["default"] = (Object(external_react_redux_["connect"])(mapStateToProps)(pages_Index));

/***/ }),

/***/ "SaUO":
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__("rt45");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__("cDcd");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__("Dtiu");
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(styled_components__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__("YFqc");
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(next_link__WEBPACK_IMPORTED_MODULE_3__);

var _templateObject, _templateObject2, _templateObject3, _templateObject4, _templateObject5, _templateObject6;



var UnderlinedBlocText = function UnderlinedBlocText(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(Bloc, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(Wrapper, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(Subtitle, {
    align: props.align
  }, props.subtitle), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(Title, {
    align: props.align
  }, props.title), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(Paragraph, {
    align: props.align
  }, props.paragraph), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(LinkButton, {
    style: {
      display: props.button ? "block" : "none"
    }
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_3___default.a, {
    href: props.href
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
    className: "btn"
  }, props.button)))));
};
/* harmony default export */ __webpack_exports__["a"] = (UnderlinedBlocText);
var Bloc = styled_components__WEBPACK_IMPORTED_MODULE_2___default.a.div(_templateObject || (_templateObject = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__[/* default */ "a"])(["\nwidth: 100%;\npadding: 5%;\n"])));
var Wrapper = styled_components__WEBPACK_IMPORTED_MODULE_2___default.a.div(_templateObject2 || (_templateObject2 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__[/* default */ "a"])(["\ndisplay: flex;\nflex-direction: column;\njustify-content: center;\nalign-items: center;\n@media (max-width: 768px){\n    width: 90%;\n    padding-top: 5%;\n}\n"])));
var Subtitle = styled_components__WEBPACK_IMPORTED_MODULE_2___default.a.h3(_templateObject3 || (_templateObject3 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__[/* default */ "a"])(["\nmargin-top: 0;\ntext-align: ", ";\n@media (max-width: 768px){\nmargin-top: auto;\n/* margin-bottom: auto; */\n}\n"])), function (props) {
  return props.align == 'center' ? 'center' : 'left';
});
var Title = styled_components__WEBPACK_IMPORTED_MODULE_2___default.a.h2(_templateObject4 || (_templateObject4 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__[/* default */ "a"])(["\nmargin: 0;\nfont-family: GTSectraDisplayTrial-Super;\nfont-size: 100px;\nfont-weight: normal;\nfont-style: normal;\nfont-stretch: normal;\nline-height: 0.57;\nletter-spacing: normal;\ncolor: var(--pastel-red);\ntext-align: ", ";\npadding-bottom: 20px;\nborder-bottom: 40px solid;\nborder-image: url('/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg') 40;\n@media (max-width: 768px){\n    font-size: 80px;\n}\n"])), function (props) {
  return props.align == 'center' ? 'center' : 'left';
});
var Paragraph = styled_components__WEBPACK_IMPORTED_MODULE_2___default.a.p(_templateObject5 || (_templateObject5 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__[/* default */ "a"])(["\nmargin: 50px 0;\nwidth: 60%;\ntext-align: ", ";\ncolor: var(--dark-grey);\n@media (max-width: 768px){\n    width: 100%;\n    margin-bottom: auto;\n}\n"])), function (props) {
  return props.align == 'center' ? 'center' : 'left';
});
var LinkButton = styled_components__WEBPACK_IMPORTED_MODULE_2___default.a.div(_templateObject6 || (_templateObject6 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__[/* default */ "a"])(["\n@media (max-width: 768px){\n margin: 10% auto;\n}\n"])));

/***/ }),

/***/ "SevZ":
/***/ (function(module, exports, __webpack_require__) {

"use strict";


Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;

var _stringHash = _interopRequireDefault(__webpack_require__("9kyW"));

var _stylesheet = _interopRequireDefault(__webpack_require__("bVZc"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

var sanitize = function sanitize(rule) {
  return rule.replace(/\/style/gi, '\\/style');
};

var StyleSheetRegistry =
/*#__PURE__*/
function () {
  function StyleSheetRegistry() {
    var _ref = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
        _ref$styleSheet = _ref.styleSheet,
        styleSheet = _ref$styleSheet === void 0 ? null : _ref$styleSheet,
        _ref$optimizeForSpeed = _ref.optimizeForSpeed,
        optimizeForSpeed = _ref$optimizeForSpeed === void 0 ? false : _ref$optimizeForSpeed,
        _ref$isBrowser = _ref.isBrowser,
        isBrowser = _ref$isBrowser === void 0 ? typeof window !== 'undefined' : _ref$isBrowser;

    _classCallCheck(this, StyleSheetRegistry);

    this._sheet = styleSheet || new _stylesheet.default({
      name: 'styled-jsx',
      optimizeForSpeed: optimizeForSpeed
    });

    this._sheet.inject();

    if (styleSheet && typeof optimizeForSpeed === 'boolean') {
      this._sheet.setOptimizeForSpeed(optimizeForSpeed);

      this._optimizeForSpeed = this._sheet.isOptimizeForSpeed();
    }

    this._isBrowser = isBrowser;
    this._fromServer = undefined;
    this._indices = {};
    this._instancesCounts = {};
    this.computeId = this.createComputeId();
    this.computeSelector = this.createComputeSelector();
  }

  _createClass(StyleSheetRegistry, [{
    key: "add",
    value: function add(props) {
      var _this = this;

      if (undefined === this._optimizeForSpeed) {
        this._optimizeForSpeed = Array.isArray(props.children);

        this._sheet.setOptimizeForSpeed(this._optimizeForSpeed);

        this._optimizeForSpeed = this._sheet.isOptimizeForSpeed();
      }

      if (this._isBrowser && !this._fromServer) {
        this._fromServer = this.selectFromServer();
        this._instancesCounts = Object.keys(this._fromServer).reduce(function (acc, tagName) {
          acc[tagName] = 0;
          return acc;
        }, {});
      }

      var _this$getIdAndRules = this.getIdAndRules(props),
          styleId = _this$getIdAndRules.styleId,
          rules = _this$getIdAndRules.rules; // Deduping: just increase the instances count.


      if (styleId in this._instancesCounts) {
        this._instancesCounts[styleId] += 1;
        return;
      }

      var indices = rules.map(function (rule) {
        return _this._sheet.insertRule(rule);
      }) // Filter out invalid rules
      .filter(function (index) {
        return index !== -1;
      });
      this._indices[styleId] = indices;
      this._instancesCounts[styleId] = 1;
    }
  }, {
    key: "remove",
    value: function remove(props) {
      var _this2 = this;

      var _this$getIdAndRules2 = this.getIdAndRules(props),
          styleId = _this$getIdAndRules2.styleId;

      invariant(styleId in this._instancesCounts, "styleId: `".concat(styleId, "` not found"));
      this._instancesCounts[styleId] -= 1;

      if (this._instancesCounts[styleId] < 1) {
        var tagFromServer = this._fromServer && this._fromServer[styleId];

        if (tagFromServer) {
          tagFromServer.parentNode.removeChild(tagFromServer);
          delete this._fromServer[styleId];
        } else {
          this._indices[styleId].forEach(function (index) {
            return _this2._sheet.deleteRule(index);
          });

          delete this._indices[styleId];
        }

        delete this._instancesCounts[styleId];
      }
    }
  }, {
    key: "update",
    value: function update(props, nextProps) {
      this.add(nextProps);
      this.remove(props);
    }
  }, {
    key: "flush",
    value: function flush() {
      this._sheet.flush();

      this._sheet.inject();

      this._fromServer = undefined;
      this._indices = {};
      this._instancesCounts = {};
      this.computeId = this.createComputeId();
      this.computeSelector = this.createComputeSelector();
    }
  }, {
    key: "cssRules",
    value: function cssRules() {
      var _this3 = this;

      var fromServer = this._fromServer ? Object.keys(this._fromServer).map(function (styleId) {
        return [styleId, _this3._fromServer[styleId]];
      }) : [];

      var cssRules = this._sheet.cssRules();

      return fromServer.concat(Object.keys(this._indices).map(function (styleId) {
        return [styleId, _this3._indices[styleId].map(function (index) {
          return cssRules[index].cssText;
        }).join(_this3._optimizeForSpeed ? '' : '\n')];
      }) // filter out empty rules
      .filter(function (rule) {
        return Boolean(rule[1]);
      }));
    }
    /**
     * createComputeId
     *
     * Creates a function to compute and memoize a jsx id from a basedId and optionally props.
     */

  }, {
    key: "createComputeId",
    value: function createComputeId() {
      var cache = {};
      return function (baseId, props) {
        if (!props) {
          return "jsx-".concat(baseId);
        }

        var propsToString = String(props);
        var key = baseId + propsToString; // return `jsx-${hashString(`${baseId}-${propsToString}`)}`

        if (!cache[key]) {
          cache[key] = "jsx-".concat((0, _stringHash.default)("".concat(baseId, "-").concat(propsToString)));
        }

        return cache[key];
      };
    }
    /**
     * createComputeSelector
     *
     * Creates a function to compute and memoize dynamic selectors.
     */

  }, {
    key: "createComputeSelector",
    value: function createComputeSelector() {
      var selectoPlaceholderRegexp = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : /__jsx-style-dynamic-selector/g;
      var cache = {};
      return function (id, css) {
        // Sanitize SSR-ed CSS.
        // Client side code doesn't need to be sanitized since we use
        // document.createTextNode (dev) and the CSSOM api sheet.insertRule (prod).
        if (!this._isBrowser) {
          css = sanitize(css);
        }

        var idcss = id + css;

        if (!cache[idcss]) {
          cache[idcss] = css.replace(selectoPlaceholderRegexp, id);
        }

        return cache[idcss];
      };
    }
  }, {
    key: "getIdAndRules",
    value: function getIdAndRules(props) {
      var _this4 = this;

      var css = props.children,
          dynamic = props.dynamic,
          id = props.id;

      if (dynamic) {
        var styleId = this.computeId(id, dynamic);
        return {
          styleId: styleId,
          rules: Array.isArray(css) ? css.map(function (rule) {
            return _this4.computeSelector(styleId, rule);
          }) : [this.computeSelector(styleId, css)]
        };
      }

      return {
        styleId: this.computeId(id),
        rules: Array.isArray(css) ? css : [css]
      };
    }
    /**
     * selectFromServer
     *
     * Collects style tags from the document with id __jsx-XXX
     */

  }, {
    key: "selectFromServer",
    value: function selectFromServer() {
      var elements = Array.prototype.slice.call(document.querySelectorAll('[id^="__jsx-"]'));
      return elements.reduce(function (acc, element) {
        var id = element.id.slice(2);
        acc[id] = element;
        return acc;
      }, {});
    }
  }]);

  return StyleSheetRegistry;
}();

exports.default = StyleSheetRegistry;

function invariant(condition, message) {
  if (!condition) {
    throw new Error("StyleSheetRegistry: ".concat(message, "."));
  }
}

/***/ }),

/***/ "SqZg":
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__("o5io");

/***/ }),

/***/ "T3D4":
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return HOME_ANIMATION_COUNT; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "b", function() { return homeAnimationCount; });
var HOME_ANIMATION_COUNT = 'HOME_ANIMATION_COUNT';
var homeAnimationCount = function homeAnimationCount(count) {
  return {
    type: HOME_ANIMATION_COUNT,
    payload: {
      count: count
    }
  };
};

/***/ }),

/***/ "TRZx":
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__("Wk4r");

/***/ }),

/***/ "TUA0":
/***/ (function(module, exports) {

module.exports = require("core-js/library/fn/object/define-property");

/***/ }),

/***/ "Tit0":
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";

// EXTERNAL MODULE: ./node_modules/@babel/runtime-corejs2/core-js/object/create.js
var create = __webpack_require__("SqZg");
var create_default = /*#__PURE__*/__webpack_require__.n(create);

// EXTERNAL MODULE: ./node_modules/@babel/runtime-corejs2/core-js/object/set-prototype-of.js
var set_prototype_of = __webpack_require__("TRZx");
var set_prototype_of_default = /*#__PURE__*/__webpack_require__.n(set_prototype_of);

// CONCATENATED MODULE: ./node_modules/@babel/runtime-corejs2/helpers/esm/setPrototypeOf.js

function _setPrototypeOf(o, p) {
  _setPrototypeOf = set_prototype_of_default.a || function _setPrototypeOf(o, p) {
    o.__proto__ = p;
    return o;
  };

  return _setPrototypeOf(o, p);
}
// CONCATENATED MODULE: ./node_modules/@babel/runtime-corejs2/helpers/esm/inherits.js
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return _inherits; });


function _inherits(subClass, superClass) {
  if (typeof superClass !== "function" && superClass !== null) {
    throw new TypeError("Super expression must either be null or a function");
  }

  subClass.prototype = create_default()(superClass && superClass.prototype, {
    constructor: {
      value: subClass,
      writable: true,
      configurable: true
    }
  });
  if (superClass) _setPrototypeOf(subClass, superClass);
}

/***/ }),

/***/ "Uj1u":
/***/ (function(module, exports) {

module.exports = require("react-plx");

/***/ }),

/***/ "VnoI":
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__("pbKT");
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__("rt45");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__("0iUn");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__("sLSF");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__("MI3g");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__("a7VT");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__("Tit0");
/* harmony import */ var styled_jsx_style__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__("MX0m");
/* harmony import */ var styled_jsx_style__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(styled_jsx_style__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__("cDcd");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__("Dtiu");
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(styled_components__WEBPACK_IMPORTED_MODULE_9__);
/* harmony import */ var react_plx__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__("Uj1u");
/* harmony import */ var react_plx__WEBPACK_IMPORTED_MODULE_10___default = /*#__PURE__*/__webpack_require__.n(react_plx__WEBPACK_IMPORTED_MODULE_10__);
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__("YFqc");
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_11___default = /*#__PURE__*/__webpack_require__.n(next_link__WEBPACK_IMPORTED_MODULE_11__);







var _templateObject, _templateObject2, _templateObject3, _templateObject4;

function _callSuper(t, o, e) { return o = Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__[/* default */ "a"])(o), Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__[/* default */ "a"])(t, _isNativeReflectConstruct() ? _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(o, e || [], Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__[/* default */ "a"])(t).constructor) : o.apply(t, e)); }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }




var parallaxRedAsset = [{
  start: 'self',
  duration: 800,
  properties: [{
    startValue: 0,
    endValue: -50,
    property: 'translateY'
  }]
}];
var parallaxBlueAsset = [{
  start: 'self',
  duration: 800,
  properties: [{
    startValue: 0,
    endValue: 100,
    property: 'translateY'
  }, {
    startValue: 0.2,
    endValue: 1,
    property: 'scale'
  }]
}];
var parallaxYellowAsset = [{
  start: 'self',
  duration: 800,
  properties: [{
    startValue: 0,
    endValue: -150,
    property: 'translateY'
  }]
}];
var Section2 = /*#__PURE__*/function (_Component) {
  function Section2(props) {
    var _this;
    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__[/* default */ "a"])(this, Section2);
    _this = _callSuper(this, Section2, [props]);
    _this.state = {};
    return _this;
  }
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__[/* default */ "a"])(Section2, _Component);
  return Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__[/* default */ "a"])(Section2, [{
    key: "render",
    value: function render() {
      var data = this.props.data;
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(Section, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(Wrapper, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(QuoteText, null, data.primary.paragraph_part_1[0].text, " ", /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement("span", {
        className: "jsx-4146720199" + " " + "section2-underlined"
      }, data.primary.underlined_word[0].text), data.primary.paragraph_part_2[0].text), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(react_plx__WEBPACK_IMPORTED_MODULE_10___default.a, {
        className: "RedAsset",
        parallaxData: parallaxRedAsset
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(ImageAsset, {
        src: "/static/images/HomePage/Section2/Homepage_section2_icon_parallaxsquare.svg"
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(react_plx__WEBPACK_IMPORTED_MODULE_10___default.a, {
        className: "BlueAsset",
        parallaxData: parallaxBlueAsset
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(ImageAsset, {
        src: "/static/images/HomePage/Section2/Homepage_section2_icon_parallaxcircle.svg"
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(react_plx__WEBPACK_IMPORTED_MODULE_10___default.a, {
        className: "YellowAsset",
        parallaxData: parallaxYellowAsset
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(ImageAsset, {
        src: "/static/images/HomePage/Section2/Homepage_section2_icon_parallaxtriangle.svg"
      }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(styled_jsx_style__WEBPACK_IMPORTED_MODULE_7___default.a, {
        id: "4146720199"
      }, ["span.section2-underlined{border:none;border-bottom:15px solid;padding:0;color:var(--mango);border-image:url('/static/images/HomePage/Section2/Homepage_section2_icon_wordline.svg') 40;}", ".RedAsset{position:absolute;top:0;right:400px;}", ".BlueAsset{position:absolute;top:0;right:250px;}", ".YellowAsset{position:absolute;bottom:0;right:0;}", "@media (max-width:768px){.RedAsset{right:0px;}.BlueAsset{display:none;right:0px;}.YellowAsset{right:0px;width:50px;}}"]));
    }
  }]);
}(react__WEBPACK_IMPORTED_MODULE_8__["Component"]);
/* harmony default export */ __webpack_exports__["a"] = (Section2);
var Section = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject || (_templateObject = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__[/* default */ "a"])(["\nwidth: 100vw;\nheight: 600px;\nbackground-color: var(--dark-blue-grey);\nposition: relative;\noverflow: visible;\n@media (max-width: 768px){\n  height: 700px;\n}\n"])));
var Wrapper = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject2 || (_templateObject2 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__[/* default */ "a"])(["\nwidth: 100%;\nheight: 100%;\ndisplay: flex;\nflex-direction: column;\njustify-content: center;\n"])));
var QuoteText = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.p(_templateObject3 || (_templateObject3 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__[/* default */ "a"])(["\nmargin-left: 10%;\nwidth: 50%;\nfont-family: GTSectraDisplayTrial-Super;\nfont-size: 43px;\nfont-weight: normal;\nfont-style: normal;\nfont-stretch: normal;\nline-height: 1.33;\nletter-spacing: normal;\ncolor: #ffffff;\n@media (max-width: 768px){\n    font-size: 40px;\n    width: 90%;\n    margin-left: 5%;\n}\n"])));
var ImageAsset = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.img(_templateObject4 || (_templateObject4 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__[/* default */ "a"])([""])));

/***/ }),

/***/ "WaGi":
/***/ (function(module, exports, __webpack_require__) {

var _Object$defineProperty = __webpack_require__("hfKm");

function _defineProperties(target, props) {
  for (var i = 0; i < props.length; i++) {
    var descriptor = props[i];
    descriptor.enumerable = descriptor.enumerable || false;
    descriptor.configurable = true;
    if ("value" in descriptor) descriptor.writable = true;

    _Object$defineProperty(target, descriptor.key, descriptor);
  }
}

function _createClass(Constructor, protoProps, staticProps) {
  if (protoProps) _defineProperties(Constructor.prototype, protoProps);
  if (staticProps) _defineProperties(Constructor, staticProps);
  return Constructor;
}

module.exports = _createClass;

/***/ }),

/***/ "Wk4r":
/***/ (function(module, exports) {

module.exports = require("core-js/library/fn/object/set-prototype-of");

/***/ }),

/***/ "XVgq":
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__("gHn/");

/***/ }),

/***/ "YFqc":
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__("cTJO")


/***/ }),

/***/ "YLtl":
/***/ (function(module, exports) {

module.exports = require("lodash");

/***/ }),

/***/ "Z7t5":
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__("vqFK");

/***/ }),

/***/ "ZDA2":
/***/ (function(module, exports, __webpack_require__) {

var _typeof = __webpack_require__("iZP3");

var assertThisInitialized = __webpack_require__("K47E");

function _possibleConstructorReturn(self, call) {
  if (call && (_typeof(call) === "object" || typeof call === "function")) {
    return call;
  }

  return assertThisInitialized(self);
}

module.exports = _possibleConstructorReturn;

/***/ }),

/***/ "a7VT":
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return _getPrototypeOf; });
/* harmony import */ var _core_js_object_get_prototype_of__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__("Bhuq");
/* harmony import */ var _core_js_object_get_prototype_of__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_core_js_object_get_prototype_of__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _core_js_object_set_prototype_of__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__("TRZx");
/* harmony import */ var _core_js_object_set_prototype_of__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_core_js_object_set_prototype_of__WEBPACK_IMPORTED_MODULE_1__);


function _getPrototypeOf(o) {
  _getPrototypeOf = _core_js_object_set_prototype_of__WEBPACK_IMPORTED_MODULE_1___default.a ? _core_js_object_get_prototype_of__WEBPACK_IMPORTED_MODULE_0___default.a : function _getPrototypeOf(o) {
    return o.__proto__ || _core_js_object_get_prototype_of__WEBPACK_IMPORTED_MODULE_0___default()(o);
  };
  return _getPrototypeOf(o);
}

/***/ }),

/***/ "aAV7":
/***/ (function(module, exports) {

module.exports = require("core-js/library/fn/reflect/construct");

/***/ }),

/***/ "aC71":
/***/ (function(module, exports) {

module.exports = require("core-js/library/fn/promise");

/***/ }),

/***/ "bVZc":
/***/ (function(module, exports, __webpack_require__) {

"use strict";


Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

/*
Based on Glamor's sheet
https://github.com/threepointone/glamor/blob/667b480d31b3721a905021b26e1290ce92ca2879/src/sheet.js
*/
var isProd = process.env && "production" === 'production';

var isString = function isString(o) {
  return Object.prototype.toString.call(o) === '[object String]';
};

var StyleSheet =
/*#__PURE__*/
function () {
  function StyleSheet() {
    var _ref = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
        _ref$name = _ref.name,
        name = _ref$name === void 0 ? 'stylesheet' : _ref$name,
        _ref$optimizeForSpeed = _ref.optimizeForSpeed,
        optimizeForSpeed = _ref$optimizeForSpeed === void 0 ? isProd : _ref$optimizeForSpeed,
        _ref$isBrowser = _ref.isBrowser,
        isBrowser = _ref$isBrowser === void 0 ? typeof window !== 'undefined' : _ref$isBrowser;

    _classCallCheck(this, StyleSheet);

    invariant(isString(name), '`name` must be a string');
    this._name = name;
    this._deletedRulePlaceholder = "#".concat(name, "-deleted-rule____{}");
    invariant(typeof optimizeForSpeed === 'boolean', '`optimizeForSpeed` must be a boolean');
    this._optimizeForSpeed = optimizeForSpeed;
    this._isBrowser = isBrowser;
    this._serverSheet = undefined;
    this._tags = [];
    this._injected = false;
    this._rulesCount = 0;
    var node = this._isBrowser && document.querySelector('meta[property="csp-nonce"]');
    this._nonce = node ? node.getAttribute('content') : null;
  }

  _createClass(StyleSheet, [{
    key: "setOptimizeForSpeed",
    value: function setOptimizeForSpeed(bool) {
      invariant(typeof bool === 'boolean', '`setOptimizeForSpeed` accepts a boolean');
      invariant(this._rulesCount === 0, 'optimizeForSpeed cannot be when rules have already been inserted');
      this.flush();
      this._optimizeForSpeed = bool;
      this.inject();
    }
  }, {
    key: "isOptimizeForSpeed",
    value: function isOptimizeForSpeed() {
      return this._optimizeForSpeed;
    }
  }, {
    key: "inject",
    value: function inject() {
      var _this = this;

      invariant(!this._injected, 'sheet already injected');
      this._injected = true;

      if (this._isBrowser && this._optimizeForSpeed) {
        this._tags[0] = this.makeStyleTag(this._name);
        this._optimizeForSpeed = 'insertRule' in this.getSheet();

        if (!this._optimizeForSpeed) {
          if (!isProd) {
            console.warn('StyleSheet: optimizeForSpeed mode not supported falling back to standard mode.');
          }

          this.flush();
          this._injected = true;
        }

        return;
      }

      this._serverSheet = {
        cssRules: [],
        insertRule: function insertRule(rule, index) {
          if (typeof index === 'number') {
            _this._serverSheet.cssRules[index] = {
              cssText: rule
            };
          } else {
            _this._serverSheet.cssRules.push({
              cssText: rule
            });
          }

          return index;
        },
        deleteRule: function deleteRule(index) {
          _this._serverSheet.cssRules[index] = null;
        }
      };
    }
  }, {
    key: "getSheetForTag",
    value: function getSheetForTag(tag) {
      if (tag.sheet) {
        return tag.sheet;
      } // this weirdness brought to you by firefox


      for (var i = 0; i < document.styleSheets.length; i++) {
        if (document.styleSheets[i].ownerNode === tag) {
          return document.styleSheets[i];
        }
      }
    }
  }, {
    key: "getSheet",
    value: function getSheet() {
      return this.getSheetForTag(this._tags[this._tags.length - 1]);
    }
  }, {
    key: "insertRule",
    value: function insertRule(rule, index) {
      invariant(isString(rule), '`insertRule` accepts only strings');

      if (!this._isBrowser) {
        if (typeof index !== 'number') {
          index = this._serverSheet.cssRules.length;
        }

        this._serverSheet.insertRule(rule, index);

        return this._rulesCount++;
      }

      if (this._optimizeForSpeed) {
        var sheet = this.getSheet();

        if (typeof index !== 'number') {
          index = sheet.cssRules.length;
        } // this weirdness for perf, and chrome's weird bug
        // https://stackoverflow.com/questions/20007992/chrome-suddenly-stopped-accepting-insertrule


        try {
          sheet.insertRule(rule, index);
        } catch (error) {
          if (!isProd) {
            console.warn("StyleSheet: illegal rule: \n\n".concat(rule, "\n\nSee https://stackoverflow.com/q/20007992 for more info"));
          }

          return -1;
        }
      } else {
        var insertionPoint = this._tags[index];

        this._tags.push(this.makeStyleTag(this._name, rule, insertionPoint));
      }

      return this._rulesCount++;
    }
  }, {
    key: "replaceRule",
    value: function replaceRule(index, rule) {
      if (this._optimizeForSpeed || !this._isBrowser) {
        var sheet = this._isBrowser ? this.getSheet() : this._serverSheet;

        if (!rule.trim()) {
          rule = this._deletedRulePlaceholder;
        }

        if (!sheet.cssRules[index]) {
          // @TBD Should we throw an error?
          return index;
        }

        sheet.deleteRule(index);

        try {
          sheet.insertRule(rule, index);
        } catch (error) {
          if (!isProd) {
            console.warn("StyleSheet: illegal rule: \n\n".concat(rule, "\n\nSee https://stackoverflow.com/q/20007992 for more info"));
          } // In order to preserve the indices we insert a deleteRulePlaceholder


          sheet.insertRule(this._deletedRulePlaceholder, index);
        }
      } else {
        var tag = this._tags[index];
        invariant(tag, "old rule at index `".concat(index, "` not found"));
        tag.textContent = rule;
      }

      return index;
    }
  }, {
    key: "deleteRule",
    value: function deleteRule(index) {
      if (!this._isBrowser) {
        this._serverSheet.deleteRule(index);

        return;
      }

      if (this._optimizeForSpeed) {
        this.replaceRule(index, '');
      } else {
        var tag = this._tags[index];
        invariant(tag, "rule at index `".concat(index, "` not found"));
        tag.parentNode.removeChild(tag);
        this._tags[index] = null;
      }
    }
  }, {
    key: "flush",
    value: function flush() {
      this._injected = false;
      this._rulesCount = 0;

      if (this._isBrowser) {
        this._tags.forEach(function (tag) {
          return tag && tag.parentNode.removeChild(tag);
        });

        this._tags = [];
      } else {
        // simpler on server
        this._serverSheet.cssRules = [];
      }
    }
  }, {
    key: "cssRules",
    value: function cssRules() {
      var _this2 = this;

      if (!this._isBrowser) {
        return this._serverSheet.cssRules;
      }

      return this._tags.reduce(function (rules, tag) {
        if (tag) {
          rules = rules.concat(_this2.getSheetForTag(tag).cssRules.map(function (rule) {
            return rule.cssText === _this2._deletedRulePlaceholder ? null : rule;
          }));
        } else {
          rules.push(null);
        }

        return rules;
      }, []);
    }
  }, {
    key: "makeStyleTag",
    value: function makeStyleTag(name, cssString, relativeToTag) {
      if (cssString) {
        invariant(isString(cssString), 'makeStyleTag acceps only strings as second parameter');
      }

      var tag = document.createElement('style');
      if (this._nonce) tag.setAttribute('nonce', this._nonce);
      tag.type = 'text/css';
      tag.setAttribute("data-".concat(name), '');

      if (cssString) {
        tag.appendChild(document.createTextNode(cssString));
      }

      var head = document.head || document.getElementsByTagName('head')[0];

      if (relativeToTag) {
        head.insertBefore(tag, relativeToTag);
      } else {
        head.appendChild(tag);
      }

      return tag;
    }
  }, {
    key: "length",
    get: function get() {
      return this._rulesCount;
    }
  }]);

  return StyleSheet;
}();

exports.default = StyleSheet;

function invariant(condition, message) {
  if (!condition) {
    throw new Error("StyleSheet: ".concat(message, "."));
  }
}

/***/ }),

/***/ "bzos":
/***/ (function(module, exports) {

module.exports = require("url");

/***/ }),

/***/ "cDcd":
/***/ (function(module, exports) {

module.exports = require("react");

/***/ }),

/***/ "cTJO":
/***/ (function(module, exports, __webpack_require__) {

"use strict";

/* global __NEXT_DATA__ */

var _interopRequireDefault = __webpack_require__("KI45");

var _stringify = _interopRequireDefault(__webpack_require__("9Jkg"));

var _classCallCheck2 = _interopRequireDefault(__webpack_require__("/HRN"));

var _createClass2 = _interopRequireDefault(__webpack_require__("WaGi"));

var _possibleConstructorReturn2 = _interopRequireDefault(__webpack_require__("ZDA2"));

var _getPrototypeOf2 = _interopRequireDefault(__webpack_require__("/+P4"));

var _inherits2 = _interopRequireDefault(__webpack_require__("N9n2"));

var __importStar = void 0 && (void 0).__importStar || function (mod) {
  if (mod && mod.__esModule) return mod;
  var result = {};
  if (mod != null) for (var k in mod) {
    if (Object.hasOwnProperty.call(mod, k)) result[k] = mod[k];
  }
  result["default"] = mod;
  return result;
};

var __importDefault = void 0 && (void 0).__importDefault || function (mod) {
  return mod && mod.__esModule ? mod : {
    "default": mod
  };
};

Object.defineProperty(exports, "__esModule", {
  value: true
});

var url_1 = __webpack_require__("bzos");

var react_1 = __importStar(__webpack_require__("cDcd"));

var prop_types_1 = __importDefault(__webpack_require__("rf6O"));

var router_1 = __importStar(__webpack_require__("4Q3z"));

var utils_1 = __webpack_require__("p8BD");

function isLocal(href) {
  var url = url_1.parse(href, false, true);
  var origin = url_1.parse(utils_1.getLocationOrigin(), false, true);
  return !url.host || url.protocol === origin.protocol && url.host === origin.host;
}

function memoizedFormatUrl(formatFunc) {
  var lastHref = null;
  var lastAs = null;
  var lastResult = null;
  return function (href, as) {
    if (href === lastHref && as === lastAs) {
      return lastResult;
    }

    var result = formatFunc(href, as);
    lastHref = href;
    lastAs = as;
    lastResult = result;
    return result;
  };
}

function formatUrl(url) {
  return url && typeof url === 'object' ? utils_1.formatWithValidation(url) : url;
}

var Link =
/*#__PURE__*/
function (_react_1$Component) {
  (0, _inherits2.default)(Link, _react_1$Component);

  function Link() {
    var _this;

    (0, _classCallCheck2.default)(this, Link);
    _this = (0, _possibleConstructorReturn2.default)(this, (0, _getPrototypeOf2.default)(Link).apply(this, arguments)); // The function is memoized so that no extra lifecycles are needed
    // as per https://reactjs.org/blog/2018/06/07/you-probably-dont-need-derived-state.html

    _this.formatUrls = memoizedFormatUrl(function (href, asHref) {
      return {
        href: formatUrl(href),
        as: formatUrl(asHref, true)
      };
    });

    _this.linkClicked = function (e) {
      var _e$currentTarget = e.currentTarget,
          nodeName = _e$currentTarget.nodeName,
          target = _e$currentTarget.target;

      if (nodeName === 'A' && (target && target !== '_self' || e.metaKey || e.ctrlKey || e.shiftKey || e.nativeEvent && e.nativeEvent.which === 2)) {
        // ignore click for new tab / new window behavior
        return;
      }

      var _this$formatUrls = _this.formatUrls(_this.props.href, _this.props.as),
          href = _this$formatUrls.href,
          as = _this$formatUrls.as;

      if (!isLocal(href)) {
        // ignore click if it's outside our scope
        return;
      }

      var pathname = window.location.pathname;
      href = url_1.resolve(pathname, href);
      as = as ? url_1.resolve(pathname, as) : href;
      e.preventDefault(); //  avoid scroll for urls with anchor refs

      var scroll = _this.props.scroll;

      if (scroll == null) {
        scroll = as.indexOf('#') < 0;
      } // replace state instead of push if prop is present


      router_1.default[_this.props.replace ? 'replace' : 'push'](href, as, {
        shallow: _this.props.shallow
      }).then(function (success) {
        if (!success) return;

        if (scroll) {
          window.scrollTo(0, 0);
          document.body.focus();
        }
      }).catch(function (err) {
        if (_this.props.onError) _this.props.onError(err);
      });
    };

    return _this;
  }

  (0, _createClass2.default)(Link, [{
    key: "componentDidMount",
    value: function componentDidMount() {
      this.prefetch();
    }
  }, {
    key: "componentDidUpdate",
    value: function componentDidUpdate(prevProps) {
      if ((0, _stringify.default)(this.props.href) !== (0, _stringify.default)(prevProps.href)) {
        this.prefetch();
      }
    }
  }, {
    key: "prefetch",
    value: function prefetch() {
      if (!this.props.prefetch) return;
      if (typeof window === 'undefined') return; // Prefetch the JSON page if asked (only in the client)

      var pathname = window.location.pathname;

      var _this$formatUrls2 = this.formatUrls(this.props.href, this.props.as),
          parsedHref = _this$formatUrls2.href;

      var href = url_1.resolve(pathname, parsedHref);
      router_1.default.prefetch(href);
    }
  }, {
    key: "render",
    value: function render() {
      var _this2 = this;

      var children = this.props.children;

      var _this$formatUrls3 = this.formatUrls(this.props.href, this.props.as),
          href = _this$formatUrls3.href,
          as = _this$formatUrls3.as; // Deprecated. Warning shown by propType check. If the childen provided is a string (<Link>example</Link>) we wrap it in an <a> tag


      if (typeof children === 'string') {
        children = react_1.default.createElement("a", null, children);
      } // This will return the first child, if multiple are provided it will throw an error


      var child = react_1.Children.only(children);
      var props = {
        onClick: function onClick(e) {
          if (child.props && typeof child.props.onClick === 'function') {
            child.props.onClick(e);
          }

          if (!e.defaultPrevented) {
            _this2.linkClicked(e);
          }
        }
      }; // If child is an <a> tag and doesn't have a href attribute, or if the 'passHref' property is
      // defined, we specify the current 'href', so that repetition is not needed by the user

      if (this.props.passHref || child.type === 'a' && !('href' in child.props)) {
        props.href = as || href;
      } // Add the ending slash to the paths. So, we can serve the
      // "<page>/index.html" directly.


      if (true) {
        if (props.href && typeof __NEXT_DATA__ !== 'undefined' && __NEXT_DATA__.nextExport) {
          props.href = router_1.Router._rewriteUrlForNextExport(props.href);
        }
      }

      return react_1.default.cloneElement(child, props);
    }
  }]);
  return Link;
}(react_1.Component);

if (false) { var exact, warn; }

exports.default = Link;

/***/ }),

/***/ "dhhW":
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return _typeof; });
/* harmony import */ var _core_js_symbol_iterator__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__("XVgq");
/* harmony import */ var _core_js_symbol_iterator__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_core_js_symbol_iterator__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _core_js_symbol__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__("Z7t5");
/* harmony import */ var _core_js_symbol__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_core_js_symbol__WEBPACK_IMPORTED_MODULE_1__);



function _typeof2(obj) { if (typeof _core_js_symbol__WEBPACK_IMPORTED_MODULE_1___default.a === "function" && typeof _core_js_symbol_iterator__WEBPACK_IMPORTED_MODULE_0___default.a === "symbol") { _typeof2 = function _typeof2(obj) { return typeof obj; }; } else { _typeof2 = function _typeof2(obj) { return obj && typeof _core_js_symbol__WEBPACK_IMPORTED_MODULE_1___default.a === "function" && obj.constructor === _core_js_symbol__WEBPACK_IMPORTED_MODULE_1___default.a && obj !== _core_js_symbol__WEBPACK_IMPORTED_MODULE_1___default.a.prototype ? "symbol" : typeof obj; }; } return _typeof2(obj); }

function _typeof(obj) {
  if (typeof _core_js_symbol__WEBPACK_IMPORTED_MODULE_1___default.a === "function" && _typeof2(_core_js_symbol_iterator__WEBPACK_IMPORTED_MODULE_0___default.a) === "symbol") {
    _typeof = function _typeof(obj) {
      return _typeof2(obj);
    };
  } else {
    _typeof = function _typeof(obj) {
      return obj && typeof _core_js_symbol__WEBPACK_IMPORTED_MODULE_1___default.a === "function" && obj.constructor === _core_js_symbol__WEBPACK_IMPORTED_MODULE_1___default.a && obj !== _core_js_symbol__WEBPACK_IMPORTED_MODULE_1___default.a.prototype ? "symbol" : _typeof2(obj);
    };
  }

  return _typeof(obj);
}

/***/ }),

/***/ "eVuF":
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__("aC71");

/***/ }),

/***/ "fozc":
/***/ (function(module, exports) {

module.exports = require("core-js/library/fn/json/stringify");

/***/ }),

/***/ "gHn/":
/***/ (function(module, exports) {

module.exports = require("core-js/library/fn/symbol/iterator");

/***/ }),

/***/ "h74D":
/***/ (function(module, exports) {

module.exports = require("react-redux");

/***/ }),

/***/ "hfKm":
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__("TUA0");

/***/ }),

/***/ "iZP3":
/***/ (function(module, exports, __webpack_require__) {

var _Symbol$iterator = __webpack_require__("XVgq");

var _Symbol = __webpack_require__("Z7t5");

function _typeof2(obj) { if (typeof _Symbol === "function" && typeof _Symbol$iterator === "symbol") { _typeof2 = function _typeof2(obj) { return typeof obj; }; } else { _typeof2 = function _typeof2(obj) { return obj && typeof _Symbol === "function" && obj.constructor === _Symbol && obj !== _Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof2(obj); }

function _typeof(obj) {
  if (typeof _Symbol === "function" && _typeof2(_Symbol$iterator) === "symbol") {
    module.exports = _typeof = function _typeof(obj) {
      return _typeof2(obj);
    };
  } else {
    module.exports = _typeof = function _typeof(obj) {
      return obj && typeof _Symbol === "function" && obj.constructor === _Symbol && obj !== _Symbol.prototype ? "symbol" : _typeof2(obj);
    };
  }

  return _typeof(obj);
}

module.exports = _typeof;

/***/ }),

/***/ "ltjX":
/***/ (function(module, exports) {

module.exports = require("core-js/library/fn/object/define-properties");

/***/ }),

/***/ "o5io":
/***/ (function(module, exports) {

module.exports = require("core-js/library/fn/object/create");

/***/ }),

/***/ "p1tF":
/***/ (function(module, exports) {

module.exports = require("react-intersection-observer");

/***/ }),

/***/ "p8BD":
/***/ (function(module, exports) {

module.exports = require("next-server/dist/lib/utils");

/***/ }),

/***/ "pbKT":
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__("aAV7");

/***/ }),

/***/ "rf6O":
/***/ (function(module, exports) {

module.exports = require("prop-types");

/***/ }),

/***/ "rt45":
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return _taggedTemplateLiteral; });
/* harmony import */ var _core_js_object_define_properties__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__("2Eek");
/* harmony import */ var _core_js_object_define_properties__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_core_js_object_define_properties__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _core_js_object_freeze__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__("FbiP");
/* harmony import */ var _core_js_object_freeze__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_core_js_object_freeze__WEBPACK_IMPORTED_MODULE_1__);


function _taggedTemplateLiteral(strings, raw) {
  if (!raw) {
    raw = strings.slice(0);
  }

  return _core_js_object_freeze__WEBPACK_IMPORTED_MODULE_1___default()(_core_js_object_define_properties__WEBPACK_IMPORTED_MODULE_0___default()(strings, {
    raw: {
      value: _core_js_object_freeze__WEBPACK_IMPORTED_MODULE_1___default()(raw)
    }
  }));
}

/***/ }),

/***/ "sLSF":
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return _createClass; });
/* harmony import */ var _core_js_object_define_property__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__("hfKm");
/* harmony import */ var _core_js_object_define_property__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_core_js_object_define_property__WEBPACK_IMPORTED_MODULE_0__);


function _defineProperties(target, props) {
  for (var i = 0; i < props.length; i++) {
    var descriptor = props[i];
    descriptor.enumerable = descriptor.enumerable || false;
    descriptor.configurable = true;
    if ("value" in descriptor) descriptor.writable = true;

    _core_js_object_define_property__WEBPACK_IMPORTED_MODULE_0___default()(target, descriptor.key, descriptor);
  }
}

function _createClass(Constructor, protoProps, staticProps) {
  if (protoProps) _defineProperties(Constructor.prototype, protoProps);
  if (staticProps) _defineProperties(Constructor, staticProps);
  return Constructor;
}

/***/ }),

/***/ "vNl1":
/***/ (function(module, exports) {

module.exports = require("prismic-javascript");

/***/ }),

/***/ "vYYK":
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return _defineProperty; });
/* harmony import */ var _core_js_object_define_property__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__("hfKm");
/* harmony import */ var _core_js_object_define_property__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_core_js_object_define_property__WEBPACK_IMPORTED_MODULE_0__);

function _defineProperty(obj, key, value) {
  if (key in obj) {
    _core_js_object_define_property__WEBPACK_IMPORTED_MODULE_0___default()(obj, key, {
      value: value,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    obj[key] = value;
  }

  return obj;
}

/***/ }),

/***/ "vjea":
/***/ (function(module, exports, __webpack_require__) {

var _Object$setPrototypeOf = __webpack_require__("TRZx");

function _setPrototypeOf(o, p) {
  module.exports = _setPrototypeOf = _Object$setPrototypeOf || function _setPrototypeOf(o, p) {
    o.__proto__ = p;
    return o;
  };

  return _setPrototypeOf(o, p);
}

module.exports = _setPrototypeOf;

/***/ }),

/***/ "vqFK":
/***/ (function(module, exports) {

module.exports = require("core-js/library/fn/symbol");

/***/ }),

/***/ "xTtK":
/***/ (function(module, exports) {

module.exports = require("react-google-tag-manager");

/***/ }),

/***/ "xnum":
/***/ (function(module, exports) {

module.exports = require("next/head");

/***/ })

/******/ });