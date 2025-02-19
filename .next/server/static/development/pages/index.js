module.exports =
/******/ (function(modules) { // webpackBootstrap
/******/ 	// The module cache
/******/ 	var installedModules = require('../../../ssr-module-cache.js');
/******/
/******/ 	// object to store loaded chunks
/******/ 	// "0" means "already loaded"
/******/ 	var installedChunks = {
/******/ 		"static/development/pages/index.js": 0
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
/******/ 	return __webpack_require__(__webpack_require__.s = 3);
/******/ })
/************************************************************************/
/******/ ({

/***/ "./components/BottomTextSlider/Dots.js":
/*!*********************************************!*\
  !*** ./components/BottomTextSlider/Dots.js ***!
  \*********************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/core-js/reflect/construct */ "./node_modules/@babel/runtime-corejs2/core-js/reflect/construct.js");
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral */ "./node_modules/@babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/classCallCheck */ "./node_modules/@babel/runtime-corejs2/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/createClass */ "./node_modules/@babel/runtime-corejs2/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/possibleConstructorReturn */ "./node_modules/@babel/runtime-corejs2/helpers/esm/possibleConstructorReturn.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/getPrototypeOf */ "./node_modules/@babel/runtime-corejs2/helpers/esm/getPrototypeOf.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/inherits */ "./node_modules/@babel/runtime-corejs2/helpers/esm/inherits.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! styled-components */ "styled-components");
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(styled_components__WEBPACK_IMPORTED_MODULE_8__);







var _templateObject, _templateObject2, _templateObject3, _templateObject4, _templateObject5;
function _callSuper(t, o, e) { return o = Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(o), Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__["default"])(t, _isNativeReflectConstruct() ? _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(o, e || [], Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(t).constructor) : o.apply(t, e)); }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }


var ImageDots = /*#__PURE__*/function (_Component) {
  function ImageDots(props) {
    var _this;
    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__["default"])(this, ImageDots);
    _this = _callSuper(this, ImageDots, [props]);
    _this.state = {};
    return _this;
  }
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__["default"])(ImageDots, _Component);
  return Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__["default"])(ImageDots, [{
    key: "render",
    value: function render() {
      var _this2 = this;
      var Positions = this.props.elements.map(function (el, index) {
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(Position, {
          length: _this2.props.length,
          color: _this2.props.currentIndex == index ? 'white' : 'grey'
        });
      });
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("div", {
        className: "bottom-text-dots-container"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(TextNextDot, {
        onClick: this.props.goToNext
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("img", {
        src: "/static/images/HomePage/Section5/icon_white_rightarrow.svg",
        alt: "right arrow"
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(TextPreviousDot, {
        onClick: this.props.goToPrevious
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("img", {
        src: "/static/images/HomePage/Section5/icon_white_leftarrow.svg",
        alt: "left arrow"
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(SlidePositionContainer, null, Positions));
    }
  }]);
}(react__WEBPACK_IMPORTED_MODULE_7__["Component"]);
/* harmony default export */ __webpack_exports__["default"] = (ImageDots);
var TextDotsContainer = styled_components__WEBPACK_IMPORTED_MODULE_8___default.a.div(_templateObject || (_templateObject = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["                       \n"])));
var TextNextDot = styled_components__WEBPACK_IMPORTED_MODULE_8___default.a.div(_templateObject2 || (_templateObject2 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\n  position: absolute;\n  bottom: 50%;\n  right: 4.5%;\n  cursor: pointer;\n  stroke: black;\n  @media (max-width: 768px){\n  bottom: 600px;\n  right: 5%;\n}\n"])));
var TextPreviousDot = styled_components__WEBPACK_IMPORTED_MODULE_8___default.a.div(_templateObject3 || (_templateObject3 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\n  position: absolute;\n  bottom: 50%;\n  left: 4.5%;\n  stroke: red;\n  cursor: pointer;\n  @media (max-width: 768px){\n  bottom: 600px;\n  left: 5%;\n}\n  "])));
var SlidePositionContainer = styled_components__WEBPACK_IMPORTED_MODULE_8___default.a.div(_templateObject4 || (_templateObject4 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nposition: absolute;\nbottom: 25%;\nwidth: 70%;\nmargin-left: auto;\nmargin-right: auto;\nleft: 0;\nright: 0;\ndisplay: flex;\njustify-content: space-between;\n@media (max-width: 768px){\nwidth: 90%;\nbottom: 470px;\n}\n/* @media (max-width: 414px){\nbottom: 52%;\n}\n@media (max-width: 375px){\nbottom: 53%;\n}\n@media (max-width: 360px){\nbottom: 54%;\n}\n@media (max-width: 325px){\nbottom: 58%;\n} */\n"])));
var Position = styled_components__WEBPACK_IMPORTED_MODULE_8___default.a.div(_templateObject5 || (_templateObject5 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nwidth: ", " ;\nheight: 2px;\nbackground-color: ", ";\n@media (max-width: 768px){\n  width: ", " ;\n}\n"])), function (props) {
  return "calc(100% / (".concat(props.length, " + 1))");
}, function (props) {
  return props.color;
}, function (props) {
  return "calc(90% / (".concat(props.length, " + 1))");
});

/***/ }),

/***/ "./components/BottomTextSlider/Slide.js":
/*!**********************************************!*\
  !*** ./components/BottomTextSlider/Slide.js ***!
  \**********************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/core-js/reflect/construct */ "./node_modules/@babel/runtime-corejs2/core-js/reflect/construct.js");
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral */ "./node_modules/@babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/classCallCheck */ "./node_modules/@babel/runtime-corejs2/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/createClass */ "./node_modules/@babel/runtime-corejs2/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/possibleConstructorReturn */ "./node_modules/@babel/runtime-corejs2/helpers/esm/possibleConstructorReturn.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/getPrototypeOf */ "./node_modules/@babel/runtime-corejs2/helpers/esm/getPrototypeOf.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/inherits */ "./node_modules/@babel/runtime-corejs2/helpers/esm/inherits.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! styled-components */ "styled-components");
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(styled_components__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! next/link */ "./node_modules/next/link.js");
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(next_link__WEBPACK_IMPORTED_MODULE_9__);







var _templateObject, _templateObject2, _templateObject3, _templateObject4;
function _callSuper(t, o, e) { return o = Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(o), Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__["default"])(t, _isNativeReflectConstruct() ? _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(o, e || [], Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(t).constructor) : o.apply(t, e)); }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }



var ImageSlide = /*#__PURE__*/function (_Component) {
  function ImageSlide(props) {
    var _this;
    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__["default"])(this, ImageSlide);
    _this = _callSuper(this, ImageSlide, [props]);
    _this.state = {
      displayMobile: false
    };
    return _this;
  }
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__["default"])(ImageSlide, _Component);
  return Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__["default"])(ImageSlide, [{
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
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_7___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("div", {
        className: "bottom-text-slide"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("img", {
        style: {
          display: 'block',
          width: '100%',
          height: '100%'
        },
        src: this.state.displayMobile ? this.props.content.image_mobile : this.props.content.image,
        alt: this.props.content.image_alt
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(SlideOverlay, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(Title, null, this.props.content.title), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(Paragraph, null, this.props.content.description), this.props.content.button && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_9___default.a, {
        href: this.props.content.button_href
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("a", {
        style: {
          marginTop: "30px"
        },
        className: "btn"
      }, this.props.content.button)))));
    }
  }]);
}(react__WEBPACK_IMPORTED_MODULE_7__["Component"]);
/* harmony default export */ __webpack_exports__["default"] = (ImageSlide);
var SlideOverlay = styled_components__WEBPACK_IMPORTED_MODULE_8___default.a.div(_templateObject || (_templateObject = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nwidth: 60%;\nmargin: auto 15%;\npadding: 5%;\nposition: absolute;\nleft: 0;\nright: 0;\nbottom: -20%;\ndisplay: flex;\nflex-direction: column;\nalign-items: center;\nbackground-color: white;\n@media (max-width: 768px){\nposition: relative;\nwidth: 90%;\nmargin: 5%;\npadding: 0;\npadding-bottom: 10%;\nmargin-top: -10%;\nheight: 400px;\n}\n"])));
var Title = styled_components__WEBPACK_IMPORTED_MODULE_8___default.a.h2(_templateObject2 || (_templateObject2 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nmargin: 0;\nfont-family: GTSectraDisplayTrial-Super;\nfont-size: 43px;\nfont-weight: normal;\nfont-style: normal;\nfont-stretch: normal;\nline-height: 1.33;\nletter-spacing: normal;\ntext-align: center;\ncolor: var(--mango);\n@media (max-width: 768px){\nwidth: 100%;\npadding: 0;\nwhite-space: pre-wrap;\nmargin-top: 30px;\n}\n"])));
var Paragraph = styled_components__WEBPACK_IMPORTED_MODULE_8___default.a.p(_templateObject3 || (_templateObject3 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nwidth: 50%;\nfont-family: Averta;\nfont-size: 17px;\nfont-weight: normal;\nfont-style: normal;\nfont-stretch: normal;\nline-height: 1.29;\nletter-spacing: normal;\ntext-align: center;\ncolor: var(--dark-grey);\nwhite-space: pre-wrap;\n@media (max-width: 768px){\nwidth: 90%;\nmargin: 5%;\npadding: 0;\n}\n"])));
var DecorationImage = styled_components__WEBPACK_IMPORTED_MODULE_8___default.a.img(_templateObject4 || (_templateObject4 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nposition: absolute;\nbottom: -23px;\n"])));

/***/ }),

/***/ "./components/BottomTextSlider/Slider.js":
/*!***********************************************!*\
  !*** ./components/BottomTextSlider/Slider.js ***!
  \***********************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return Slider; });
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/core-js/reflect/construct */ "./node_modules/@babel/runtime-corejs2/core-js/reflect/construct.js");
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral */ "./node_modules/@babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/classCallCheck */ "./node_modules/@babel/runtime-corejs2/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/createClass */ "./node_modules/@babel/runtime-corejs2/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/possibleConstructorReturn */ "./node_modules/@babel/runtime-corejs2/helpers/esm/possibleConstructorReturn.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/getPrototypeOf */ "./node_modules/@babel/runtime-corejs2/helpers/esm/getPrototypeOf.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/inherits */ "./node_modules/@babel/runtime-corejs2/helpers/esm/inherits.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/defineProperty */ "./node_modules/@babel/runtime-corejs2/helpers/esm/defineProperty.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var _Slide__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./Slide */ "./components/BottomTextSlider/Slide.js");
/* harmony import */ var _Dots__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./Dots */ "./components/BottomTextSlider/Dots.js");
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! styled-components */ "styled-components");
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_11___default = /*#__PURE__*/__webpack_require__.n(styled_components__WEBPACK_IMPORTED_MODULE_11__);








var _templateObject, _templateObject2;
function _callSuper(t, o, e) { return o = Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(o), Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__["default"])(t, _isNativeReflectConstruct() ? _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(o, e || [], Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(t).constructor) : o.apply(t, e)); }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }




var Slider = /*#__PURE__*/function (_Component) {
  function Slider(props) {
    var _this;
    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__["default"])(this, Slider);
    _this = _callSuper(this, Slider, [props]);
    Object(_babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_7__["default"])(_this, "goToPrevious", function () {
      if (_this.state.currentIndex === 0) return;
      _this.setState(function (prevState) {
        return {
          currentIndex: prevState.currentIndex - 1,
          translateValue: prevState.translateValue + _this.slideWidth()
        };
      });
    });
    Object(_babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_7__["default"])(_this, "goToNext", function () {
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
    Object(_babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_7__["default"])(_this, "slideWidth", function () {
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
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__["default"])(Slider, _Component);
  return Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__["default"])(Slider, [{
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
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(TextSlider, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(TextSliderWrapper, {
        style: {
          transform: "translateX(".concat(this.state.translateValue, "px)"),
          transition: 'transform ease-out 0.4s'
        }
      }, this.state.content.map(function (oneContent, i) {
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(_Slide__WEBPACK_IMPORTED_MODULE_9__["default"], {
          key: i,
          content: oneContent,
          displayMobile: _this2.state.displayMobile
        });
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement("div", {
        className: "text-dots-container"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(_Dots__WEBPACK_IMPORTED_MODULE_10__["default"], {
        goToNext: this.goToNext,
        goToPrevious: this.goToPrevious,
        currentIndex: this.state.currentIndex,
        elements: this.state.content,
        length: this.state.content.length
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement("style", null, "            \n            .bottom-text-slide {\n              position: relative;\n              display: inline-block;\n              width: 100vw;\n              position: relative;\n              margin-bottom: -5px;\n            }\n            \n            @media (max-width: 768px){\n              .bottom-text-slider{\n                background-color: #f2f2ed;\n              }\n            }\n          "));
    }
  }]);
}(react__WEBPACK_IMPORTED_MODULE_8__["Component"]);

var TextSlider = styled_components__WEBPACK_IMPORTED_MODULE_11___default.a.div(_templateObject || (_templateObject = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\n  position: relative;\n  width: 100%;\n  white-space: nowrap;\n  display: flex;\n  flex-direction: column;\n  justify-content: flex-start;\n  z-index: 2;\n  @media (max-width: 768px){\n  background-color: #f2f2ed;\n  }\n"])));
var TextSliderWrapper = styled_components__WEBPACK_IMPORTED_MODULE_11___default.a.div(_templateObject2 || (_templateObject2 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\n  position: relative;\n  height: 100%;\n  width: 100%;\n  @media (max-width: 768px){\n    background-color: #f2f2ed;\n  }\n"])));

/***/ }),

/***/ "./components/Desktop-navigation.js":
/*!******************************************!*\
  !*** ./components/Desktop-navigation.js ***!
  \******************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/core-js/reflect/construct */ "./node_modules/@babel/runtime-corejs2/core-js/reflect/construct.js");
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral */ "./node_modules/@babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/classCallCheck */ "./node_modules/@babel/runtime-corejs2/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/createClass */ "./node_modules/@babel/runtime-corejs2/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/possibleConstructorReturn */ "./node_modules/@babel/runtime-corejs2/helpers/esm/possibleConstructorReturn.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/getPrototypeOf */ "./node_modules/@babel/runtime-corejs2/helpers/esm/getPrototypeOf.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/inherits */ "./node_modules/@babel/runtime-corejs2/helpers/esm/inherits.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/defineProperty */ "./node_modules/@babel/runtime-corejs2/helpers/esm/defineProperty.js");
/* harmony import */ var styled_jsx_style__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! styled-jsx/style */ "./node_modules/styled-jsx/style.js");
/* harmony import */ var styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(styled_jsx_style__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_9__);
/* harmony import */ var react_pose__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! react-pose */ "react-pose");
/* harmony import */ var react_pose__WEBPACK_IMPORTED_MODULE_10___default = /*#__PURE__*/__webpack_require__.n(react_pose__WEBPACK_IMPORTED_MODULE_10__);
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! next/link */ "./node_modules/next/link.js");
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_11___default = /*#__PURE__*/__webpack_require__.n(next_link__WEBPACK_IMPORTED_MODULE_11__);
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! styled-components */ "styled-components");
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_12___default = /*#__PURE__*/__webpack_require__.n(styled_components__WEBPACK_IMPORTED_MODULE_12__);








var _templateObject, _templateObject2, _templateObject3, _templateObject4, _templateObject5;

function _callSuper(t, o, e) { return o = Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(o), Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__["default"])(t, _isNativeReflectConstruct() ? _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(o, e || [], Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(t).constructor) : o.apply(t, e)); }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }




var Navbar = react_pose__WEBPACK_IMPORTED_MODULE_10___default.a.nav({
  open: {
    delayChildren: 1000,
    staggerChildren: 100
  },
  closed: {
    delay: 300
  }
});
var Item = react_pose__WEBPACK_IMPORTED_MODULE_10___default.a.li({
  open: {
    opacity: 1
  },
  closed: {
    opacity: 0
  }
});
var Navigation = /*#__PURE__*/function (_Component) {
  function Navigation(props) {
    var _this;
    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__["default"])(this, Navigation);
    _this = _callSuper(this, Navigation, [props]);
    Object(_babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_7__["default"])(_this, "animate", function () {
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
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__["default"])(Navigation, _Component);
  return Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__["default"])(Navigation, [{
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
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_9___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(MyNav, {
        pose: isOpen ? 'open' : 'closed'
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(HalfNav, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(OneLink, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_11___default.a, {
        prefetch: true,
        href: "/marques"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(OneLinkA, null, "Marques"))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(OneLink, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("div", {
        className: "jsx-3481854792" + " " + "one-dropdown-link"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_11___default.a, {
        href: "/lunettes"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(OneLinkA, {
        id: "openLunettes",
        onMouseEnter: this.openSelectedDropdown,
        className: "one-link"
      }, "Lunettes")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("div", {
        id: "openLunettes",
        onMouseLeave: this.closeSelectedDropdown,
        className: "jsx-3481854792" + " " + ((this.state.openDropdown === "openLunettes" ? "active-dropdown-link-container" : "dropdown-link-container") || "")
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("div", {
        className: "jsx-3481854792" + " " + "triangle"
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_11___default.a, {
        prefetch: true,
        href: "/lunettes-genre?type=Femme"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(OneLinkA, null, "Femmes")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_11___default.a, {
        prefetch: true,
        href: "/lunettes-genre?type=Homme"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(OneLinkA, null, "Hommes")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_11___default.a, {
        prefetch: true,
        href: "/lunettes-genre?type=Enfant"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(OneLinkA, null, "Enfants"))))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(OneLink, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_11___default.a, {
        prefetch: true,
        href: "/verres"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(OneLinkA, null, "Verres"))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(OneLink, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_11___default.a, {
        prefetch: true,
        href: "/maison"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(OneLinkA, null, "La maison")))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_11___default.a, {
        prefetch: true,
        href: "/"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("a", {
        className: "jsx-3481854792" + " " + "logo-home"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("img", {
        src: "/static/images/Navbar_icon_logo.svg",
        alt: "La Rochelle Optique logo",
        className: "jsx-3481854792"
      }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(HalfNavRight, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(OneLink, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_11___default.a, {
        prefetch: true,
        href: "/equipe"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(OneLinkA, null, "L'\xE9quipe"))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(OneLink, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_11___default.a, {
        prefetch: true,
        href: "/services"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(OneLinkA, null, "Services"))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(OneLink, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_11___default.a, {
        prefetch: true,
        href: "/blog"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(OneLinkA, null, "Blog"))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(OneLink, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("div", {
        className: "jsx-3481854792" + " " + "one-dropdown-link"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_11___default.a, {
        href: "/nous-rejoindre"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(OneLinkA, {
        id: "openApropos",
        onMouseEnter: this.openSelectedDropdown,
        className: "one-link"
      }, "\xC0 propos")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("div", {
        id: "openApropos",
        onMouseLeave: this.closeSelectedDropdown,
        className: "jsx-3481854792" + " " + ((this.state.openDropdown === "openApropos" ? "active-dropdown-link-container" : "dropdown-link-container") || "")
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("div", {
        className: "jsx-3481854792" + " " + "triangle"
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_11___default.a, {
        prefetch: true,
        href: "/nous-rejoindre"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(OneLinkA, null, "Recrutement")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_11___default.a, {
        prefetch: true,
        href: "/contact"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(OneLinkA, null, "Nous contacter"))))))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a, {
        id: "3481854792"
      }, ".active-dropdown-link-container{position:absolute;width:250px;top:35px;left:-108px;padding:19%;display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-flex-direction:column;-ms-flex-direction:column;flex-direction:column;-webkit-align-items:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;background-color:#f2f2ed;z-index:2;}.active-dropdown-link-container a{margin:5%;}.triangle{position:absolute;top:-15px;width:0;height:0;border-left:15px solid transparent;border-right:15px solid transparent;border-bottom:15px solid #f2f2ed;}.dropdown-link-container{display:none;}.one-dropdown-link{cursor:pointer;position:relative;text-align:center;-webkit-text-decoration:none;text-decoration:none;font-size:17px;font-weight:normal;font-style:normal;font-stretch:normal;line-height:normal;-webkit-letter-spacing:normal;-moz-letter-spacing:normal;-ms-letter-spacing:normal;letter-spacing:normal;text-align:center;color:rgba(36,41,48,0.6);}.one-dropdown-link a{-webkit-text-decoration:none;text-decoration:none;}.active-dropdown-link-container .one-link{margin:5%;}@media (max-width:768px){.summary-container{display:none;}}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9ob21lL3phbWFtYS9jb2RlLzAxLVByb2plY3RzLzAxLU5leHRKc1dlYnNpdGVzL2xhLXJvY2hlbGxlLW9wdGlxdWUvY29tcG9uZW50cy9EZXNrdG9wLW5hdmlnYXRpb24uanMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBMEdXLEFBS2lDLEFBYVYsQUFJVSxBQVVMLEFBSUUsQUFnQkksQUFLVCxBQUtHLFVBM0NqQixBQXVDQSxHQXpCQSxBQThCRSxFQTFCb0IsR0EvQk4sQUFpQkYsVUFDRixFQWpCQyxHQStCUyxHQWJULEdBakJHLE1Ba0J1QixLQTJCdkMsQ0E1Q2dCLEFBOEJTLFlBN0JSLGlCQWlCdUIscUJBY3JCLGVBYmtCLEFBY2QsbUJBQ0QsRUFoQ0ksWUFrQjFCLElBZXdCLG9CQUNELG1CQUNHLHVCQWxDSCxrRkFtQ0QsV0FsQ08sT0FtQ0csa0JBbENsQixPQW1DZCxHQWxDQSIsImZpbGUiOiIvaG9tZS96YW1hbWEvY29kZS8wMS1Qcm9qZWN0cy8wMS1OZXh0SnNXZWJzaXRlcy9sYS1yb2NoZWxsZS1vcHRpcXVlL2NvbXBvbmVudHMvRGVza3RvcC1uYXZpZ2F0aW9uLmpzIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IFJlYWN0LCB7IENvbXBvbmVudCB9IGZyb20gJ3JlYWN0JztcbmltcG9ydCBwb3NlZCBmcm9tICdyZWFjdC1wb3NlJztcbmltcG9ydCBMaW5rIGZyb20gXCJuZXh0L2xpbmtcIjtcbmltcG9ydCBzdHlsZWQgZnJvbSBcInN0eWxlZC1jb21wb25lbnRzXCJcblxuY29uc3QgTmF2YmFyID0gcG9zZWQubmF2KHtcbiAgb3Blbjoge1xuICAgIGRlbGF5Q2hpbGRyZW46IDEwMDAsXG4gICAgc3RhZ2dlckNoaWxkcmVuOiAxMDAsXG4gIH0sXG4gIGNsb3NlZDogeyBkZWxheTogMzAwIH1cbn0pO1xuY29uc3QgSXRlbSA9IHBvc2VkLmxpKHtcbiAgb3BlbjogeyBvcGFjaXR5OiAxIH0sXG4gIGNsb3NlZDogeyBvcGFjaXR5OiAwIH1cbn0pO1xuXG5jbGFzcyBOYXZpZ2F0aW9uIGV4dGVuZHMgQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocHJvcHMpIHtcbiAgICBzdXBlcihwcm9wcyk7XG4gICAgdGhpcy5zdGF0ZSA9IHtcbiAgICAgIG9wZW5Ecm9wZG93bjogXCJcIixcbiAgICB9O1xuICAgIHRoaXMub3BlblNlbGVjdGVkRHJvcGRvd24gPSB0aGlzLm9wZW5TZWxlY3RlZERyb3Bkb3duLmJpbmQodGhpcyk7XG4gICAgdGhpcy5jbG9zZVNlbGVjdGVkRHJvcGRvd24gPSB0aGlzLmNsb3NlU2VsZWN0ZWREcm9wZG93bi5iaW5kKHRoaXMpO1xuICB9XG5cbiAgY29tcG9uZW50RGlkTW91bnQoKSB7XG4gICAgc2V0VGltZW91dCh0aGlzLmFuaW1hdGUsIDEwMCk7XG4gIH1cblxuICBhbmltYXRlID0gKCkgPT4gdGhpcy5zZXRTdGF0ZSh7IGlzT3BlbjogIXRoaXMuc3RhdGUuaXNPcGVuIH0pO1xuXG4gIGNsb3NlU2VsZWN0ZWREcm9wZG93bigpIHtcbiAgICB0aGlzLnNldFN0YXRlKHsgb3BlbkRyb3Bkb3duOiBcIlwiIH0pO1xuICB9XG5cbiAgb3BlblNlbGVjdGVkRHJvcGRvd24oZSkge1xuICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICBjb25zdCBvcGVuRHJvcGRvd24gPSBlLnRhcmdldC5pZDtcbiAgICB0aGlzLnNldFN0YXRlKHsgb3BlbkRyb3Bkb3duIH0pO1xuICB9XG5cbiAgcmVuZGVyKCkge1xuICAgIGNvbnN0IHsgaXNPcGVuIH0gPSB0aGlzLnN0YXRlO1xuXG4gICAgcmV0dXJuIChcbiAgICAgIDxSZWFjdC5GcmFnbWVudD5cbiAgICAgICAgPE15TmF2IHBvc2U9e2lzT3BlbiA/ICdvcGVuJyA6ICdjbG9zZWQnfT5cbiAgICAgICAgICA8SGFsZk5hdj5cbiAgICAgICAgICAgIDxPbmVMaW5rPlxuICAgICAgICAgICAgICA8TGluayBwcmVmZXRjaCBocmVmPVwiL21hcnF1ZXNcIj48T25lTGlua0E+TWFycXVlczwvT25lTGlua0E+PC9MaW5rPlxuICAgICAgICAgICAgPC9PbmVMaW5rPlxuICAgICAgICAgICAgPE9uZUxpbms+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwib25lLWRyb3Bkb3duLWxpbmtcIj5cbiAgICAgICAgICAgICAgICA8TGluayBocmVmPVwiL2x1bmV0dGVzXCI+PE9uZUxpbmtBIGlkPVwib3Blbkx1bmV0dGVzXCIgb25Nb3VzZUVudGVyPXt0aGlzLm9wZW5TZWxlY3RlZERyb3Bkb3dufSBjbGFzc05hbWU9XCJvbmUtbGlua1wiID5MdW5ldHRlczwvT25lTGlua0E+PC9MaW5rPlxuICAgICAgICAgICAgICAgIDxkaXYgaWQ9XCJvcGVuTHVuZXR0ZXNcIiBjbGFzc05hbWU9e3RoaXMuc3RhdGUub3BlbkRyb3Bkb3duID09PSBcIm9wZW5MdW5ldHRlc1wiID8gXCJhY3RpdmUtZHJvcGRvd24tbGluay1jb250YWluZXJcIiA6IFwiZHJvcGRvd24tbGluay1jb250YWluZXJcIn0gb25Nb3VzZUxlYXZlPXt0aGlzLmNsb3NlU2VsZWN0ZWREcm9wZG93bn0gPlxuICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJ0cmlhbmdsZVwiID48L2Rpdj5cbiAgICAgICAgICAgICAgICAgIDxMaW5rIHByZWZldGNoIGhyZWY9XCIvbHVuZXR0ZXMtZ2VucmU/dHlwZT1GZW1tZVwiPjxPbmVMaW5rQT5GZW1tZXM8L09uZUxpbmtBPjwvTGluaz5cbiAgICAgICAgICAgICAgICAgIDxMaW5rIHByZWZldGNoIGhyZWY9XCIvbHVuZXR0ZXMtZ2VucmU/dHlwZT1Ib21tZVwiPjxPbmVMaW5rQT5Ib21tZXM8L09uZUxpbmtBPjwvTGluaz5cbiAgICAgICAgICAgICAgICAgIDxMaW5rIHByZWZldGNoIGhyZWY9XCIvbHVuZXR0ZXMtZ2VucmU/dHlwZT1FbmZhbnRcIj48T25lTGlua0E+RW5mYW50czwvT25lTGlua0E+PC9MaW5rPlxuICAgICAgICAgICAgICAgICAgey8qIDxMaW5rIHByZWZldGNoIGhyZWY9XCIvbHVuZXR0ZXMtb3V0bGV0XCI+PE9uZUxpbmtBPlZlbnRlcyBQcml2w6llczwvT25lTGlua0E+PC9MaW5rPiAqL31cbiAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8L09uZUxpbms+XG4gICAgICAgICAgICA8T25lTGluaz5cbiAgICAgICAgICAgICAgPExpbmsgcHJlZmV0Y2ggaHJlZj1cIi92ZXJyZXNcIj48T25lTGlua0E+VmVycmVzPC9PbmVMaW5rQT48L0xpbms+XG4gICAgICAgICAgICA8L09uZUxpbms+XG4gICAgICAgICAgICA8T25lTGluaz5cbiAgICAgICAgICAgICAgPExpbmsgcHJlZmV0Y2ggaHJlZj1cIi9tYWlzb25cIj48T25lTGlua0E+TGEgbWFpc29uPC9PbmVMaW5rQT48L0xpbms+XG4gICAgICAgICAgICA8L09uZUxpbms+XG4gICAgICAgICAgPC9IYWxmTmF2PlxuXG4gICAgICAgICAgPExpbmsgcHJlZmV0Y2ggaHJlZj1cIi9cIiA+XG4gICAgICAgICAgICA8YSBjbGFzc05hbWU9XCJsb2dvLWhvbWVcIiA+XG4gICAgICAgICAgICAgIDxpbWcgc3JjPVwiL3N0YXRpYy9pbWFnZXMvTmF2YmFyX2ljb25fbG9nby5zdmdcIiBhbHQ9XCJMYSBSb2NoZWxsZSBPcHRpcXVlIGxvZ29cIiAvPlxuICAgICAgICAgICAgPC9hPlxuICAgICAgICAgIDwvTGluaz5cblxuICAgICAgICAgIDxIYWxmTmF2UmlnaHQgPlxuICAgICAgICAgICAgPE9uZUxpbmsgPlxuICAgICAgICAgICAgICA8TGluayBwcmVmZXRjaCBocmVmPVwiL2VxdWlwZVwiPjxPbmVMaW5rQT5MJ8OpcXVpcGU8L09uZUxpbmtBPjwvTGluaz5cbiAgICAgICAgICAgIDwvT25lTGluaz5cbiAgICAgICAgICAgIDxPbmVMaW5rPlxuICAgICAgICAgICAgICA8TGluayBwcmVmZXRjaCBocmVmPVwiL3NlcnZpY2VzXCI+PE9uZUxpbmtBPlNlcnZpY2VzPC9PbmVMaW5rQT48L0xpbms+XG4gICAgICAgICAgICA8L09uZUxpbms+XG4gICAgICAgICAgICA8T25lTGluaz5cbiAgICAgICAgICAgICAgPExpbmsgcHJlZmV0Y2ggaHJlZj1cIi9ibG9nXCI+PE9uZUxpbmtBPkJsb2c8L09uZUxpbmtBPjwvTGluaz5cbiAgICAgICAgICAgIDwvT25lTGluaz5cbiAgICAgICAgICAgIDxPbmVMaW5rPlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cIm9uZS1kcm9wZG93bi1saW5rXCI+XG4gICAgICAgICAgICAgICAgPExpbmsgaHJlZj1cIi9ub3VzLXJlam9pbmRyZVwiPjxPbmVMaW5rQSBpZD1cIm9wZW5BcHJvcG9zXCIgb25Nb3VzZUVudGVyPXt0aGlzLm9wZW5TZWxlY3RlZERyb3Bkb3dufSBjbGFzc05hbWU9XCJvbmUtbGlua1wiID7DgCBwcm9wb3M8L09uZUxpbmtBPjwvTGluaz5cbiAgICAgICAgICAgICAgICA8ZGl2IGlkPVwib3BlbkFwcm9wb3NcIiBjbGFzc05hbWU9e3RoaXMuc3RhdGUub3BlbkRyb3Bkb3duID09PSBcIm9wZW5BcHJvcG9zXCIgPyBcImFjdGl2ZS1kcm9wZG93bi1saW5rLWNvbnRhaW5lclwiIDogXCJkcm9wZG93bi1saW5rLWNvbnRhaW5lclwifSBvbk1vdXNlTGVhdmU9e3RoaXMuY2xvc2VTZWxlY3RlZERyb3Bkb3dufSA+XG4gICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cInRyaWFuZ2xlXCIgPjwvZGl2PlxuICAgICAgICAgICAgICAgICAgPExpbmsgcHJlZmV0Y2ggaHJlZj1cIi9ub3VzLXJlam9pbmRyZVwiPjxPbmVMaW5rQT5SZWNydXRlbWVudDwvT25lTGlua0E+PC9MaW5rPlxuICAgICAgICAgICAgICAgICAgPExpbmsgcHJlZmV0Y2ggaHJlZj1cIi9jb250YWN0XCI+PE9uZUxpbmtBPk5vdXMgY29udGFjdGVyPC9PbmVMaW5rQT48L0xpbms+XG4gICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPC9PbmVMaW5rPlxuICAgICAgICAgICAgey8qIDxPbmVMaW5rPlxuICAgICAgICAgICAgICA8TGluaz48T25lTGlua0Egc3R5bGU9e3sgb3BhY2l0eTogXCIwXCIgfX0+Q29udGFjdDwvT25lTGlua0E+PC9MaW5rPlxuICAgICAgICAgICAgPC9PbmVMaW5rPiAqL31cbiAgICAgICAgICA8L0hhbGZOYXZSaWdodD5cbiAgICAgICAgPC9NeU5hdj5cblxuICAgICAgICA8c3R5bGUganN4IGdsb2JhbD5cbiAgICAgICAgICB7YCAgICAgICAgICAgIFxuICAgICAgICAgIC8qIC0tLS0tLS0tLS0tLS0tLS0tRHJvcGRvd24gTmF2YmFyLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0gKi9cblxuICAgICAgICAgIC5hY3RpdmUtZHJvcGRvd24tbGluay1jb250YWluZXIge1xuICAgICAgICAgICAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgICAgICAgICAgIHdpZHRoOiAyNTBweDtcbiAgICAgICAgICAgICAgdG9wOiAzNXB4O1xuICAgICAgICAgICAgICBsZWZ0OiAtMTA4cHg7XG4gICAgICAgICAgICAgIHBhZGRpbmc6IDE5JTtcbiAgICAgICAgICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgICAgICAgICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICAgICAgICAgICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICAgICAgICAgICAgYmFja2dyb3VuZC1jb2xvcjogI2YyZjJlZDtcbiAgICAgICAgICAgICAgei1pbmRleDogMjtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICAuYWN0aXZlLWRyb3Bkb3duLWxpbmstY29udGFpbmVyIGF7XG4gICAgICAgICAgICBtYXJnaW46IDUlO1xuICAgICAgICAgIH1cbiAgICAgICAgICBcbiAgICAgICAgICAudHJpYW5nbGUge1xuICAgICAgICAgICAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgICAgICAgICAgIHRvcDogLTE1cHg7XG4gICAgICAgICAgICAgIHdpZHRoOiAwO1xuICAgICAgICAgICAgICBoZWlnaHQ6IDA7XG4gICAgICAgICAgICAgIGJvcmRlci1sZWZ0OiAxNXB4IHNvbGlkIHRyYW5zcGFyZW50O1xuICAgICAgICAgICAgICBib3JkZXItcmlnaHQ6IDE1cHggc29saWQgdHJhbnNwYXJlbnQ7XG4gICAgICAgICAgICAgIGJvcmRlci1ib3R0b206IDE1cHggc29saWQgI2YyZjJlZDtcbiAgICAgICAgICB9XG4gICAgICAgICAgXG4gICAgICAgICAgLmRyb3Bkb3duLWxpbmstY29udGFpbmVyIHtcbiAgICAgICAgICAgICAgZGlzcGxheTogbm9uZTtcbiAgICAgICAgICB9XG4gICAgICAgICAgXG4gICAgICAgICAgLm9uZS1kcm9wZG93bi1saW5rIHtcbiAgICAgICAgICAgICAgY3Vyc29yOiBwb2ludGVyO1xuICAgICAgICAgICAgICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gICAgICAgICAgICAgIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgICAgICAgICAgICAgdGV4dC1kZWNvcmF0aW9uOiBub25lO1xuICAgICAgICAgICAgICAvLyBmb250LWZhbWlseTogJ0JyYW5kb24tR3JvdGVzcXVlJztcbiAgICAgICAgICAgICAgZm9udC1zaXplOiAxN3B4O1xuICAgICAgICAgICAgICBmb250LXdlaWdodDogbm9ybWFsO1xuICAgICAgICAgICAgICBmb250LXN0eWxlOiBub3JtYWw7XG4gICAgICAgICAgICAgIGZvbnQtc3RyZXRjaDogbm9ybWFsO1xuICAgICAgICAgICAgICBsaW5lLWhlaWdodDogbm9ybWFsO1xuICAgICAgICAgICAgICBsZXR0ZXItc3BhY2luZzogbm9ybWFsO1xuICAgICAgICAgICAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gICAgICAgICAgICAgIGNvbG9yOiByZ2JhKDM2LCA0MSwgNDgsIDAuNik7XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgLm9uZS1kcm9wZG93bi1saW5rIGF7XG4gICAgICAgICAgICB0ZXh0LWRlY29yYXRpb246IG5vbmU7XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgXG4gICAgICAgICAgLmFjdGl2ZS1kcm9wZG93bi1saW5rLWNvbnRhaW5lciAub25lLWxpbmsge1xuICAgICAgICAgICAgICBtYXJnaW46IDUlO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIEBtZWRpYSAobWF4LXdpZHRoOiA3NjhweCl7XG4gICAgICAgICAgICAuc3VtbWFyeS1jb250YWluZXJ7XG4gICAgICAgICAgICAgIGRpc3BsYXk6IG5vbmU7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgYH1cbiAgICAgICAgPC9zdHlsZT5cbiAgICAgIDwvUmVhY3QuRnJhZ21lbnQ+XG4gICAgKTtcbiAgfVxufVxuXG5leHBvcnQgZGVmYXVsdCBOYXZpZ2F0aW9uO1xuXG5jb25zdCBNeU5hdiA9IHN0eWxlZChOYXZiYXIpYFxuICAgICAgd2lkdGg6IDkwJTtcbiAgICAgIHBhZGRpbmc6IDAgNSU7XG4gICAgICBoZWlnaHQ6IDE3NHB4O1xuICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcbiAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgICB0cmFuc2l0aW9uOiBhbGwgMC43cztcbiAgICAgIGJhY2tncm91bmQtY29sb3I6IHdoaXRlO1xuICBAbWVkaWEgKG1heC13aWR0aDogNzY4cHgpe1xuICAgICAgICAgIGRpc3BsYXk6IG5vbmU7XG4gICAgICB9XG4gICAgYFxuY29uc3QgT25lTGluayA9IHN0eWxlZChJdGVtKWBcbiAgICBjdXJzb3I6IHBvaW50ZXI7XG4gICAgbGlzdC1zdHlsZS10eXBlOiBub25lO1xuICAgIG9wYWNpdHk6IDA7XG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xuICAgIFxuICAgIGBcbmNvbnN0IE9uZUxpbmtBID0gc3R5bGVkLmFgXG4gICAgICBkaXNwbGF5OiBibG9jaztcbiAgICAgIHdoaXRlLXNwYWNlOiBub3dyYXA7XG4gICAgICB0ZXh0LWRlY29yYXRpb246IG5vbmU7XG4gICAgICBmb250LWZhbWlseTogQXZlcnRhO1xuICAgICAgZm9udC1zaXplOiAxN3B4O1xuICAgICAgZm9udC13ZWlnaHQ6IG5vcm1hbDtcbiAgICAgIGZvbnQtc3R5bGU6IG5vcm1hbDtcbiAgICAgIGZvbnQtc3RyZXRjaDogbm9ybWFsO1xuICAgICAgbGluZS1oZWlnaHQ6IG5vcm1hbDtcbiAgICAgIGxldHRlci1zcGFjaW5nOiBub3JtYWw7XG4gICAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gICAgICBjb2xvcjogdmFyKC0tZGFyay1ncmV5KTtcbiAgICAgIDpob3ZlciB7XG4gICAgICBjb2xvcjogI2ZlYjUyMztcbiAgICB9XG4gICAgYFxuY29uc3QgSGFsZk5hdiA9IHN0eWxlZC5kaXZgXG4gICAgd2lkdGg6IDMzJTtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgIGBcblxuY29uc3QgSGFsZk5hdlJpZ2h0ID0gc3R5bGVkLmRpdmBcbiAgICB3aWR0aDogMzUlO1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG5gIl19 */\n/*@ sourceURL=/home/zamama/code/01-Projects/01-NextJsWebsites/la-rochelle-optique/components/Desktop-navigation.js */"));
    }
  }]);
}(react__WEBPACK_IMPORTED_MODULE_9__["Component"]);
/* harmony default export */ __webpack_exports__["default"] = (Navigation);
var MyNav = styled_components__WEBPACK_IMPORTED_MODULE_12___default()(Navbar)(_templateObject || (_templateObject = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\n      width: 90%;\n      padding: 0 5%;\n      height: 174px;\n      display: flex;\n      justify-content: space-between;\n      align-items: center;\n      transition: all 0.7s;\n      background-color: white;\n  @media (max-width: 768px){\n          display: none;\n      }\n    "])));
var OneLink = styled_components__WEBPACK_IMPORTED_MODULE_12___default()(Item)(_templateObject2 || (_templateObject2 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\n    cursor: pointer;\n    list-style-type: none;\n    opacity: 0;\n    position: relative;\n    \n    "])));
var OneLinkA = styled_components__WEBPACK_IMPORTED_MODULE_12___default.a.a(_templateObject3 || (_templateObject3 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\n      display: block;\n      white-space: nowrap;\n      text-decoration: none;\n      font-family: Averta;\n      font-size: 17px;\n      font-weight: normal;\n      font-style: normal;\n      font-stretch: normal;\n      line-height: normal;\n      letter-spacing: normal;\n      text-align: center;\n      color: var(--dark-grey);\n      :hover {\n      color: #feb523;\n    }\n    "])));
var HalfNav = styled_components__WEBPACK_IMPORTED_MODULE_12___default.a.div(_templateObject4 || (_templateObject4 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\n    width: 33%;\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    "])));
var HalfNavRight = styled_components__WEBPACK_IMPORTED_MODULE_12___default.a.div(_templateObject5 || (_templateObject5 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\n    width: 35%;\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n"])));

/***/ }),

/***/ "./components/EquipeSlider/Dots.js":
/*!*****************************************!*\
  !*** ./components/EquipeSlider/Dots.js ***!
  \*****************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/core-js/reflect/construct */ "./node_modules/@babel/runtime-corejs2/core-js/reflect/construct.js");
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral */ "./node_modules/@babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/classCallCheck */ "./node_modules/@babel/runtime-corejs2/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/createClass */ "./node_modules/@babel/runtime-corejs2/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/possibleConstructorReturn */ "./node_modules/@babel/runtime-corejs2/helpers/esm/possibleConstructorReturn.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/getPrototypeOf */ "./node_modules/@babel/runtime-corejs2/helpers/esm/getPrototypeOf.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/inherits */ "./node_modules/@babel/runtime-corejs2/helpers/esm/inherits.js");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! styled-components */ "styled-components");
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(styled_components__WEBPACK_IMPORTED_MODULE_9__);







var _templateObject, _templateObject2;
function _callSuper(t, o, e) { return o = Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(o), Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__["default"])(t, _isNativeReflectConstruct() ? _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(o, e || [], Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(t).constructor) : o.apply(t, e)); }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }



var ImageDots = /*#__PURE__*/function (_Component) {
  function ImageDots(props) {
    var _this;
    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__["default"])(this, ImageDots);
    _this = _callSuper(this, ImageDots, [props]);
    _this.state = {};
    return _this;
  }
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__["default"])(ImageDots, _Component);
  return Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__["default"])(ImageDots, [{
    key: "render",
    value: function render() {
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement("div", {
        className: "text-dots-container"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(TextNextDot, {
        onClick: this.props.goToNext
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement("img", {
        src: "/static/images/equipe-slider-next.svg",
        alt: "right arrow"
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(TextPreviousDot, {
        onClick: this.props.goToPrevious
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement("img", {
        style: {
          transform: 'rotate(180deg)'
        },
        src: "/static/images/equipe-slider-next.svg",
        alt: "left arrow"
      })));
    }
  }]);
}(react__WEBPACK_IMPORTED_MODULE_8__["Component"]);
/* harmony default export */ __webpack_exports__["default"] = (ImageDots);
var TextNextDot = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject || (_templateObject = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\n  position: absolute;\n  bottom: 50%;\n  right: 4.5%;\n  cursor: pointer;\n  stroke: black;\n  @media (max-width: 768px){\n  /* bottom: 15%; */\n  right: 7%;\n}\n"])));
var TextPreviousDot = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject2 || (_templateObject2 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\n  position: absolute;\n  bottom: 50%;\n  left: 4.5%;\n  stroke: red;\n  cursor: pointer;\n  @media (max-width: 768px){\n  /* bottom: 15%; */\n  left: 7%;\n}\n  "])));

/***/ }),

/***/ "./components/EquipeSlider/MobileSlider.js":
/*!*************************************************!*\
  !*** ./components/EquipeSlider/MobileSlider.js ***!
  \*************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return Slider; });
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/core-js/reflect/construct */ "./node_modules/@babel/runtime-corejs2/core-js/reflect/construct.js");
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral */ "./node_modules/@babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/classCallCheck */ "./node_modules/@babel/runtime-corejs2/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/createClass */ "./node_modules/@babel/runtime-corejs2/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/possibleConstructorReturn */ "./node_modules/@babel/runtime-corejs2/helpers/esm/possibleConstructorReturn.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/getPrototypeOf */ "./node_modules/@babel/runtime-corejs2/helpers/esm/getPrototypeOf.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/inherits */ "./node_modules/@babel/runtime-corejs2/helpers/esm/inherits.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/defineProperty */ "./node_modules/@babel/runtime-corejs2/helpers/esm/defineProperty.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var _Slide__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./Slide */ "./components/EquipeSlider/Slide.js");
/* harmony import */ var _Dots__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./Dots */ "./components/EquipeSlider/Dots.js");
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! styled-components */ "styled-components");
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_11___default = /*#__PURE__*/__webpack_require__.n(styled_components__WEBPACK_IMPORTED_MODULE_11__);








var _templateObject, _templateObject2;
function _callSuper(t, o, e) { return o = Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(o), Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__["default"])(t, _isNativeReflectConstruct() ? _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(o, e || [], Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(t).constructor) : o.apply(t, e)); }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }




var Slider = /*#__PURE__*/function (_Component) {
  function Slider(props) {
    var _this;
    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__["default"])(this, Slider);
    _this = _callSuper(this, Slider, [props]);
    Object(_babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_7__["default"])(_this, "goToPrevious", function () {
      if (_this.state.currentIndex === 0) return;
      _this.setState(function (prevState) {
        return {
          currentIndex: prevState.currentIndex - 1,
          translateValue: prevState.translateValue + _this.slideWidth()
        };
      });
    });
    Object(_babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_7__["default"])(_this, "goToNext", function () {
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
    Object(_babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_7__["default"])(_this, "slideWidth", function () {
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
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__["default"])(Slider, _Component);
  return Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__["default"])(Slider, [{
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
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(TextSlider, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_8___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(TextSliderWrapper, {
        style: {
          transform: "translateX(".concat(this.state.translateValue, "px)"),
          transition: 'transform ease-out 0.4s'
        }
      }, this.state.content.map(function (oneContent, i) {
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(_Slide__WEBPACK_IMPORTED_MODULE_9__["default"], {
          key: i,
          content: oneContent,
          displayMobile: _this2.state.displayMobile
        });
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement("div", {
        className: "text-dots-container"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(_Dots__WEBPACK_IMPORTED_MODULE_10__["default"], {
        goToNext: this.goToNext,
        goToPrevious: this.goToPrevious,
        currentIndex: this.state.currentIndex,
        elements: this.state.content,
        length: this.state.content.length
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement("style", null, "            \n            .equipe-slide {\n              position: relative;\n              display: inline-block;\n              width: 100%;\n              position: relative;\n              margin-bottom: -5px;\n            }                                                                                                                                                                                      \n          ")));
    }
  }]);
}(react__WEBPACK_IMPORTED_MODULE_8__["Component"]);

var TextSlider = styled_components__WEBPACK_IMPORTED_MODULE_11___default.a.div(_templateObject || (_templateObject = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\n  position: relative;\n  width: 100vw;\n  margin: 0 auto;                                    \n  overflow: hidden;\n  white-space: nowrap;\n  display: flex;\n  flex-direction: column;\n"])));
var TextSliderWrapper = styled_components__WEBPACK_IMPORTED_MODULE_11___default.a.div(_templateObject2 || (_templateObject2 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\n  position: relative;\n  height: 100%;\n  width: 100%;\n"])));

/***/ }),

/***/ "./components/EquipeSlider/Slide.js":
/*!******************************************!*\
  !*** ./components/EquipeSlider/Slide.js ***!
  \******************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/core-js/reflect/construct */ "./node_modules/@babel/runtime-corejs2/core-js/reflect/construct.js");
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral */ "./node_modules/@babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/classCallCheck */ "./node_modules/@babel/runtime-corejs2/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/createClass */ "./node_modules/@babel/runtime-corejs2/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/possibleConstructorReturn */ "./node_modules/@babel/runtime-corejs2/helpers/esm/possibleConstructorReturn.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/getPrototypeOf */ "./node_modules/@babel/runtime-corejs2/helpers/esm/getPrototypeOf.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/inherits */ "./node_modules/@babel/runtime-corejs2/helpers/esm/inherits.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! styled-components */ "styled-components");
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(styled_components__WEBPACK_IMPORTED_MODULE_8__);







var _templateObject, _templateObject2, _templateObject3;
function _callSuper(t, o, e) { return o = Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(o), Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__["default"])(t, _isNativeReflectConstruct() ? _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(o, e || [], Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(t).constructor) : o.apply(t, e)); }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }


var ImageSlide = /*#__PURE__*/function (_Component) {
  function ImageSlide(props) {
    var _this;
    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__["default"])(this, ImageSlide);
    _this = _callSuper(this, ImageSlide, [props]);
    _this.state = {
      displayMobile: false
    };
    return _this;
  }
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__["default"])(ImageSlide, _Component);
  return Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__["default"])(ImageSlide, [{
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
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_7___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("div", {
        className: "equipe-slide"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("img", {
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
}(react__WEBPACK_IMPORTED_MODULE_7__["Component"]);
/* harmony default export */ __webpack_exports__["default"] = (ImageSlide);
var SlideOverlay = styled_components__WEBPACK_IMPORTED_MODULE_8___default.a.div(_templateObject || (_templateObject = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nposition: absolute;\ntop: 0;\nleft: 0;\nright: 0;\nbottom: 0;\ndisplay: flex;\nflex-direction: column;\njustify-content: center;\nalign-items: center;\n@media (max-width: 768px){\njustify-content: flex-start;\n\n}\n"])));
var Title = styled_components__WEBPACK_IMPORTED_MODULE_8___default.a.h2(_templateObject2 || (_templateObject2 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nmargin-top: -10%;\ntext-align: center;\ncolor: var(--mango);\n@media (max-width: 768px){\nmargin-top: 10%;\nwhite-space: pre-wrap;\nwidth: 80%;\n}\n"])));
var Paragraph = styled_components__WEBPACK_IMPORTED_MODULE_8___default.a.p(_templateObject3 || (_templateObject3 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nwidth: 40%;\ntext-align: center;\ncolor: #ffffff;\nwhite-space: pre-wrap;\n@media (max-width: 768px){\n  width: 90%;\n}\n"])));

/***/ }),

/***/ "./components/EquipeSlider/Slider.js":
/*!*******************************************!*\
  !*** ./components/EquipeSlider/Slider.js ***!
  \*******************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return Slider; });
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/core-js/reflect/construct */ "./node_modules/@babel/runtime-corejs2/core-js/reflect/construct.js");
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral */ "./node_modules/@babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/classCallCheck */ "./node_modules/@babel/runtime-corejs2/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/createClass */ "./node_modules/@babel/runtime-corejs2/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/possibleConstructorReturn */ "./node_modules/@babel/runtime-corejs2/helpers/esm/possibleConstructorReturn.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/getPrototypeOf */ "./node_modules/@babel/runtime-corejs2/helpers/esm/getPrototypeOf.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/inherits */ "./node_modules/@babel/runtime-corejs2/helpers/esm/inherits.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/defineProperty */ "./node_modules/@babel/runtime-corejs2/helpers/esm/defineProperty.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var _Slide__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./Slide */ "./components/EquipeSlider/Slide.js");
/* harmony import */ var _Dots__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./Dots */ "./components/EquipeSlider/Dots.js");
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! styled-components */ "styled-components");
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_11___default = /*#__PURE__*/__webpack_require__.n(styled_components__WEBPACK_IMPORTED_MODULE_11__);








var _templateObject, _templateObject2;
function _callSuper(t, o, e) { return o = Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(o), Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__["default"])(t, _isNativeReflectConstruct() ? _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(o, e || [], Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(t).constructor) : o.apply(t, e)); }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }




var Slider = /*#__PURE__*/function (_Component) {
  function Slider(props) {
    var _this;
    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__["default"])(this, Slider);
    _this = _callSuper(this, Slider, [props]);
    Object(_babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_7__["default"])(_this, "goToPrevious", function () {
      if (_this.state.currentIndex === 0) return;
      _this.setState(function (prevState) {
        return {
          currentIndex: prevState.currentIndex - 1,
          translateValue: prevState.translateValue + _this.slideWidth()
        };
      });
    });
    Object(_babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_7__["default"])(_this, "goToNext", function () {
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
    Object(_babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_7__["default"])(_this, "slideWidth", function () {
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
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__["default"])(Slider, _Component);
  return Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__["default"])(Slider, [{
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
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(TextSlider, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_8___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(TextSliderWrapper, {
        style: {
          transform: "translateX(".concat(this.state.translateValue, "px)"),
          transition: 'transform ease-out 0.4s'
        }
      }, this.state.content.map(function (oneContent, i) {
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(_Slide__WEBPACK_IMPORTED_MODULE_9__["default"], {
          key: i,
          content: oneContent,
          displayMobile: _this2.state.displayMobile
        });
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement("div", {
        className: "text-dots-container"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(_Dots__WEBPACK_IMPORTED_MODULE_10__["default"], {
        goToNext: this.goToNext,
        goToPrevious: this.goToPrevious,
        currentIndex: this.state.currentIndex,
        elements: this.state.content,
        length: this.state.content.length
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement("style", null, "            \n            .equipe-slide {\n              position: relative;\n              display: inline-block;\n              width: 100%;\n              position: relative;\n              margin-bottom: -5px;\n            }                                                                                                                                                                                      \n          ")));
    }
  }]);
}(react__WEBPACK_IMPORTED_MODULE_8__["Component"]);

var TextSlider = styled_components__WEBPACK_IMPORTED_MODULE_11___default.a.div(_templateObject || (_templateObject = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\n  position: relative;\n  width: 100vw;\n  margin: 0 auto;                                    \n  overflow: hidden;\n  white-space: nowrap;\n  display: flex;\n  flex-direction: column;\n"])));
var TextSliderWrapper = styled_components__WEBPACK_IMPORTED_MODULE_11___default.a.div(_templateObject2 || (_templateObject2 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\n  position: relative;\n  height: 100%;\n  width: 100%;\n"])));

/***/ }),

/***/ "./components/HomePage/Mobile/Section1.js":
/*!************************************************!*\
  !*** ./components/HomePage/Mobile/Section1.js ***!
  \************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/core-js/reflect/construct */ "./node_modules/@babel/runtime-corejs2/core-js/reflect/construct.js");
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral */ "./node_modules/@babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/classCallCheck */ "./node_modules/@babel/runtime-corejs2/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/createClass */ "./node_modules/@babel/runtime-corejs2/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/possibleConstructorReturn */ "./node_modules/@babel/runtime-corejs2/helpers/esm/possibleConstructorReturn.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/getPrototypeOf */ "./node_modules/@babel/runtime-corejs2/helpers/esm/getPrototypeOf.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/inherits */ "./node_modules/@babel/runtime-corejs2/helpers/esm/inherits.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/defineProperty */ "./node_modules/@babel/runtime-corejs2/helpers/esm/defineProperty.js");
/* harmony import */ var styled_jsx_style__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! styled-jsx/style */ "./node_modules/styled-jsx/style.js");
/* harmony import */ var styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(styled_jsx_style__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_9__);
/* harmony import */ var react_pose__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! react-pose */ "react-pose");
/* harmony import */ var react_pose__WEBPACK_IMPORTED_MODULE_10___default = /*#__PURE__*/__webpack_require__.n(react_pose__WEBPACK_IMPORTED_MODULE_10__);
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! styled-components */ "styled-components");
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_11___default = /*#__PURE__*/__webpack_require__.n(styled_components__WEBPACK_IMPORTED_MODULE_11__);
/* harmony import */ var react_plx__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! react-plx */ "react-plx");
/* harmony import */ var react_plx__WEBPACK_IMPORTED_MODULE_12___default = /*#__PURE__*/__webpack_require__.n(react_plx__WEBPACK_IMPORTED_MODULE_12__);
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! next/link */ "./node_modules/next/link.js");
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_13___default = /*#__PURE__*/__webpack_require__.n(next_link__WEBPACK_IMPORTED_MODULE_13__);








var _templateObject, _templateObject2, _templateObject3, _templateObject4, _templateObject5, _templateObject6, _templateObject7, _templateObject8, _templateObject9, _templateObject10, _templateObject11, _templateObject12, _templateObject13, _templateObject14, _templateObject15;

function _callSuper(t, o, e) { return o = Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(o), Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__["default"])(t, _isNativeReflectConstruct() ? _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(o, e || [], Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(t).constructor) : o.apply(t, e)); }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }





var AnimatedTitleContainer = react_pose__WEBPACK_IMPORTED_MODULE_10___default.a.div({
  open: {
    delayChildren: 1000,
    staggerChildren: 200
  },
  closed: {
    delay: 300
  }
});
var AnimatedTitle = react_pose__WEBPACK_IMPORTED_MODULE_10___default.a.h1({
  open: {
    y: '0%',
    opacity: 1
  },
  closed: {
    y: '30%',
    opacity: 0
  }
});
var AnimatedSubtitle = react_pose__WEBPACK_IMPORTED_MODULE_10___default.a.h4({
  open: {
    y: '0%',
    opacity: 1
  },
  closed: {
    y: '100%',
    opacity: 0
  }
});
var AnimatedLinkContainer = react_pose__WEBPACK_IMPORTED_MODULE_10___default.a.div({
  open: {
    y: '0%',
    opacity: 1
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
    startValue: 50,
    endValue: 70,
    property: 'translateY'
  }]
}];
var parallaxLeftTree = [{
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
var parallaxRightTree = [{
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
var HeroSection = /*#__PURE__*/function (_Component) {
  function HeroSection(props) {
    var _this;
    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__["default"])(this, HeroSection);
    _this = _callSuper(this, HeroSection, [props]);
    Object(_babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_7__["default"])(_this, "animate", function () {
      return _this.setState({
        isOpen: !_this.state.isOpen
      });
    });
    _this.state = {};
    return _this;
  }
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__["default"])(HeroSection, _Component);
  return Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__["default"])(HeroSection, [{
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
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(MarquesImage, {
          src: el.mobile_product_image.url,
          alt: el.mobile_product_image.alt
        });
      });
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(Section, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(Wrapper, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(Topblock, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(TitleContainer, {
        pose: isOpen ? 'open' : 'closed'
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(Subtitle, null, HeroSectionData.primary.page_subtitle[0].text), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(Title, null, HeroSectionData.primary.page_title[0].text, " ", /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("span", {
        className: "jsx-3226214676" + " " + "underlined"
      }, HeroSectionData.primary.underlined_title_word[0].text), " "), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(LinkContainer, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_13___default.a, {
        href: HeroSectionData.primary.button_href[0].text
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("a", {
        className: "jsx-3226214676" + " " + "btn"
      }, HeroSectionData.primary.button[0].text)))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(ImageMonture, {
        src: HeroSectionData.primary.central_parallax_image.url,
        alt: HeroSectionData.primary.central_parallax_image.alt
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(react_plx__WEBPACK_IMPORTED_MODULE_12___default.a, {
        className: "Lefttree",
        parallaxData: parallaxLeftTree
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(LeftTree, {
        src: HeroSectionData.primary.left_side_parallax_image_mobile.url,
        alt: HeroSectionData.primary.left_side_parallax_image_mobile.alt
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(react_plx__WEBPACK_IMPORTED_MODULE_12___default.a, {
        className: "Righttree",
        parallaxData: parallaxRightTree
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(RightTree, {
        src: HeroSectionData.primary.right_side_parallax_image_mobile.url,
        alt: HeroSectionData.primary.right_side_parallax_image_mobile.alt
      }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(Bottomblock, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(MarquesTitle, null, HeroSectionData.primary.products_title[0].text), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(MarquesContainer, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(MarquesSlider, null, MarquesList)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_13___default.a, {
        href: HeroSectionData.primary.products_button_href[0].text
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("a", {
        style: {
          marginTop: "50px",
          marginBottom: "50px"
        },
        className: "jsx-3226214676" + " " + "btn"
      }, HeroSectionData.primary.products_button[0].text)))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a, {
        id: "3226214676"
      }, ".MyAwesomeParallax{z-index:2;}span.underlined{border:none;border-bottom:40px solid;border-image:url('/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg') 40;}.Lefttree{position:absolute;bottom:0;left:0;}.Righttree{position:absolute;top:15%;right:0;}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9ob21lL3phbWFtYS9jb2RlLzAxLVByb2plY3RzLzAxLU5leHRKc1dlYnNpdGVzL2xhLXJvY2hlbGxlLW9wdGlxdWUvY29tcG9uZW50cy9Ib21lUGFnZS9Nb2JpbGUvU2VjdGlvbjEuanMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBeUpxQixBQUdtQyxBQUdFLEFBS00sQUFLQSxVQVp0QixFQUc2QixNQUtoQixBQUtELFFBQ0EsQ0FMRCxPQUNYLEFBS0EsR0FYbUcsK0ZBQ25HIiwiZmlsZSI6Ii9ob21lL3phbWFtYS9jb2RlLzAxLVByb2plY3RzLzAxLU5leHRKc1dlYnNpdGVzL2xhLXJvY2hlbGxlLW9wdGlxdWUvY29tcG9uZW50cy9Ib21lUGFnZS9Nb2JpbGUvU2VjdGlvbjEuanMiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgUmVhY3QsIHsgQ29tcG9uZW50IH0gZnJvbSAncmVhY3QnO1xuaW1wb3J0IHBvc2VkIGZyb20gJ3JlYWN0LXBvc2UnO1xuaW1wb3J0IHN0eWxlZCBmcm9tIFwic3R5bGVkLWNvbXBvbmVudHNcIlxuaW1wb3J0IFBseCBmcm9tICdyZWFjdC1wbHgnO1xuXG5pbXBvcnQgTGluayBmcm9tIFwibmV4dC9saW5rXCJcblxuXG5jb25zdCBBbmltYXRlZFRpdGxlQ29udGFpbmVyID0gcG9zZWQuZGl2KHtcbiAgICBvcGVuOiB7XG4gICAgICAgIGRlbGF5Q2hpbGRyZW46IDEwMDAsXG4gICAgICAgIHN0YWdnZXJDaGlsZHJlbjogMjAwXG4gICAgfSxcbiAgICBjbG9zZWQ6IHsgZGVsYXk6IDMwMCB9XG59KTtcblxuY29uc3QgQW5pbWF0ZWRUaXRsZSA9IHBvc2VkLmgxKHtcbiAgICBvcGVuOiB7IHk6ICcwJScsIG9wYWNpdHk6IDEgfSxcbiAgICBjbG9zZWQ6IHsgeTogJzMwJScsIG9wYWNpdHk6IDAgfVxufSk7XG5cbmNvbnN0IEFuaW1hdGVkU3VidGl0bGUgPSBwb3NlZC5oNCh7XG4gICAgb3BlbjogeyB5OiAnMCUnLCBvcGFjaXR5OiAxIH0sXG4gICAgY2xvc2VkOiB7IHk6ICcxMDAlJywgb3BhY2l0eTogMCB9XG59KTtcblxuY29uc3QgQW5pbWF0ZWRMaW5rQ29udGFpbmVyID0gcG9zZWQuZGl2KHtcbiAgICBvcGVuOiB7IHk6ICcwJScsIG9wYWNpdHk6IDEgfSxcbiAgICBjbG9zZWQ6IHsgeTogJy0xMDAlJywgb3BhY2l0eTogMCB9XG59KTtcblxuXG5cbmNvbnN0IHBhcmFsbGF4RGF0YSA9IFtcbiAgICB7XG4gICAgICAgIHN0YXJ0OiAnc2VsZicsXG4gICAgICAgIGR1cmF0aW9uOiA1MDAsXG4gICAgICAgIHByb3BlcnRpZXM6IFtcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICBzdGFydFZhbHVlOiA1MCxcbiAgICAgICAgICAgICAgICBlbmRWYWx1ZTogNzAsXG4gICAgICAgICAgICAgICAgcHJvcGVydHk6ICd0cmFuc2xhdGVZJyxcbiAgICAgICAgICAgIH0sXG4gICAgICAgIF0sXG4gICAgfSxcbl07XG5jb25zdCBwYXJhbGxheExlZnRUcmVlID0gW1xuICAgIHtcbiAgICAgICAgc3RhcnQ6ICdzZWxmJyxcbiAgICAgICAgZHVyYXRpb246IDgwMCxcbiAgICAgICAgcHJvcGVydGllczogW1xuICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgIHN0YXJ0VmFsdWU6IDAsXG4gICAgICAgICAgICAgICAgZW5kVmFsdWU6IC0yNTAsXG4gICAgICAgICAgICAgICAgcHJvcGVydHk6ICd0cmFuc2xhdGVYJyxcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgc3RhcnRWYWx1ZTogMCxcbiAgICAgICAgICAgICAgICBlbmRWYWx1ZTogMzAwLFxuICAgICAgICAgICAgICAgIHByb3BlcnR5OiAndHJhbnNsYXRlWScsXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgIHN0YXJ0VmFsdWU6IDAsXG4gICAgICAgICAgICAgICAgZW5kVmFsdWU6IC01MCxcbiAgICAgICAgICAgICAgICBwcm9wZXJ0eTogJ3JvdGF0ZScsXG4gICAgICAgICAgICB9LFxuICAgICAgICBdLFxuICAgIH0sXG5dO1xuY29uc3QgcGFyYWxsYXhSaWdodFRyZWUgPSBbXG4gICAge1xuICAgICAgICBzdGFydDogJ3NlbGYnLFxuICAgICAgICBkdXJhdGlvbjogODAwLFxuICAgICAgICBwcm9wZXJ0aWVzOiBbXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgc3RhcnRWYWx1ZTogMCxcbiAgICAgICAgICAgICAgICBlbmRWYWx1ZTogMjUwLFxuICAgICAgICAgICAgICAgIHByb3BlcnR5OiAndHJhbnNsYXRlWCcsXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgIHN0YXJ0VmFsdWU6IDAsXG4gICAgICAgICAgICAgICAgZW5kVmFsdWU6IDMwMCxcbiAgICAgICAgICAgICAgICBwcm9wZXJ0eTogJ3RyYW5zbGF0ZVknLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICBzdGFydFZhbHVlOiAwLFxuICAgICAgICAgICAgICAgIGVuZFZhbHVlOiA1MCxcbiAgICAgICAgICAgICAgICBwcm9wZXJ0eTogJ3JvdGF0ZScsXG4gICAgICAgICAgICB9LFxuICAgICAgICBdLFxuICAgIH0sXG5dO1xuY2xhc3MgSGVyb1NlY3Rpb24gZXh0ZW5kcyBDb21wb25lbnQge1xuICAgIGNvbnN0cnVjdG9yKHByb3BzKSB7XG4gICAgICAgIHN1cGVyKHByb3BzKTtcbiAgICAgICAgdGhpcy5zdGF0ZSA9IHtcbiAgICAgICAgfTtcbiAgICB9XG5cbiAgICBjb21wb25lbnREaWRNb3VudCgpIHtcbiAgICAgICAgc2V0VGltZW91dCh0aGlzLmFuaW1hdGUsIDUwMCk7XG4gICAgfVxuXG4gICAgYW5pbWF0ZSA9ICgpID0+IHRoaXMuc2V0U3RhdGUoeyBpc09wZW46ICF0aGlzLnN0YXRlLmlzT3BlbiB9KTtcblxuXG4gICAgcmVuZGVyKCkge1xuICAgICAgICBjb25zdCB7IEhlcm9TZWN0aW9uRGF0YSB9ID0gdGhpcy5wcm9wcztcbiAgICAgICAgY29uc3QgeyBpc09wZW4gfSA9IHRoaXMuc3RhdGU7XG5cbiAgICAgICAgY29uc3QgTWFycXVlc0xpc3QgPSBIZXJvU2VjdGlvbkRhdGEuaXRlbXMubWFwKGVsID0+IHtcbiAgICAgICAgICAgIHJldHVybiAoXG4gICAgICAgICAgICAgICAgPE1hcnF1ZXNJbWFnZSBzcmM9e2VsLm1vYmlsZV9wcm9kdWN0X2ltYWdlLnVybH0gYWx0PXtlbC5tb2JpbGVfcHJvZHVjdF9pbWFnZS5hbHR9IC8+XG4gICAgICAgICAgICApXG4gICAgICAgIH0pXG5cbiAgICAgICAgcmV0dXJuIChcbiAgICAgICAgICAgIDxTZWN0aW9uPlxuICAgICAgICAgICAgICAgIDxXcmFwcGVyPlxuICAgICAgICAgICAgICAgICAgICA8VG9wYmxvY2s+XG4gICAgICAgICAgICAgICAgICAgICAgICA8VGl0bGVDb250YWluZXIgcG9zZT17aXNPcGVuID8gJ29wZW4nIDogJ2Nsb3NlZCd9PlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxTdWJ0aXRsZT57SGVyb1NlY3Rpb25EYXRhLnByaW1hcnkucGFnZV9zdWJ0aXRsZVswXS50ZXh0fTwvU3VidGl0bGU+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPFRpdGxlPntIZXJvU2VjdGlvbkRhdGEucHJpbWFyeS5wYWdlX3RpdGxlWzBdLnRleHR9IDxzcGFuIGNsYXNzTmFtZT1cInVuZGVybGluZWRcIj57SGVyb1NlY3Rpb25EYXRhLnByaW1hcnkudW5kZXJsaW5lZF90aXRsZV93b3JkWzBdLnRleHR9PC9zcGFuPiA8L1RpdGxlPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxMaW5rQ29udGFpbmVyPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8TGluayBocmVmPXtIZXJvU2VjdGlvbkRhdGEucHJpbWFyeS5idXR0b25faHJlZlswXS50ZXh0fT48YSBjbGFzc05hbWU9XCJidG5cIj57SGVyb1NlY3Rpb25EYXRhLnByaW1hcnkuYnV0dG9uWzBdLnRleHR9PC9hPjwvTGluaz5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L0xpbmtDb250YWluZXI+XG4gICAgICAgICAgICAgICAgICAgICAgICA8L1RpdGxlQ29udGFpbmVyPlxuICAgICAgICAgICAgICAgICAgICAgICAgey8qIDxQbHggY2xhc3NOYW1lPSdNeUF3ZXNvbWVQYXJhbGxheCcgcGFyYWxsYXhEYXRhPXtwYXJhbGxheERhdGF9PiAqL31cbiAgICAgICAgICAgICAgICAgICAgICAgIDxJbWFnZU1vbnR1cmUgc3JjPXtIZXJvU2VjdGlvbkRhdGEucHJpbWFyeS5jZW50cmFsX3BhcmFsbGF4X2ltYWdlLnVybH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBhbHQ9e0hlcm9TZWN0aW9uRGF0YS5wcmltYXJ5LmNlbnRyYWxfcGFyYWxsYXhfaW1hZ2UuYWx0fSAvPlxuICAgICAgICAgICAgICAgICAgICAgICAgey8qIDwvUGx4PiAqL31cbiAgICAgICAgICAgICAgICAgICAgICAgIDxQbHggY2xhc3NOYW1lPSdMZWZ0dHJlZScgcGFyYWxsYXhEYXRhPXtwYXJhbGxheExlZnRUcmVlfT5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8TGVmdFRyZWUgc3JjPXtIZXJvU2VjdGlvbkRhdGEucHJpbWFyeS5sZWZ0X3NpZGVfcGFyYWxsYXhfaW1hZ2VfbW9iaWxlLnVybH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYWx0PXtIZXJvU2VjdGlvbkRhdGEucHJpbWFyeS5sZWZ0X3NpZGVfcGFyYWxsYXhfaW1hZ2VfbW9iaWxlLmFsdH0gLz5cbiAgICAgICAgICAgICAgICAgICAgICAgIDwvUGx4PlxuICAgICAgICAgICAgICAgICAgICAgICAgPFBseCBjbGFzc05hbWU9J1JpZ2h0dHJlZScgcGFyYWxsYXhEYXRhPXtwYXJhbGxheFJpZ2h0VHJlZX0+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPFJpZ2h0VHJlZSBzcmM9e0hlcm9TZWN0aW9uRGF0YS5wcmltYXJ5LnJpZ2h0X3NpZGVfcGFyYWxsYXhfaW1hZ2VfbW9iaWxlLnVybH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYWx0PXtIZXJvU2VjdGlvbkRhdGEucHJpbWFyeS5yaWdodF9zaWRlX3BhcmFsbGF4X2ltYWdlX21vYmlsZS5hbHR9IC8+XG4gICAgICAgICAgICAgICAgICAgICAgICA8L1BseD5cbiAgICAgICAgICAgICAgICAgICAgPC9Ub3BibG9jaz5cblxuXG4gICAgICAgICAgICAgICAgICAgIDxCb3R0b21ibG9jaz5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxNYXJxdWVzVGl0bGU+e0hlcm9TZWN0aW9uRGF0YS5wcmltYXJ5LnByb2R1Y3RzX3RpdGxlWzBdLnRleHR9PC9NYXJxdWVzVGl0bGU+XG4gICAgICAgICAgICAgICAgICAgICAgICA8TWFycXVlc0NvbnRhaW5lcj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8TWFycXVlc1NsaWRlcj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAge01hcnF1ZXNMaXN0fVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvTWFycXVlc1NsaWRlcj5cbiAgICAgICAgICAgICAgICAgICAgICAgIDwvTWFycXVlc0NvbnRhaW5lcj5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxMaW5rIGhyZWY9e0hlcm9TZWN0aW9uRGF0YS5wcmltYXJ5LnByb2R1Y3RzX2J1dHRvbl9ocmVmWzBdLnRleHR9PjxhIGNsYXNzTmFtZT1cImJ0blwiIHN0eWxlPXt7IG1hcmdpblRvcDogXCI1MHB4XCIsIG1hcmdpbkJvdHRvbTogXCI1MHB4XCIgfX0gPntIZXJvU2VjdGlvbkRhdGEucHJpbWFyeS5wcm9kdWN0c19idXR0b25bMF0udGV4dH08L2E+PC9MaW5rPlxuICAgICAgICAgICAgICAgICAgICA8L0JvdHRvbWJsb2NrPlxuICAgICAgICAgICAgICAgIDwvV3JhcHBlcj5cbiAgICAgICAgICAgICAgICA8c3R5bGUganN4IGdsb2JhbD5cbiAgICAgICAgICAgICAgICAgICAge2BcbiAgICAgICAgICAgICAgICAgICAgLk15QXdlc29tZVBhcmFsbGF4e1xuICAgICAgICAgICAgICAgICAgICAgICAgei1pbmRleDogMjtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICBzcGFuLnVuZGVybGluZWR7XG4gICAgICAgICAgICAgICAgICAgICAgICBib3JkZXI6IG5vbmU7XG4gICAgICAgICAgICAgICAgICAgICAgICBib3JkZXItYm90dG9tOiA0MHB4IHNvbGlkO1xuICAgICAgICAgICAgICAgICAgICAgICAgYm9yZGVyLWltYWdlOiB1cmwoJy9zdGF0aWMvaW1hZ2VzL0hvbWVQYWdlL1NlY3Rpb24xL0hvbWVwYWdlX2hlcm9zZWN0aW9uX2ljb25fd29yZGxpbmUuc3ZnJykgNDA7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgLkxlZnR0cmVle1xuICAgICAgICAgICAgICAgICAgICAgICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgICAgICAgICAgICAgICAgICAgICAgYm90dG9tOiAwO1xuICAgICAgICAgICAgICAgICAgICAgICAgbGVmdDogMDtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAuUmlnaHR0cmVle1xuICAgICAgICAgICAgICAgICAgICAgICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgICAgICAgICAgICAgICAgICAgICAgdG9wOiAxNSU7XG4gICAgICAgICAgICAgICAgICAgICAgICByaWdodDogMDtcbiAgICAgICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgICAgIGB9XG4gICAgICAgICAgICAgICAgPC9zdHlsZT5cbiAgICAgICAgICAgIDwvU2VjdGlvbj5cbiAgICAgICAgKTtcbiAgICB9XG59XG5cbmV4cG9ydCBkZWZhdWx0IEhlcm9TZWN0aW9uO1xuXG5jb25zdCBTZWN0aW9uID0gc3R5bGVkLmRpdmBcbndpZHRoOiAxMDB2dztcbmBcbmNvbnN0IFdyYXBwZXIgPSBzdHlsZWQuZGl2YFxud2lkdGg6IDEwMCU7XG5oZWlnaHQ6IDEwMCU7XG5kaXNwbGF5OiBmbGV4O1xuZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbmp1c3RpZnktY29udGVudDogY2VudGVyO1xuYWxpZ24taXRlbXM6IHNwYWNlLWV2ZW5seTtcbmBcbmNvbnN0IFRvcGJsb2NrID0gc3R5bGVkLmRpdmBcbndpZHRoOiAxMDAlO1xuaGVpZ2h0OiA2MDBweDtcbmJhY2tncm91bmQtaW1hZ2U6IHVybCgnL3N0YXRpYy9pbWFnZXMvQmVpZ2VfYmFja2dyb3VuZC1taW4ucG5nJyk7XG5iYWNrZ3JvdW5kLXNpemU6IGNvdmVyO1xuZGlzcGxheTogZmxleDtcbmZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG5hbGlnbi1pdGVtczogY2VudGVyO1xucG9zaXRpb246IHJlbGF0aXZlO1xub3ZlcmZsb3c6IHZpc2libGU7XG5gXG5jb25zdCBUaXRsZUNvbnRhaW5lciA9IHN0eWxlZChBbmltYXRlZFRpdGxlQ29udGFpbmVyKWBcbm1hcmdpbi10b3A6IDYwcHg7XG53aWR0aDogOTAlO1xuZGlzcGxheTogZmxleDtcbmZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG5hbGlnbi1pdGVtczogY2VudGVyO1xuYFxuY29uc3QgVGl0bGUgPSBzdHlsZWQoQW5pbWF0ZWRUaXRsZSlgXG5tYXJnaW4tdG9wOiAwO1xubWFyZ2luLWJvdHRvbTogOTBweDtcbmZvbnQtc2l6ZTogNDVweDtcbmBcblxuY29uc3QgU3VidGl0bGUgPSBzdHlsZWQoQW5pbWF0ZWRTdWJ0aXRsZSlgXG5tYXJnaW4tdG9wOiAxMDBweDtcbm9wYWNpdHk6IDA7XG5mb250LXNpemU6IDE1cHg7XG5gXG5cbmNvbnN0IExpbmtDb250YWluZXIgPSBzdHlsZWQoQW5pbWF0ZWRMaW5rQ29udGFpbmVyKWBcbm9wYWNpdHk6IDA7XG5gXG5cbmNvbnN0IEltYWdlTW9udHVyZSA9IHN0eWxlZC5pbWdgXG5wb3NpdGlvbjogYWJzb2x1dGU7XG5ib3R0b206IC0zMHB4O1xud2lkdGg6IDMzN3B4O1xuaGVpZ2h0OiAxMDhweDtcbmBcbmNvbnN0IExlZnRUcmVlID0gc3R5bGVkLmltZ2BcbmBcbmNvbnN0IFJpZ2h0VHJlZSA9IHN0eWxlZC5pbWdgXG5gXG5jb25zdCBCb3R0b21ibG9jayA9IHN0eWxlZC5kaXZgXG53aWR0aDogMTAwJTtcbmRpc3BsYXk6IGZsZXg7XG5mbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuanVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG5hbGlnbi1pdGVtczogY2VudGVyO1xuYFxuXG5jb25zdCBNYXJxdWVzVGl0bGUgPSBzdHlsZWQuaDNgXG5tYXJnaW4tdG9wOiAxNSU7XG5tYXJnaW4tYm90dG9tOiAwO1xuYFxuXG5jb25zdCBNYXJxdWVzQ29udGFpbmVyID0gc3R5bGVkLmRpdmBcbmRpc3BsYXk6IGZsZXg7XG5gXG5cblxuY29uc3QgTWFycXVlc1NsaWRlciA9IHN0eWxlZC5zZWN0aW9uYFxuQG1lZGlhIChtYXgtd2lkdGg6IDc2OHB4KXtcbiAgICBtYXJnaW4tdG9wOiAxMCU7XG4gICAgd2lkdGg6IDk1JTtcbiAgICAvKiBwYWRkaW5nLWxlZnQ6IDUlOyAqL1xuICAgIG92ZXJmbG93LXg6IHNjcm9sbDtcbiAgICAtd2Via2l0LW92ZXJmbG93LXNjcm9sbGluZzogdG91Y2g7XG4gICAgc2Nyb2xsLWJlaGF2aW9yOiBzbW9vdGg7XG4gICAgd2hpdGUtc3BhY2U6IG5vd3JhcDtcbiAgICBtYXJnaW4tbGVmdDogNSU7XG4gICAgbWFyZ2luLXJpZ2h0OiA1JTtcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6IGZsZXgtc3RhcnQ7XG4gICAgcGFkZGluZy1ib3R0b206IDEwJTtcbn1cbiAgICA6Oi13ZWJraXQtc2Nyb2xsYmFye1xuICAgICAgICB3aWR0aDogM3B4O1xuICAgICAgICBoZWlnaHQ6IDJweDtcbiAgICAgIH1cbiAgICA6Oi13ZWJraXQtc2Nyb2xsYmFyLXRodW1iIHtcbiAgICAgICAgYmFja2dyb3VuZDogdmFyKC0tZGFyay1ibHVlLWdyZXkpO1xuICAgIH1cbiAgICA6Oi13ZWJraXQtc2Nyb2xsYmFyLXRyYWNrLXBpZWNlIHtcbiAgICAgICAgYmFja2dyb3VuZDogcmdiYSgyMCwgNTcsIDQ5LCAwLjMpO1xuICAgICAgICBib3JkZXItcmFkaXVzOiAxMHB4O1xuICAgIH1cbiAgICBcbmBcblxuY29uc3QgTWFycXVlc0ltYWdlID0gc3R5bGVkLmltZ2BcbkBtZWRpYSAobWF4LXdpZHRoOiA3NjhweCl7XG4gICAgd2lkdGg6IDYwJTtcbiAgICBwYWRkaW5nLXJpZ2h0OiA3JTtcbn1cbmAiXX0= */\n/*@ sourceURL=/home/zamama/code/01-Projects/01-NextJsWebsites/la-rochelle-optique/components/HomePage/Mobile/Section1.js */"));
    }
  }]);
}(react__WEBPACK_IMPORTED_MODULE_9__["Component"]);
/* harmony default export */ __webpack_exports__["default"] = (HeroSection);
var Section = styled_components__WEBPACK_IMPORTED_MODULE_11___default.a.div(_templateObject || (_templateObject = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nwidth: 100vw;\n"])));
var Wrapper = styled_components__WEBPACK_IMPORTED_MODULE_11___default.a.div(_templateObject2 || (_templateObject2 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nwidth: 100%;\nheight: 100%;\ndisplay: flex;\nflex-direction: column;\njustify-content: center;\nalign-items: space-evenly;\n"])));
var Topblock = styled_components__WEBPACK_IMPORTED_MODULE_11___default.a.div(_templateObject3 || (_templateObject3 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nwidth: 100%;\nheight: 600px;\nbackground-image: url('/static/images/Beige_background-min.png');\nbackground-size: cover;\ndisplay: flex;\nflex-direction: column;\nalign-items: center;\nposition: relative;\noverflow: visible;\n"])));
var TitleContainer = styled_components__WEBPACK_IMPORTED_MODULE_11___default()(AnimatedTitleContainer)(_templateObject4 || (_templateObject4 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nmargin-top: 60px;\nwidth: 90%;\ndisplay: flex;\nflex-direction: column;\nalign-items: center;\n"])));
var Title = styled_components__WEBPACK_IMPORTED_MODULE_11___default()(AnimatedTitle)(_templateObject5 || (_templateObject5 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nmargin-top: 0;\nmargin-bottom: 90px;\nfont-size: 45px;\n"])));
var Subtitle = styled_components__WEBPACK_IMPORTED_MODULE_11___default()(AnimatedSubtitle)(_templateObject6 || (_templateObject6 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nmargin-top: 100px;\nopacity: 0;\nfont-size: 15px;\n"])));
var LinkContainer = styled_components__WEBPACK_IMPORTED_MODULE_11___default()(AnimatedLinkContainer)(_templateObject7 || (_templateObject7 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nopacity: 0;\n"])));
var ImageMonture = styled_components__WEBPACK_IMPORTED_MODULE_11___default.a.img(_templateObject8 || (_templateObject8 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nposition: absolute;\nbottom: -30px;\nwidth: 337px;\nheight: 108px;\n"])));
var LeftTree = styled_components__WEBPACK_IMPORTED_MODULE_11___default.a.img(_templateObject9 || (_templateObject9 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\n"])));
var RightTree = styled_components__WEBPACK_IMPORTED_MODULE_11___default.a.img(_templateObject10 || (_templateObject10 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\n"])));
var Bottomblock = styled_components__WEBPACK_IMPORTED_MODULE_11___default.a.div(_templateObject11 || (_templateObject11 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nwidth: 100%;\ndisplay: flex;\nflex-direction: column;\njustify-content: center;\nalign-items: center;\n"])));
var MarquesTitle = styled_components__WEBPACK_IMPORTED_MODULE_11___default.a.h3(_templateObject12 || (_templateObject12 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nmargin-top: 15%;\nmargin-bottom: 0;\n"])));
var MarquesContainer = styled_components__WEBPACK_IMPORTED_MODULE_11___default.a.div(_templateObject13 || (_templateObject13 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\ndisplay: flex;\n"])));
var MarquesSlider = styled_components__WEBPACK_IMPORTED_MODULE_11___default.a.section(_templateObject14 || (_templateObject14 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\n@media (max-width: 768px){\n    margin-top: 10%;\n    width: 95%;\n    /* padding-left: 5%; */\n    overflow-x: scroll;\n    -webkit-overflow-scrolling: touch;\n    scroll-behavior: smooth;\n    white-space: nowrap;\n    margin-left: 5%;\n    margin-right: 5%;\n    justify-content: flex-start;\n    padding-bottom: 10%;\n}\n    ::-webkit-scrollbar{\n        width: 3px;\n        height: 2px;\n      }\n    ::-webkit-scrollbar-thumb {\n        background: var(--dark-blue-grey);\n    }\n    ::-webkit-scrollbar-track-piece {\n        background: rgba(20, 57, 49, 0.3);\n        border-radius: 10px;\n    }\n    \n"])));
var MarquesImage = styled_components__WEBPACK_IMPORTED_MODULE_11___default.a.img(_templateObject15 || (_templateObject15 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\n@media (max-width: 768px){\n    width: 60%;\n    padding-right: 7%;\n}\n"])));

/***/ }),

/***/ "./components/HomePage/Mobile/Section4.js":
/*!************************************************!*\
  !*** ./components/HomePage/Mobile/Section4.js ***!
  \************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/core-js/reflect/construct */ "./node_modules/@babel/runtime-corejs2/core-js/reflect/construct.js");
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral */ "./node_modules/@babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/classCallCheck */ "./node_modules/@babel/runtime-corejs2/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/createClass */ "./node_modules/@babel/runtime-corejs2/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/possibleConstructorReturn */ "./node_modules/@babel/runtime-corejs2/helpers/esm/possibleConstructorReturn.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/getPrototypeOf */ "./node_modules/@babel/runtime-corejs2/helpers/esm/getPrototypeOf.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/inherits */ "./node_modules/@babel/runtime-corejs2/helpers/esm/inherits.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! styled-components */ "styled-components");
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(styled_components__WEBPACK_IMPORTED_MODULE_8__);







var _templateObject, _templateObject2, _templateObject3, _templateObject4, _templateObject5, _templateObject6, _templateObject7, _templateObject8;
function _callSuper(t, o, e) { return o = Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(o), Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__["default"])(t, _isNativeReflectConstruct() ? _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(o, e || [], Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(t).constructor) : o.apply(t, e)); }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }


var Section4 = /*#__PURE__*/function (_Component) {
  function Section4(props) {
    var _this;
    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__["default"])(this, Section4);
    _this = _callSuper(this, Section4, [props]);
    _this.state = {
      currentIndex: 100
    };
    return _this;
  }
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__["default"])(Section4, _Component);
  return Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__["default"])(Section4, [{
    key: "render",
    value: function render() {
      var _this2 = this;
      var Section4Data = this.props.Section4Data;
      var CadresList = Section4Data.items.map(function (el, index) {
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(CadreItem, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(CadreImage, {
          src: el.item_image_mobile.url,
          alt: el.item_image_mobile.alt
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(CadreImageHover, {
          src: el.item_image_overlay_mobile.url,
          alt: el.item_image_overlay_mobile.alt,
          style: {
            opacity: _this2.state.currentIndex == index ? '1' : '0'
          }
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(ItemButton, {
          onClick: function onClick() {
            return _this2.setState({
              currentIndex: index
            });
          }
        }, "Lire"));
      });
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(Section, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(Wrapper, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(Paragraph, null, Section4Data.primary.section_title[0].text), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(CadreSlider, null, CadresList)));
    }
  }]);
}(react__WEBPACK_IMPORTED_MODULE_7__["Component"]);
/* harmony default export */ __webpack_exports__["default"] = (Section4);
var Section = styled_components__WEBPACK_IMPORTED_MODULE_8___default.a.div(_templateObject || (_templateObject = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nwidth: 100vw;\nbackground-color: #f2f2ed;\nposition: relative;\noverflow: visible;\nz-index: 0;\n@media (max-width: 768px){\n  padding-bottom: 10%;\n\n}\n"])));
var Wrapper = styled_components__WEBPACK_IMPORTED_MODULE_8___default.a.div(_templateObject2 || (_templateObject2 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nwidth: 100%;\nheight: 100%;\ndisplay: flex;\nflex-direction: column;\njustify-content: flex-end;\n"])));
var Paragraph = styled_components__WEBPACK_IMPORTED_MODULE_8___default.a.p(_templateObject3 || (_templateObject3 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nwidth: 45%;\nfont-family: GTSectraDisplayTrial-Super;\nfont-size: 43px;\nfont-weight: normal;\nfont-style: normal;\nfont-stretch: normal;\nline-height: 1.33;\nletter-spacing: normal;\ncolor: var(--dark-grey);\n@media (max-width: 768px){\n    font-size: 30px;\n    width: 90%;\n    margin-left: 5%;\n}\n"])));
var CadreSlider = styled_components__WEBPACK_IMPORTED_MODULE_8___default.a.section(_templateObject4 || (_templateObject4 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\n@media (max-width: 768px){\n    display: flex;\n    margin-top: 10%;\n    width: 90%;\n    margin-left: 5%;\n    margin-right: 5%;\n    overflow-x: scroll;\n    -webkit-overflow-scrolling: touch;\n    scroll-behavior: smooth;\n    white-space: nowrap;\n    justify-content: flex-start;\n    padding-bottom: 10%;\n}\n    ::-webkit-scrollbar{\n        width: 3px;\n        height: 2px;\n      }\n    ::-webkit-scrollbar-thumb {\n        background: var(--dark-blue-grey);;\n    }\n    ::-webkit-scrollbar-track-piece {\n        background: rgba(20, 57, 49, 0.3);\n        border-radius: 10px;\n    }\n"])));

// ------------------------Cadre--------------------

var CadreItem = styled_components__WEBPACK_IMPORTED_MODULE_8___default.a.div(_templateObject5 || (_templateObject5 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\ndisplay: flex;\nposition: relative;\nwidth: 100%;\n"])));
var CadreImageHover = styled_components__WEBPACK_IMPORTED_MODULE_8___default.a.img(_templateObject6 || (_templateObject6 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nwidth: 230px;\nposition: absolute;\ntop: 0;\nleft: 0;\nright: 0;\nbottom: 0;\nopacity: 0;\ntransition: all 0.5s ease;\n&:hover{\n    opacity: 1;\n}\n"])));
var ItemButton = styled_components__WEBPACK_IMPORTED_MODULE_8___default.a.button(_templateObject7 || (_templateObject7 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nposition: absolute;\nbottom: 20px;\nright: 35px;\ntext-decoration: none;\npadding: 15px 20px;\nfont-size: 17px;\nfont-weight: normal;\nfont-stretch: normal;\nfont-style: normal;\nline-height: 1.06;\nletter-spacing: normal;\ncolor: #ffffff;\ntext-align: center;\nborder: solid 2px #143931;\nborder-radius: 15px;\ncolor: #143931;\ntransition: all 0.5s ease;\ncursor: pointer;\nbackground-color: transparent;\n:focus {\n    outline: 0;\n}\n"])));
var CadreImage = styled_components__WEBPACK_IMPORTED_MODULE_8___default.a.img(_templateObject8 || (_templateObject8 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\n@media (max-width: 768px){\n    width: 230px;\n    padding-right: 7%;\n}\n"])));

/***/ }),

/***/ "./components/HomePage/Mobile/Section6.js":
/*!************************************************!*\
  !*** ./components/HomePage/Mobile/Section6.js ***!
  \************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/core-js/reflect/construct */ "./node_modules/@babel/runtime-corejs2/core-js/reflect/construct.js");
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral */ "./node_modules/@babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/classCallCheck */ "./node_modules/@babel/runtime-corejs2/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/createClass */ "./node_modules/@babel/runtime-corejs2/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/possibleConstructorReturn */ "./node_modules/@babel/runtime-corejs2/helpers/esm/possibleConstructorReturn.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/getPrototypeOf */ "./node_modules/@babel/runtime-corejs2/helpers/esm/getPrototypeOf.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/inherits */ "./node_modules/@babel/runtime-corejs2/helpers/esm/inherits.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/defineProperty */ "./node_modules/@babel/runtime-corejs2/helpers/esm/defineProperty.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! styled-components */ "styled-components");
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(styled_components__WEBPACK_IMPORTED_MODULE_9__);
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! next/link */ "./node_modules/next/link.js");
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_10___default = /*#__PURE__*/__webpack_require__.n(next_link__WEBPACK_IMPORTED_MODULE_10__);
/* harmony import */ var _LunettesSlider_Slider__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../LunettesSlider/Slider */ "./components/LunettesSlider/Slider.js");
/* harmony import */ var _UnderlinedTitleTextButton__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../UnderlinedTitleTextButton */ "./components/UnderlinedTitleTextButton/index.js");








var _templateObject, _templateObject2, _templateObject3, _templateObject4, _templateObject5, _templateObject6, _templateObject7, _templateObject8, _templateObject9, _templateObject10, _templateObject11, _templateObject12;
function _callSuper(t, o, e) { return o = Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(o), Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__["default"])(t, _isNativeReflectConstruct() ? _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(o, e || [], Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(t).constructor) : o.apply(t, e)); }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }





var Section6 = /*#__PURE__*/function (_Component) {
  function Section6(props) {
    var _this;
    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__["default"])(this, Section6);
    _this = _callSuper(this, Section6, [props]);
    Object(_babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_7__["default"])(_this, "slideWidth", function () {
      return document.querySelector('.one-slide').clientWidth;
    });
    Object(_babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_7__["default"])(_this, "goToPrevious", function () {
      if (_this.state.currentIndex === 0) return;
      _this.setState(function (prevState) {
        return {
          currentIndex: prevState.currentIndex - 1,
          translateValue: prevState.translateValue + _this.slideWidth()
        };
      });
    });
    Object(_babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_7__["default"])(_this, "goToNext", function () {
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
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__["default"])(Section6, _Component);
  return Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__["default"])(Section6, [{
    key: "render",
    value: function render() {
      var _this2 = this;
      var data = this.props.data;
      var Positions = data.items.map(function (el, index) {
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(Position, {
          length: data.items.length,
          color: _this2.state.currentIndex == index ? 'white' : 'grey'
        });
      });
      var Animations = data.items.map(function (el) {
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(AnimationDivContainer, {
          className: "one-slide"
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(_LunettesSlider_Slider__WEBPACK_IMPORTED_MODULE_11__["default"], {
          shineYou: true,
          data: el
        }));
      });
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(Section, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(Wrapper, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(Section7, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(_UnderlinedTitleTextButton__WEBPACK_IMPORTED_MODULE_12__["default"], {
        subtitle: "Une \xE9quipe de",
        title: "Choc",
        align: "center"
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(AnimationSliderContainer, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(AnimationWrapper, {
        style: {
          transform: "translateX(".concat(this.state.translateValue, "px)"),
          transition: 'transform ease-out 0.5s'
        }
      }, Animations)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(SlidePositionContainer, null, Positions), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(ControlButtonContainer, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(ButtonLeft, {
        onClick: this.goToPrevious
      }, "Pr\xE9c\xE9dent"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(ButtonRight, {
        onClick: this.goToNext
      }, "Suivant"))));
    }
  }]);
}(react__WEBPACK_IMPORTED_MODULE_8__["Component"]);
/* harmony default export */ __webpack_exports__["default"] = (Section6);
var Section7 = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.section(_templateObject || (_templateObject = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nwidth: 100%;\ndisplay: flex;\n@media (max-width: 768px){\n    flex-direction: column;\n    height: auto;\n}\n"])));
var Section = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject2 || (_templateObject2 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nwidth: 100vw;\nbackground-color: #f2f2ed;\nposition: relative;\noverflow: visible;\nz-index: 0;\n"])));
var Wrapper = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject3 || (_templateObject3 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nwidth: 100%;\nheight: 100%;\ndisplay: flex;\nflex-direction: column;\njustify-content: flex-end;\n"])));

// --------------------------Animated Two Slider-------------------------

var AnimationSliderContainer = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject4 || (_templateObject4 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nwidth: 90vw;\nmargin-left: 5vw;\ntransition: all ease 0.5s;\ndisplay: flex;\noverflow-x: hidden;\n"])));
var AnimationWrapper = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject5 || (_templateObject5 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nwidth: 100%;\ndisplay: flex;\n"])));
var AnimationDivContainer = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject6 || (_templateObject6 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nwidth: 100%;\n"])));

// -------------------Buttons-----------------------------

var ControlButtonContainer = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject7 || (_templateObject7 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nwidth: 100%;\npadding: 5%;\ndisplay: flex;\njustify-content: space-between;\nbackground-color: var(--dark-blue-grey);\nbox-sizing: border-box;\n"])));
var GreenButton = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.button(_templateObject8 || (_templateObject8 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nwidth: 115px;\ntext-decoration: none;\npadding: 15px 20px;\nfont-size: 17px;\nfont-weight: normal;\nfont-style: normal;\nfont-stretch: normal;\nline-height: 1.06;\nletter-spacing: normal;\ntext-align: center;\nborder: solid 1px white;\nborder-radius: 15px;\ncolor: white;\ntransition: all 0.5s ease;\ncursor: pointer;\nbackground-color: transparent;\n:focus {\n    outline: 0;\n}\n"])));
var ButtonLeft = styled_components__WEBPACK_IMPORTED_MODULE_9___default()(GreenButton)(_templateObject9 || (_templateObject9 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])([""])));
var ButtonRight = styled_components__WEBPACK_IMPORTED_MODULE_9___default()(GreenButton)(_templateObject10 || (_templateObject10 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])([""])));

// ----------------------Dots----------------------------

var SlidePositionContainer = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject11 || (_templateObject11 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nbox-sizing: border-box;\ndisplay: flex;\njustify-content: space-between;\nwidth: 100%;\npadding-left: 5%;\npadding-right: 5%;\npadding-top: 30px;\npadding-bottom: 10px;\nbackground-color: var(--dark-blue-grey);\n"])));
var Position = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject12 || (_templateObject12 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nwidth: ", " ;\nheight: 2px;\nbackground-color: ", ";\n@media (max-width: 768px){\n  width: ", " ;\n}\n"])), function (props) {
  return "calc(100% / (".concat(props.length, " + 1))");
}, function (props) {
  return props.color;
}, function (props) {
  return "calc(90% / (".concat(props.length, " + 1))");
});

/***/ }),

/***/ "./components/HomePage/Sections/HeroSection.js":
/*!*****************************************************!*\
  !*** ./components/HomePage/Sections/HeroSection.js ***!
  \*****************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/core-js/reflect/construct */ "./node_modules/@babel/runtime-corejs2/core-js/reflect/construct.js");
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral */ "./node_modules/@babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/classCallCheck */ "./node_modules/@babel/runtime-corejs2/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/createClass */ "./node_modules/@babel/runtime-corejs2/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/possibleConstructorReturn */ "./node_modules/@babel/runtime-corejs2/helpers/esm/possibleConstructorReturn.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/getPrototypeOf */ "./node_modules/@babel/runtime-corejs2/helpers/esm/getPrototypeOf.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/inherits */ "./node_modules/@babel/runtime-corejs2/helpers/esm/inherits.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/defineProperty */ "./node_modules/@babel/runtime-corejs2/helpers/esm/defineProperty.js");
/* harmony import */ var styled_jsx_style__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! styled-jsx/style */ "./node_modules/styled-jsx/style.js");
/* harmony import */ var styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(styled_jsx_style__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_9__);
/* harmony import */ var react_pose__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! react-pose */ "react-pose");
/* harmony import */ var react_pose__WEBPACK_IMPORTED_MODULE_10___default = /*#__PURE__*/__webpack_require__.n(react_pose__WEBPACK_IMPORTED_MODULE_10__);
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! styled-components */ "styled-components");
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_11___default = /*#__PURE__*/__webpack_require__.n(styled_components__WEBPACK_IMPORTED_MODULE_11__);
/* harmony import */ var react_plx__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! react-plx */ "react-plx");
/* harmony import */ var react_plx__WEBPACK_IMPORTED_MODULE_12___default = /*#__PURE__*/__webpack_require__.n(react_plx__WEBPACK_IMPORTED_MODULE_12__);
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! next/link */ "./node_modules/next/link.js");
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_13___default = /*#__PURE__*/__webpack_require__.n(next_link__WEBPACK_IMPORTED_MODULE_13__);








var _templateObject, _templateObject2, _templateObject3, _templateObject4, _templateObject5, _templateObject6, _templateObject7, _templateObject8, _templateObject9, _templateObject10, _templateObject11, _templateObject12, _templateObject13, _templateObject14, _templateObject15, _templateObject16;

function _callSuper(t, o, e) { return o = Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(o), Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__["default"])(t, _isNativeReflectConstruct() ? _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(o, e || [], Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(t).constructor) : o.apply(t, e)); }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }





var AnimatedTitleContainer = react_pose__WEBPACK_IMPORTED_MODULE_10___default.a.div({
  open: {
    delayChildren: 1000,
    staggerChildren: 200
  },
  closed: {
    delay: 300
  }
});
var AnimatedTitle = react_pose__WEBPACK_IMPORTED_MODULE_10___default.a.h1({
  open: {
    y: '0%',
    opacity: 1
  },
  closed: {
    y: '30%',
    opacity: 0
  }
});
var AnimatedSubtitle = react_pose__WEBPACK_IMPORTED_MODULE_10___default.a.h4({
  open: {
    y: '0%',
    opacity: 1
  },
  closed: {
    y: '100%',
    opacity: 0
  }
});
var AnimatedLinkContainer = react_pose__WEBPACK_IMPORTED_MODULE_10___default.a.div({
  open: {
    y: '0%',
    opacity: 1
  },
  closed: {
    y: '-100%',
    opacity: 0
  }
});
var AnimatedMonture = react_pose__WEBPACK_IMPORTED_MODULE_10___default.a.img({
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
var HeroSection = /*#__PURE__*/function (_Component) {
  function HeroSection(props) {
    var _this;
    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__["default"])(this, HeroSection);
    _this = _callSuper(this, HeroSection, [props]);
    Object(_babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_7__["default"])(_this, "animate", function () {
      return _this.setState({
        isOpen: !_this.state.isOpen
      });
    });
    _this.state = {};
    return _this;
  }
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__["default"])(HeroSection, _Component);
  return Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__["default"])(HeroSection, [{
    key: "componentDidMount",
    value: function componentDidMount() {
      setTimeout(this.animate, 500);
    }
  }, {
    key: "render",
    value: function render() {
      var HeroSectionData = this.props.HeroSectionData;
      var isOpen = this.state.isOpen;
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(Section, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(Wrapper, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(Topblock, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(TitleContainer, {
        pose: isOpen ? 'open' : 'closed'
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(Subtitle, null, HeroSectionData.primary.page_subtitle[0].text), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(Title, null, HeroSectionData.primary.page_title[0].text, " ", /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("span", {
        className: "jsx-626952044" + " " + "underlined"
      }, HeroSectionData.primary.underlined_title_word[0].text), " "), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(LinkContainer, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_13___default.a, {
        href: HeroSectionData.primary.button_href[0].text
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("a", {
        style: {
          padding: "17px 45px"
        },
        id: "gtm-hp-marques",
        className: "jsx-626952044" + " " + "btn"
      }, HeroSectionData.primary.button[0].text)))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(react_plx__WEBPACK_IMPORTED_MODULE_12___default.a, {
        className: "MyAwesomeParallax",
        parallaxData: parallaxData
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(ImageMonture, {
        pose: isOpen ? 'open' : 'closed',
        src: HeroSectionData.primary.central_parallax_image.url,
        alt: HeroSectionData.primary.central_parallax_image.alt
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(react_plx__WEBPACK_IMPORTED_MODULE_12___default.a, {
        className: "Lefttree",
        parallaxData: parallaxLeftTree
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(LeftTree, {
        src: HeroSectionData.primary.left_side_parallax_image.url,
        alt: HeroSectionData.primary.left_side_parallax_image.alt
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(react_plx__WEBPACK_IMPORTED_MODULE_12___default.a, {
        className: "Righttree",
        parallaxData: parallaxRightTree
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(RightTree, {
        src: HeroSectionData.primary.right_side_parallax_image.url,
        alt: HeroSectionData.primary.right_side_parallax_image.alt
      }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(Bottomblock, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(MarquesTitle, null, HeroSectionData.primary.products_title[0].text), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(MarquesContainer, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(MarqueElement, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(Marque, {
        src: HeroSectionData.items[0].product_image.url,
        alt: HeroSectionData.items[0].product_image.alt
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(MarqueHover, {
        src: HeroSectionData.items[0].product_image_overlay.url,
        alt: HeroSectionData.items[0].product_image_overlay.alt
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(MarqueElement, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(Marque, {
        src: HeroSectionData.items[1].product_image.url,
        alt: HeroSectionData.items[1].product_image.alt
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(MarqueHover, {
        src: HeroSectionData.items[1].product_image_overlay.url,
        alt: HeroSectionData.items[1].product_image_overlay.alt
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(MarqueElement, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(Marque, {
        src: HeroSectionData.items[2].product_image.url,
        alt: HeroSectionData.items[2].product_image.alt
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(MarqueHover, {
        src: HeroSectionData.items[2].product_image_overlay.url,
        alt: HeroSectionData.items[2].product_image_overlay.alt
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(MarqueElement, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(Marque, {
        src: HeroSectionData.items[3].product_image.url,
        alt: HeroSectionData.items[3].product_image.alt
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(MarqueHover, {
        src: HeroSectionData.items[3].product_image_overlay.url,
        alt: HeroSectionData.items[3].product_image_overlay.alt
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(MarqueElement, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(Marque, {
        src: HeroSectionData.items[4].product_image.url,
        alt: HeroSectionData.items[4].product_image.alt
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(MarqueHover, {
        src: HeroSectionData.items[4].product_image_overlay.url,
        alt: HeroSectionData.items[4].product_image_overlay.alt
      }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_13___default.a, {
        href: HeroSectionData.primary.products_button_href[0].text
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("a", {
        style: {
          marginTop: "100px"
        },
        className: "jsx-626952044" + " " + "btn"
      }, HeroSectionData.primary.products_button[0].text)))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a, {
        id: "626952044"
      }, ".MyAwesomeParallax{z-index:2;}span.underlined{border:none;border-bottom:40px solid;border-image:url('/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg') 40;}.Lefttree{position:absolute;bottom:0;left:0;}.Righttree{position:absolute;bottom:0;right:0;}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9ob21lL3phbWFtYS9jb2RlLzAxLVByb2plY3RzLzAxLU5leHRKc1dlYnNpdGVzL2xhLXJvY2hlbGxlLW9wdGlxdWUvY29tcG9uZW50cy9Ib21lUGFnZS9TZWN0aW9ucy9IZXJvU2VjdGlvbi5qcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFxTHFCLEFBR21DLEFBR0UsQUFLTSxBQUtBLFVBWnRCLEVBRzZCLE1BS2hCLEFBS0EsU0FKRixBQUtDLE9BSlosQ0FLQSxFQVhtRywrRkFDbkciLCJmaWxlIjoiL2hvbWUvemFtYW1hL2NvZGUvMDEtUHJvamVjdHMvMDEtTmV4dEpzV2Vic2l0ZXMvbGEtcm9jaGVsbGUtb3B0aXF1ZS9jb21wb25lbnRzL0hvbWVQYWdlL1NlY3Rpb25zL0hlcm9TZWN0aW9uLmpzIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IFJlYWN0LCB7IENvbXBvbmVudCB9IGZyb20gJ3JlYWN0JztcbmltcG9ydCBwb3NlZCBmcm9tICdyZWFjdC1wb3NlJztcbmltcG9ydCBzdHlsZWQgZnJvbSBcInN0eWxlZC1jb21wb25lbnRzXCJcbmltcG9ydCBQbHggZnJvbSAncmVhY3QtcGx4JztcblxuaW1wb3J0IExpbmsgZnJvbSBcIm5leHQvbGlua1wiXG5cblxuY29uc3QgQW5pbWF0ZWRUaXRsZUNvbnRhaW5lciA9IHBvc2VkLmRpdih7XG4gICAgb3Blbjoge1xuICAgICAgICBkZWxheUNoaWxkcmVuOiAxMDAwLFxuICAgICAgICBzdGFnZ2VyQ2hpbGRyZW46IDIwMFxuICAgIH0sXG4gICAgY2xvc2VkOiB7IGRlbGF5OiAzMDAgfVxufSk7XG5cbmNvbnN0IEFuaW1hdGVkVGl0bGUgPSBwb3NlZC5oMSh7XG4gICAgb3BlbjogeyB5OiAnMCUnLCBvcGFjaXR5OiAxIH0sXG4gICAgY2xvc2VkOiB7IHk6ICczMCUnLCBvcGFjaXR5OiAwIH1cbn0pO1xuXG5jb25zdCBBbmltYXRlZFN1YnRpdGxlID0gcG9zZWQuaDQoe1xuICAgIG9wZW46IHsgeTogJzAlJywgb3BhY2l0eTogMSB9LFxuICAgIGNsb3NlZDogeyB5OiAnMTAwJScsIG9wYWNpdHk6IDAgfVxufSk7XG5cbmNvbnN0IEFuaW1hdGVkTGlua0NvbnRhaW5lciA9IHBvc2VkLmRpdih7XG4gICAgb3BlbjogeyB5OiAnMCUnLCBvcGFjaXR5OiAxIH0sXG4gICAgY2xvc2VkOiB7IHk6ICctMTAwJScsIG9wYWNpdHk6IDAgfVxufSk7XG5cbmNvbnN0IEFuaW1hdGVkTW9udHVyZSA9IHBvc2VkLmltZyh7XG4gICAgb3BlbjogeyB5OiAnMCUnLCBvcGFjaXR5OiAxLCBkZWxheTogMTAwMCwgfSxcbiAgICBjbG9zZWQ6IHsgeTogJy0xMDAlJywgb3BhY2l0eTogMCB9XG59KTtcblxuY29uc3QgcGFyYWxsYXhEYXRhID0gW1xuICAgIHtcbiAgICAgICAgc3RhcnQ6ICdzZWxmJyxcbiAgICAgICAgZHVyYXRpb246IDUwMCxcbiAgICAgICAgcHJvcGVydGllczogW1xuICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgIHN0YXJ0VmFsdWU6IDEsXG4gICAgICAgICAgICAgICAgZW5kVmFsdWU6IDAuMjI1LFxuICAgICAgICAgICAgICAgIHByb3BlcnR5OiAnc2NhbGUnLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICBzdGFydFZhbHVlOiA0MCxcbiAgICAgICAgICAgICAgICBlbmRWYWx1ZTogNTM1LFxuICAgICAgICAgICAgICAgIHByb3BlcnR5OiAndHJhbnNsYXRlWScsXG4gICAgICAgICAgICB9LFxuICAgICAgICBdLFxuICAgIH0sXG5dO1xuY29uc3QgcGFyYWxsYXhMZWZ0VHJlZSA9IFtcbiAgICB7XG4gICAgICAgIHN0YXJ0OiAnc2VsZicsXG4gICAgICAgIGR1cmF0aW9uOiA4MDAsXG4gICAgICAgIHByb3BlcnRpZXM6IFtcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICBzdGFydFZhbHVlOiAwLFxuICAgICAgICAgICAgICAgIGVuZFZhbHVlOiAtNDUwLFxuICAgICAgICAgICAgICAgIHByb3BlcnR5OiAndHJhbnNsYXRlWCcsXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgIHN0YXJ0VmFsdWU6IDAsXG4gICAgICAgICAgICAgICAgZW5kVmFsdWU6IDMwMCxcbiAgICAgICAgICAgICAgICBwcm9wZXJ0eTogJ3RyYW5zbGF0ZVknLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICBzdGFydFZhbHVlOiAwLFxuICAgICAgICAgICAgICAgIGVuZFZhbHVlOiAtNTAsXG4gICAgICAgICAgICAgICAgcHJvcGVydHk6ICdyb3RhdGUnLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgXSxcbiAgICB9LFxuXTtcbmNvbnN0IHBhcmFsbGF4UmlnaHRUcmVlID0gW1xuICAgIHtcbiAgICAgICAgc3RhcnQ6ICdzZWxmJyxcbiAgICAgICAgZHVyYXRpb246IDgwMCxcbiAgICAgICAgcHJvcGVydGllczogW1xuICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgIHN0YXJ0VmFsdWU6IDAsXG4gICAgICAgICAgICAgICAgZW5kVmFsdWU6IDQ1MCxcbiAgICAgICAgICAgICAgICBwcm9wZXJ0eTogJ3RyYW5zbGF0ZVgnLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICBzdGFydFZhbHVlOiAwLFxuICAgICAgICAgICAgICAgIGVuZFZhbHVlOiAzMDAsXG4gICAgICAgICAgICAgICAgcHJvcGVydHk6ICd0cmFuc2xhdGVZJyxcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgc3RhcnRWYWx1ZTogMCxcbiAgICAgICAgICAgICAgICBlbmRWYWx1ZTogNTAsXG4gICAgICAgICAgICAgICAgcHJvcGVydHk6ICdyb3RhdGUnLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgXSxcbiAgICB9LFxuXTtcbmNsYXNzIEhlcm9TZWN0aW9uIGV4dGVuZHMgQ29tcG9uZW50IHtcbiAgICBjb25zdHJ1Y3Rvcihwcm9wcykge1xuICAgICAgICBzdXBlcihwcm9wcyk7XG4gICAgICAgIHRoaXMuc3RhdGUgPSB7XG4gICAgICAgIH07XG4gICAgfVxuXG4gICAgY29tcG9uZW50RGlkTW91bnQoKSB7XG4gICAgICAgIHNldFRpbWVvdXQodGhpcy5hbmltYXRlLCA1MDApO1xuICAgIH1cblxuICAgIGFuaW1hdGUgPSAoKSA9PiB0aGlzLnNldFN0YXRlKHsgaXNPcGVuOiAhdGhpcy5zdGF0ZS5pc09wZW4gfSk7XG5cblxuICAgIHJlbmRlcigpIHtcbiAgICAgICAgY29uc3QgeyBIZXJvU2VjdGlvbkRhdGEgfSA9IHRoaXMucHJvcHM7XG4gICAgICAgIGNvbnN0IHsgaXNPcGVuIH0gPSB0aGlzLnN0YXRlO1xuXG4gICAgICAgIHJldHVybiAoXG4gICAgICAgICAgICA8U2VjdGlvbj5cbiAgICAgICAgICAgICAgICA8V3JhcHBlcj5cbiAgICAgICAgICAgICAgICAgICAgPFRvcGJsb2NrPlxuICAgICAgICAgICAgICAgICAgICAgICAgPFRpdGxlQ29udGFpbmVyIHBvc2U9e2lzT3BlbiA/ICdvcGVuJyA6ICdjbG9zZWQnfT5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8U3VidGl0bGU+e0hlcm9TZWN0aW9uRGF0YS5wcmltYXJ5LnBhZ2Vfc3VidGl0bGVbMF0udGV4dH08L1N1YnRpdGxlPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxUaXRsZT57SGVyb1NlY3Rpb25EYXRhLnByaW1hcnkucGFnZV90aXRsZVswXS50ZXh0fSA8c3BhbiBjbGFzc05hbWU9XCJ1bmRlcmxpbmVkXCI+e0hlcm9TZWN0aW9uRGF0YS5wcmltYXJ5LnVuZGVybGluZWRfdGl0bGVfd29yZFswXS50ZXh0fTwvc3Bhbj4gPC9UaXRsZT5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8TGlua0NvbnRhaW5lcj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPExpbmsgaHJlZj17SGVyb1NlY3Rpb25EYXRhLnByaW1hcnkuYnV0dG9uX2hyZWZbMF0udGV4dH0+PGEgc3R5bGU9e3sgcGFkZGluZzogXCIxN3B4IDQ1cHhcIiB9fSBpZD1cImd0bS1ocC1tYXJxdWVzXCIgY2xhc3NOYW1lPVwiYnRuXCI+e0hlcm9TZWN0aW9uRGF0YS5wcmltYXJ5LmJ1dHRvblswXS50ZXh0fTwvYT48L0xpbms+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9MaW5rQ29udGFpbmVyPlxuICAgICAgICAgICAgICAgICAgICAgICAgPC9UaXRsZUNvbnRhaW5lcj5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxQbHggY2xhc3NOYW1lPSdNeUF3ZXNvbWVQYXJhbGxheCcgcGFyYWxsYXhEYXRhPXtwYXJhbGxheERhdGF9PlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxJbWFnZU1vbnR1cmUgcG9zZT17aXNPcGVuID8gJ29wZW4nIDogJ2Nsb3NlZCd9IHNyYz17SGVyb1NlY3Rpb25EYXRhLnByaW1hcnkuY2VudHJhbF9wYXJhbGxheF9pbWFnZS51cmx9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGFsdD17SGVyb1NlY3Rpb25EYXRhLnByaW1hcnkuY2VudHJhbF9wYXJhbGxheF9pbWFnZS5hbHR9IC8+XG4gICAgICAgICAgICAgICAgICAgICAgICA8L1BseD5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxQbHggY2xhc3NOYW1lPSdMZWZ0dHJlZScgcGFyYWxsYXhEYXRhPXtwYXJhbGxheExlZnRUcmVlfT5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8TGVmdFRyZWUgc3JjPXtIZXJvU2VjdGlvbkRhdGEucHJpbWFyeS5sZWZ0X3NpZGVfcGFyYWxsYXhfaW1hZ2UudXJsfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBhbHQ9e0hlcm9TZWN0aW9uRGF0YS5wcmltYXJ5LmxlZnRfc2lkZV9wYXJhbGxheF9pbWFnZS5hbHR9IC8+XG4gICAgICAgICAgICAgICAgICAgICAgICA8L1BseD5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxQbHggY2xhc3NOYW1lPSdSaWdodHRyZWUnIHBhcmFsbGF4RGF0YT17cGFyYWxsYXhSaWdodFRyZWV9PlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxSaWdodFRyZWUgc3JjPXtIZXJvU2VjdGlvbkRhdGEucHJpbWFyeS5yaWdodF9zaWRlX3BhcmFsbGF4X2ltYWdlLnVybH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYWx0PXtIZXJvU2VjdGlvbkRhdGEucHJpbWFyeS5yaWdodF9zaWRlX3BhcmFsbGF4X2ltYWdlLmFsdH0gLz5cbiAgICAgICAgICAgICAgICAgICAgICAgIDwvUGx4PlxuXG4gICAgICAgICAgICAgICAgICAgIDwvVG9wYmxvY2s+XG4gICAgICAgICAgICAgICAgICAgIDxCb3R0b21ibG9jaz5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxNYXJxdWVzVGl0bGU+e0hlcm9TZWN0aW9uRGF0YS5wcmltYXJ5LnByb2R1Y3RzX3RpdGxlWzBdLnRleHR9PC9NYXJxdWVzVGl0bGU+XG4gICAgICAgICAgICAgICAgICAgICAgICA8TWFycXVlc0NvbnRhaW5lcj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8TWFycXVlRWxlbWVudD5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPE1hcnF1ZSBzcmM9e0hlcm9TZWN0aW9uRGF0YS5pdGVtc1swXS5wcm9kdWN0X2ltYWdlLnVybH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGFsdD17SGVyb1NlY3Rpb25EYXRhLml0ZW1zWzBdLnByb2R1Y3RfaW1hZ2UuYWx0fSAvPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8TWFycXVlSG92ZXIgc3JjPXtIZXJvU2VjdGlvbkRhdGEuaXRlbXNbMF0ucHJvZHVjdF9pbWFnZV9vdmVybGF5LnVybH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGFsdD17SGVyb1NlY3Rpb25EYXRhLml0ZW1zWzBdLnByb2R1Y3RfaW1hZ2Vfb3ZlcmxheS5hbHR9IC8+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9NYXJxdWVFbGVtZW50PlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxNYXJxdWVFbGVtZW50PlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8TWFycXVlIHNyYz17SGVyb1NlY3Rpb25EYXRhLml0ZW1zWzFdLnByb2R1Y3RfaW1hZ2UudXJsfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYWx0PXtIZXJvU2VjdGlvbkRhdGEuaXRlbXNbMV0ucHJvZHVjdF9pbWFnZS5hbHR9IC8+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxNYXJxdWVIb3ZlciBzcmM9e0hlcm9TZWN0aW9uRGF0YS5pdGVtc1sxXS5wcm9kdWN0X2ltYWdlX292ZXJsYXkudXJsfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYWx0PXtIZXJvU2VjdGlvbkRhdGEuaXRlbXNbMV0ucHJvZHVjdF9pbWFnZV9vdmVybGF5LmFsdH0gLz5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L01hcnF1ZUVsZW1lbnQ+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPE1hcnF1ZUVsZW1lbnQ+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxNYXJxdWUgc3JjPXtIZXJvU2VjdGlvbkRhdGEuaXRlbXNbMl0ucHJvZHVjdF9pbWFnZS51cmx9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBhbHQ9e0hlcm9TZWN0aW9uRGF0YS5pdGVtc1syXS5wcm9kdWN0X2ltYWdlLmFsdH0gLz5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPE1hcnF1ZUhvdmVyIHNyYz17SGVyb1NlY3Rpb25EYXRhLml0ZW1zWzJdLnByb2R1Y3RfaW1hZ2Vfb3ZlcmxheS51cmx9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBhbHQ9e0hlcm9TZWN0aW9uRGF0YS5pdGVtc1syXS5wcm9kdWN0X2ltYWdlX292ZXJsYXkuYWx0fSAvPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvTWFycXVlRWxlbWVudD5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8TWFycXVlRWxlbWVudD5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPE1hcnF1ZSBzcmM9e0hlcm9TZWN0aW9uRGF0YS5pdGVtc1szXS5wcm9kdWN0X2ltYWdlLnVybH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGFsdD17SGVyb1NlY3Rpb25EYXRhLml0ZW1zWzNdLnByb2R1Y3RfaW1hZ2UuYWx0fSAvPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8TWFycXVlSG92ZXIgc3JjPXtIZXJvU2VjdGlvbkRhdGEuaXRlbXNbM10ucHJvZHVjdF9pbWFnZV9vdmVybGF5LnVybH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGFsdD17SGVyb1NlY3Rpb25EYXRhLml0ZW1zWzNdLnByb2R1Y3RfaW1hZ2Vfb3ZlcmxheS5hbHR9IC8+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9NYXJxdWVFbGVtZW50PlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxNYXJxdWVFbGVtZW50PlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8TWFycXVlIHNyYz17SGVyb1NlY3Rpb25EYXRhLml0ZW1zWzRdLnByb2R1Y3RfaW1hZ2UudXJsfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYWx0PXtIZXJvU2VjdGlvbkRhdGEuaXRlbXNbNF0ucHJvZHVjdF9pbWFnZS5hbHR9IC8+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxNYXJxdWVIb3ZlciBzcmM9e0hlcm9TZWN0aW9uRGF0YS5pdGVtc1s0XS5wcm9kdWN0X2ltYWdlX292ZXJsYXkudXJsfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYWx0PXtIZXJvU2VjdGlvbkRhdGEuaXRlbXNbNF0ucHJvZHVjdF9pbWFnZV9vdmVybGF5LmFsdH0gLz5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L01hcnF1ZUVsZW1lbnQ+XG4gICAgICAgICAgICAgICAgICAgICAgICA8L01hcnF1ZXNDb250YWluZXI+XG4gICAgICAgICAgICAgICAgICAgICAgICA8TGluayBocmVmPXtIZXJvU2VjdGlvbkRhdGEucHJpbWFyeS5wcm9kdWN0c19idXR0b25faHJlZlswXS50ZXh0fT48YSBjbGFzc05hbWU9XCJidG5cIiBzdHlsZT17eyBtYXJnaW5Ub3A6IFwiMTAwcHhcIiB9fSA+e0hlcm9TZWN0aW9uRGF0YS5wcmltYXJ5LnByb2R1Y3RzX2J1dHRvblswXS50ZXh0fTwvYT48L0xpbms+XG4gICAgICAgICAgICAgICAgICAgIDwvQm90dG9tYmxvY2s+XG4gICAgICAgICAgICAgICAgPC9XcmFwcGVyPlxuICAgICAgICAgICAgICAgIDxzdHlsZSBqc3ggZ2xvYmFsPlxuICAgICAgICAgICAgICAgICAgICB7YFxuICAgICAgICAgICAgICAgICAgICAuTXlBd2Vzb21lUGFyYWxsYXh7XG4gICAgICAgICAgICAgICAgICAgICAgICB6LWluZGV4OiAyO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIHNwYW4udW5kZXJsaW5lZHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGJvcmRlcjogbm9uZTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGJvcmRlci1ib3R0b206IDQwcHggc29saWQ7XG4gICAgICAgICAgICAgICAgICAgICAgICBib3JkZXItaW1hZ2U6IHVybCgnL3N0YXRpYy9pbWFnZXMvSG9tZVBhZ2UvU2VjdGlvbjEvSG9tZXBhZ2VfaGVyb3NlY3Rpb25faWNvbl93b3JkbGluZS5zdmcnKSA0MDtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAuTGVmdHRyZWV7XG4gICAgICAgICAgICAgICAgICAgICAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgICAgICAgICAgICAgICAgICAgICBib3R0b206IDA7XG4gICAgICAgICAgICAgICAgICAgICAgICBsZWZ0OiAwO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIC5SaWdodHRyZWV7XG4gICAgICAgICAgICAgICAgICAgICAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgICAgICAgICAgICAgICAgICAgICBib3R0b206IDA7XG4gICAgICAgICAgICAgICAgICAgICAgICByaWdodDogMDtcbiAgICAgICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgICAgIGB9XG4gICAgICAgICAgICAgICAgPC9zdHlsZT5cbiAgICAgICAgICAgIDwvU2VjdGlvbj5cbiAgICAgICAgKTtcbiAgICB9XG59XG5cbmV4cG9ydCBkZWZhdWx0IEhlcm9TZWN0aW9uO1xuXG5jb25zdCBTZWN0aW9uID0gc3R5bGVkLmRpdmBcbndpZHRoOiAxMDB2dztcbmhlaWdodDogMTQwMHB4O1xuQG1lZGlhIChtYXgtd2lkdGg6IDc2OHB4KXtcbiAgaGVpZ2h0OiA1NzBweDtcbn1cbmBcbmNvbnN0IFdyYXBwZXIgPSBzdHlsZWQuZGl2YFxud2lkdGg6IDEwMCU7XG5oZWlnaHQ6IDEwMCU7XG5kaXNwbGF5OiBmbGV4O1xuZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbmp1c3RpZnktY29udGVudDogY2VudGVyO1xuYWxpZ24taXRlbXM6IHNwYWNlLWV2ZW5seTtcbmBcbmNvbnN0IFRvcGJsb2NrID0gc3R5bGVkLmRpdmBcbndpZHRoOiAxMDAlO1xuaGVpZ2h0OiA2OTFweDtcbmJhY2tncm91bmQtaW1hZ2U6IHVybCgnL3N0YXRpYy9pbWFnZXMvQmVpZ2VfYmFja2dyb3VuZC1taW4ucG5nJyk7XG5iYWNrZ3JvdW5kLXNpemU6IGNvdmVyO1xuZGlzcGxheTogZmxleDtcbmZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG5hbGlnbi1pdGVtczogY2VudGVyO1xucG9zaXRpb246IHJlbGF0aXZlO1xub3ZlcmZsb3c6IHZpc2libGU7XG5gXG5jb25zdCBUaXRsZUNvbnRhaW5lciA9IHN0eWxlZChBbmltYXRlZFRpdGxlQ29udGFpbmVyKWBcbndpZHRoOiA1MCU7XG5kaXNwbGF5OiBmbGV4O1xuZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbmFsaWduLWl0ZW1zOiBjZW50ZXI7XG5gXG5jb25zdCBUaXRsZSA9IHN0eWxlZChBbmltYXRlZFRpdGxlKWBcbm1hcmdpbi10b3A6IDA7XG5tYXJnaW4tYm90dG9tOiA5MHB4O1xuZm9udC1zaXplOiA2NnB4O1xuZm9udC13ZWlnaHQ6IDkwMDtcbmZvbnQtc3R5bGU6IG5vcm1hbDtcbmZvbnQtc3RyZXRjaDogbm9ybWFsO1xubGluZS1oZWlnaHQ6IDEuMDM7XG5sZXR0ZXItc3BhY2luZzogbm9ybWFsO1xudGV4dC1hbGlnbjogY2VudGVyO1xub3BhY2l0eTogMDtcbmNvbG9yOiB2YXIoLS1kYXJrLWJsdWUtZ3JleSk7YFxuXG5jb25zdCBTdWJ0aXRsZSA9IHN0eWxlZChBbmltYXRlZFN1YnRpdGxlKWBcbm1hcmdpbi10b3A6IDkwcHg7XG5vcGFjaXR5OiAwO1xuYFxuXG5jb25zdCBMaW5rQ29udGFpbmVyID0gc3R5bGVkKEFuaW1hdGVkTGlua0NvbnRhaW5lcilgXG5vcGFjaXR5OiAwO1xuYFxuXG5jb25zdCBJbWFnZU1vbnR1cmUgPSBzdHlsZWQoQW5pbWF0ZWRNb250dXJlKWBcbi8qIHdpZHRoOiA4MTdweDsgKi9cbmhlaWdodDogMzAycHg7XG5gXG5jb25zdCBMZWZ0VHJlZSA9IHN0eWxlZC5pbWdgXG5kaXNwbGF5OiBibG9jaztcbmBcbmNvbnN0IFJpZ2h0VHJlZSA9IHN0eWxlZC5pbWdgXG5kaXNwbGF5OiBibG9jaztcbmBcbmNvbnN0IEJvdHRvbWJsb2NrID0gc3R5bGVkLmRpdmBcbndpZHRoOiAxMDAlO1xuaGVpZ2h0OiA4MDBweDtcbmRpc3BsYXk6IGZsZXg7XG5mbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuanVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG5hbGlnbi1pdGVtczogY2VudGVyO1xuYFxuXG5jb25zdCBNYXJxdWVzVGl0bGUgPSBzdHlsZWQuaDNgYFxuXG5jb25zdCBNYXJxdWVzQ29udGFpbmVyID0gc3R5bGVkLmRpdmBcbmRpc3BsYXk6IGZsZXg7XG5gXG5cbmNvbnN0IE1hcnF1ZUVsZW1lbnQgPSBzdHlsZWQuZGl2YFxubWFyZ2luOiAyNXB4O1xucG9zaXRpb246IHJlbGF0aXZlO1xuYm94LXNoYWRvdzogMHB4IDEwcHggMzBweCAtNXB4IHJnYmEoMCwgMCwgMCwgMC4zKTtcbnRyYW5zaXRpb246IGFsbCAwLjVzIGVhc2U7XG4vKiAmOmhvdmVye1xuYm94LXNoYWRvdzogMHB4IDMwcHggMTAwcHggLTEwcHggcmdiYSgwLCAwLCAwLCAwLjQpO1xufSAqL1xuYFxuXG5jb25zdCBNYXJxdWUgPSBzdHlsZWQuaW1nYFxuZGlzcGxheTogYmxvY2s7XG53aWR0aDogMjIzcHg7XG5gXG5jb25zdCBNYXJxdWVIb3ZlciA9IHN0eWxlZC5pbWdgXG5kaXNwbGF5OiBibG9jaztcbndpZHRoOiAyMjNweDtcbnBvc2l0aW9uOiBhYnNvbHV0ZTtcbnRvcDogMDtcbmJvdHRvbTogMDtcbnJpZ2h0OiAwO1xubGVmdDogMDtcbm9wYWNpdHk6IDA7XG56LWluZGV4OiAzO1xuJjpob3ZlcntcbiAgICBvcGFjaXR5OiAxO1xufVxuYCJdfQ== */\n/*@ sourceURL=/home/zamama/code/01-Projects/01-NextJsWebsites/la-rochelle-optique/components/HomePage/Sections/HeroSection.js */"));
    }
  }]);
}(react__WEBPACK_IMPORTED_MODULE_9__["Component"]);
/* harmony default export */ __webpack_exports__["default"] = (HeroSection);
var Section = styled_components__WEBPACK_IMPORTED_MODULE_11___default.a.div(_templateObject || (_templateObject = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nwidth: 100vw;\nheight: 1400px;\n@media (max-width: 768px){\n  height: 570px;\n}\n"])));
var Wrapper = styled_components__WEBPACK_IMPORTED_MODULE_11___default.a.div(_templateObject2 || (_templateObject2 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nwidth: 100%;\nheight: 100%;\ndisplay: flex;\nflex-direction: column;\njustify-content: center;\nalign-items: space-evenly;\n"])));
var Topblock = styled_components__WEBPACK_IMPORTED_MODULE_11___default.a.div(_templateObject3 || (_templateObject3 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nwidth: 100%;\nheight: 691px;\nbackground-image: url('/static/images/Beige_background-min.png');\nbackground-size: cover;\ndisplay: flex;\nflex-direction: column;\nalign-items: center;\nposition: relative;\noverflow: visible;\n"])));
var TitleContainer = styled_components__WEBPACK_IMPORTED_MODULE_11___default()(AnimatedTitleContainer)(_templateObject4 || (_templateObject4 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nwidth: 50%;\ndisplay: flex;\nflex-direction: column;\nalign-items: center;\n"])));
var Title = styled_components__WEBPACK_IMPORTED_MODULE_11___default()(AnimatedTitle)(_templateObject5 || (_templateObject5 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nmargin-top: 0;\nmargin-bottom: 90px;\nfont-size: 66px;\nfont-weight: 900;\nfont-style: normal;\nfont-stretch: normal;\nline-height: 1.03;\nletter-spacing: normal;\ntext-align: center;\nopacity: 0;\ncolor: var(--dark-blue-grey);"])));
var Subtitle = styled_components__WEBPACK_IMPORTED_MODULE_11___default()(AnimatedSubtitle)(_templateObject6 || (_templateObject6 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nmargin-top: 90px;\nopacity: 0;\n"])));
var LinkContainer = styled_components__WEBPACK_IMPORTED_MODULE_11___default()(AnimatedLinkContainer)(_templateObject7 || (_templateObject7 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nopacity: 0;\n"])));
var ImageMonture = styled_components__WEBPACK_IMPORTED_MODULE_11___default()(AnimatedMonture)(_templateObject8 || (_templateObject8 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\n/* width: 817px; */\nheight: 302px;\n"])));
var LeftTree = styled_components__WEBPACK_IMPORTED_MODULE_11___default.a.img(_templateObject9 || (_templateObject9 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\ndisplay: block;\n"])));
var RightTree = styled_components__WEBPACK_IMPORTED_MODULE_11___default.a.img(_templateObject10 || (_templateObject10 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\ndisplay: block;\n"])));
var Bottomblock = styled_components__WEBPACK_IMPORTED_MODULE_11___default.a.div(_templateObject11 || (_templateObject11 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nwidth: 100%;\nheight: 800px;\ndisplay: flex;\nflex-direction: column;\njustify-content: center;\nalign-items: center;\n"])));
var MarquesTitle = styled_components__WEBPACK_IMPORTED_MODULE_11___default.a.h3(_templateObject12 || (_templateObject12 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])([""])));
var MarquesContainer = styled_components__WEBPACK_IMPORTED_MODULE_11___default.a.div(_templateObject13 || (_templateObject13 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\ndisplay: flex;\n"])));
var MarqueElement = styled_components__WEBPACK_IMPORTED_MODULE_11___default.a.div(_templateObject14 || (_templateObject14 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nmargin: 25px;\nposition: relative;\nbox-shadow: 0px 10px 30px -5px rgba(0, 0, 0, 0.3);\ntransition: all 0.5s ease;\n/* &:hover{\nbox-shadow: 0px 30px 100px -10px rgba(0, 0, 0, 0.4);\n} */\n"])));
var Marque = styled_components__WEBPACK_IMPORTED_MODULE_11___default.a.img(_templateObject15 || (_templateObject15 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\ndisplay: block;\nwidth: 223px;\n"])));
var MarqueHover = styled_components__WEBPACK_IMPORTED_MODULE_11___default.a.img(_templateObject16 || (_templateObject16 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\ndisplay: block;\nwidth: 223px;\nposition: absolute;\ntop: 0;\nbottom: 0;\nright: 0;\nleft: 0;\nopacity: 0;\nz-index: 3;\n&:hover{\n    opacity: 1;\n}\n"])));

/***/ }),

/***/ "./components/HomePage/Sections/Section2.js":
/*!**************************************************!*\
  !*** ./components/HomePage/Sections/Section2.js ***!
  \**************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/core-js/reflect/construct */ "./node_modules/@babel/runtime-corejs2/core-js/reflect/construct.js");
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral */ "./node_modules/@babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/classCallCheck */ "./node_modules/@babel/runtime-corejs2/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/createClass */ "./node_modules/@babel/runtime-corejs2/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/possibleConstructorReturn */ "./node_modules/@babel/runtime-corejs2/helpers/esm/possibleConstructorReturn.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/getPrototypeOf */ "./node_modules/@babel/runtime-corejs2/helpers/esm/getPrototypeOf.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/inherits */ "./node_modules/@babel/runtime-corejs2/helpers/esm/inherits.js");
/* harmony import */ var styled_jsx_style__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! styled-jsx/style */ "./node_modules/styled-jsx/style.js");
/* harmony import */ var styled_jsx_style__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(styled_jsx_style__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! styled-components */ "styled-components");
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(styled_components__WEBPACK_IMPORTED_MODULE_9__);
/* harmony import */ var react_plx__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! react-plx */ "react-plx");
/* harmony import */ var react_plx__WEBPACK_IMPORTED_MODULE_10___default = /*#__PURE__*/__webpack_require__.n(react_plx__WEBPACK_IMPORTED_MODULE_10__);
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! next/link */ "./node_modules/next/link.js");
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_11___default = /*#__PURE__*/__webpack_require__.n(next_link__WEBPACK_IMPORTED_MODULE_11__);







var _templateObject, _templateObject2, _templateObject3, _templateObject4;

function _callSuper(t, o, e) { return o = Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(o), Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__["default"])(t, _isNativeReflectConstruct() ? _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(o, e || [], Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(t).constructor) : o.apply(t, e)); }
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
    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__["default"])(this, Section2);
    _this = _callSuper(this, Section2, [props]);
    _this.state = {};
    return _this;
  }
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__["default"])(Section2, _Component);
  return Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__["default"])(Section2, [{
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
      }, "span.section2-underlined{border:none;border-bottom:15px solid;padding:0;color:var(--mango);border-image:url('/static/images/HomePage/Section2/Homepage_section2_icon_wordline.svg') 40;}.RedAsset{position:absolute;top:0;right:400px;}.BlueAsset{position:absolute;top:0;right:250px;}.YellowAsset{position:absolute;bottom:0;right:0;}@media (max-width:768px){.RedAsset{right:0px;}.BlueAsset{display:none;right:0px;}.YellowAsset{right:0px;width:50px;}}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9ob21lL3phbWFtYS9jb2RlLzAxLVByb2plY3RzLzAxLU5leHRKc1dlYnNpdGVzL2xhLXJvY2hlbGxlLW9wdGlxdWUvY29tcG9uZW50cy9Ib21lUGFnZS9TZWN0aW9ucy9TZWN0aW9uMi5qcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUEyRXFCLEFBSXFDLEFBT00sQUFLQSxBQUtBLEFBTUEsQUFHRyxBQUlILFVBTmQsQUFPZSxFQTlCTSxDQTBCUCxLQW5CWixBQUtBLEFBS0csR0FjTCxFQUpBLENBbkJRLEFBS0EsR0FLSixRQUNaLENBVkEsQUFLQSxDQWJjLFVBQ1MsbUJBQ3lFLDRGQUNoRyIsImZpbGUiOiIvaG9tZS96YW1hbWEvY29kZS8wMS1Qcm9qZWN0cy8wMS1OZXh0SnNXZWJzaXRlcy9sYS1yb2NoZWxsZS1vcHRpcXVlL2NvbXBvbmVudHMvSG9tZVBhZ2UvU2VjdGlvbnMvU2VjdGlvbjIuanMiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgUmVhY3QsIHsgQ29tcG9uZW50IH0gZnJvbSAncmVhY3QnO1xuXG5pbXBvcnQgc3R5bGVkIGZyb20gXCJzdHlsZWQtY29tcG9uZW50c1wiXG5pbXBvcnQgUGx4IGZyb20gJ3JlYWN0LXBseCc7XG5cbmltcG9ydCBMaW5rIGZyb20gXCJuZXh0L2xpbmtcIlxuXG5jb25zdCBwYXJhbGxheFJlZEFzc2V0ID0gW1xuICAgIHtcbiAgICAgICAgc3RhcnQ6ICdzZWxmJyxcbiAgICAgICAgZHVyYXRpb246IDgwMCxcbiAgICAgICAgcHJvcGVydGllczogW1xuICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgIHN0YXJ0VmFsdWU6IDAsXG4gICAgICAgICAgICAgICAgZW5kVmFsdWU6IC01MCxcbiAgICAgICAgICAgICAgICBwcm9wZXJ0eTogJ3RyYW5zbGF0ZVknLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgXSxcbiAgICB9LFxuXTtcbmNvbnN0IHBhcmFsbGF4Qmx1ZUFzc2V0ID0gW1xuICAgIHtcbiAgICAgICAgc3RhcnQ6ICdzZWxmJyxcbiAgICAgICAgZHVyYXRpb246IDgwMCxcbiAgICAgICAgcHJvcGVydGllczogW1xuICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgIHN0YXJ0VmFsdWU6IDAsXG4gICAgICAgICAgICAgICAgZW5kVmFsdWU6IDEwMCxcbiAgICAgICAgICAgICAgICBwcm9wZXJ0eTogJ3RyYW5zbGF0ZVknLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICBzdGFydFZhbHVlOiAwLjIsXG4gICAgICAgICAgICAgICAgZW5kVmFsdWU6IDEsXG4gICAgICAgICAgICAgICAgcHJvcGVydHk6ICdzY2FsZScsXG4gICAgICAgICAgICB9LFxuICAgICAgICBdLFxuICAgIH0sXG5dO1xuXG5jb25zdCBwYXJhbGxheFllbGxvd0Fzc2V0ID0gW1xuICAgIHtcbiAgICAgICAgc3RhcnQ6ICdzZWxmJyxcbiAgICAgICAgZHVyYXRpb246IDgwMCxcbiAgICAgICAgcHJvcGVydGllczogW1xuICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgIHN0YXJ0VmFsdWU6IDAsXG4gICAgICAgICAgICAgICAgZW5kVmFsdWU6IC0xNTAsXG4gICAgICAgICAgICAgICAgcHJvcGVydHk6ICd0cmFuc2xhdGVZJyxcbiAgICAgICAgICAgIH0sXG4gICAgICAgIF0sXG4gICAgfSxcbl07XG5jbGFzcyBTZWN0aW9uMiBleHRlbmRzIENvbXBvbmVudCB7XG4gICAgY29uc3RydWN0b3IocHJvcHMpIHtcbiAgICAgICAgc3VwZXIocHJvcHMpO1xuICAgICAgICB0aGlzLnN0YXRlID0ge1xuICAgICAgICB9O1xuICAgIH1cbiAgICByZW5kZXIoKSB7XG4gICAgICAgIGNvbnN0IHsgZGF0YSB9ID0gdGhpcy5wcm9wcztcbiAgICAgICAgcmV0dXJuIChcbiAgICAgICAgICAgIDxTZWN0aW9uPlxuICAgICAgICAgICAgICAgIDxXcmFwcGVyPlxuICAgICAgICAgICAgICAgICAgICA8UXVvdGVUZXh0PntkYXRhLnByaW1hcnkucGFyYWdyYXBoX3BhcnRfMVswXS50ZXh0fSA8c3BhbiBjbGFzc05hbWU9XCJzZWN0aW9uMi11bmRlcmxpbmVkXCI+e2RhdGEucHJpbWFyeS51bmRlcmxpbmVkX3dvcmRbMF0udGV4dH08L3NwYW4+e2RhdGEucHJpbWFyeS5wYXJhZ3JhcGhfcGFydF8yWzBdLnRleHR9PC9RdW90ZVRleHQ+XG4gICAgICAgICAgICAgICAgICAgIDxQbHggY2xhc3NOYW1lPSdSZWRBc3NldCcgcGFyYWxsYXhEYXRhPXtwYXJhbGxheFJlZEFzc2V0fT5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxJbWFnZUFzc2V0IHNyYz0nL3N0YXRpYy9pbWFnZXMvSG9tZVBhZ2UvU2VjdGlvbjIvSG9tZXBhZ2Vfc2VjdGlvbjJfaWNvbl9wYXJhbGxheHNxdWFyZS5zdmcnIC8+XG4gICAgICAgICAgICAgICAgICAgIDwvUGx4PlxuICAgICAgICAgICAgICAgICAgICA8UGx4IGNsYXNzTmFtZT0nQmx1ZUFzc2V0JyBwYXJhbGxheERhdGE9e3BhcmFsbGF4Qmx1ZUFzc2V0fT5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxJbWFnZUFzc2V0IHNyYz0nL3N0YXRpYy9pbWFnZXMvSG9tZVBhZ2UvU2VjdGlvbjIvSG9tZXBhZ2Vfc2VjdGlvbjJfaWNvbl9wYXJhbGxheGNpcmNsZS5zdmcnIC8+XG4gICAgICAgICAgICAgICAgICAgIDwvUGx4PlxuICAgICAgICAgICAgICAgICAgICA8UGx4IGNsYXNzTmFtZT0nWWVsbG93QXNzZXQnIHBhcmFsbGF4RGF0YT17cGFyYWxsYXhZZWxsb3dBc3NldH0+XG4gICAgICAgICAgICAgICAgICAgICAgICA8SW1hZ2VBc3NldCBzcmM9Jy9zdGF0aWMvaW1hZ2VzL0hvbWVQYWdlL1NlY3Rpb24yL0hvbWVwYWdlX3NlY3Rpb24yX2ljb25fcGFyYWxsYXh0cmlhbmdsZS5zdmcnIC8+XG4gICAgICAgICAgICAgICAgICAgIDwvUGx4PlxuICAgICAgICAgICAgICAgIDwvV3JhcHBlcj5cbiAgICAgICAgICAgICAgICA8c3R5bGUganN4IGdsb2JhbD5cbiAgICAgICAgICAgICAgICAgICAge2BcbiAgICAgICAgICAgICAgICAgICAgXG4gICAgICAgICAgICAgICAgICAgIHNwYW4uc2VjdGlvbjItdW5kZXJsaW5lZHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGJvcmRlcjogbm9uZTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGJvcmRlci1ib3R0b206IDE1cHggc29saWQ7XG4gICAgICAgICAgICAgICAgICAgICAgICBwYWRkaW5nOiAwO1xuICAgICAgICAgICAgICAgICAgICAgICAgY29sb3I6IHZhcigtLW1hbmdvKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGJvcmRlci1pbWFnZTogdXJsKCcvc3RhdGljL2ltYWdlcy9Ib21lUGFnZS9TZWN0aW9uMi9Ib21lcGFnZV9zZWN0aW9uMl9pY29uX3dvcmRsaW5lLnN2ZycpIDQwO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIC5SZWRBc3NldCB7XG4gICAgICAgICAgICAgICAgICAgICAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgICAgICAgICAgICAgICAgICAgICB0b3A6IDA7XG4gICAgICAgICAgICAgICAgICAgICAgICByaWdodDogNDAwcHg7ICAgICAgICAgICAgICAgICAgICAgICBcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAuQmx1ZUFzc2V0e1xuICAgICAgICAgICAgICAgICAgICAgICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgICAgICAgICAgICAgICAgICAgICAgdG9wOiAwO1xuICAgICAgICAgICAgICAgICAgICAgICAgcmlnaHQ6IDI1MHB4OyAgICAgICAgICAgICAgICAgICAgICAgXG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgLlllbGxvd0Fzc2V0e1xuICAgICAgICAgICAgICAgICAgICAgICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgICAgICAgICAgICAgICAgICAgICAgYm90dG9tOiAwO1xuICAgICAgICAgICAgICAgICAgICAgICAgcmlnaHQ6IDA7ICAgICAgICAgICAgICAgICAgICAgICBcbiAgICAgICAgICAgICAgICAgICAgfSAgICAgICAgICAgICAgICAgICAgXG4gICAgICAgICAgICAgICAgICAgICAgICBAbWVkaWEgKG1heC13aWR0aDogNzY4cHgpe1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIC5SZWRBc3NldCB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJpZ2h0OiAwcHg7ICAgICAgICAgICAgICAgICAgICAgICBcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgLkJsdWVBc3NldCB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGRpc3BsYXk6IG5vbmU7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJpZ2h0OiAwcHg7ICAgICAgICAgICAgICAgICAgICAgICBcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgLlllbGxvd0Fzc2V0IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmlnaHQ6IDBweDtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgd2lkdGg6IDUwcHg7ICAgICAgICAgICAgICAgICAgICAgICBcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9ICAgICAgICAgICAgICAgICAgICAgICAgICAgIFxuICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICBgfVxuICAgICAgICAgICAgICAgIDwvc3R5bGU+XG4gICAgICAgICAgICA8L1NlY3Rpb24+XG4gICAgICAgICk7XG4gICAgfVxufVxuXG5leHBvcnQgZGVmYXVsdCBTZWN0aW9uMjtcblxuY29uc3QgU2VjdGlvbiA9IHN0eWxlZC5kaXZgXG53aWR0aDogMTAwdnc7XG5oZWlnaHQ6IDYwMHB4O1xuYmFja2dyb3VuZC1jb2xvcjogdmFyKC0tZGFyay1ibHVlLWdyZXkpO1xucG9zaXRpb246IHJlbGF0aXZlO1xub3ZlcmZsb3c6IHZpc2libGU7XG5AbWVkaWEgKG1heC13aWR0aDogNzY4cHgpe1xuICBoZWlnaHQ6IDcwMHB4O1xufVxuYFxuY29uc3QgV3JhcHBlciA9IHN0eWxlZC5kaXZgXG53aWR0aDogMTAwJTtcbmhlaWdodDogMTAwJTtcbmRpc3BsYXk6IGZsZXg7XG5mbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuanVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG5gXG5cbmNvbnN0IFF1b3RlVGV4dCA9IHN0eWxlZC5wYFxubWFyZ2luLWxlZnQ6IDEwJTtcbndpZHRoOiA1MCU7XG5mb250LWZhbWlseTogR1RTZWN0cmFEaXNwbGF5VHJpYWwtU3VwZXI7XG5mb250LXNpemU6IDQzcHg7XG5mb250LXdlaWdodDogbm9ybWFsO1xuZm9udC1zdHlsZTogbm9ybWFsO1xuZm9udC1zdHJldGNoOiBub3JtYWw7XG5saW5lLWhlaWdodDogMS4zMztcbmxldHRlci1zcGFjaW5nOiBub3JtYWw7XG5jb2xvcjogI2ZmZmZmZjtcbkBtZWRpYSAobWF4LXdpZHRoOiA3NjhweCl7XG4gICAgZm9udC1zaXplOiA0MHB4O1xuICAgIHdpZHRoOiA5MCU7XG4gICAgbWFyZ2luLWxlZnQ6IDUlO1xufVxuYFxuY29uc3QgSW1hZ2VBc3NldCA9IHN0eWxlZC5pbWdgYFxuIl19 */\n/*@ sourceURL=/home/zamama/code/01-Projects/01-NextJsWebsites/la-rochelle-optique/components/HomePage/Sections/Section2.js */"));
    }
  }]);
}(react__WEBPACK_IMPORTED_MODULE_8__["Component"]);
/* harmony default export */ __webpack_exports__["default"] = (Section2);
var Section = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject || (_templateObject = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nwidth: 100vw;\nheight: 600px;\nbackground-color: var(--dark-blue-grey);\nposition: relative;\noverflow: visible;\n@media (max-width: 768px){\n  height: 700px;\n}\n"])));
var Wrapper = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject2 || (_templateObject2 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nwidth: 100%;\nheight: 100%;\ndisplay: flex;\nflex-direction: column;\njustify-content: center;\n"])));
var QuoteText = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.p(_templateObject3 || (_templateObject3 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nmargin-left: 10%;\nwidth: 50%;\nfont-family: GTSectraDisplayTrial-Super;\nfont-size: 43px;\nfont-weight: normal;\nfont-style: normal;\nfont-stretch: normal;\nline-height: 1.33;\nletter-spacing: normal;\ncolor: #ffffff;\n@media (max-width: 768px){\n    font-size: 40px;\n    width: 90%;\n    margin-left: 5%;\n}\n"])));
var ImageAsset = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.img(_templateObject4 || (_templateObject4 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])([""])));

/***/ }),

/***/ "./components/HomePage/Sections/Section4.js":
/*!**************************************************!*\
  !*** ./components/HomePage/Sections/Section4.js ***!
  \**************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/core-js/reflect/construct */ "./node_modules/@babel/runtime-corejs2/core-js/reflect/construct.js");
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral */ "./node_modules/@babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/defineProperty */ "./node_modules/@babel/runtime-corejs2/helpers/esm/defineProperty.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/classCallCheck */ "./node_modules/@babel/runtime-corejs2/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/createClass */ "./node_modules/@babel/runtime-corejs2/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/possibleConstructorReturn */ "./node_modules/@babel/runtime-corejs2/helpers/esm/possibleConstructorReturn.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/getPrototypeOf */ "./node_modules/@babel/runtime-corejs2/helpers/esm/getPrototypeOf.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/inherits */ "./node_modules/@babel/runtime-corejs2/helpers/esm/inherits.js");
/* harmony import */ var styled_jsx_style__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! styled-jsx/style */ "./node_modules/styled-jsx/style.js");
/* harmony import */ var styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(styled_jsx_style__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_9__);
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! styled-components */ "styled-components");
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_10___default = /*#__PURE__*/__webpack_require__.n(styled_components__WEBPACK_IMPORTED_MODULE_10__);
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! next/link */ "./node_modules/next/link.js");
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_11___default = /*#__PURE__*/__webpack_require__.n(next_link__WEBPACK_IMPORTED_MODULE_11__);
/* harmony import */ var react_intersection_observer__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! react-intersection-observer */ "react-intersection-observer");
/* harmony import */ var react_intersection_observer__WEBPACK_IMPORTED_MODULE_12___default = /*#__PURE__*/__webpack_require__.n(react_intersection_observer__WEBPACK_IMPORTED_MODULE_12__);
/* harmony import */ var react_plx__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! react-plx */ "react-plx");
/* harmony import */ var react_plx__WEBPACK_IMPORTED_MODULE_13___default = /*#__PURE__*/__webpack_require__.n(react_plx__WEBPACK_IMPORTED_MODULE_13__);








var _templateObject, _templateObject2, _templateObject3, _templateObject4, _templateObject5, _templateObject6, _templateObject7, _templateObject8, _templateObject9, _templateObject10, _templateObject11;

function _callSuper(t, o, e) { return o = Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_6__["default"])(o), Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_5__["default"])(t, _isNativeReflectConstruct() ? _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(o, e || [], Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_6__["default"])(t).constructor) : o.apply(t, e)); }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }





var parallaxBlueCadreAsset = [{
  start: 'self',
  duration: 600,
  properties: [{
    startValue: 0,
    endValue: 150,
    property: 'translateY'
  }]
}];
var Section4 = /*#__PURE__*/function (_Component) {
  function Section4(props) {
    var _this;
    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_3__["default"])(this, Section4);
    _this = _callSuper(this, Section4, [props]);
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
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_7__["default"])(Section4, _Component);
  return Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_4__["default"])(Section4, [{
    key: "handleCadre",
    value: function handleCadre(inView, entry) {
      this.setState(Object(_babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_2__["default"])({}, entry.target.id, inView));
    }
  }, {
    key: "render",
    value: function render() {
      var _this2 = this;
      var Section4Data = this.props.Section4Data;
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(Section, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(Wrapper, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(Paragraph, null, Section4Data.primary.section_title[0].text), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(react_plx__WEBPACK_IMPORTED_MODULE_13___default.a, {
        className: "BlueCadreAsset",
        parallaxData: parallaxBlueCadreAsset
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("img", {
        src: "/static/images/HomePage/Section4/Homepage_section4_icon_parallaxtriangle.svg",
        className: "jsx-3779201099"
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(WallContainer, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(WallColumn1, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(react_intersection_observer__WEBPACK_IMPORTED_MODULE_12__["InView"], {
        id: "Cadre1",
        threshold: "0.5",
        onChange: function onChange(inView, entry) {
          return _this2.handleCadre(inView, entry);
        }
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(CadreItem, {
        style: {
          opacity: this.state.Cadre1 ? "1" : "0",
          transform: this.state.Cadre1 ? 'translateY(-50px)' : 'translateY(0px)',
          transition: "all 1s ease"
        }
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(CadreImage, {
        src: Section4Data.items[0].item_image.url,
        alt: Section4Data.items[0].item_image.alt
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(CadreImageHover, {
        src: Section4Data.items[0].item_image_overlay.url,
        alt: Section4Data.items[0].item_image_overlay.alt
      })))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(WallColumn2, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(react_intersection_observer__WEBPACK_IMPORTED_MODULE_12__["InView"], {
        id: "Cadre2",
        threshold: "0.5",
        onChange: function onChange(inView, entry) {
          return _this2.handleCadre(inView, entry);
        }
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(CadreItem, {
        style: {
          opacity: this.state.Cadre2 ? "1" : "0",
          transform: this.state.Cadre2 ? 'translateY(-50px)' : 'translateY(0px)',
          transition: "all 1s ease"
        }
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(CadreImage, {
        src: Section4Data.items[1].item_image.url,
        alt: Section4Data.items[1].item_image.alt
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(CadreImageHover, {
        src: Section4Data.items[1].item_image_overlay.url,
        alt: Section4Data.items[1].item_image_overlay.alt
      }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(react_intersection_observer__WEBPACK_IMPORTED_MODULE_12__["InView"], {
        id: "Cadre3",
        threshold: "0.5",
        onChange: function onChange(inView, entry) {
          return _this2.handleCadre(inView, entry);
        }
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(CadreItem, {
        style: {
          opacity: this.state.Cadre3 ? "1" : "0",
          transform: this.state.Cadre3 ? 'translateY(-50px)' : 'translateY(0px)',
          transition: "all 1s ease"
        }
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(CadreImage, {
        src: Section4Data.items[2].item_image.url,
        alt: Section4Data.items[2].item_image.alt
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(CadreImageHover, {
        src: Section4Data.items[2].item_image_overlay.url,
        alt: Section4Data.items[2].item_image_overlay.alt
      })))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(WallColumn3, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(react_intersection_observer__WEBPACK_IMPORTED_MODULE_12__["InView"], {
        id: "Cadre4",
        threshold: "0.5",
        onChange: function onChange(inView, entry) {
          return _this2.handleCadre(inView, entry);
        }
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(CadreItem, {
        style: {
          opacity: this.state.Cadre4 ? "1" : "0",
          transform: this.state.Cadre4 ? 'translateY(-50px)' : 'translateY(0px)',
          transition: "all 1s ease"
        }
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(CadreImage, {
        src: Section4Data.items[3].item_image.url,
        alt: Section4Data.items[3].item_image.alt
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(CadreImageHover, {
        src: Section4Data.items[3].item_image_overlay.url,
        alt: Section4Data.items[3].item_image_overlay.alt
      }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(react_intersection_observer__WEBPACK_IMPORTED_MODULE_12__["InView"], {
        id: "Cadre5",
        threshold: "0.5",
        onChange: function onChange(inView, entry) {
          return _this2.handleCadre(inView, entry);
        }
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(CadreItem, {
        style: {
          opacity: this.state.Cadre5 ? "1" : "0",
          transform: this.state.Cadre5 ? 'translateY(-50px)' : 'translateY(0px)',
          transition: "all 1s ease"
        }
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(CadreImage, {
        src: Section4Data.items[4].item_image.url,
        alt: Section4Data.items[4].item_image.alt
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(CadreImageHover, {
        src: Section4Data.items[4].item_image_overlay.url,
        alt: Section4Data.items[4].item_image_overlay.alt
      })))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(WallColumn4, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(react_intersection_observer__WEBPACK_IMPORTED_MODULE_12__["InView"], {
        id: "Cadre6",
        threshold: "0.5",
        onChange: function onChange(inView, entry) {
          return _this2.handleCadre(inView, entry);
        }
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(CadreItem, {
        style: {
          opacity: this.state.Cadre6 ? "1" : "0",
          transform: this.state.Cadre6 ? 'translateY(-50px)' : 'translateY(0px)',
          transition: "all 1s ease"
        }
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(CadreImage, {
        src: Section4Data.items[5].item_image.url,
        alt: Section4Data.items[5].item_image.alt
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(CadreImageHover, {
        src: Section4Data.items[5].item_image_overlay.url,
        alt: Section4Data.items[5].item_image_overlay.alt
      }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(react_intersection_observer__WEBPACK_IMPORTED_MODULE_12__["InView"], {
        id: "Cadre7",
        threshold: "0.5",
        onChange: function onChange(inView, entry) {
          return _this2.handleCadre(inView, entry);
        }
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(CadreItem, {
        style: {
          opacity: this.state.Cadre7 ? "1" : "0",
          transform: this.state.Cadre7 ? 'translateY(-50px)' : 'translateY(0px)',
          transition: "all 1s ease"
        }
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(CadreImage, {
        src: Section4Data.items[6].item_image.url,
        alt: Section4Data.items[6].item_image.alt
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(CadreImageHover, {
        src: Section4Data.items[6].item_image_overlay.url,
        alt: Section4Data.items[6].item_image_overlay.alt
      })))))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a, {
        id: "3779201099"
      }, ".BlueCadreAsset{position:absolute;top:0;left:0;}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9ob21lL3phbWFtYS9jb2RlLzAxLVByb2plY3RzLzAxLU5leHRKc1dlYnNpdGVzL2xhLXJvY2hlbGxlLW9wdGlxdWUvY29tcG9uZW50cy9Ib21lUGFnZS9TZWN0aW9ucy9TZWN0aW9uNC5qcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUErSnFCLEFBRzJDLGtCQUNaLE1BQ0MsT0FDWCIsImZpbGUiOiIvaG9tZS96YW1hbWEvY29kZS8wMS1Qcm9qZWN0cy8wMS1OZXh0SnNXZWJzaXRlcy9sYS1yb2NoZWxsZS1vcHRpcXVlL2NvbXBvbmVudHMvSG9tZVBhZ2UvU2VjdGlvbnMvU2VjdGlvbjQuanMiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgUmVhY3QsIHsgQ29tcG9uZW50IH0gZnJvbSAncmVhY3QnO1xuaW1wb3J0IHN0eWxlZCBmcm9tIFwic3R5bGVkLWNvbXBvbmVudHNcIlxuaW1wb3J0IExpbmsgZnJvbSBcIm5leHQvbGlua1wiXG5pbXBvcnQgeyBJblZpZXcgfSBmcm9tICdyZWFjdC1pbnRlcnNlY3Rpb24tb2JzZXJ2ZXInXG5pbXBvcnQgUGx4IGZyb20gJ3JlYWN0LXBseCc7XG5cbmNvbnN0IHBhcmFsbGF4Qmx1ZUNhZHJlQXNzZXQgPSBbXG4gICAge1xuICAgICAgICBzdGFydDogJ3NlbGYnLFxuICAgICAgICBkdXJhdGlvbjogNjAwLFxuICAgICAgICBwcm9wZXJ0aWVzOiBbXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgc3RhcnRWYWx1ZTogMCxcbiAgICAgICAgICAgICAgICBlbmRWYWx1ZTogMTUwLFxuICAgICAgICAgICAgICAgIHByb3BlcnR5OiAndHJhbnNsYXRlWScsXG4gICAgICAgICAgICB9LFxuICAgICAgICBdLFxuICAgIH0sXG5dO1xuXG5jbGFzcyBTZWN0aW9uNCBleHRlbmRzIENvbXBvbmVudCB7XG4gICAgY29uc3RydWN0b3IocHJvcHMpIHtcbiAgICAgICAgc3VwZXIocHJvcHMpO1xuICAgICAgICB0aGlzLnN0YXRlID0ge1xuICAgICAgICAgICAgQ2FkcmUxOiBmYWxzZSxcbiAgICAgICAgICAgIENhZHJlMjogZmFsc2UsXG4gICAgICAgICAgICBDYWRyZTM6IGZhbHNlLFxuICAgICAgICAgICAgQ2FkcmU0OiBmYWxzZSxcbiAgICAgICAgICAgIENhZHJlNTogZmFsc2UsXG4gICAgICAgICAgICBDYWRyZTY6IGZhbHNlLFxuICAgICAgICAgICAgQ2FkcmU3OiBmYWxzZSxcbiAgICAgICAgfTtcbiAgICB9XG5cbiAgICBoYW5kbGVDYWRyZShpblZpZXcsIGVudHJ5KSB7XG4gICAgICAgIHRoaXMuc2V0U3RhdGUoeyBbZW50cnkudGFyZ2V0LmlkXTogaW5WaWV3IH0pXG4gICAgfVxuXG4gICAgcmVuZGVyKCkge1xuICAgICAgICBjb25zdCB7IFNlY3Rpb240RGF0YSB9ID0gdGhpcy5wcm9wcztcbiAgICAgICAgcmV0dXJuIChcbiAgICAgICAgICAgIDxTZWN0aW9uPlxuICAgICAgICAgICAgICAgIDxXcmFwcGVyPlxuICAgICAgICAgICAgICAgICAgICA8UGFyYWdyYXBoPlxuICAgICAgICAgICAgICAgICAgICAgICAge1NlY3Rpb240RGF0YS5wcmltYXJ5LnNlY3Rpb25fdGl0bGVbMF0udGV4dH1cbiAgICAgICAgICAgICAgICAgICAgPC9QYXJhZ3JhcGg+XG4gICAgICAgICAgICAgICAgICAgIDxQbHggY2xhc3NOYW1lPSdCbHVlQ2FkcmVBc3NldCcgcGFyYWxsYXhEYXRhPXtwYXJhbGxheEJsdWVDYWRyZUFzc2V0fT5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxpbWcgc3JjPScvc3RhdGljL2ltYWdlcy9Ib21lUGFnZS9TZWN0aW9uNC9Ib21lcGFnZV9zZWN0aW9uNF9pY29uX3BhcmFsbGF4dHJpYW5nbGUuc3ZnJyAvPlxuICAgICAgICAgICAgICAgICAgICA8L1BseD5cbiAgICAgICAgICAgICAgICAgICAgPFdhbGxDb250YWluZXI+XG4gICAgICAgICAgICAgICAgICAgICAgICA8V2FsbENvbHVtbjE+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPEluVmlldyBpZD1cIkNhZHJlMVwiIHRocmVzaG9sZD1cIjAuNVwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoaW5WaWV3LCBlbnRyeSkgPT4gdGhpcy5oYW5kbGVDYWRyZShpblZpZXcsIGVudHJ5KX1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxDYWRyZUl0ZW0gc3R5bGU9e3tcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG9wYWNpdHk6IHRoaXMuc3RhdGUuQ2FkcmUxID8gXCIxXCIgOiBcIjBcIixcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRyYW5zZm9ybTogdGhpcy5zdGF0ZS5DYWRyZTEgPyAndHJhbnNsYXRlWSgtNTBweCknIDogJ3RyYW5zbGF0ZVkoMHB4KScsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0cmFuc2l0aW9uOiBcImFsbCAxcyBlYXNlXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfX0gPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPENhZHJlSW1hZ2Ugc3JjPXtTZWN0aW9uNERhdGEuaXRlbXNbMF0uaXRlbV9pbWFnZS51cmx9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYWx0PXtTZWN0aW9uNERhdGEuaXRlbXNbMF0uaXRlbV9pbWFnZS5hbHR9IC8+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8Q2FkcmVJbWFnZUhvdmVyIHNyYz17U2VjdGlvbjREYXRhLml0ZW1zWzBdLml0ZW1faW1hZ2Vfb3ZlcmxheS51cmx9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYWx0PXtTZWN0aW9uNERhdGEuaXRlbXNbMF0uaXRlbV9pbWFnZV9vdmVybGF5LmFsdH0gLz5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9DYWRyZUl0ZW0+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9JblZpZXc+XG4gICAgICAgICAgICAgICAgICAgICAgICA8L1dhbGxDb2x1bW4xPlxuICAgICAgICAgICAgICAgICAgICAgICAgPFdhbGxDb2x1bW4yPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxJblZpZXcgaWQ9XCJDYWRyZTJcIiB0aHJlc2hvbGQ9XCIwLjVcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBvbkNoYW5nZT17KGluVmlldywgZW50cnkpID0+IHRoaXMuaGFuZGxlQ2FkcmUoaW5WaWV3LCBlbnRyeSl9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8Q2FkcmVJdGVtIHN0eWxlPXt7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBvcGFjaXR5OiB0aGlzLnN0YXRlLkNhZHJlMiA/IFwiMVwiIDogXCIwXCIsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0cmFuc2Zvcm06IHRoaXMuc3RhdGUuQ2FkcmUyID8gJ3RyYW5zbGF0ZVkoLTUwcHgpJyA6ICd0cmFuc2xhdGVZKDBweCknLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdHJhbnNpdGlvbjogXCJhbGwgMXMgZWFzZVwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH19ID5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxDYWRyZUltYWdlIHNyYz17U2VjdGlvbjREYXRhLml0ZW1zWzFdLml0ZW1faW1hZ2UudXJsfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGFsdD17U2VjdGlvbjREYXRhLml0ZW1zWzFdLml0ZW1faW1hZ2UuYWx0fSAvPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPENhZHJlSW1hZ2VIb3ZlciBzcmM9e1NlY3Rpb240RGF0YS5pdGVtc1sxXS5pdGVtX2ltYWdlX292ZXJsYXkudXJsfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGFsdD17U2VjdGlvbjREYXRhLml0ZW1zWzFdLml0ZW1faW1hZ2Vfb3ZlcmxheS5hbHR9IC8+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvQ2FkcmVJdGVtPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvSW5WaWV3PlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxJblZpZXcgaWQ9XCJDYWRyZTNcIiB0aHJlc2hvbGQ9XCIwLjVcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBvbkNoYW5nZT17KGluVmlldywgZW50cnkpID0+IHRoaXMuaGFuZGxlQ2FkcmUoaW5WaWV3LCBlbnRyeSl9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8Q2FkcmVJdGVtIHN0eWxlPXt7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBvcGFjaXR5OiB0aGlzLnN0YXRlLkNhZHJlMyA/IFwiMVwiIDogXCIwXCIsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0cmFuc2Zvcm06IHRoaXMuc3RhdGUuQ2FkcmUzID8gJ3RyYW5zbGF0ZVkoLTUwcHgpJyA6ICd0cmFuc2xhdGVZKDBweCknLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdHJhbnNpdGlvbjogXCJhbGwgMXMgZWFzZVwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH19ID5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxDYWRyZUltYWdlIHNyYz17U2VjdGlvbjREYXRhLml0ZW1zWzJdLml0ZW1faW1hZ2UudXJsfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGFsdD17U2VjdGlvbjREYXRhLml0ZW1zWzJdLml0ZW1faW1hZ2UuYWx0fSAvPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPENhZHJlSW1hZ2VIb3ZlciBzcmM9e1NlY3Rpb240RGF0YS5pdGVtc1syXS5pdGVtX2ltYWdlX292ZXJsYXkudXJsfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGFsdD17U2VjdGlvbjREYXRhLml0ZW1zWzJdLml0ZW1faW1hZ2Vfb3ZlcmxheS5hbHR9IC8+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvQ2FkcmVJdGVtPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvSW5WaWV3PlxuICAgICAgICAgICAgICAgICAgICAgICAgPC9XYWxsQ29sdW1uMj5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxXYWxsQ29sdW1uMz5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8SW5WaWV3IGlkPVwiQ2FkcmU0XCIgdGhyZXNob2xkPVwiMC41XCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9eyhpblZpZXcsIGVudHJ5KSA9PiB0aGlzLmhhbmRsZUNhZHJlKGluVmlldywgZW50cnkpfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPENhZHJlSXRlbSBzdHlsZT17e1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgb3BhY2l0eTogdGhpcy5zdGF0ZS5DYWRyZTQgPyBcIjFcIiA6IFwiMFwiLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdHJhbnNmb3JtOiB0aGlzLnN0YXRlLkNhZHJlNCA/ICd0cmFuc2xhdGVZKC01MHB4KScgOiAndHJhbnNsYXRlWSgwcHgpJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRyYW5zaXRpb246IFwiYWxsIDFzIGVhc2VcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9fSA+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8Q2FkcmVJbWFnZSBzcmM9e1NlY3Rpb240RGF0YS5pdGVtc1szXS5pdGVtX2ltYWdlLnVybH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBhbHQ9e1NlY3Rpb240RGF0YS5pdGVtc1szXS5pdGVtX2ltYWdlLmFsdH0gLz5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxDYWRyZUltYWdlSG92ZXIgc3JjPXtTZWN0aW9uNERhdGEuaXRlbXNbM10uaXRlbV9pbWFnZV9vdmVybGF5LnVybH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBhbHQ9e1NlY3Rpb240RGF0YS5pdGVtc1szXS5pdGVtX2ltYWdlX292ZXJsYXkuYWx0fSAvPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L0NhZHJlSXRlbT5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L0luVmlldz5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8SW5WaWV3IGlkPVwiQ2FkcmU1XCIgdGhyZXNob2xkPVwiMC41XCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9eyhpblZpZXcsIGVudHJ5KSA9PiB0aGlzLmhhbmRsZUNhZHJlKGluVmlldywgZW50cnkpfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPENhZHJlSXRlbSBzdHlsZT17e1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgb3BhY2l0eTogdGhpcy5zdGF0ZS5DYWRyZTUgPyBcIjFcIiA6IFwiMFwiLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdHJhbnNmb3JtOiB0aGlzLnN0YXRlLkNhZHJlNSA/ICd0cmFuc2xhdGVZKC01MHB4KScgOiAndHJhbnNsYXRlWSgwcHgpJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRyYW5zaXRpb246IFwiYWxsIDFzIGVhc2VcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9fSA+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8Q2FkcmVJbWFnZSBzcmM9e1NlY3Rpb240RGF0YS5pdGVtc1s0XS5pdGVtX2ltYWdlLnVybH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBhbHQ9e1NlY3Rpb240RGF0YS5pdGVtc1s0XS5pdGVtX2ltYWdlLmFsdH0gLz5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxDYWRyZUltYWdlSG92ZXIgc3JjPXtTZWN0aW9uNERhdGEuaXRlbXNbNF0uaXRlbV9pbWFnZV9vdmVybGF5LnVybH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBhbHQ9e1NlY3Rpb240RGF0YS5pdGVtc1s0XS5pdGVtX2ltYWdlX292ZXJsYXkuYWx0fSAvPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L0NhZHJlSXRlbT5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L0luVmlldz5cbiAgICAgICAgICAgICAgICAgICAgICAgIDwvV2FsbENvbHVtbjM+XG4gICAgICAgICAgICAgICAgICAgICAgICA8V2FsbENvbHVtbjQ+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPEluVmlldyBpZD1cIkNhZHJlNlwiIHRocmVzaG9sZD1cIjAuNVwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoaW5WaWV3LCBlbnRyeSkgPT4gdGhpcy5oYW5kbGVDYWRyZShpblZpZXcsIGVudHJ5KX1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxDYWRyZUl0ZW0gc3R5bGU9e3tcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG9wYWNpdHk6IHRoaXMuc3RhdGUuQ2FkcmU2ID8gXCIxXCIgOiBcIjBcIixcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRyYW5zZm9ybTogdGhpcy5zdGF0ZS5DYWRyZTYgPyAndHJhbnNsYXRlWSgtNTBweCknIDogJ3RyYW5zbGF0ZVkoMHB4KScsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0cmFuc2l0aW9uOiBcImFsbCAxcyBlYXNlXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfX0gPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPENhZHJlSW1hZ2Ugc3JjPXtTZWN0aW9uNERhdGEuaXRlbXNbNV0uaXRlbV9pbWFnZS51cmx9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYWx0PXtTZWN0aW9uNERhdGEuaXRlbXNbNV0uaXRlbV9pbWFnZS5hbHR9IC8+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8Q2FkcmVJbWFnZUhvdmVyIHNyYz17U2VjdGlvbjREYXRhLml0ZW1zWzVdLml0ZW1faW1hZ2Vfb3ZlcmxheS51cmx9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYWx0PXtTZWN0aW9uNERhdGEuaXRlbXNbNV0uaXRlbV9pbWFnZV9vdmVybGF5LmFsdH0gLz5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9DYWRyZUl0ZW0+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9JblZpZXc+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPEluVmlldyBpZD1cIkNhZHJlN1wiIHRocmVzaG9sZD1cIjAuNVwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoaW5WaWV3LCBlbnRyeSkgPT4gdGhpcy5oYW5kbGVDYWRyZShpblZpZXcsIGVudHJ5KX1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxDYWRyZUl0ZW0gc3R5bGU9e3tcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG9wYWNpdHk6IHRoaXMuc3RhdGUuQ2FkcmU3ID8gXCIxXCIgOiBcIjBcIixcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRyYW5zZm9ybTogdGhpcy5zdGF0ZS5DYWRyZTcgPyAndHJhbnNsYXRlWSgtNTBweCknIDogJ3RyYW5zbGF0ZVkoMHB4KScsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0cmFuc2l0aW9uOiBcImFsbCAxcyBlYXNlXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfX0gPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPENhZHJlSW1hZ2Ugc3JjPXtTZWN0aW9uNERhdGEuaXRlbXNbNl0uaXRlbV9pbWFnZS51cmx9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYWx0PXtTZWN0aW9uNERhdGEuaXRlbXNbNl0uaXRlbV9pbWFnZS5hbHR9IC8+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8Q2FkcmVJbWFnZUhvdmVyIHNyYz17U2VjdGlvbjREYXRhLml0ZW1zWzZdLml0ZW1faW1hZ2Vfb3ZlcmxheS51cmx9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYWx0PXtTZWN0aW9uNERhdGEuaXRlbXNbNl0uaXRlbV9pbWFnZV9vdmVybGF5LmFsdH0gLz5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9DYWRyZUl0ZW0+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9JblZpZXc+XG4gICAgICAgICAgICAgICAgICAgICAgICA8L1dhbGxDb2x1bW40PlxuICAgICAgICAgICAgICAgICAgICA8L1dhbGxDb250YWluZXI+XG4gICAgICAgICAgICAgICAgPC9XcmFwcGVyPlxuICAgICAgICAgICAgICAgIDxzdHlsZSBqc3ggZ2xvYmFsPlxuICAgICAgICAgICAgICAgICAgICB7YFxuICAgICAgICAgICAgICAgICAgICAuQmx1ZUNhZHJlQXNzZXR7XG4gICAgICAgICAgICAgICAgICAgICAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgICAgICAgICAgICAgICAgICAgICB0b3A6IDA7XG4gICAgICAgICAgICAgICAgICAgICAgICBsZWZ0OiAwO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICBcbiAgICAgICAgICAgICAgICAgICAgYH1cbiAgICAgICAgICAgICAgICA8L3N0eWxlPlxuICAgICAgICAgICAgPC9TZWN0aW9uPlxuICAgICAgICApO1xuICAgIH1cbn1cblxuZXhwb3J0IGRlZmF1bHQgU2VjdGlvbjQ7XG5cbmNvbnN0IFNlY3Rpb24gPSBzdHlsZWQuZGl2YFxud2lkdGg6IDEwMHZ3O1xuaGVpZ2h0OiAxNjAwcHg7XG5iYWNrZ3JvdW5kLWltYWdlOiB1cmwoJy9zdGF0aWMvaW1hZ2VzL0JlaWdlX2JhY2tncm91bmQtbWluLnBuZycpO1xuYmFja2dyb3VuZC1zaXplOiBjb3ZlcjtcbnBvc2l0aW9uOiByZWxhdGl2ZTtcbm92ZXJmbG93OiB2aXNpYmxlO1xuei1pbmRleDogMDtcbkBtZWRpYSAobWF4LXdpZHRoOiA3NjhweCl7XG4gIGhlaWdodDogNTcwcHg7XG59XG5gXG5jb25zdCBXcmFwcGVyID0gc3R5bGVkLmRpdmBcbndpZHRoOiA5MCU7XG5oZWlnaHQ6IDEwMCU7XG5tYXJnaW4tbGVmdDogMTAlO1xuZGlzcGxheTogZmxleDtcbmZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG5qdXN0aWZ5LWNvbnRlbnQ6IGZsZXgtZW5kO1xuYFxuY29uc3QgUGFyYWdyYXBoID0gc3R5bGVkLnBgXG53aWR0aDogNDUlO1xuZm9udC1mYW1pbHk6IEdUU2VjdHJhRGlzcGxheVRyaWFsLVN1cGVyO1xuZm9udC1zaXplOiA0M3B4O1xuZm9udC13ZWlnaHQ6IG5vcm1hbDtcbmZvbnQtc3R5bGU6IG5vcm1hbDtcbmZvbnQtc3RyZXRjaDogbm9ybWFsO1xubGluZS1oZWlnaHQ6IDEuMzM7XG5sZXR0ZXItc3BhY2luZzogbm9ybWFsO1xuY29sb3I6IHZhcigtLWRhcmstZ3JleSk7XG5gXG5cblxuY29uc3QgV2FsbENvbnRhaW5lciA9IHN0eWxlZC5kaXZgXG5kaXNwbGF5OiBmbGV4O1xuanVzdGlmeS1jb250ZW50OiBzcGFjZS1ldmVubHk7XG5tYXJnaW4tYm90dG9tOiAxNTBweDtcbmBcbmNvbnN0IFdhbGxDb2x1bW4xID0gc3R5bGVkLmRpdmBcbmRpc3BsYXk6IGZsZXg7XG5mbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuanVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG5gXG5jb25zdCBXYWxsQ29sdW1uMiA9IHN0eWxlZC5kaXZgXG5kaXNwbGF5OiBmbGV4O1xuZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbmp1c3RpZnktY29udGVudDogY2VudGVyO1xuYFxuY29uc3QgV2FsbENvbHVtbjMgPSBzdHlsZWQuZGl2YFxuZGlzcGxheTogZmxleDtcbmZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG5qdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbm1hcmdpbi10b3A6IC0zMCU7XG5gXG5jb25zdCBXYWxsQ29sdW1uNCA9IHN0eWxlZC5kaXZgXG5kaXNwbGF5OiBmbGV4O1xuZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbmp1c3RpZnktY29udGVudDogY2VudGVyO1xuYFxuY29uc3QgQ2FkcmVJdGVtID0gc3R5bGVkLmRpdmBcbnBvc2l0aW9uOiByZWxhdGl2ZTtcbm1hcmdpbjogMTVweDtcbmBcbmNvbnN0IENhZHJlSW1hZ2UgPSBzdHlsZWQuaW1nYFxuYFxuY29uc3QgQ2FkcmVJbWFnZUhvdmVyID0gc3R5bGVkLmltZ2BcbnBvc2l0aW9uOiBhYnNvbHV0ZTtcbnRvcDogMDtcbmxlZnQ6IDA7XG5yaWdodDogMDtcbmJvdHRvbTogMDtcbm9wYWNpdHk6IDA7XG50cmFuc2l0aW9uOiBhbGwgMC41cyBlYXNlO1xuJjpob3ZlcntcbiAgICBvcGFjaXR5OiAxO1xufVxuYFxuIl19 */\n/*@ sourceURL=/home/zamama/code/01-Projects/01-NextJsWebsites/la-rochelle-optique/components/HomePage/Sections/Section4.js */"));
    }
  }]);
}(react__WEBPACK_IMPORTED_MODULE_9__["Component"]);
/* harmony default export */ __webpack_exports__["default"] = (Section4);
var Section = styled_components__WEBPACK_IMPORTED_MODULE_10___default.a.div(_templateObject || (_templateObject = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nwidth: 100vw;\nheight: 1600px;\nbackground-image: url('/static/images/Beige_background-min.png');\nbackground-size: cover;\nposition: relative;\noverflow: visible;\nz-index: 0;\n@media (max-width: 768px){\n  height: 570px;\n}\n"])));
var Wrapper = styled_components__WEBPACK_IMPORTED_MODULE_10___default.a.div(_templateObject2 || (_templateObject2 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nwidth: 90%;\nheight: 100%;\nmargin-left: 10%;\ndisplay: flex;\nflex-direction: column;\njustify-content: flex-end;\n"])));
var Paragraph = styled_components__WEBPACK_IMPORTED_MODULE_10___default.a.p(_templateObject3 || (_templateObject3 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nwidth: 45%;\nfont-family: GTSectraDisplayTrial-Super;\nfont-size: 43px;\nfont-weight: normal;\nfont-style: normal;\nfont-stretch: normal;\nline-height: 1.33;\nletter-spacing: normal;\ncolor: var(--dark-grey);\n"])));
var WallContainer = styled_components__WEBPACK_IMPORTED_MODULE_10___default.a.div(_templateObject4 || (_templateObject4 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\ndisplay: flex;\njustify-content: space-evenly;\nmargin-bottom: 150px;\n"])));
var WallColumn1 = styled_components__WEBPACK_IMPORTED_MODULE_10___default.a.div(_templateObject5 || (_templateObject5 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\ndisplay: flex;\nflex-direction: column;\njustify-content: center;\n"])));
var WallColumn2 = styled_components__WEBPACK_IMPORTED_MODULE_10___default.a.div(_templateObject6 || (_templateObject6 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\ndisplay: flex;\nflex-direction: column;\njustify-content: center;\n"])));
var WallColumn3 = styled_components__WEBPACK_IMPORTED_MODULE_10___default.a.div(_templateObject7 || (_templateObject7 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\ndisplay: flex;\nflex-direction: column;\njustify-content: center;\nmargin-top: -30%;\n"])));
var WallColumn4 = styled_components__WEBPACK_IMPORTED_MODULE_10___default.a.div(_templateObject8 || (_templateObject8 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\ndisplay: flex;\nflex-direction: column;\njustify-content: center;\n"])));
var CadreItem = styled_components__WEBPACK_IMPORTED_MODULE_10___default.a.div(_templateObject9 || (_templateObject9 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nposition: relative;\nmargin: 15px;\n"])));
var CadreImage = styled_components__WEBPACK_IMPORTED_MODULE_10___default.a.img(_templateObject10 || (_templateObject10 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\n"])));
var CadreImageHover = styled_components__WEBPACK_IMPORTED_MODULE_10___default.a.img(_templateObject11 || (_templateObject11 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nposition: absolute;\ntop: 0;\nleft: 0;\nright: 0;\nbottom: 0;\nopacity: 0;\ntransition: all 0.5s ease;\n&:hover{\n    opacity: 1;\n}\n"])));

/***/ }),

/***/ "./components/HomePage/Sections/Section6.js":
/*!**************************************************!*\
  !*** ./components/HomePage/Sections/Section6.js ***!
  \**************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/core-js/reflect/construct */ "./node_modules/@babel/runtime-corejs2/core-js/reflect/construct.js");
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral */ "./node_modules/@babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/classCallCheck */ "./node_modules/@babel/runtime-corejs2/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/createClass */ "./node_modules/@babel/runtime-corejs2/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/possibleConstructorReturn */ "./node_modules/@babel/runtime-corejs2/helpers/esm/possibleConstructorReturn.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/getPrototypeOf */ "./node_modules/@babel/runtime-corejs2/helpers/esm/getPrototypeOf.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/inherits */ "./node_modules/@babel/runtime-corejs2/helpers/esm/inherits.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! styled-components */ "styled-components");
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(styled_components__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var _LunettesSlider_Slider__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../LunettesSlider/Slider */ "./components/LunettesSlider/Slider.js");







var _templateObject, _templateObject2, _templateObject3, _templateObject4, _templateObject5, _templateObject6, _templateObject7, _templateObject8;
function _callSuper(t, o, e) { return o = Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(o), Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__["default"])(t, _isNativeReflectConstruct() ? _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(o, e || [], Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(t).constructor) : o.apply(t, e)); }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }



var Section6 = /*#__PURE__*/function (_Component) {
  function Section6(props) {
    var _this;
    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__["default"])(this, Section6);
    _this = _callSuper(this, Section6, [props]);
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
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__["default"])(Section6, _Component);
  return Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__["default"])(Section6, [{
    key: "render",
    value: function render() {
      var _this2 = this;
      var data = this.props.data;
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(Section, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(Wrapper, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(TitleContainer, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(Subtitle, null, "Une \xC9quipe de"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(UnderlinedTitle, null, "CHOC")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(BottomContainer, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(ImageContainer, {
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
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(AnimationSliderContainer, {
        onMouseEnter: function onMouseEnter() {
          return _this2.setState({
            shineAll: false,
            shineYou1: true
          });
        },
        shineAll: this.state.shineAll,
        shineYou: this.state.shineYou1
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(_LunettesSlider_Slider__WEBPACK_IMPORTED_MODULE_9__["default"], {
        shineYou: this.state.shineYou1,
        data: data.items[0]
      }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(ImageContainer, {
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
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(AnimationSliderContainer, {
        onMouseEnter: function onMouseEnter() {
          return _this2.setState({
            shineAll: false,
            shineYou2: true
          });
        },
        shineAll: this.state.shineAll,
        shineYou: this.state.shineYou2
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(_LunettesSlider_Slider__WEBPACK_IMPORTED_MODULE_9__["default"], {
        shineYou: this.state.shineYou2,
        data: data.items[1]
      }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(ImageContainer, {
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
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(AnimationSliderContainer, {
        onMouseEnter: function onMouseEnter() {
          return _this2.setState({
            shineAll: false,
            shineYou3: true
          });
        },
        shineAll: this.state.shineAll,
        shineYou: this.state.shineYou3
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(_LunettesSlider_Slider__WEBPACK_IMPORTED_MODULE_9__["default"], {
        shineYou: this.state.shineYou3,
        data: data.items[2]
      }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(ImageContainer, {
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
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(AnimationSliderContainer, {
        onMouseEnter: function onMouseEnter() {
          return _this2.setState({
            shineAll: false,
            shineYou4: true
          });
        },
        shineAll: this.state.shineAll,
        shineYou: this.state.shineYou4
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(_LunettesSlider_Slider__WEBPACK_IMPORTED_MODULE_9__["default"], {
        shineYou: this.state.shineYou4,
        data: data.items[3]
      }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(ImageContainer, {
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
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(AnimationSliderContainer, {
        onMouseEnter: function onMouseEnter() {
          return _this2.setState({
            shineAll: false,
            shineYou5: true
          });
        },
        shineAll: this.state.shineAll,
        shineYou: this.state.shineYou5
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(_LunettesSlider_Slider__WEBPACK_IMPORTED_MODULE_9__["default"], {
        shineYou: this.state.shineYou5,
        data: data.items[4]
      }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(ImageContainer, {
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
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(AnimationSliderContainer, {
        onMouseEnter: function onMouseEnter() {
          return _this2.setState({
            shineAll: false,
            shineYou6: true
          });
        },
        shineAll: this.state.shineAll,
        shineYou: this.state.shineYou6
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(_LunettesSlider_Slider__WEBPACK_IMPORTED_MODULE_9__["default"], {
        shineYou: this.state.shineYou6,
        data: data.items[5]
      }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(ImageContainer, {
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
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(AnimationSliderContainer, {
        onMouseEnter: function onMouseEnter() {
          return _this2.setState({
            shineAll: false,
            shineYou8: true
          });
        },
        shineAll: this.state.shineAll,
        shineYou: this.state.shineYou8
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(_LunettesSlider_Slider__WEBPACK_IMPORTED_MODULE_9__["default"], {
        shineYou: this.state.shineYou8,
        data: data.items[7]
      }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(ImageContainer, {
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
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(AnimationSliderContainer, {
        onMouseEnter: function onMouseEnter() {
          return _this2.setState({
            shineAll: false,
            shineYou7: true
          });
        },
        shineAll: this.state.shineAll,
        shineYou: this.state.shineYou7
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(_LunettesSlider_Slider__WEBPACK_IMPORTED_MODULE_9__["default"], {
        shineYou: this.state.shineYou7,
        data: data.items[6]
      }))))));
    }
  }]);
}(react__WEBPACK_IMPORTED_MODULE_7__["Component"]);
/* harmony default export */ __webpack_exports__["default"] = (Section6);
var Section = styled_components__WEBPACK_IMPORTED_MODULE_8___default.a.div(_templateObject || (_templateObject = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nwidth: 100vw;\nheight: 900px;\nbackground-color: #f2f2ed;\nposition: relative;\noverflow: visible;\n@media (max-width: 1440px){\nheight: 700px;\n}\n"])));
var Wrapper = styled_components__WEBPACK_IMPORTED_MODULE_8___default.a.div(_templateObject2 || (_templateObject2 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nwidth: 100%;\nheight: 100%;\ndisplay: flex;\nflex-direction: column;\njustify-content: space-between;\npadding-top: 5%;\nbackground-image: url('/static/images/Beige_background-min.png');\nbackground-size: cover;\n"])));
var TitleContainer = styled_components__WEBPACK_IMPORTED_MODULE_8___default.a.div(_templateObject3 || (_templateObject3 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\ndisplay: flex;\nflex-direction: column;\njustify-content: center;\nalign-items: center;"])));
var Subtitle = styled_components__WEBPACK_IMPORTED_MODULE_8___default.a.h3(_templateObject4 || (_templateObject4 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nmargin-top: 0;\ntext-align: center;\n@media (max-width: 768px){\n    line-height: 1.2;\n}\n"])));
var UnderlinedTitle = styled_components__WEBPACK_IMPORTED_MODULE_8___default.a.h2(_templateObject5 || (_templateObject5 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nmargin: 0;\nfont-family: GTSectraDisplayTrial-Super;\nfont-size: 100px;\nfont-weight: normal;\nfont-style: normal;\nfont-stretch: normal;\nline-height: 0.57;\nletter-spacing: normal;\ncolor: var(--pastel-red);\ntext-align: center;\npadding-bottom: 20px;\nborder-bottom: 40px solid;\nborder-image: url('/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg') 40;\n@media (max-width: 768px){\n    line-height: 1.2;\n}\n"])));
var BottomContainer = styled_components__WEBPACK_IMPORTED_MODULE_8___default.a.div(_templateObject6 || (_templateObject6 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nwidth: 100%;\ndisplay: flex;\n/* justify-content: flex-start; */\nmargin-top: -5%;\n"])));
var ImageContainer = styled_components__WEBPACK_IMPORTED_MODULE_8___default.a.div(_templateObject7 || (_templateObject7 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nwidth: calc(100vw / 5.9);\ndisplay: flex;\nflex-direction: column;\njustify-content: flex-end;\nposition: relative;\n\n"])));
var AnimationSliderContainer = styled_components__WEBPACK_IMPORTED_MODULE_8___default.a.div(_templateObject8 || (_templateObject8 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nwidth: calc(100vw / 5);\noverflow: hidden;\nfilter: ", ";\ntransition: all ease 0.5s;\n"])), function (props) {
  return props.shineAll || props.shineYou ? "grayscale(0%)" : "grayscale(100%)";
});

// const ImageAsset = styled.img`
// width: 100%;
// opacity: ${props => props.shineAll || props.shineYou ? 1 : 0.3};
// transition: margin-left ease 0.5s;
// margin: 0;
// display: block;
// `

/***/ }),

/***/ "./components/HomePage/Sections/Section6bis.js":
/*!*****************************************************!*\
  !*** ./components/HomePage/Sections/Section6bis.js ***!
  \*****************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/core-js/reflect/construct */ "./node_modules/@babel/runtime-corejs2/core-js/reflect/construct.js");
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral */ "./node_modules/@babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/classCallCheck */ "./node_modules/@babel/runtime-corejs2/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/createClass */ "./node_modules/@babel/runtime-corejs2/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/possibleConstructorReturn */ "./node_modules/@babel/runtime-corejs2/helpers/esm/possibleConstructorReturn.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/getPrototypeOf */ "./node_modules/@babel/runtime-corejs2/helpers/esm/getPrototypeOf.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/inherits */ "./node_modules/@babel/runtime-corejs2/helpers/esm/inherits.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! styled-components */ "styled-components");
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(styled_components__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var _EquipeSlider_Slider__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../EquipeSlider/Slider */ "./components/EquipeSlider/Slider.js");
/* harmony import */ var _EquipeSlider_MobileSlider__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../EquipeSlider/MobileSlider */ "./components/EquipeSlider/MobileSlider.js");







var _templateObject, _templateObject2, _templateObject3, _templateObject4, _templateObject5;
function _callSuper(t, o, e) { return o = Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(o), Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__["default"])(t, _isNativeReflectConstruct() ? _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(o, e || [], Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(t).constructor) : o.apply(t, e)); }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }




var Section6 = /*#__PURE__*/function (_Component) {
  function Section6(props) {
    var _this;
    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__["default"])(this, Section6);
    _this = _callSuper(this, Section6, [props]);
    _this.state = {
      displayMobile: false
    };
    return _this;
  }
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__["default"])(Section6, _Component);
  return Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__["default"])(Section6, [{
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
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(Section, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(Wrapper, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(TitleContainer, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(Subtitle, null, "Une \xC9quipe de"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(UnderlinedTitle, null, "CHOC")), displayMobile ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(_EquipeSlider_MobileSlider__WEBPACK_IMPORTED_MODULE_10__["default"], {
        data: Mobiledata
      }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(_EquipeSlider_Slider__WEBPACK_IMPORTED_MODULE_9__["default"], {
        data: data
      })));
    }
  }]);
}(react__WEBPACK_IMPORTED_MODULE_7__["Component"]);
/* harmony default export */ __webpack_exports__["default"] = (Section6);
var Section = styled_components__WEBPACK_IMPORTED_MODULE_8___default.a.div(_templateObject || (_templateObject = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nwidth: 100vw;\nheight: 900px;\nbackground-color: #f2f2ed;\nposition: relative;\noverflow: visible;\n@media (max-width: 1440px){\nheight: 900px;\npadding-top: 50px;\n}\n"])));
var Wrapper = styled_components__WEBPACK_IMPORTED_MODULE_8___default.a.div(_templateObject2 || (_templateObject2 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nwidth: 100%;\nheight: 100%;\ndisplay: flex;\nflex-direction: column;\njustify-content: space-between;\npadding-top: 5%;\nbackground-image: url('/static/images/Beige_background-min.png');\nbackground-size: cover;\n"])));
var TitleContainer = styled_components__WEBPACK_IMPORTED_MODULE_8___default.a.div(_templateObject3 || (_templateObject3 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\ndisplay: flex;\nflex-direction: column;\njustify-content: center;\nalign-items: center;"])));
var Subtitle = styled_components__WEBPACK_IMPORTED_MODULE_8___default.a.h3(_templateObject4 || (_templateObject4 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nmargin-top: 0;\ntext-align: center;\n@media (max-width: 768px){\n    line-height: 1.2;\n}\n"])));
var UnderlinedTitle = styled_components__WEBPACK_IMPORTED_MODULE_8___default.a.h2(_templateObject5 || (_templateObject5 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nmargin: 0;\nfont-family: GTSectraDisplayTrial-Super;\nfont-size: 100px;\nfont-weight: normal;\nfont-style: normal;\nfont-stretch: normal;\nline-height: 0.57;\nletter-spacing: normal;\ncolor: var(--pastel-red);\ntext-align: center;\npadding-bottom: 20px;\n/* border-bottom: 40px solid; */\n/* border-image: url('/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg') 40; */\n@media (max-width: 768px){\n    line-height: 1.2;\n}\n"])));

/***/ }),

/***/ "./components/HomePage/Sections/Section7.js":
/*!**************************************************!*\
  !*** ./components/HomePage/Sections/Section7.js ***!
  \**************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/core-js/reflect/construct */ "./node_modules/@babel/runtime-corejs2/core-js/reflect/construct.js");
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral */ "./node_modules/@babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/classCallCheck */ "./node_modules/@babel/runtime-corejs2/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/createClass */ "./node_modules/@babel/runtime-corejs2/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/possibleConstructorReturn */ "./node_modules/@babel/runtime-corejs2/helpers/esm/possibleConstructorReturn.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/getPrototypeOf */ "./node_modules/@babel/runtime-corejs2/helpers/esm/getPrototypeOf.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/inherits */ "./node_modules/@babel/runtime-corejs2/helpers/esm/inherits.js");
/* harmony import */ var styled_jsx_style__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! styled-jsx/style */ "./node_modules/styled-jsx/style.js");
/* harmony import */ var styled_jsx_style__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(styled_jsx_style__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! styled-components */ "styled-components");
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(styled_components__WEBPACK_IMPORTED_MODULE_9__);
/* harmony import */ var react_plx__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! react-plx */ "react-plx");
/* harmony import */ var react_plx__WEBPACK_IMPORTED_MODULE_10___default = /*#__PURE__*/__webpack_require__.n(react_plx__WEBPACK_IMPORTED_MODULE_10__);
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! next/link */ "./node_modules/next/link.js");
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_11___default = /*#__PURE__*/__webpack_require__.n(next_link__WEBPACK_IMPORTED_MODULE_11__);







var _templateObject, _templateObject2, _templateObject3, _templateObject4, _templateObject5, _templateObject6, _templateObject7, _templateObject8, _templateObject9;

function _callSuper(t, o, e) { return o = Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(o), Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__["default"])(t, _isNativeReflectConstruct() ? _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(o, e || [], Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(t).constructor) : o.apply(t, e)); }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }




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
var Section2 = /*#__PURE__*/function (_Component) {
  function Section2(props) {
    var _this;
    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__["default"])(this, Section2);
    _this = _callSuper(this, Section2, [props]);
    _this.state = {
      displayMobile: false
    };
    return _this;
  }
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__["default"])(Section2, _Component);
  return Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__["default"])(Section2, [{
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
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(Section, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(Wrapper, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(BlurredDiv, null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(react_plx__WEBPACK_IMPORTED_MODULE_10___default.a, {
        className: "Contact-RedAsset",
        parallaxData: parallaxRedAsset
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(ImageAsset, {
        src: "/static/images/HomePage/Section2/Homepage_section2_icon_parallaxsquare.svg"
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(react_plx__WEBPACK_IMPORTED_MODULE_10___default.a, {
        className: "Contact-YellowAsset",
        parallaxData: parallaxYellowAsset
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(ImageAsset, {
        src: "/static/images/HomePage/Section7/Homepage_section7_icon_parallaxsquare.svg"
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(Title, null, data.primary.section7_title[0].text), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(Description, null, data.primary.section7_description[0].text), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(Button, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(LinkButtonA, {
        href: "tel:".concat(data.primary.section7_button[0].text)
      }, data.primary.section7_button[0].text)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(MapImage, {
        src: this.state.displayMobile ? data.primary.section7_image.mobile.url : data.primary.section7_image.url,
        alt: data.primary.section7_image.alt
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(styled_jsx_style__WEBPACK_IMPORTED_MODULE_7___default.a, {
        id: "2890593221"
      }, "span.section2-underlined{border:none;border-bottom:15px solid;padding:0;color:var(--mango);border-image:url('/static/images/HomePage/Section2/Homepage_section2_icon_wordline.svg') 40;}.Contact-YellowAsset{position:absolute;top:0;left:0;}.Contact-RedAsset{position:absolute;bottom:0;right:50px;}@media (max-width:768px){.Contact-YellowAsset{display:none;}}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9ob21lL3phbWFtYS9jb2RlLzAxLVByb2plY3RzLzAxLU5leHRKc1dlYnNpdGVzL2xhLXJvY2hlbGxlLW9wdGlxdWUvY29tcG9uZW50cy9Ib21lUGFnZS9TZWN0aW9ucy9TZWN0aW9uNy5qcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFxRXFCLEFBSXFDLEFBT00sQUFLQSxBQU1GLFlBakJTLENBa0J6QixLQVhNLEFBS0csTUFKRixHQUtJLElBSmYsTUFSYyxDQWFkLFNBWnVCLG1CQUN5RSw0RkFDaEciLCJmaWxlIjoiL2hvbWUvemFtYW1hL2NvZGUvMDEtUHJvamVjdHMvMDEtTmV4dEpzV2Vic2l0ZXMvbGEtcm9jaGVsbGUtb3B0aXF1ZS9jb21wb25lbnRzL0hvbWVQYWdlL1NlY3Rpb25zL1NlY3Rpb243LmpzIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IFJlYWN0LCB7IENvbXBvbmVudCB9IGZyb20gJ3JlYWN0JztcblxuaW1wb3J0IHN0eWxlZCBmcm9tIFwic3R5bGVkLWNvbXBvbmVudHNcIlxuaW1wb3J0IFBseCBmcm9tICdyZWFjdC1wbHgnO1xuXG5pbXBvcnQgTGluayBmcm9tIFwibmV4dC9saW5rXCJcblxuY29uc3QgcGFyYWxsYXhSZWRBc3NldCA9IFtcbiAgICB7XG4gICAgICAgIHN0YXJ0OiAnc2VsZicsXG4gICAgICAgIGR1cmF0aW9uOiA4MDAsXG4gICAgICAgIHByb3BlcnRpZXM6IFtcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICBzdGFydFZhbHVlOiAwLFxuICAgICAgICAgICAgICAgIGVuZFZhbHVlOiAtMzUwLFxuICAgICAgICAgICAgICAgIHByb3BlcnR5OiAndHJhbnNsYXRlWScsXG4gICAgICAgICAgICB9LFxuICAgICAgICBdLFxuICAgIH0sXG5dO1xuY29uc3QgcGFyYWxsYXhZZWxsb3dBc3NldCA9IFtcbiAgICB7XG4gICAgICAgIHN0YXJ0OiAnc2VsZicsXG4gICAgICAgIGR1cmF0aW9uOiA4MDAsXG4gICAgICAgIHByb3BlcnRpZXM6IFtcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICBzdGFydFZhbHVlOiAwLFxuICAgICAgICAgICAgICAgIGVuZFZhbHVlOiAxNTAsXG4gICAgICAgICAgICAgICAgcHJvcGVydHk6ICd0cmFuc2xhdGVZJyxcbiAgICAgICAgICAgIH0sXG4gICAgICAgIF0sXG4gICAgfSxcbl07XG5jbGFzcyBTZWN0aW9uMiBleHRlbmRzIENvbXBvbmVudCB7XG4gICAgY29uc3RydWN0b3IocHJvcHMpIHtcbiAgICAgICAgc3VwZXIocHJvcHMpO1xuICAgICAgICB0aGlzLnN0YXRlID0ge1xuICAgICAgICAgICAgZGlzcGxheU1vYmlsZTogZmFsc2VcbiAgICAgICAgfTtcbiAgICB9XG5cbiAgICBjb21wb25lbnREaWRNb3VudCgpIHtcbiAgICAgICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoXCJyZXNpemVcIiwgdGhpcy5yZXNpemUuYmluZCh0aGlzKSk7XG4gICAgICAgIHRoaXMucmVzaXplKCk7XG4gICAgfVxuXG4gICAgcmVzaXplKCkge1xuICAgICAgICB0aGlzLnNldFN0YXRlKHsgZGlzcGxheU1vYmlsZTogd2luZG93LmlubmVyV2lkdGggPD0gNzYwIH0pO1xuICAgIH1cblxuICAgIHJlbmRlcigpIHtcbiAgICAgICAgY29uc3QgeyBkYXRhIH0gPSB0aGlzLnByb3BzO1xuICAgICAgICByZXR1cm4gKFxuICAgICAgICAgICAgPFNlY3Rpb24+XG4gICAgICAgICAgICAgICAgPFdyYXBwZXI+XG4gICAgICAgICAgICAgICAgICAgIDxCbHVycmVkRGl2PjwvQmx1cnJlZERpdj5cbiAgICAgICAgICAgICAgICAgICAgPFBseCBjbGFzc05hbWU9J0NvbnRhY3QtUmVkQXNzZXQnIHBhcmFsbGF4RGF0YT17cGFyYWxsYXhSZWRBc3NldH0+XG4gICAgICAgICAgICAgICAgICAgICAgICA8SW1hZ2VBc3NldCBzcmM9Jy9zdGF0aWMvaW1hZ2VzL0hvbWVQYWdlL1NlY3Rpb24yL0hvbWVwYWdlX3NlY3Rpb24yX2ljb25fcGFyYWxsYXhzcXVhcmUuc3ZnJyAvPlxuICAgICAgICAgICAgICAgICAgICA8L1BseD5cbiAgICAgICAgICAgICAgICAgICAgPFBseCBjbGFzc05hbWU9J0NvbnRhY3QtWWVsbG93QXNzZXQnIHBhcmFsbGF4RGF0YT17cGFyYWxsYXhZZWxsb3dBc3NldH0+XG4gICAgICAgICAgICAgICAgICAgICAgICA8SW1hZ2VBc3NldCBzcmM9Jy9zdGF0aWMvaW1hZ2VzL0hvbWVQYWdlL1NlY3Rpb243L0hvbWVwYWdlX3NlY3Rpb243X2ljb25fcGFyYWxsYXhzcXVhcmUuc3ZnJyAvPlxuICAgICAgICAgICAgICAgICAgICA8L1BseD5cbiAgICAgICAgICAgICAgICAgICAgPFRpdGxlPntkYXRhLnByaW1hcnkuc2VjdGlvbjdfdGl0bGVbMF0udGV4dH08L1RpdGxlPlxuICAgICAgICAgICAgICAgICAgICA8RGVzY3JpcHRpb24+e2RhdGEucHJpbWFyeS5zZWN0aW9uN19kZXNjcmlwdGlvblswXS50ZXh0fTwvRGVzY3JpcHRpb24+XG4gICAgICAgICAgICAgICAgICAgIDxCdXR0b24+PExpbmtCdXR0b25BIGhyZWY9e2B0ZWw6JHtkYXRhLnByaW1hcnkuc2VjdGlvbjdfYnV0dG9uWzBdLnRleHR9YH0+e2RhdGEucHJpbWFyeS5zZWN0aW9uN19idXR0b25bMF0udGV4dH08L0xpbmtCdXR0b25BPjwvQnV0dG9uPlxuICAgICAgICAgICAgICAgICAgICA8TWFwSW1hZ2Ugc3JjPXt0aGlzLnN0YXRlLmRpc3BsYXlNb2JpbGUgPyBkYXRhLnByaW1hcnkuc2VjdGlvbjdfaW1hZ2UubW9iaWxlLnVybCA6IGRhdGEucHJpbWFyeS5zZWN0aW9uN19pbWFnZS51cmx9XG4gICAgICAgICAgICAgICAgICAgICAgICBhbHQ9e2RhdGEucHJpbWFyeS5zZWN0aW9uN19pbWFnZS5hbHR9IC8+XG4gICAgICAgICAgICAgICAgPC9XcmFwcGVyPlxuICAgICAgICAgICAgICAgIDxzdHlsZSBqc3ggZ2xvYmFsPlxuICAgICAgICAgICAgICAgICAgICB7YFxuICAgICAgICAgICAgICAgICAgICBcbiAgICAgICAgICAgICAgICAgICAgc3Bhbi5zZWN0aW9uMi11bmRlcmxpbmVke1xuICAgICAgICAgICAgICAgICAgICAgICAgYm9yZGVyOiBub25lO1xuICAgICAgICAgICAgICAgICAgICAgICAgYm9yZGVyLWJvdHRvbTogMTVweCBzb2xpZDtcbiAgICAgICAgICAgICAgICAgICAgICAgIHBhZGRpbmc6IDA7XG4gICAgICAgICAgICAgICAgICAgICAgICBjb2xvcjogdmFyKC0tbWFuZ28pO1xuICAgICAgICAgICAgICAgICAgICAgICAgYm9yZGVyLWltYWdlOiB1cmwoJy9zdGF0aWMvaW1hZ2VzL0hvbWVQYWdlL1NlY3Rpb24yL0hvbWVwYWdlX3NlY3Rpb24yX2ljb25fd29yZGxpbmUuc3ZnJykgNDA7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgLkNvbnRhY3QtWWVsbG93QXNzZXQge1xuICAgICAgICAgICAgICAgICAgICAgICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgICAgICAgICAgICAgICAgICAgICAgdG9wOiAwO1xuICAgICAgICAgICAgICAgICAgICAgICAgbGVmdDogMDtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAuQ29udGFjdC1SZWRBc3NldHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGJvdHRvbTogMDtcbiAgICAgICAgICAgICAgICAgICAgICAgIHJpZ2h0OiA1MHB4O1xuICAgICAgICAgICAgICAgICAgICB9ICAgICAgIFxuICAgICAgICAgICAgICAgICAgICBAbWVkaWEgKG1heC13aWR0aDogNzY4cHgpe1xuICAgICAgICAgICAgICAgICAgICAgICAgLkNvbnRhY3QtWWVsbG93QXNzZXQge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgZGlzcGxheTogbm9uZTtcbiAgICAgICAgICAgICAgICAgICAgICAgIH0gIFxuICAgICAgICAgICAgICAgICAgICB9ICAgICAgICAgICAgIFxuICAgICAgICAgICAgICAgICAgICBgfVxuICAgICAgICAgICAgICAgIDwvc3R5bGU+XG4gICAgICAgICAgICA8L1NlY3Rpb24+XG4gICAgICAgICk7XG4gICAgfVxufVxuXG5leHBvcnQgZGVmYXVsdCBTZWN0aW9uMjtcblxuY29uc3QgU2VjdGlvbiA9IHN0eWxlZC5kaXZgXG5tYXJnaW4tdG9wOiA1JTtcbnBhZGRpbmctYm90dG9tOiAxMCU7XG53aWR0aDogMTAwdnc7XG5iYWNrZ3JvdW5kLWNvbG9yOiB2YXIoLS1kYXJrLWJsdWUtZ3JleSk7XG5wb3NpdGlvbjogcmVsYXRpdmU7XG5vdmVyZmxvdzogdmlzaWJsZTtcbkBtZWRpYSAobWF4LXdpZHRoOiA3NjhweCl7XG5wYWRkaW5nLWJvdHRvbTogMDtcbm1hcmdpbi10b3A6IDA7XG59XG5gXG5jb25zdCBXcmFwcGVyID0gc3R5bGVkLmRpdmBcbndpZHRoOiAxMDAlO1xuaGVpZ2h0OiAxMDAlO1xuZGlzcGxheTogZmxleDtcbmZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG5qdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbmFsaWduLWl0ZW1zOiBjZW50ZXI7XG5wb3NpdGlvbjogcmVsYXRpdmU7XG5AbWVkaWEgKG1heC13aWR0aDogNzY4cHgpe1xuICAgIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2Vlbjtcbn1cbmBcbmNvbnN0IEltYWdlQXNzZXQgPSBzdHlsZWQuaW1nYGBcblxuY29uc3QgQmx1cnJlZERpdiA9IHN0eWxlZC5kaXZgXG5tYXJnaW4tdG9wOiAtMSU7XG5tYXJnaW4tbGVmdDogLTIlO1xuei1pbmRleDogMTE7XG5oZWlnaHQ6IDUwcHg7XG53aWR0aDogMTAwdnc7XG5iYWNrZ3JvdW5kLWNvbG9yOiB2YXIoLS1kYXJrLWJsdWUtZ3JleSk7XG5maWx0ZXI6IGJsdXIoMTBweCkgYnJpZ2h0bmVzcyg5NSUpO1xuQG1lZGlhIChtYXgtd2lkdGg6IDE0NDBweCl7XG5tYXJnaW4tdG9wOiAtMiU7XG59XG5gXG5cbmNvbnN0IE1hcEltYWdlID0gc3R5bGVkLmltZ2BcbkBtZWRpYSAobWF4LXdpZHRoOiA3NjhweCl7XG53aWR0aDogMTAwdnc7XG59XG5gXG5cbmNvbnN0IFRpdGxlID0gc3R5bGVkLmgyYFxubWFyZ2luLXRvcDogMTAlO1xuY29sb3I6IHZhcigtLW9mZi13aGl0ZSk7XG5AbWVkaWEgKG1heC13aWR0aDogNzY4cHgpe1xubWFyZ2luLXRvcDogNSU7XG59XG5gXG5jb25zdCBEZXNjcmlwdGlvbiA9IHN0eWxlZC5wYFxubWFyZ2luLWJvdHRvbTogMDtcbndpZHRoOiA0NSU7XG50ZXh0LWFsaWduOiBjZW50ZXI7XG5mb250LXNpemU6IDMxcHg7XG5jb2xvcjogdmFyKC0tb2ZmLXdoaXRlKTtcbkBtZWRpYSAobWF4LXdpZHRoOiA3NjhweCl7XG5mb250LXNpemU6IDI1cHg7XG53aWR0aDogODAlO1xufVxuYFxuY29uc3QgQnV0dG9uID0gc3R5bGVkLmRpdmBcbm1hcmdpbjogNSUgMDtcbkBtZWRpYSAobWF4LXdpZHRoOiA3NjhweCl7XG5tYXJnaW46IDIwJTtcbn1cbmBcbmNvbnN0IExpbmtCdXR0b25BID0gc3R5bGVkLmFgXG50ZXh0LWRlY29yYXRpb246IG5vbmU7XG5wYWRkaW5nOiAxNXB4IDIwcHg7XG5mb250LXNpemU6IDE3cHg7XG5mb250LXdlaWdodDogbm9ybWFsO1xuZm9udC1zdHlsZTogbm9ybWFsO1xuZm9udC1zdHJldGNoOiBub3JtYWw7XG5saW5lLWhlaWdodDogMS4wNjtcbmxldHRlci1zcGFjaW5nOiBub3JtYWw7XG50ZXh0LWFsaWduOiBjZW50ZXI7XG5ib3JkZXI6IHNvbGlkIDFweCAjZmZmZmZmO1xuYm9yZGVyLXJhZGl1czogMTVweDtcbmNvbG9yOiAjZmZmZmZmO1xudHJhbnNpdGlvbjogYWxsIDAuNXMgZWFzZTtcbmN1cnNvcjogcG9pbnRlcjtcbiY6aG92ZXIge1xuYmFja2dyb3VuZC1jb2xvcjogd2hpdGU7XG5jb2xvcjogdmFyKC0tZGFyay1ibHVlLWdyZXkpO1xufVxuYCJdfQ== */\n/*@ sourceURL=/home/zamama/code/01-Projects/01-NextJsWebsites/la-rochelle-optique/components/HomePage/Sections/Section7.js */"));
    }
  }]);
}(react__WEBPACK_IMPORTED_MODULE_8__["Component"]);
/* harmony default export */ __webpack_exports__["default"] = (Section2);
var Section = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject || (_templateObject = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nmargin-top: 5%;\npadding-bottom: 10%;\nwidth: 100vw;\nbackground-color: var(--dark-blue-grey);\nposition: relative;\noverflow: visible;\n@media (max-width: 768px){\npadding-bottom: 0;\nmargin-top: 0;\n}\n"])));
var Wrapper = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject2 || (_templateObject2 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nwidth: 100%;\nheight: 100%;\ndisplay: flex;\nflex-direction: column;\njustify-content: center;\nalign-items: center;\nposition: relative;\n@media (max-width: 768px){\n    justify-content: space-between;\n}\n"])));
var ImageAsset = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.img(_templateObject3 || (_templateObject3 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])([""])));
var BlurredDiv = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject4 || (_templateObject4 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nmargin-top: -1%;\nmargin-left: -2%;\nz-index: 11;\nheight: 50px;\nwidth: 100vw;\nbackground-color: var(--dark-blue-grey);\nfilter: blur(10px) brightness(95%);\n@media (max-width: 1440px){\nmargin-top: -2%;\n}\n"])));
var MapImage = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.img(_templateObject5 || (_templateObject5 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\n@media (max-width: 768px){\nwidth: 100vw;\n}\n"])));
var Title = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.h2(_templateObject6 || (_templateObject6 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nmargin-top: 10%;\ncolor: var(--off-white);\n@media (max-width: 768px){\nmargin-top: 5%;\n}\n"])));
var Description = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.p(_templateObject7 || (_templateObject7 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nmargin-bottom: 0;\nwidth: 45%;\ntext-align: center;\nfont-size: 31px;\ncolor: var(--off-white);\n@media (max-width: 768px){\nfont-size: 25px;\nwidth: 80%;\n}\n"])));
var Button = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject8 || (_templateObject8 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nmargin: 5% 0;\n@media (max-width: 768px){\nmargin: 20%;\n}\n"])));
var LinkButtonA = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.a(_templateObject9 || (_templateObject9 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\ntext-decoration: none;\npadding: 15px 20px;\nfont-size: 17px;\nfont-weight: normal;\nfont-style: normal;\nfont-stretch: normal;\nline-height: 1.06;\nletter-spacing: normal;\ntext-align: center;\nborder: solid 1px #ffffff;\nborder-radius: 15px;\ncolor: #ffffff;\ntransition: all 0.5s ease;\ncursor: pointer;\n&:hover {\nbackground-color: white;\ncolor: var(--dark-blue-grey);\n}\n"])));

/***/ }),

/***/ "./components/Layout/index.js":
/*!************************************!*\
  !*** ./components/Layout/index.js ***!
  \************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/core-js/reflect/construct */ "./node_modules/@babel/runtime-corejs2/core-js/reflect/construct.js");
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral */ "./node_modules/@babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/classCallCheck */ "./node_modules/@babel/runtime-corejs2/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/createClass */ "./node_modules/@babel/runtime-corejs2/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/possibleConstructorReturn */ "./node_modules/@babel/runtime-corejs2/helpers/esm/possibleConstructorReturn.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/getPrototypeOf */ "./node_modules/@babel/runtime-corejs2/helpers/esm/getPrototypeOf.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/inherits */ "./node_modules/@babel/runtime-corejs2/helpers/esm/inherits.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/defineProperty */ "./node_modules/@babel/runtime-corejs2/helpers/esm/defineProperty.js");
/* harmony import */ var styled_jsx_style__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! styled-jsx/style */ "./node_modules/styled-jsx/style.js");
/* harmony import */ var styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(styled_jsx_style__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_9__);
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! next/link */ "./node_modules/next/link.js");
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_10___default = /*#__PURE__*/__webpack_require__.n(next_link__WEBPACK_IMPORTED_MODULE_10__);
/* harmony import */ var next_head__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! next/head */ "next/head");
/* harmony import */ var next_head__WEBPACK_IMPORTED_MODULE_11___default = /*#__PURE__*/__webpack_require__.n(next_head__WEBPACK_IMPORTED_MODULE_11__);
/* harmony import */ var _Desktop_navigation__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../Desktop-navigation */ "./components/Desktop-navigation.js");
/* harmony import */ var _myNavBar_Toolbar_Toolbar__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../myNavBar/Toolbar/Toolbar */ "./components/myNavBar/Toolbar/Toolbar.js");
/* harmony import */ var _myNavBar_SlideDrawer_SlideDrawer__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../myNavBar/SlideDrawer/SlideDrawer */ "./components/myNavBar/SlideDrawer/SlideDrawer.js");
/* harmony import */ var _myNavBar_Backdrop_Backdrop__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../myNavBar/Backdrop/Backdrop */ "./components/myNavBar/Backdrop/Backdrop.js");
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! styled-components */ "styled-components");
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_16___default = /*#__PURE__*/__webpack_require__.n(styled_components__WEBPACK_IMPORTED_MODULE_16__);
/* harmony import */ var _Abstract_TagManager__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../_Abstract/TagManager */ "./components/_Abstract/TagManager/index.js");
/* harmony import */ var _Abstract_TagManager_ScrollLocator__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../_Abstract/TagManager-ScrollLocator */ "./components/_Abstract/TagManager-ScrollLocator/index.js");
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! next/router */ "next/router");
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_19___default = /*#__PURE__*/__webpack_require__.n(next_router__WEBPACK_IMPORTED_MODULE_19__);
/* harmony import */ var _Abstract_helpers__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../_Abstract/helpers */ "./components/_Abstract/helpers/index.js");








var _templateObject, _templateObject2, _templateObject3, _templateObject4, _templateObject5, _templateObject6, _templateObject7, _templateObject8, _templateObject9, _templateObject10, _templateObject11, _templateObject12;

function _callSuper(t, o, e) { return o = Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(o), Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__["default"])(t, _isNativeReflectConstruct() ? _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(o, e || [], Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(t).constructor) : o.apply(t, e)); }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }












// 
// GTM-ND5LH2S
var Layout = /*#__PURE__*/function (_Component) {
  function Layout(props) {
    var _this;
    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__["default"])(this, Layout);
    _this = _callSuper(this, Layout, [props]);
    Object(_babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_7__["default"])(_this, "drawerToggleClickHandler", function () {
      _this.setState(function (prevState) {
        return {
          slideDrawerOpen: !prevState.slideDrawerOpen
        };
      });
    });
    Object(_babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_7__["default"])(_this, "backdropClickHandler", function () {
      _this.setState({
        slideDrawerOpen: false
      });
    });
    _this.state = {
      slideDrawerOpen: false,
      displayMobile: false
    }, _this.layoutRef = react__WEBPACK_IMPORTED_MODULE_9___default.a.createRef();
    return _this;
  }
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__["default"])(Layout, _Component);
  return Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__["default"])(Layout, [{
    key: "componentDidMount",
    value: function componentDidMount() {
      if (this.layoutRef.current.clientWidth <= 768) {
        this.setState({
          displayMobile: true
        });
      }
      next_router__WEBPACK_IMPORTED_MODULE_19___default.a.onRouteChangeStart = function (url) {
        Object(_Abstract_helpers__WEBPACK_IMPORTED_MODULE_20__["trackPageView"])(url);
      };
    }
  }, {
    key: "render",
    value: function render() {
      var backdrop;
      var slideDrawer;
      if (this.state.slideDrawerOpen) {
        backdrop = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(_myNavBar_Backdrop_Backdrop__WEBPACK_IMPORTED_MODULE_15__["default"], {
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
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_9___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_head__WEBPACK_IMPORTED_MODULE_11___default.a, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(_Abstract_TagManager_ScrollLocator__WEBPACK_IMPORTED_MODULE_18__["default"], null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(_Abstract_TagManager__WEBPACK_IMPORTED_MODULE_17__["default"], {
        gtmId: "GTM-ND5LH2S"
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("title", {
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      }, title), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("meta", {
        name: "description",
        content: description,
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("meta", {
        property: "og:title",
        content: ogTitle,
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("meta", {
        property: "og:description",
        content: ogDescription,
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("meta", {
        property: "og:image",
        content: ogImage && ogImage.url,
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("meta", {
        property: "og:image:alt",
        content: ogImage && ogImage.alt,
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("meta", {
        property: "og:url",
        content: ogUrl,
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("header", {
        id: "header",
        ref: this.layoutRef,
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]]) + " " + "fixed-header"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("div", {
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]]) + " " + "header-wrapper"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(_Desktop_navigation__WEBPACK_IMPORTED_MODULE_12__["default"], null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(LinkContainer, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_10___default.a, {
        href: "tel:0546415880"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("a", {
        style: {
          padding: "10px 15px",
          fontSize: "13px"
        },
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]]) + " " + "btn"
      }, "05 46 41 58 80"))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_10___default.a, {
        prefetch: true,
        href: "/"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(ImageLogo, {
        src: "/static/images/Navbar_icon_logo.svg",
        alt: "menu-icon"
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(_myNavBar_Toolbar_Toolbar__WEBPACK_IMPORTED_MODULE_13__["default"], {
        drawerClickHandler: this.drawerToggleClickHandler
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(_myNavBar_SlideDrawer_SlideDrawer__WEBPACK_IMPORTED_MODULE_14__["default"], {
        show: this.state.slideDrawerOpen,
        click: this.backdropClickHandler
      }), backdrop)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("div", {
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]]) + " " + "header-banner-container"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("img", {
        src: bannerImage ? this.state.displayMobile && bannerImage.mobile ? bannerImage.mobile.url : bannerImage.url : "",
        alt: bannerImage ? bannerImage.alt : "banner image",
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]]) + " " + "banner-img-right"
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("img", {
        src: bannerImageLeft ? this.state.displayMobile && bannerImageLeft.mobile ? bannerImageLeft.mobile.url : bannerImageLeft.url : "/static/images/HomePage/Section1/Homepage_herosection_img_leftplant.png",
        alt: bannerImageLeft ? bannerImageLeft.alt : "banner image",
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]]) + " " + "banner-img-left"
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("div", {
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]]) + " " + "header-title-container"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("h4", {
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      }, bannerSub), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("h1", {
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      }, bannerTitle))), children, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(Footer, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(FooterMain, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(LogoConatiner, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("img", {
        src: "/static/images/Navbar_icon_logo.svg",
        alt: "logo La rochelle optique",
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(ListConatiner, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(List, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(ListTitle, null, "Services"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_10___default.a, {
        href: "/maison"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(ListeElement, null, "La maison")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_10___default.a, {
        href: "/equipe"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(ListeElement, null, "L'\xE9quipe")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_10___default.a, {
        href: "services"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(ListeElement, null, "Services")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_10___default.a, {
        href: "/blog"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(ListeElement, null, "Blog")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_10___default.a, {
        href: "/nous-rejoindre"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(ListeElement, null, "Recrutement")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_10___default.a, {
        href: "/contact"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(ListeElement, null, "Nous contacter"))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(List, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(ListTitle, null, "Produits"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_10___default.a, {
        href: this.state.displayMobile ? "lunettes-genre-mobile?type=".concat("Homme") : "lunettes-genre?type=".concat("Homme")
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(ListeElement, null, "Hommes")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_10___default.a, {
        href: this.state.displayMobile ? "lunettes-genre-mobile?type=".concat("Femme") : "lunettes-genre?type=".concat("Femme")
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(ListeElement, null, "Femmes")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_10___default.a, {
        href: this.state.displayMobile ? "lunettes-genre-mobile?type=".concat("Enfant") : "lunettes-genre?type=".concat("Enfant")
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(ListeElement, null, "Enfants")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_10___default.a, {
        href: "/marques"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(ListeElement, null, "Marques")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_10___default.a, {
        href: "/verres"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(ListeElement, null, "Verres"))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(List, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(ListTitle, null, "L\xE9gal"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_10___default.a, {
        href: "/politique-de-confidentialite"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(ListeElement, null, "Confidentialit\xE9")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_10___default.a, {
        href: "/cookies"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(ListeElement, null, "Cookies"))))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(FooterBottom, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(BottomText, null, "\xA9 2020 La Rochelle Optique \u2022 Tous droits r\xE9serv\xE9s"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(BottomLogos, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("a", {
        target: "_blank",
        href: "https://www.facebook.com/Larochelleoptique/",
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("img", {
        src: "/static/images/Footer/Homepage_footersection_icon_facebook.png",
        alt: "facebook logo",
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("a", {
        target: "_blank",
        href: "https://instagram.com/larochelleoptique?igshid=1pb9rz4jrduwg",
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("img", {
        src: "/static/images/Footer/Homepage_footersection_icon_instagram.png",
        alt: "instagram logo",
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      }))))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a, {
        id: "95390794",
        dynamic: [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']
      }, "body{background-color:transparent;margin:0;}header{display:block;width:100vw;z-index:2;-webkit-transition:all 0.5s;transition:all 0.5s;background-color:#f2f2ed;}.header-wrapper{width:100%;margin:0;background-color:#f2f2ed;}.header-banner-container{display:".concat(home ? 'none' : 'block', ";height:430px;background-color:").concat(white ? 'white' : '#f2f2ed', ";background-image:url('/static/images/Beige_background-min.png');background-position:cover;background-size:cover;width:100vw;position:relative;}.header-banner-container .banner-img-right{position:absolute;right:0;top:0;width:484px;}.header-banner-container .banner-img-left{position:absolute;left:0;top:0;width:264px;height:430px;}.header-title-container{display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-box-pack:center;-webkit-justify-content:center;-ms-flex-pack:center;justify-content:center;-webkit-align-items:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-flex-direction:column;-ms-flex-direction:column;flex-direction:column;width:100%;height:100%;}.header-title-container h1{margin:0;font-family:Averta;font-size:66px;font-weight:900;font-style:normal;font-stretch:normal;line-height:1.03;-webkit-letter-spacing:normal;-moz-letter-spacing:normal;-ms-letter-spacing:normal;letter-spacing:normal;text-align:center;color:var(--dark-blue-grey);border-bottom:40px solid;border-image:url(").concat(titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg', ") 40;}.header-title-container h4{margin-top:0;font-family:GTSectraDisplayTrial;font-size:20px;font-weight:bold;font-style:normal;font-stretch:normal;line-height:normal;-webkit-letter-spacing:6.3px;-moz-letter-spacing:6.3px;-ms-letter-spacing:6.3px;letter-spacing:6.3px;text-align:center;color:var(--pastel-red);}.header-wrapper .btn{display:none;}@media (max-width:768px){header .logo-home{padding-left:0;}header .logo-home img{width:150px;}.header-wrapper{height:90px;background-color:white;position:fixed;top:0;left:0;z-index:1000;display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-box-pack:end;-webkit-justify-content:flex-end;-ms-flex-pack:end;justify-content:flex-end;-webkit-align-items:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;}.header-title-container{-webkit-box-pack:start;-webkit-justify-content:flex-start;-ms-flex-pack:start;justify-content:flex-start;}.header-title-container h4{margin-top:60px;}.header-banner-container{margin-top:90px;height:475px;background-image:url('/static/images/background_mobile.png');background-size:cover;}.header-banner-container .banner-img-right{position:absolute;right:0;top:142px;width:375px;}.header-banner-container .banner-img-left{display:none;position:absolute;left:0;top:auto;bottom:10%;width:90px;height:auto;}.header-title-container h1{font-size:45px;}.header-title-container h4{font-size:15px;}.header-wrapper .btn{display:block;border:solid 1px var(--dark-blue-grey);color:var(--dark-blue-grey);}.header-wrapper .btn:hover{color:white;}}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9ob21lL3phbWFtYS9jb2RlLzAxLVByb2plY3RzLzAxLU5leHRKc1dlYnNpdGVzL2xhLXJvY2hlbGxlLW9wdGlxdWUvY29tcG9uZW50cy9MYXlvdXQvaW5kZXguanMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBeUwyQixBQUc0QyxBQUtmLEFBUUgsQUFNMEIsQUFXbkIsQUFPQSxBQVFMLEFBU0osQUFlSSxBQWFBLEFBUUksQUFHSCxBQUlFLEFBWWEsQUFJWCxBQUlGLEFBUUUsQUFPTCxBQVdJLEFBSUEsQUFLRCxBQU1GLFNBdkdLLEVBekNWLENBZ0ZULEFBSTJCLEFBNkQzQixDQXpGaUMsQUFhbkMsQUFrRG9CLENBL0hOLEFBbUo2QixDQTlEekMsQUFxREEsQUFJQSxDQWxDQSxBQUlhLEVBdkZMLEFBT0QsQUF3RkMsRUEvR2lCLEtBd0JuQixDQWhDSSxBQXlCSixBQStGSSxFQXZFSyxDQXZETixBQXNIb0QsRUEvRWpELEFBOEZMLENBckdLLEdBa0VPLENBM0ZDLEFBd0hSLENBNUdDLENBbEJmLEFBcUlXLEtBOUZJLEFBZ0JHLENBdkJsQixDQWxCQSxDQXVEaUIsQ0FpRUosQ0FQYixFQTVHZ0QsQUErRXBDLEdBc0RvQixHQWhIaEMsQUEyRGEsRUFvQ0EsQ0EvRU8sRUFjRCxFQThCQSxNQW9DTCxLQTVGVyxFQXlETixDQTVDRyxDQWNGLEdBa0VwQixBQWdCRSxHQWxKeUIsTUErR0gsTUFsRzBDLEFBb0Q1QyxDQWRILFFBa0RqQixJQXBHRixHQStHRSxFQTVEc0IsRUFjSCxtQkFDRSxlQTRCUSxVQWpGSCxhQXdCUCxhQXZCRyxzQkFDVixXQXFDTSxDQXBDQSxnQkFtREEsQ0FkVSxDQXBDOUIsU0E4RXlCLE9BM0JDLFdBZEMsQ0FoQkgsWUErQnhCLFlBZG9ELGtEQUNwRCxBQXdDSSxJQXpEUyxXQUNDLFlBQ2QiLCJmaWxlIjoiL2hvbWUvemFtYW1hL2NvZGUvMDEtUHJvamVjdHMvMDEtTmV4dEpzV2Vic2l0ZXMvbGEtcm9jaGVsbGUtb3B0aXF1ZS9jb21wb25lbnRzL0xheW91dC9pbmRleC5qcyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBSZWFjdCwgeyBDb21wb25lbnQgfSBmcm9tICdyZWFjdCc7XG5pbXBvcnQgTGluayBmcm9tIFwibmV4dC9saW5rXCI7XG5pbXBvcnQgSGVhZCBmcm9tIFwibmV4dC9oZWFkXCI7XG5pbXBvcnQgTmF2aWdhdGlvbiBmcm9tIFwiQ29tcG9uZW50cy9EZXNrdG9wLW5hdmlnYXRpb25cIjtcbmltcG9ydCBUb29sYmFyIGZyb20gJ0NvbXBvbmVudHMvbXlOYXZCYXIvVG9vbGJhci9Ub29sYmFyJztcbmltcG9ydCBTbGlkZURyYXdlciBmcm9tICdDb21wb25lbnRzL215TmF2QmFyL1NsaWRlRHJhd2VyL1NsaWRlRHJhd2VyJztcbmltcG9ydCBCYWNrZHJvcCBmcm9tICdDb21wb25lbnRzL215TmF2QmFyL0JhY2tkcm9wL0JhY2tkcm9wJztcbmltcG9ydCBzdHlsZWQgZnJvbSBcInN0eWxlZC1jb21wb25lbnRzXCJcbmltcG9ydCBHb29nbGVUYWdNYW5hZ2VyIGZyb20gJ0NvbXBvbmVudHMvX0Fic3RyYWN0L1RhZ01hbmFnZXInXG5pbXBvcnQgU2Nyb2xsTG9jYXRvciBmcm9tICdDb21wb25lbnRzL19BYnN0cmFjdC9UYWdNYW5hZ2VyLVNjcm9sbExvY2F0b3InXG5cbmltcG9ydCBSb3V0ZXIgZnJvbSAnbmV4dC9yb3V0ZXInO1xuaW1wb3J0IHsgdHJhY2tQYWdlVmlldyB9IGZyb20gJ0NvbXBvbmVudHMvX0Fic3RyYWN0L2hlbHBlcnMnO1xuLy8gXG4vLyBHVE0tTkQ1TEgyU1xuXG5jbGFzcyBMYXlvdXQgZXh0ZW5kcyBDb21wb25lbnQge1xuICBjb25zdHJ1Y3Rvcihwcm9wcykge1xuICAgIHN1cGVyKHByb3BzKTtcbiAgICB0aGlzLnN0YXRlID0ge1xuICAgICAgc2xpZGVEcmF3ZXJPcGVuOiBmYWxzZSxcbiAgICAgIGRpc3BsYXlNb2JpbGU6IGZhbHNlLFxuICAgIH0sXG4gICAgICB0aGlzLmxheW91dFJlZiA9IFJlYWN0LmNyZWF0ZVJlZigpXG5cbiAgfVxuXG4gIGRyYXdlclRvZ2dsZUNsaWNrSGFuZGxlciA9ICgpID0+IHtcbiAgICB0aGlzLnNldFN0YXRlKChwcmV2U3RhdGUpID0+IHtcbiAgICAgIHJldHVybiB7IHNsaWRlRHJhd2VyT3BlbjogIXByZXZTdGF0ZS5zbGlkZURyYXdlck9wZW4gfTtcbiAgICB9KTtcbiAgfTtcblxuICBiYWNrZHJvcENsaWNrSGFuZGxlciA9ICgpID0+IHtcbiAgICB0aGlzLnNldFN0YXRlKHsgc2xpZGVEcmF3ZXJPcGVuOiBmYWxzZSB9KTtcbiAgfTtcblxuICBjb21wb25lbnREaWRNb3VudCgpIHtcbiAgICBpZiAodGhpcy5sYXlvdXRSZWYuY3VycmVudC5jbGllbnRXaWR0aCA8PSA3NjgpIHtcbiAgICAgIHRoaXMuc2V0U3RhdGUoeyBkaXNwbGF5TW9iaWxlOiB0cnVlIH0pXG4gICAgfVxuICAgIFJvdXRlci5vblJvdXRlQ2hhbmdlU3RhcnQgPSB1cmwgPT4ge1xuICAgICAgdHJhY2tQYWdlVmlldyh1cmwpO1xuICAgIH07XG4gIH1cblxuICByZW5kZXIoKSB7XG4gICAgbGV0IGJhY2tkcm9wO1xuICAgIGxldCBzbGlkZURyYXdlcjtcbiAgICBpZiAodGhpcy5zdGF0ZS5zbGlkZURyYXdlck9wZW4pIHtcbiAgICAgIGJhY2tkcm9wID0gPEJhY2tkcm9wIGNsaWNrPXt0aGlzLmJhY2tkcm9wQ2xpY2tIYW5kbGVyfSAvPlxuICAgIH1cbiAgICBjb25zdCB7IGNoaWxkcmVuLCB0aXRsZSwgZGVzY3JpcHRpb24sIGJhbm5lckltYWdlLFxuICAgICAgdGl0bGVCb3JkZXIsIGJhbm5lckltYWdlTGVmdCwgYmFubmVyVGl0bGUsXG4gICAgICBiYW5uZXJTdWIsIHdoaXRlLCBob21lLCBvZ1RpdGxlLFxuICAgICAgb2dEZXNjcmlwdGlvbiwgb2dVcmwsIG9nSW1hZ2UgfSA9IHRoaXMucHJvcHM7XG4gICAgcmV0dXJuIChcbiAgICAgIDxSZWFjdC5GcmFnbWVudD5cblxuICAgICAgICA8SGVhZD5cbiAgICAgICAgICA8U2Nyb2xsTG9jYXRvciAvPlxuICAgICAgICAgIDxHb29nbGVUYWdNYW5hZ2VyIGd0bUlkPVwiR1RNLU5ENUxIMlNcIiAvPlxuXG4gICAgICAgICAgPHRpdGxlPnt0aXRsZX08L3RpdGxlPlxuICAgICAgICAgIDxtZXRhIG5hbWU9XCJkZXNjcmlwdGlvblwiIGNvbnRlbnQ9e2Rlc2NyaXB0aW9ufSAvPlxuICAgICAgICAgIHsvKiBGYWNlYm9vayBjYXJkcyAqL31cbiAgICAgICAgICA8bWV0YSBwcm9wZXJ0eT1cIm9nOnRpdGxlXCIgY29udGVudD17b2dUaXRsZX0gLz5cbiAgICAgICAgICA8bWV0YSBwcm9wZXJ0eT1cIm9nOmRlc2NyaXB0aW9uXCIgY29udGVudD17b2dEZXNjcmlwdGlvbn0gLz5cbiAgICAgICAgICA8bWV0YSBwcm9wZXJ0eT1cIm9nOmltYWdlXCIgY29udGVudD17b2dJbWFnZSAmJiBvZ0ltYWdlLnVybH0gLz5cbiAgICAgICAgICA8bWV0YSBwcm9wZXJ0eT1cIm9nOmltYWdlOmFsdFwiIGNvbnRlbnQ9e29nSW1hZ2UgJiYgb2dJbWFnZS5hbHR9IC8+XG4gICAgICAgICAgPG1ldGEgcHJvcGVydHk9XCJvZzp1cmxcIiBjb250ZW50PXtvZ1VybH0gLz5cbiAgICAgICAgPC9IZWFkPlxuXG5cblxuICAgICAgICA8aGVhZGVyIGlkPVwiaGVhZGVyXCIgY2xhc3NOYW1lPVwiZml4ZWQtaGVhZGVyXCIgcmVmPXt0aGlzLmxheW91dFJlZn0+XG4gICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJoZWFkZXItd3JhcHBlclwiID5cbiAgICAgICAgICAgIDxOYXZpZ2F0aW9uIC8+XG4gICAgICAgICAgICA8TGlua0NvbnRhaW5lcj5cbiAgICAgICAgICAgICAgPExpbmsgaHJlZj1cInRlbDowNTQ2NDE1ODgwXCI+PGEgc3R5bGU9e3sgcGFkZGluZzogXCIxMHB4IDE1cHhcIiwgZm9udFNpemU6IFwiMTNweFwiIH19IGNsYXNzTmFtZT1cImJ0blwiPjA1IDQ2IDQxIDU4IDgwPC9hPjwvTGluaz5cbiAgICAgICAgICAgIDwvTGlua0NvbnRhaW5lcj5cbiAgICAgICAgICAgIDxMaW5rIHByZWZldGNoIGhyZWY9XCIvXCI+XG4gICAgICAgICAgICAgIDxJbWFnZUxvZ28gc3JjPVwiL3N0YXRpYy9pbWFnZXMvTmF2YmFyX2ljb25fbG9nby5zdmdcIiBhbHQ9XCJtZW51LWljb25cIiAvPlxuICAgICAgICAgICAgPC9MaW5rPlxuICAgICAgICAgICAgPFRvb2xiYXIgZHJhd2VyQ2xpY2tIYW5kbGVyPXt0aGlzLmRyYXdlclRvZ2dsZUNsaWNrSGFuZGxlcn0gLz5cbiAgICAgICAgICAgIDxTbGlkZURyYXdlciBzaG93PXt0aGlzLnN0YXRlLnNsaWRlRHJhd2VyT3Blbn0gY2xpY2s9e3RoaXMuYmFja2Ryb3BDbGlja0hhbmRsZXJ9IC8+XG4gICAgICAgICAgICB7YmFja2Ryb3B9XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvaGVhZGVyPlxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImhlYWRlci1iYW5uZXItY29udGFpbmVyXCIgPlxuICAgICAgICAgIDxpbWcgY2xhc3NOYW1lPVwiYmFubmVyLWltZy1yaWdodFwiXG4gICAgICAgICAgICBzcmM9e2Jhbm5lckltYWdlID9cbiAgICAgICAgICAgICAgdGhpcy5zdGF0ZS5kaXNwbGF5TW9iaWxlICYmIGJhbm5lckltYWdlLm1vYmlsZSA/XG4gICAgICAgICAgICAgICAgYmFubmVySW1hZ2UubW9iaWxlLnVybCA6XG4gICAgICAgICAgICAgICAgYmFubmVySW1hZ2UudXJsXG4gICAgICAgICAgICAgIDogXCJcIn1cbiAgICAgICAgICAgIGFsdD17YmFubmVySW1hZ2UgPyBiYW5uZXJJbWFnZS5hbHQgOiBcImJhbm5lciBpbWFnZVwifSAvPlxuICAgICAgICAgIDxpbWcgY2xhc3NOYW1lPVwiYmFubmVyLWltZy1sZWZ0XCIgc3JjPXtiYW5uZXJJbWFnZUxlZnQgP1xuICAgICAgICAgICAgdGhpcy5zdGF0ZS5kaXNwbGF5TW9iaWxlICYmIGJhbm5lckltYWdlTGVmdC5tb2JpbGUgP1xuICAgICAgICAgICAgICBiYW5uZXJJbWFnZUxlZnQubW9iaWxlLnVybCA6XG4gICAgICAgICAgICAgIGJhbm5lckltYWdlTGVmdC51cmwgOlxuICAgICAgICAgICAgXCIvc3RhdGljL2ltYWdlcy9Ib21lUGFnZS9TZWN0aW9uMS9Ib21lcGFnZV9oZXJvc2VjdGlvbl9pbWdfbGVmdHBsYW50LnBuZ1wifVxuICAgICAgICAgICAgYWx0PXtiYW5uZXJJbWFnZUxlZnQgPyBiYW5uZXJJbWFnZUxlZnQuYWx0IDogXCJiYW5uZXIgaW1hZ2VcIn0gLz5cbiAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImhlYWRlci10aXRsZS1jb250YWluZXJcIj5cbiAgICAgICAgICAgIDxoND57YmFubmVyU3VifTwvaDQ+XG4gICAgICAgICAgICA8aDE+e2Jhbm5lclRpdGxlfTwvaDE+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuXG4gICAgICAgIHtjaGlsZHJlbn1cblxuICAgICAgICA8Rm9vdGVyPlxuICAgICAgICAgIDxGb290ZXJNYWluPlxuICAgICAgICAgICAgPExvZ29Db25hdGluZXI+XG4gICAgICAgICAgICAgIDxpbWcgc3JjPVwiL3N0YXRpYy9pbWFnZXMvTmF2YmFyX2ljb25fbG9nby5zdmdcIiBhbHQ9XCJsb2dvIExhIHJvY2hlbGxlIG9wdGlxdWVcIiAvPlxuICAgICAgICAgICAgPC9Mb2dvQ29uYXRpbmVyPlxuICAgICAgICAgICAgPExpc3RDb25hdGluZXI+XG4gICAgICAgICAgICAgIDxMaXN0PlxuICAgICAgICAgICAgICAgIDxMaXN0VGl0bGU+U2VydmljZXM8L0xpc3RUaXRsZT5cbiAgICAgICAgICAgICAgICA8TGluayBocmVmPScvbWFpc29uJz5cbiAgICAgICAgICAgICAgICAgIDxMaXN0ZUVsZW1lbnQ+TGEgbWFpc29uPC9MaXN0ZUVsZW1lbnQ+XG4gICAgICAgICAgICAgICAgPC9MaW5rPlxuICAgICAgICAgICAgICAgIDxMaW5rIGhyZWY9Jy9lcXVpcGUnPlxuICAgICAgICAgICAgICAgICAgPExpc3RlRWxlbWVudD5MJ8OpcXVpcGU8L0xpc3RlRWxlbWVudD5cbiAgICAgICAgICAgICAgICA8L0xpbms+XG4gICAgICAgICAgICAgICAgPExpbmsgaHJlZj0nc2VydmljZXMnPlxuICAgICAgICAgICAgICAgICAgPExpc3RlRWxlbWVudD5TZXJ2aWNlczwvTGlzdGVFbGVtZW50PlxuICAgICAgICAgICAgICAgIDwvTGluaz5cbiAgICAgICAgICAgICAgICA8TGluayBocmVmPScvYmxvZyc+XG4gICAgICAgICAgICAgICAgICA8TGlzdGVFbGVtZW50PkJsb2c8L0xpc3RlRWxlbWVudD5cbiAgICAgICAgICAgICAgICA8L0xpbms+XG4gICAgICAgICAgICAgICAgPExpbmsgaHJlZj0nL25vdXMtcmVqb2luZHJlJz5cbiAgICAgICAgICAgICAgICAgIDxMaXN0ZUVsZW1lbnQ+UmVjcnV0ZW1lbnQ8L0xpc3RlRWxlbWVudD5cbiAgICAgICAgICAgICAgICA8L0xpbms+XG4gICAgICAgICAgICAgICAgPExpbmsgaHJlZj0nL2NvbnRhY3QnPlxuICAgICAgICAgICAgICAgICAgPExpc3RlRWxlbWVudD5Ob3VzIGNvbnRhY3RlcjwvTGlzdGVFbGVtZW50PlxuICAgICAgICAgICAgICAgIDwvTGluaz5cbiAgICAgICAgICAgICAgPC9MaXN0PlxuICAgICAgICAgICAgICA8TGlzdD5cbiAgICAgICAgICAgICAgICA8TGlzdFRpdGxlPlByb2R1aXRzPC9MaXN0VGl0bGU+XG4gICAgICAgICAgICAgICAgPExpbmsgaHJlZj17dGhpcy5zdGF0ZS5kaXNwbGF5TW9iaWxlID8gYGx1bmV0dGVzLWdlbnJlLW1vYmlsZT90eXBlPSR7XCJIb21tZVwifWAgOiBgbHVuZXR0ZXMtZ2VucmU/dHlwZT0ke1wiSG9tbWVcIn1gfT5cbiAgICAgICAgICAgICAgICAgIDxMaXN0ZUVsZW1lbnQ+SG9tbWVzPC9MaXN0ZUVsZW1lbnQ+XG4gICAgICAgICAgICAgICAgPC9MaW5rPlxuICAgICAgICAgICAgICAgIDxMaW5rIGhyZWY9e3RoaXMuc3RhdGUuZGlzcGxheU1vYmlsZSA/IGBsdW5ldHRlcy1nZW5yZS1tb2JpbGU/dHlwZT0ke1wiRmVtbWVcIn1gIDogYGx1bmV0dGVzLWdlbnJlP3R5cGU9JHtcIkZlbW1lXCJ9YH0+XG4gICAgICAgICAgICAgICAgICA8TGlzdGVFbGVtZW50PkZlbW1lczwvTGlzdGVFbGVtZW50PlxuICAgICAgICAgICAgICAgIDwvTGluaz5cbiAgICAgICAgICAgICAgICA8TGluayBocmVmPXt0aGlzLnN0YXRlLmRpc3BsYXlNb2JpbGUgPyBgbHVuZXR0ZXMtZ2VucmUtbW9iaWxlP3R5cGU9JHtcIkVuZmFudFwifWAgOiBgbHVuZXR0ZXMtZ2VucmU/dHlwZT0ke1wiRW5mYW50XCJ9YH0+XG4gICAgICAgICAgICAgICAgICA8TGlzdGVFbGVtZW50PkVuZmFudHM8L0xpc3RlRWxlbWVudD5cbiAgICAgICAgICAgICAgICA8L0xpbms+XG4gICAgICAgICAgICAgICAgPExpbmsgaHJlZj0nL21hcnF1ZXMnPlxuICAgICAgICAgICAgICAgICAgPExpc3RlRWxlbWVudD5NYXJxdWVzPC9MaXN0ZUVsZW1lbnQ+XG4gICAgICAgICAgICAgICAgPC9MaW5rPlxuICAgICAgICAgICAgICAgIDxMaW5rIGhyZWY9Jy92ZXJyZXMnPlxuICAgICAgICAgICAgICAgICAgPExpc3RlRWxlbWVudD5WZXJyZXM8L0xpc3RlRWxlbWVudD5cbiAgICAgICAgICAgICAgICA8L0xpbms+XG4gICAgICAgICAgICAgIDwvTGlzdD5cbiAgICAgICAgICAgICAgPExpc3Q+XG4gICAgICAgICAgICAgICAgPExpc3RUaXRsZT5Mw6lnYWw8L0xpc3RUaXRsZT5cbiAgICAgICAgICAgICAgICB7LyogPExpbmsgaHJlZj1cIi9jZ3VcIj5cbiAgICAgICAgICAgICAgICAgIDxMaXN0ZUVsZW1lbnQ+Q0dVPC9MaXN0ZUVsZW1lbnQ+XG4gICAgICAgICAgICAgICAgPC9MaW5rPiAqL31cbiAgICAgICAgICAgICAgICA8TGluayBocmVmPVwiL3BvbGl0aXF1ZS1kZS1jb25maWRlbnRpYWxpdGVcIj5cbiAgICAgICAgICAgICAgICAgIDxMaXN0ZUVsZW1lbnQ+Q29uZmlkZW50aWFsaXTDqTwvTGlzdGVFbGVtZW50PlxuICAgICAgICAgICAgICAgIDwvTGluaz5cbiAgICAgICAgICAgICAgICA8TGluayBocmVmPVwiL2Nvb2tpZXNcIj5cbiAgICAgICAgICAgICAgICAgIDxMaXN0ZUVsZW1lbnQ+Q29va2llczwvTGlzdGVFbGVtZW50PlxuICAgICAgICAgICAgICAgIDwvTGluaz5cbiAgICAgICAgICAgICAgPC9MaXN0PlxuICAgICAgICAgICAgPC9MaXN0Q29uYXRpbmVyPlxuICAgICAgICAgIDwvRm9vdGVyTWFpbj5cbiAgICAgICAgICA8Rm9vdGVyQm90dG9tPlxuICAgICAgICAgICAgPEJvdHRvbVRleHQ+wqkgMjAyMCBMYSBSb2NoZWxsZSBPcHRpcXVlIOKAoiBUb3VzIGRyb2l0cyByw6lzZXJ2w6lzPC9Cb3R0b21UZXh0PlxuICAgICAgICAgICAgPEJvdHRvbUxvZ29zPlxuICAgICAgICAgICAgICA8YSB0YXJnZXQ9J19ibGFuaycgaHJlZj1cImh0dHBzOi8vd3d3LmZhY2Vib29rLmNvbS9MYXJvY2hlbGxlb3B0aXF1ZS9cIj5cbiAgICAgICAgICAgICAgICA8aW1nIHNyYz1cIi9zdGF0aWMvaW1hZ2VzL0Zvb3Rlci9Ib21lcGFnZV9mb290ZXJzZWN0aW9uX2ljb25fZmFjZWJvb2sucG5nXCIgYWx0PVwiZmFjZWJvb2sgbG9nb1wiIC8+XG4gICAgICAgICAgICAgIDwvYT5cbiAgICAgICAgICAgICAgPGEgdGFyZ2V0PSdfYmxhbmsnIGhyZWY9XCJodHRwczovL2luc3RhZ3JhbS5jb20vbGFyb2NoZWxsZW9wdGlxdWU/aWdzaGlkPTFwYjlyejRqcmR1d2dcIj5cbiAgICAgICAgICAgICAgICA8aW1nIHNyYz1cIi9zdGF0aWMvaW1hZ2VzL0Zvb3Rlci9Ib21lcGFnZV9mb290ZXJzZWN0aW9uX2ljb25faW5zdGFncmFtLnBuZ1wiIGFsdD1cImluc3RhZ3JhbSBsb2dvXCIgLz5cbiAgICAgICAgICAgICAgPC9hPlxuICAgICAgICAgICAgICB7LyogPGltZyBzcmM9XCIvc3RhdGljL2ltYWdlcy9Gb290ZXIvSG9tZXBhZ2VfZm9vdGVyc2VjdGlvbl9pY29uX3R3aXR0ZXIucG5nXCIgYWx0PVwidHdpdHRlciBsb2dvXCIgLz4gKi99XG4gICAgICAgICAgICA8L0JvdHRvbUxvZ29zPlxuICAgICAgICAgIDwvRm9vdGVyQm90dG9tPlxuICAgICAgICA8L0Zvb3Rlcj5cblxuXG4gICAgICAgIDxzdHlsZSBnbG9iYWwganN4PntgICAgICAgICAgIFxuICAgICAgICAgICAgYm9keSB7XG4gICAgICAgICAgICAgIGJhY2tncm91bmQtY29sb3I6IHRyYW5zcGFyZW50O1xuICAgICAgICAgICAgICBtYXJnaW46IDA7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgXG4gICAgICAgICAgICBoZWFkZXIge1xuICAgICAgICAgICAgICBkaXNwbGF5OiBibG9jaztcbiAgICAgICAgICAgICAgd2lkdGg6IDEwMHZ3O1xuICAgICAgICAgICAgICB6LWluZGV4OiAyO1xuICAgICAgICAgICAgICB0cmFuc2l0aW9uOiBhbGwgMC41cztcbiAgICAgICAgICAgICAgYmFja2dyb3VuZC1jb2xvcjogI2YyZjJlZDtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgLmhlYWRlci13cmFwcGVye1xuICAgICAgICAgICAgICB3aWR0aDogMTAwJTtcbiAgICAgICAgICAgICAgbWFyZ2luOiAwO1xuICAgICAgICAgICAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjZjJmMmVkO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICBcbiAgICAgICAgICAgIC5oZWFkZXItYmFubmVyLWNvbnRhaW5lcntcbiAgICAgICAgICAgICAgZGlzcGxheTogJHsgaG9tZSA/ICdub25lJyA6ICdibG9jayd9O1xuICAgICAgICAgICAgICBoZWlnaHQ6IDQzMHB4O1xuICAgICAgICAgICAgICBiYWNrZ3JvdW5kLWNvbG9yOiAkeyB3aGl0ZSA/ICd3aGl0ZScgOiAnI2YyZjJlZCd9O1xuICAgICAgICAgICAgICBiYWNrZ3JvdW5kLWltYWdlOiB1cmwoJy9zdGF0aWMvaW1hZ2VzL0JlaWdlX2JhY2tncm91bmQtbWluLnBuZycpO1xuICAgICAgICAgICAgICBiYWNrZ3JvdW5kLXBvc2l0aW9uOiBjb3ZlcjtcbiAgICAgICAgICAgICAgYmFja2dyb3VuZC1zaXplOiBjb3ZlcjtcbiAgICAgICAgICAgICAgd2lkdGg6IDEwMHZ3O1xuICAgICAgICAgICAgICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIC5oZWFkZXItYmFubmVyLWNvbnRhaW5lciAuYmFubmVyLWltZy1yaWdodHtcbiAgICAgICAgICAgICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgICAgICAgICAgICByaWdodDogMDtcbiAgICAgICAgICAgICAgdG9wOiAwO1xuICAgICAgICAgICAgICB3aWR0aDogNDg0cHg7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIC5oZWFkZXItYmFubmVyLWNvbnRhaW5lciAuYmFubmVyLWltZy1sZWZ0e1xuICAgICAgICAgICAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgICAgICAgICAgIGxlZnQ6IDA7XG4gICAgICAgICAgICAgIHRvcDogMDtcbiAgICAgICAgICAgICAgd2lkdGg6IDI2NHB4O1xuICAgICAgICAgICAgICBoZWlnaHQ6IDQzMHB4O1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgXG4gICAgICAgICAgICAuaGVhZGVyLXRpdGxlLWNvbnRhaW5lcntcbiAgICAgICAgICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgICAgICAgICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gICAgICAgICAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgICAgICAgICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgICAgICAgICAgIHdpZHRoOiAxMDAlO1xuICAgICAgICAgICAgICBoZWlnaHQ6IDEwMCU7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIC5oZWFkZXItdGl0bGUtY29udGFpbmVyIGgxe1xuICAgICAgICAgICAgICBtYXJnaW46IDA7XG4gICAgICAgICAgICAgIGZvbnQtZmFtaWx5OiBBdmVydGE7XG4gICAgICAgICAgICAgIGZvbnQtc2l6ZTogNjZweDtcbiAgICAgICAgICAgICAgZm9udC13ZWlnaHQ6IDkwMDtcbiAgICAgICAgICAgICAgZm9udC1zdHlsZTogbm9ybWFsO1xuICAgICAgICAgICAgICBmb250LXN0cmV0Y2g6IG5vcm1hbDtcbiAgICAgICAgICAgICAgbGluZS1oZWlnaHQ6IDEuMDM7XG4gICAgICAgICAgICAgIGxldHRlci1zcGFjaW5nOiBub3JtYWw7XG4gICAgICAgICAgICAgIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgICAgICAgICAgICAgY29sb3I6IHZhcigtLWRhcmstYmx1ZS1ncmV5KTtcbiAgICAgICAgICAgICAgYm9yZGVyLWJvdHRvbTogNDBweCBzb2xpZDtcbiAgICAgICAgICAgICAgYm9yZGVyLWltYWdlOiB1cmwoJHt0aXRsZUJvcmRlciA/IHRpdGxlQm9yZGVyIDogJy9zdGF0aWMvaW1hZ2VzL0hvbWVQYWdlL1NlY3Rpb24xL0hvbWVwYWdlX2hlcm9zZWN0aW9uX2ljb25fd29yZGxpbmUuc3ZnJ30pIDQwO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAuaGVhZGVyLXRpdGxlLWNvbnRhaW5lciBoNHtcbiAgICAgICAgICAgICAgbWFyZ2luLXRvcDogMDtcbiAgICAgICAgICAgICAgZm9udC1mYW1pbHk6IEdUU2VjdHJhRGlzcGxheVRyaWFsO1xuICAgICAgICAgICAgICBmb250LXNpemU6IDIwcHg7XG4gICAgICAgICAgICAgIGZvbnQtd2VpZ2h0OiBib2xkO1xuICAgICAgICAgICAgICBmb250LXN0eWxlOiBub3JtYWw7XG4gICAgICAgICAgICAgIGZvbnQtc3RyZXRjaDogbm9ybWFsO1xuICAgICAgICAgICAgICBsaW5lLWhlaWdodDogbm9ybWFsO1xuICAgICAgICAgICAgICBsZXR0ZXItc3BhY2luZzogNi4zcHg7XG4gICAgICAgICAgICAgIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgICAgICAgICAgICAgY29sb3I6IHZhcigtLXBhc3RlbC1yZWQpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICBcbiAgICAgICAgICAgIC5oZWFkZXItd3JhcHBlciAuYnRue1xuICAgICAgICAgICAgICBkaXNwbGF5OiBub25lO1xuICAgICAgICAgICAgfVxuXG5cblxuICAgICAgICAgICAgQG1lZGlhIChtYXgtd2lkdGg6IDc2OHB4KXtcbiAgICAgICAgICAgICAgIFxuICAgICAgICAgICAgICBoZWFkZXIgLmxvZ28taG9tZSB7XG4gICAgICAgICAgICAgICAgcGFkZGluZy1sZWZ0OiAwO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIGhlYWRlciAubG9nby1ob21lIGltZyB7XG4gICAgICAgICAgICAgICAgd2lkdGg6IDE1MHB4O1xuICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICAuaGVhZGVyLXdyYXBwZXJ7XG4gICAgICAgICAgICAgICAgICBoZWlnaHQ6IDkwcHg7XG4gICAgICAgICAgICAgICAgICBiYWNrZ3JvdW5kLWNvbG9yOiB3aGl0ZTtcbiAgICAgICAgICAgICAgICAgIHBvc2l0aW9uOiBmaXhlZDtcbiAgICAgICAgICAgICAgICAgIHRvcDogMDtcbiAgICAgICAgICAgICAgICAgIGxlZnQ6IDA7XG4gICAgICAgICAgICAgICAgICB6LWluZGV4OiAxMDAwO1xuICAgICAgICAgICAgICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgICAgICAgICAgICAgIGp1c3RpZnktY29udGVudDogZmxleC1lbmQ7XG4gICAgICAgICAgICAgICAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAuaGVhZGVyLXRpdGxlLWNvbnRhaW5lcntcbiAgICAgICAgICAgICAgICBqdXN0aWZ5LWNvbnRlbnQ6IGZsZXgtc3RhcnQ7XG4gICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAuaGVhZGVyLXRpdGxlLWNvbnRhaW5lciBoNHtcbiAgICAgICAgICAgICAgICBtYXJnaW4tdG9wOiA2MHB4O1xuICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgLmhlYWRlci1iYW5uZXItY29udGFpbmVye1xuICAgICAgICAgICAgICBtYXJnaW4tdG9wOiA5MHB4O1xuICAgICAgICAgICAgICBoZWlnaHQ6IDQ3NXB4O1xuICAgICAgICAgICAgICBiYWNrZ3JvdW5kLWltYWdlOiB1cmwoJy9zdGF0aWMvaW1hZ2VzL2JhY2tncm91bmRfbW9iaWxlLnBuZycpO1xuICAgICAgICAgICAgICBiYWNrZ3JvdW5kLXNpemU6IGNvdmVyO1xuICAgICAgICAgICAgICB9XG5cblxuICAgICAgICAgICAgLmhlYWRlci1iYW5uZXItY29udGFpbmVyIC5iYW5uZXItaW1nLXJpZ2h0e1xuICAgICAgICAgICAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgICAgICAgICAgIHJpZ2h0OiAwO1xuICAgICAgICAgICAgICB0b3A6IDE0MnB4O1xuICAgICAgICAgICAgICB3aWR0aDogMzc1cHg7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIC5oZWFkZXItYmFubmVyLWNvbnRhaW5lciAuYmFubmVyLWltZy1sZWZ0e1xuICAgICAgICAgICAgICBkaXNwbGF5OiBub25lO1xuICAgICAgICAgICAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgICAgICAgICAgIGxlZnQ6IDA7XG4gICAgICAgICAgICAgIHRvcDogYXV0bztcbiAgICAgICAgICAgICAgYm90dG9tOiAxMCU7XG4gICAgICAgICAgICAgIHdpZHRoOiA5MHB4O1xuICAgICAgICAgICAgICBoZWlnaHQ6IGF1dG87XG4gICAgICAgICAgICB9XG5cblxuICAgICAgICAgICAgICAuaGVhZGVyLXRpdGxlLWNvbnRhaW5lciBoMXtcbiAgICAgICAgICAgICAgICBmb250LXNpemU6IDQ1cHg7ICAgICAgICAgICAgICAgIFxuICAgICAgICAgICAgICB9XG4gIFxuICAgICAgICAgICAgICAuaGVhZGVyLXRpdGxlLWNvbnRhaW5lciBoNHtcbiAgICAgICAgICAgICAgICBmb250LXNpemU6IDE1cHg7ICAgICAgICAgICAgICAgIFxuICAgICAgICAgICAgICB9XG5cblxuICAgICAgICAgICAgICAuaGVhZGVyLXdyYXBwZXIgLmJ0bntcbiAgICAgICAgICAgICAgICBkaXNwbGF5OiBibG9jaztcbiAgICAgICAgICAgICAgICBib3JkZXI6IHNvbGlkIDFweCB2YXIoLS1kYXJrLWJsdWUtZ3JleSk7XG4gICAgICAgICAgICAgICAgY29sb3I6IHZhcigtLWRhcmstYmx1ZS1ncmV5KTtcbiAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgIC5oZWFkZXItd3JhcHBlciAuYnRuOmhvdmVyeyAgICAgICAgICAgIFxuICAgICAgICAgICAgICAgIGNvbG9yOiB3aGl0ZTtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICB9XG5cbiAgICAgICAgYH1cbiAgICAgICAgPC9zdHlsZT5cblxuICAgICAgPC9SZWFjdC5GcmFnbWVudD5cblxuICAgIClcbiAgfVxuXG59XG5cbmV4cG9ydCBkZWZhdWx0IExheW91dDtcblxuY29uc3QgRm9vdGVyID0gc3R5bGVkLmZvb3RlcmBcbmhlaWdodDogNDUwcHg7XG53aWR0aDogMTAwdnc7XG5kaXNwbGF5OiBmbGV4O1xuZmxleC1kaXJlY3Rpb246Y29sdW1uO1xuYWxpZ24taXRlbXM6IGNlbnRlcjtcbmp1c3RpZnktY29udGVudDogZmxleC1lbmQ7XG5AbWVkaWEgKG1heC13aWR0aDogNzY4cHgpe1xuIGhlaWdodDogYXV0bztcbn1cblxuYFxuY29uc3QgRm9vdGVyTWFpbiA9IHN0eWxlZC5kaXZgXG53aWR0aDogNzAlO1xucGFkZGluZzogMCAxNSU7XG5oZWlnaHQ6IDM1MHB4O1xuYmFja2dyb3VuZC1pbWFnZTogdXJsKCcvc3RhdGljL2ltYWdlcy9CZWlnZV9iYWNrZ3JvdW5kLW1pbi5wbmcnKTtcbmJhY2tncm91bmQtcG9zaXRpb246IGNvdmVyO1xuZGlzcGxheTogZmxleDtcbmp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcbmFsaWduLWl0ZW1zOiBjZW50ZXI7XG5AbWVkaWEgKG1heC13aWR0aDogNzY4cHgpe1xuICBoZWlnaHQ6IDY0MHB4O1xuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICB3aWR0aDogMTAwJTtcbmp1c3RpZnktY29udGVudDogc3BhY2UtZXZlbmx5O1xufVxuYFxuXG5jb25zdCBMb2dvQ29uYXRpbmVyID0gc3R5bGVkLmRpdmBcbndpZHRoOiA0MCU7XG5AbWVkaWEgKG1heC13aWR0aDogNzY4cHgpe1xuICB3aWR0aDogYXV0bztcbiAgZmxleC13cmFwOiB3cmFwO1xufVxuYFxuXG5jb25zdCBMaXN0Q29uYXRpbmVyID0gc3R5bGVkLmRpdmBcbndpZHRoOiA2MCU7XG5kaXNwbGF5OiBmbGV4O1xuanVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xuQG1lZGlhIChtYXgtd2lkdGg6IDc2OHB4KXtcbndpZHRoOiBhdXRvO1xuanVzdGlmeS1jb250ZW50OiBmbGV4LXN0YXJ0O1xuICBmbGV4LXdyYXA6IHdyYXA7XG59XG5gXG5jb25zdCBMaXN0ID0gc3R5bGVkLnVsYFxuZGlzcGxheTogZmxleDtcbmZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG5AbWVkaWEgKG1heC13aWR0aDogNzY4cHgpe1xuICB3aWR0aDogNDUlO1xuICBwYWRkaW5nOiAwO1xuICBtYXJnaW4tbGVmdDogNSU7XG59XG5gXG5cbmNvbnN0IExpc3RUaXRsZSA9IHN0eWxlZC5wYFxubWFyZ2luLXRvcDogMDtcbmZvbnQtZmFtaWx5OiBBdmVydGE7XG4gIGZvbnQtc2l6ZTogMTdweDtcbiAgZm9udC13ZWlnaHQ6IGJvbGQ7XG4gIGZvbnQtc3R5bGU6IG5vcm1hbDtcbiAgZm9udC1zdHJldGNoOiBub3JtYWw7XG4gIGxpbmUtaGVpZ2h0OiAxLjI0O1xuICBsZXR0ZXItc3BhY2luZzogbm9ybWFsO1xuICBjb2xvcjogdmFyKC0tZGFyay1ncmV5KTtcbmBcbmNvbnN0IExpc3RlRWxlbWVudCA9IHN0eWxlZC5hYFxudGV4dC1kZWNvcmF0aW9uOiBub25lO1xuICBmb250LWZhbWlseTogQXZlcnRhO1xuICBmb250LXNpemU6IDE3cHg7XG4gIGZvbnQtd2VpZ2h0OiBub3JtYWw7XG4gIGZvbnQtc3R5bGU6IG5vcm1hbDtcbiAgZm9udC1zdHJldGNoOiBub3JtYWw7XG4gIGxpbmUtaGVpZ2h0OiAxLjcxO1xuICBsZXR0ZXItc3BhY2luZzogbm9ybWFsO1xuICBjb2xvcjogdmFyKC0tZGFyay1ncmV5KTtcbiAgbGlzdC1zdHlsZS10eXBlOiBub25lO1xuICBjdXJzb3I6IHBvaW50ZXI7XG4gIGBcblxuY29uc3QgRm9vdGVyQm90dG9tID0gc3R5bGVkLmRpdmBcbmhlaWdodDogMTAwcHg7XG53aWR0aDogNzAlO1xuZGlzcGxheTogZmxleDtcbmp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcbmFsaWduLWl0ZW1zOiBjZW50ZXI7XG5AbWVkaWEgKG1heC13aWR0aDogNzY4cHgpe1xuZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbmhlaWdodDogMTY3cHg7XG5qdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWV2ZW5seTtcbndpZHRoOiA4MCU7XG59XG5cbmBcbmNvbnN0IEJvdHRvbVRleHQgPSBzdHlsZWQucGBcbiAgZm9udC1mYW1pbHk6IEF2ZXJ0YTtcbiAgZm9udC1zaXplOiAxM3B4O1xuICBmb250LXdlaWdodDogbm9ybWFsO1xuICBmb250LXN0eWxlOiBub3JtYWw7XG4gIGZvbnQtc3RyZXRjaDogbm9ybWFsO1xuICBsaW5lLWhlaWdodDogMi4yMztcbiAgbGV0dGVyLXNwYWNpbmc6IG5vcm1hbDtcbiAgY29sb3I6IHZhcigtLWRhcmstZ3JleSk7XG5gXG5jb25zdCBCb3R0b21Mb2dvcyA9IHN0eWxlZC5kaXZgXG5kaXNwbGF5OiBmbGV4O1xuanVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xud2lkdGg6IDIwJTtcbkBtZWRpYSAobWF4LXdpZHRoOiA3NjhweCl7XG53aWR0aDogNjAlO1xufVxuYFxuXG5jb25zdCBJbWFnZUxvZ28gPSBzdHlsZWQuaW1nYFxuZGlzcGxheTogbm9uZTtcbkBtZWRpYSAobWF4LXdpZHRoOiA3NjhweCl7XG5kaXNwbGF5OiBibG9jaztcbndpZHRoOiA3MHB4O1xucG9zaXRpb246IGFic29sdXRlO1xudG9wOiAyMHB4O1xubGVmdDogMjBweDtcbn1cbmBcblxuY29uc3QgTGlua0NvbnRhaW5lciA9IHN0eWxlZC5kaXZgXG5tYXJnaW4tbGVmdDogMjAlO1xuQG1lZGlhIChtYXgtd2lkdGg6IDc2OHB4KXtcbiAgbWFyZ2luLWxlZnQ6IDA7XG4gIG1hcmdpbi1yaWdodDogNTVweDtcbiAgbWFyZ2luLXRvcDogLTVweDtcbn1cbmAiXX0= */\n/*@ sourceURL=/home/zamama/code/01-Projects/01-NextJsWebsites/la-rochelle-optique/components/Layout/index.js */")));
    }
  }]);
}(react__WEBPACK_IMPORTED_MODULE_9__["Component"]);
/* harmony default export */ __webpack_exports__["default"] = (Layout);
var Footer = styled_components__WEBPACK_IMPORTED_MODULE_16___default.a.footer(_templateObject || (_templateObject = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nheight: 450px;\nwidth: 100vw;\ndisplay: flex;\nflex-direction:column;\nalign-items: center;\njustify-content: flex-end;\n@media (max-width: 768px){\n height: auto;\n}\n\n"])));
var FooterMain = styled_components__WEBPACK_IMPORTED_MODULE_16___default.a.div(_templateObject2 || (_templateObject2 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nwidth: 70%;\npadding: 0 15%;\nheight: 350px;\nbackground-image: url('/static/images/Beige_background-min.png');\nbackground-position: cover;\ndisplay: flex;\njustify-content: space-between;\nalign-items: center;\n@media (max-width: 768px){\n  height: 640px;\n  flex-direction: column;\n  width: 100%;\njustify-content: space-evenly;\n}\n"])));
var LogoConatiner = styled_components__WEBPACK_IMPORTED_MODULE_16___default.a.div(_templateObject3 || (_templateObject3 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nwidth: 40%;\n@media (max-width: 768px){\n  width: auto;\n  flex-wrap: wrap;\n}\n"])));
var ListConatiner = styled_components__WEBPACK_IMPORTED_MODULE_16___default.a.div(_templateObject4 || (_templateObject4 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nwidth: 60%;\ndisplay: flex;\njustify-content: space-between;\n@media (max-width: 768px){\nwidth: auto;\njustify-content: flex-start;\n  flex-wrap: wrap;\n}\n"])));
var List = styled_components__WEBPACK_IMPORTED_MODULE_16___default.a.ul(_templateObject5 || (_templateObject5 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\ndisplay: flex;\nflex-direction: column;\n@media (max-width: 768px){\n  width: 45%;\n  padding: 0;\n  margin-left: 5%;\n}\n"])));
var ListTitle = styled_components__WEBPACK_IMPORTED_MODULE_16___default.a.p(_templateObject6 || (_templateObject6 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nmargin-top: 0;\nfont-family: Averta;\n  font-size: 17px;\n  font-weight: bold;\n  font-style: normal;\n  font-stretch: normal;\n  line-height: 1.24;\n  letter-spacing: normal;\n  color: var(--dark-grey);\n"])));
var ListeElement = styled_components__WEBPACK_IMPORTED_MODULE_16___default.a.a(_templateObject7 || (_templateObject7 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\ntext-decoration: none;\n  font-family: Averta;\n  font-size: 17px;\n  font-weight: normal;\n  font-style: normal;\n  font-stretch: normal;\n  line-height: 1.71;\n  letter-spacing: normal;\n  color: var(--dark-grey);\n  list-style-type: none;\n  cursor: pointer;\n  "])));
var FooterBottom = styled_components__WEBPACK_IMPORTED_MODULE_16___default.a.div(_templateObject8 || (_templateObject8 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nheight: 100px;\nwidth: 70%;\ndisplay: flex;\njustify-content: space-between;\nalign-items: center;\n@media (max-width: 768px){\nflex-direction: column;\nheight: 167px;\njustify-content: space-evenly;\nwidth: 80%;\n}\n\n"])));
var BottomText = styled_components__WEBPACK_IMPORTED_MODULE_16___default.a.p(_templateObject9 || (_templateObject9 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\n  font-family: Averta;\n  font-size: 13px;\n  font-weight: normal;\n  font-style: normal;\n  font-stretch: normal;\n  line-height: 2.23;\n  letter-spacing: normal;\n  color: var(--dark-grey);\n"])));
var BottomLogos = styled_components__WEBPACK_IMPORTED_MODULE_16___default.a.div(_templateObject10 || (_templateObject10 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\ndisplay: flex;\njustify-content: space-between;\nwidth: 20%;\n@media (max-width: 768px){\nwidth: 60%;\n}\n"])));
var ImageLogo = styled_components__WEBPACK_IMPORTED_MODULE_16___default.a.img(_templateObject11 || (_templateObject11 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\ndisplay: none;\n@media (max-width: 768px){\ndisplay: block;\nwidth: 70px;\nposition: absolute;\ntop: 20px;\nleft: 20px;\n}\n"])));
var LinkContainer = styled_components__WEBPACK_IMPORTED_MODULE_16___default.a.div(_templateObject12 || (_templateObject12 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nmargin-left: 20%;\n@media (max-width: 768px){\n  margin-left: 0;\n  margin-right: 55px;\n  margin-top: -5px;\n}\n"])));

/***/ }),

/***/ "./components/LunettesSlider/Dots.js":
/*!*******************************************!*\
  !*** ./components/LunettesSlider/Dots.js ***!
  \*******************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/core-js/reflect/construct */ "./node_modules/@babel/runtime-corejs2/core-js/reflect/construct.js");
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral */ "./node_modules/@babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/classCallCheck */ "./node_modules/@babel/runtime-corejs2/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/createClass */ "./node_modules/@babel/runtime-corejs2/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/possibleConstructorReturn */ "./node_modules/@babel/runtime-corejs2/helpers/esm/possibleConstructorReturn.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/getPrototypeOf */ "./node_modules/@babel/runtime-corejs2/helpers/esm/getPrototypeOf.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/inherits */ "./node_modules/@babel/runtime-corejs2/helpers/esm/inherits.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! styled-components */ "styled-components");
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(styled_components__WEBPACK_IMPORTED_MODULE_8__);







var _templateObject, _templateObject2, _templateObject3;
function _callSuper(t, o, e) { return o = Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(o), Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__["default"])(t, _isNativeReflectConstruct() ? _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(o, e || [], Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(t).constructor) : o.apply(t, e)); }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }


var ImageDots = /*#__PURE__*/function (_Component) {
  function ImageDots(props) {
    var _this;
    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__["default"])(this, ImageDots);
    _this = _callSuper(this, ImageDots, [props]);
    _this.state = {};
    return _this;
  }
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__["default"])(ImageDots, _Component);
  return Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__["default"])(ImageDots, [{
    key: "render",
    value: function render() {
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("div", {
        style: {
          opacity: this.props.shineYou ? "1" : "0"
        },
        className: "lunettes-dots-container"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(TextNextDot, {
        onClick: this.props.goToNext
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("img", {
        src: "/static/images/PageEquipe/icon_green_rightarrow.svg",
        alt: "left arrow"
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(TextPreviousDot, {
        onClick: this.props.goToPrevious
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("img", {
        src: "/static/images/PageEquipe/icon_green_leftarrow.svg",
        alt: "right arrow"
      })));
    }
  }]);
}(react__WEBPACK_IMPORTED_MODULE_7__["Component"]);
/* harmony default export */ __webpack_exports__["default"] = (ImageDots);
var TextDotsContainer = styled_components__WEBPACK_IMPORTED_MODULE_8___default.a.div(_templateObject || (_templateObject = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["                       \n"])));
var TextNextDot = styled_components__WEBPACK_IMPORTED_MODULE_8___default.a.div(_templateObject2 || (_templateObject2 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\n  position: absolute;\n  top: 15%;\n  right: 4.5%;\n  cursor: pointer;\n  stroke: black;\n  @media (max-width: 768px){\n  top: 55%;\n  right: 0.5%;\n  }\n"])));
var TextPreviousDot = styled_components__WEBPACK_IMPORTED_MODULE_8___default.a.div(_templateObject3 || (_templateObject3 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\n  position: absolute;\n  top: 15%;\n  left: 4.5%;\n  stroke: red;\n  cursor: pointer;\n  @media (max-width: 768px){\n  top: 55%;\n  left: 0.5%;\n  }\n  "])));

/***/ }),

/***/ "./components/LunettesSlider/Slide.js":
/*!********************************************!*\
  !*** ./components/LunettesSlider/Slide.js ***!
  \********************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/core-js/reflect/construct */ "./node_modules/@babel/runtime-corejs2/core-js/reflect/construct.js");
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral */ "./node_modules/@babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/classCallCheck */ "./node_modules/@babel/runtime-corejs2/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/createClass */ "./node_modules/@babel/runtime-corejs2/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/possibleConstructorReturn */ "./node_modules/@babel/runtime-corejs2/helpers/esm/possibleConstructorReturn.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/getPrototypeOf */ "./node_modules/@babel/runtime-corejs2/helpers/esm/getPrototypeOf.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/inherits */ "./node_modules/@babel/runtime-corejs2/helpers/esm/inherits.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! styled-components */ "styled-components");
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(styled_components__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var react_pose__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! react-pose */ "react-pose");
/* harmony import */ var react_pose__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(react_pose__WEBPACK_IMPORTED_MODULE_9__);
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! next/link */ "./node_modules/next/link.js");
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_10___default = /*#__PURE__*/__webpack_require__.n(next_link__WEBPACK_IMPORTED_MODULE_10__);







var _templateObject, _templateObject2, _templateObject3;
function _callSuper(t, o, e) { return o = Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(o), Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__["default"])(t, _isNativeReflectConstruct() ? _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(o, e || [], Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(t).constructor) : o.apply(t, e)); }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }




var Item = react_pose__WEBPACK_IMPORTED_MODULE_9___default.a.p({
  open: {
    y: 0
  },
  closed: {
    y: "-100%"
  }
});
var ImageSlide = /*#__PURE__*/function (_Component) {
  function ImageSlide(props) {
    var _this;
    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__["default"])(this, ImageSlide);
    _this = _callSuper(this, ImageSlide, [props]);
    _this.state = {};
    return _this;
  }
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__["default"])(ImageSlide, _Component);
  return Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__["default"])(ImageSlide, [{
    key: "render",
    value: function render() {
      var displayMobile = this.props.displayMobile;
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_7___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("div", {
        className: "lunettes-slide"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(SlideTitle, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(Title, {
        style: {
          opacity: this.props.shineYou ? "1" : 0
        }
      }, displayMobile ? this.props.content.prenom_mobile[0].text : this.props.content.prenom[0].text), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(Paragraph, {
        style: {
          opacity: this.props.shineYou ? "1" : 0
        }
      }, displayMobile ? this.props.content.marque_mobile[0].text : this.props.content.marque[0].text)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("img", {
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
}(react__WEBPACK_IMPORTED_MODULE_7__["Component"]);
/* harmony default export */ __webpack_exports__["default"] = (ImageSlide);
var SlideTitle = styled_components__WEBPACK_IMPORTED_MODULE_8___default.a.div(_templateObject || (_templateObject = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\ndisplay: flex;\nflex-direction: column;\njustify-content: space-evenly;\nalign-items: center;\nbackground-color: transparent;\nwhite-space: pre-line;\n@media (max-width: 760px){\njustify-content: center;\nalign-items: center;\n}\n"])));
var Title = styled_components__WEBPACK_IMPORTED_MODULE_8___default.a.h2(_templateObject2 || (_templateObject2 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nmargin: 0;\nfont-family: GTSectraDisplayTrial-Super;\nfont-size: 20px;\nfont-weight: bold;\nfont-stretch: normal;\nfont-style: normal;\nline-height: normal;\nletter-spacing: 6.3px;\nmargin-right: -6.3px;\ntext-align: center;\ncolor: var(--dark-blue-grey);\n"])));
var Paragraph = styled_components__WEBPACK_IMPORTED_MODULE_8___default()(Item)(_templateObject3 || (_templateObject3 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nwidth: 100%;\nfont-family: Averta;\nfont-size: 17px;\nfont-weight: normal;\nfont-stretch: normal;\nfont-style: normal;\nline-height: 1;\nletter-spacing: normal;\ncolor: var(--dark-blue-grey);\ntext-align: center;\nwhite-space: nowrap;\n@media (max-width: 760px){\nwidth: 100%;\n}\n"])));

/***/ }),

/***/ "./components/LunettesSlider/Slider.js":
/*!*********************************************!*\
  !*** ./components/LunettesSlider/Slider.js ***!
  \*********************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return Slider; });
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/core-js/reflect/construct */ "./node_modules/@babel/runtime-corejs2/core-js/reflect/construct.js");
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral */ "./node_modules/@babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/classCallCheck */ "./node_modules/@babel/runtime-corejs2/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/createClass */ "./node_modules/@babel/runtime-corejs2/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/possibleConstructorReturn */ "./node_modules/@babel/runtime-corejs2/helpers/esm/possibleConstructorReturn.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/getPrototypeOf */ "./node_modules/@babel/runtime-corejs2/helpers/esm/getPrototypeOf.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/inherits */ "./node_modules/@babel/runtime-corejs2/helpers/esm/inherits.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/defineProperty */ "./node_modules/@babel/runtime-corejs2/helpers/esm/defineProperty.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var _Slide__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./Slide */ "./components/LunettesSlider/Slide.js");
/* harmony import */ var _Dots__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./Dots */ "./components/LunettesSlider/Dots.js");
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! styled-components */ "styled-components");
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_11___default = /*#__PURE__*/__webpack_require__.n(styled_components__WEBPACK_IMPORTED_MODULE_11__);








var _templateObject, _templateObject2;
function _callSuper(t, o, e) { return o = Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(o), Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__["default"])(t, _isNativeReflectConstruct() ? _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(o, e || [], Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(t).constructor) : o.apply(t, e)); }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }




// import { url } from 'inspector';
var Slider = /*#__PURE__*/function (_Component) {
  function Slider(props) {
    var _this;
    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__["default"])(this, Slider);
    _this = _callSuper(this, Slider, [props]);
    Object(_babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_7__["default"])(_this, "goToPrevious", function () {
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
    Object(_babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_7__["default"])(_this, "goToNext", function () {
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
    Object(_babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_7__["default"])(_this, "slideWidth", function () {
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
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__["default"])(Slider, _Component);
  return Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__["default"])(Slider, [{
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
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(TextSlider, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(TextSliderWrapper, {
        style: {
          transform: "translateX(".concat(this.state.translateValue, "px)"),
          transition: 'transform ease-out 0s'
        }
      }, this.state.content.map(function (oneContent, i) {
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(_Slide__WEBPACK_IMPORTED_MODULE_9__["default"], {
          key: i,
          content: oneContent,
          displayMobile: _this2.state.displayMobile,
          currentIndex: _this2.state.currentIndex,
          isOpen: _this2.state.isOpen,
          shineYou: _this2.props.shineYou
        });
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement("div", {
        className: "text-dots-container"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(_Dots__WEBPACK_IMPORTED_MODULE_10__["default"], {
        shineYou: this.props.shineYou,
        goToNext: this.goToNext,
        goToPrevious: this.goToPrevious
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement("style", null, "            \n            .lunettes-slide {\n              position: relative;\n              display: inline-block;\n              width: 100%;\n            }                                                                                                                                                                                      \n          "));
    }
  }]);
}(react__WEBPACK_IMPORTED_MODULE_8__["Component"]);

var TextSlider = styled_components__WEBPACK_IMPORTED_MODULE_11___default.a.div(_templateObject || (_templateObject = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\n  position: relative;\n  width: 100%;\n  margin: 0 auto;\n  white-space: nowrap;\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n"])));
var TextSliderWrapper = styled_components__WEBPACK_IMPORTED_MODULE_11___default.a.div(_templateObject2 || (_templateObject2 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\n  position: relative;\n  height: 100%;\n  width: 100%;\n"])));

/***/ }),

/***/ "./components/TextSlider/Dots.js":
/*!***************************************!*\
  !*** ./components/TextSlider/Dots.js ***!
  \***************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/core-js/reflect/construct */ "./node_modules/@babel/runtime-corejs2/core-js/reflect/construct.js");
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral */ "./node_modules/@babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/classCallCheck */ "./node_modules/@babel/runtime-corejs2/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/createClass */ "./node_modules/@babel/runtime-corejs2/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/possibleConstructorReturn */ "./node_modules/@babel/runtime-corejs2/helpers/esm/possibleConstructorReturn.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/getPrototypeOf */ "./node_modules/@babel/runtime-corejs2/helpers/esm/getPrototypeOf.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/inherits */ "./node_modules/@babel/runtime-corejs2/helpers/esm/inherits.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! styled-components */ "styled-components");
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(styled_components__WEBPACK_IMPORTED_MODULE_8__);







var _templateObject, _templateObject2, _templateObject3, _templateObject4, _templateObject5;
function _callSuper(t, o, e) { return o = Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(o), Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__["default"])(t, _isNativeReflectConstruct() ? _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(o, e || [], Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(t).constructor) : o.apply(t, e)); }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }


var ImageDots = /*#__PURE__*/function (_Component) {
  function ImageDots(props) {
    var _this;
    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__["default"])(this, ImageDots);
    _this = _callSuper(this, ImageDots, [props]);
    _this.state = {};
    return _this;
  }
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__["default"])(ImageDots, _Component);
  return Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__["default"])(ImageDots, [{
    key: "render",
    value: function render() {
      var _this2 = this;
      var Positions = this.props.elements.map(function (el, index) {
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(Position, {
          length: _this2.props.length,
          color: _this2.props.currentIndex == index ? 'white' : 'grey'
        });
      });
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("div", {
        className: "text-dots-container"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(TextNextDot, {
        onClick: this.props.goToNext
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("img", {
        src: "/static/images/HomePage/Section5/icon_white_rightarrow.svg",
        alt: "right arrow"
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(TextPreviousDot, {
        onClick: this.props.goToPrevious
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("img", {
        src: "/static/images/HomePage/Section5/icon_white_leftarrow.svg",
        alt: "left arrow"
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(SlidePositionContainer, null, Positions));
    }
  }]);
}(react__WEBPACK_IMPORTED_MODULE_7__["Component"]);
/* harmony default export */ __webpack_exports__["default"] = (ImageDots);
var TextDotsContainer = styled_components__WEBPACK_IMPORTED_MODULE_8___default.a.div(_templateObject || (_templateObject = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["                       \n"])));
var TextNextDot = styled_components__WEBPACK_IMPORTED_MODULE_8___default.a.div(_templateObject2 || (_templateObject2 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\n  position: absolute;\n  bottom: 50%;\n  right: 4.5%;\n  cursor: pointer;\n  stroke: black;\n  @media (max-width: 768px){\n  bottom: 15%;\n  right: 7%;\n}\n"])));
var TextPreviousDot = styled_components__WEBPACK_IMPORTED_MODULE_8___default.a.div(_templateObject3 || (_templateObject3 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\n  position: absolute;\n  bottom: 50%;\n  left: 4.5%;\n  stroke: red;\n  cursor: pointer;\n  @media (max-width: 768px){\n  bottom: 15%;\n  left: 7%;\n}\n  "])));
var SlidePositionContainer = styled_components__WEBPACK_IMPORTED_MODULE_8___default.a.div(_templateObject4 || (_templateObject4 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nposition: absolute;\nbottom: 15%;\nright: 0;\nleft: 0;\nmargin-right: auto;\nmargin-left: auto;\nwidth: 30%;\ndisplay: flex;\njustify-content: space-evenly;\n@media (max-width: 768px){\nwidth: 90%;\nbottom: 10%;\n\n}\n"])));
var Position = styled_components__WEBPACK_IMPORTED_MODULE_8___default.a.div(_templateObject5 || (_templateObject5 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nwidth: ", " ;\nheight: 2px;\nbackground-color: ", ";\n@media (max-width: 768px){\n  width: ", " ;\n}\n"])), function (props) {
  return "calc(100% / (".concat(props.length, " + 1))");
}, function (props) {
  return props.color;
}, function (props) {
  return "calc(100% / (".concat(props.length, " + 1))");
});

/***/ }),

/***/ "./components/TextSlider/Slide.js":
/*!****************************************!*\
  !*** ./components/TextSlider/Slide.js ***!
  \****************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/core-js/reflect/construct */ "./node_modules/@babel/runtime-corejs2/core-js/reflect/construct.js");
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral */ "./node_modules/@babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/classCallCheck */ "./node_modules/@babel/runtime-corejs2/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/createClass */ "./node_modules/@babel/runtime-corejs2/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/possibleConstructorReturn */ "./node_modules/@babel/runtime-corejs2/helpers/esm/possibleConstructorReturn.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/getPrototypeOf */ "./node_modules/@babel/runtime-corejs2/helpers/esm/getPrototypeOf.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/inherits */ "./node_modules/@babel/runtime-corejs2/helpers/esm/inherits.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! styled-components */ "styled-components");
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(styled_components__WEBPACK_IMPORTED_MODULE_8__);







var _templateObject, _templateObject2, _templateObject3;
function _callSuper(t, o, e) { return o = Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(o), Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__["default"])(t, _isNativeReflectConstruct() ? _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(o, e || [], Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(t).constructor) : o.apply(t, e)); }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }


var ImageSlide = /*#__PURE__*/function (_Component) {
  function ImageSlide(props) {
    var _this;
    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__["default"])(this, ImageSlide);
    _this = _callSuper(this, ImageSlide, [props]);
    _this.state = {
      displayMobile: false
    };
    return _this;
  }
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__["default"])(ImageSlide, _Component);
  return Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__["default"])(ImageSlide, [{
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
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_7___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("div", {
        className: "text-slide"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("img", {
        style: {
          display: 'block',
          width: '100%',
          height: '100%'
        },
        src: this.state.displayMobile ? this.props.content.image_mobile : this.props.content.image,
        alt: "slide"
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(SlideOverlay, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(Title, null, this.props.content.title), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(Paragraph, null, this.props.content.description))));
    }
  }]);
}(react__WEBPACK_IMPORTED_MODULE_7__["Component"]);
/* harmony default export */ __webpack_exports__["default"] = (ImageSlide);
var SlideOverlay = styled_components__WEBPACK_IMPORTED_MODULE_8___default.a.div(_templateObject || (_templateObject = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nposition: absolute;\ntop: 0;\nleft: 0;\nright: 0;\nbottom: 0;\ndisplay: flex;\nflex-direction: column;\njustify-content: center;\nalign-items: center;\n@media (max-width: 768px){\njustify-content: flex-start;\n\n}\n"])));
var Title = styled_components__WEBPACK_IMPORTED_MODULE_8___default.a.h2(_templateObject2 || (_templateObject2 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nmargin-top: -10%;\ntext-align: center;\ncolor: var(--mango);\n@media (max-width: 768px){\nmargin-top: 10%;\nwhite-space: pre-wrap;\nwidth: 80%;\n}\n"])));
var Paragraph = styled_components__WEBPACK_IMPORTED_MODULE_8___default.a.p(_templateObject3 || (_templateObject3 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nwidth: 40%;\ntext-align: center;\ncolor: #ffffff;\nwhite-space: pre-wrap;\n@media (max-width: 768px){\n  width: 90%;\n}\n"])));

/***/ }),

/***/ "./components/TextSlider/Slider.js":
/*!*****************************************!*\
  !*** ./components/TextSlider/Slider.js ***!
  \*****************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return Slider; });
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/core-js/reflect/construct */ "./node_modules/@babel/runtime-corejs2/core-js/reflect/construct.js");
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral */ "./node_modules/@babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/classCallCheck */ "./node_modules/@babel/runtime-corejs2/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/createClass */ "./node_modules/@babel/runtime-corejs2/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/possibleConstructorReturn */ "./node_modules/@babel/runtime-corejs2/helpers/esm/possibleConstructorReturn.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/getPrototypeOf */ "./node_modules/@babel/runtime-corejs2/helpers/esm/getPrototypeOf.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/inherits */ "./node_modules/@babel/runtime-corejs2/helpers/esm/inherits.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/defineProperty */ "./node_modules/@babel/runtime-corejs2/helpers/esm/defineProperty.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var _Slide__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./Slide */ "./components/TextSlider/Slide.js");
/* harmony import */ var _Dots__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./Dots */ "./components/TextSlider/Dots.js");
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! styled-components */ "styled-components");
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_11___default = /*#__PURE__*/__webpack_require__.n(styled_components__WEBPACK_IMPORTED_MODULE_11__);








var _templateObject, _templateObject2;
function _callSuper(t, o, e) { return o = Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(o), Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__["default"])(t, _isNativeReflectConstruct() ? _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(o, e || [], Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(t).constructor) : o.apply(t, e)); }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }




var Slider = /*#__PURE__*/function (_Component) {
  function Slider(props) {
    var _this;
    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__["default"])(this, Slider);
    _this = _callSuper(this, Slider, [props]);
    Object(_babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_7__["default"])(_this, "goToPrevious", function () {
      if (_this.state.currentIndex === 0) return;
      _this.setState(function (prevState) {
        return {
          currentIndex: prevState.currentIndex - 1,
          translateValue: prevState.translateValue + _this.slideWidth()
        };
      });
    });
    Object(_babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_7__["default"])(_this, "goToNext", function () {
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
    Object(_babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_7__["default"])(_this, "slideWidth", function () {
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
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__["default"])(Slider, _Component);
  return Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__["default"])(Slider, [{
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
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(TextSlider, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_8___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(TextSliderWrapper, {
        style: {
          transform: "translateX(".concat(this.state.translateValue, "px)"),
          transition: 'transform ease-out 0.4s'
        }
      }, this.state.content.map(function (oneContent, i) {
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(_Slide__WEBPACK_IMPORTED_MODULE_9__["default"], {
          key: i,
          content: oneContent,
          displayMobile: _this2.state.displayMobile
        });
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement("div", {
        className: "text-dots-container"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(_Dots__WEBPACK_IMPORTED_MODULE_10__["default"], {
        goToNext: this.goToNext,
        goToPrevious: this.goToPrevious,
        currentIndex: this.state.currentIndex,
        elements: this.state.content,
        length: this.state.content.length
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement("style", null, "            \n            .text-slide {\n              position: relative;\n              display: inline-block;\n              width: 100%;\n              position: relative;\n              margin-bottom: -5px;\n            }                                                                                                                                                                                      \n          ")));
    }
  }]);
}(react__WEBPACK_IMPORTED_MODULE_8__["Component"]);

var TextSlider = styled_components__WEBPACK_IMPORTED_MODULE_11___default.a.div(_templateObject || (_templateObject = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\n  position: relative;\n  width: 100vw;\n  margin: 0 auto;                                    \n  overflow: hidden;\n  white-space: nowrap;\n  display: flex;\n  flex-direction: column;\n"])));
var TextSliderWrapper = styled_components__WEBPACK_IMPORTED_MODULE_11___default.a.div(_templateObject2 || (_templateObject2 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\n  position: relative;\n  height: 100%;\n  width: 100%;\n"])));

/***/ }),

/***/ "./components/UnderlinedTitleTextButton/index.js":
/*!*******************************************************!*\
  !*** ./components/UnderlinedTitleTextButton/index.js ***!
  \*******************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral */ "./node_modules/@babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! styled-components */ "styled-components");
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(styled_components__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! next/link */ "./node_modules/next/link.js");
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
/* harmony default export */ __webpack_exports__["default"] = (UnderlinedBlocText);
var Bloc = styled_components__WEBPACK_IMPORTED_MODULE_2___default.a.div(_templateObject || (_templateObject = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\nwidth: 100%;\npadding: 5%;\n"])));
var Wrapper = styled_components__WEBPACK_IMPORTED_MODULE_2___default.a.div(_templateObject2 || (_templateObject2 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\ndisplay: flex;\nflex-direction: column;\njustify-content: center;\nalign-items: center;\n@media (max-width: 768px){\n    width: 90%;\n    padding-top: 5%;\n}\n"])));
var Subtitle = styled_components__WEBPACK_IMPORTED_MODULE_2___default.a.h3(_templateObject3 || (_templateObject3 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\nmargin-top: 0;\ntext-align: ", ";\n@media (max-width: 768px){\nmargin-top: auto;\n/* margin-bottom: auto; */\n}\n"])), function (props) {
  return props.align == 'center' ? 'center' : 'left';
});
var Title = styled_components__WEBPACK_IMPORTED_MODULE_2___default.a.h2(_templateObject4 || (_templateObject4 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\nmargin: 0;\nfont-family: GTSectraDisplayTrial-Super;\nfont-size: 100px;\nfont-weight: normal;\nfont-style: normal;\nfont-stretch: normal;\nline-height: 0.57;\nletter-spacing: normal;\ncolor: var(--pastel-red);\ntext-align: ", ";\npadding-bottom: 20px;\nborder-bottom: 40px solid;\nborder-image: url('/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg') 40;\n@media (max-width: 768px){\n    font-size: 80px;\n}\n"])), function (props) {
  return props.align == 'center' ? 'center' : 'left';
});
var Paragraph = styled_components__WEBPACK_IMPORTED_MODULE_2___default.a.p(_templateObject5 || (_templateObject5 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\nmargin: 50px 0;\nwidth: 60%;\ntext-align: ", ";\ncolor: var(--dark-grey);\n@media (max-width: 768px){\n    width: 100%;\n    margin-bottom: auto;\n}\n"])), function (props) {
  return props.align == 'center' ? 'center' : 'left';
});
var LinkButton = styled_components__WEBPACK_IMPORTED_MODULE_2___default.a.div(_templateObject6 || (_templateObject6 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\n@media (max-width: 768px){\n margin: 10% auto;\n}\n"])));

/***/ }),

/***/ "./components/_Abstract/TagManager-ScrollLocator/index.js":
/*!****************************************************************!*\
  !*** ./components/_Abstract/TagManager-ScrollLocator/index.js ***!
  \****************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return ScrollLocator; });
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/core-js/reflect/construct */ "./node_modules/@babel/runtime-corejs2/core-js/reflect/construct.js");
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral */ "./node_modules/@babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/classCallCheck */ "./node_modules/@babel/runtime-corejs2/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/createClass */ "./node_modules/@babel/runtime-corejs2/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/possibleConstructorReturn */ "./node_modules/@babel/runtime-corejs2/helpers/esm/possibleConstructorReturn.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/getPrototypeOf */ "./node_modules/@babel/runtime-corejs2/helpers/esm/getPrototypeOf.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/inherits */ "./node_modules/@babel/runtime-corejs2/helpers/esm/inherits.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/defineProperty */ "./node_modules/@babel/runtime-corejs2/helpers/esm/defineProperty.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! styled-components */ "styled-components");
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(styled_components__WEBPACK_IMPORTED_MODULE_9__);








var _templateObject;
function _callSuper(t, o, e) { return o = Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(o), Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__["default"])(t, _isNativeReflectConstruct() ? _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(o, e || [], Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(t).constructor) : o.apply(t, e)); }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }


var ScrollLocator = /*#__PURE__*/function (_React$Component) {
  function ScrollLocator() {
    var _this;
    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__["default"])(this, ScrollLocator);
    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    _this = _callSuper(this, ScrollLocator, [].concat(args));
    Object(_babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_7__["default"])(_this, "mainDiv", null);
    return _this;
  }
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__["default"])(ScrollLocator, _React$Component);
  return Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__["default"])(ScrollLocator, [{
    key: "componentDidMount",
    value: function componentDidMount() {
      //Retrieves main div when component is mounted
      this.mainDiv = window.document.getElementById("header");
    }
  }, {
    key: "render",
    value: function render() {
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement("span", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(ScrollLoc, {
        id: "id-scroll-25",
        div: this.mainDiv,
        perCent: 0.25
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(ScrollLoc, {
        id: "id-scroll-50",
        div: this.mainDiv,
        perCent: 0.50
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(ScrollLoc, {
        id: "id-scroll-75",
        div: this.mainDiv,
        perCent: 0.75
      }));
    }
  }]);
}(react__WEBPACK_IMPORTED_MODULE_8___default.a.Component);

var ScrollLoc = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject || (_templateObject = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\n  position: absolute;\n  top: ", ";\n  height: 50px;\n  width: 50px;\n"])), function (props) {
  return props.div && "".concat(props.div.scrollHeight * props.perCent, " px");
});

/***/ }),

/***/ "./components/_Abstract/TagManager/index.js":
/*!**************************************************!*\
  !*** ./components/_Abstract/TagManager/index.js ***!
  \**************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/core-js/reflect/construct */ "./node_modules/@babel/runtime-corejs2/core-js/reflect/construct.js");
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/classCallCheck */ "./node_modules/@babel/runtime-corejs2/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/createClass */ "./node_modules/@babel/runtime-corejs2/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/possibleConstructorReturn */ "./node_modules/@babel/runtime-corejs2/helpers/esm/possibleConstructorReturn.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/getPrototypeOf */ "./node_modules/@babel/runtime-corejs2/helpers/esm/getPrototypeOf.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/inherits */ "./node_modules/@babel/runtime-corejs2/helpers/esm/inherits.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var react_google_tag_manager__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! react-google-tag-manager */ "react-google-tag-manager");
/* harmony import */ var react_google_tag_manager__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(react_google_tag_manager__WEBPACK_IMPORTED_MODULE_7__);






function _callSuper(t, o, e) { return o = Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_4__["default"])(o), Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_3__["default"])(t, _isNativeReflectConstruct() ? _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(o, e || [], Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_4__["default"])(t).constructor) : o.apply(t, e)); }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }


var GoogleTagManager = /*#__PURE__*/function (_React$Component) {
  function GoogleTagManager() {
    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_1__["default"])(this, GoogleTagManager);
    return _callSuper(this, GoogleTagManager, arguments);
  }
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_5__["default"])(GoogleTagManager, _React$Component);
  return Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_2__["default"])(GoogleTagManager, [{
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
/* harmony default export */ __webpack_exports__["default"] = (GoogleTagManager);

/***/ }),

/***/ "./components/_Abstract/helpers/index.js":
/*!***********************************************!*\
  !*** ./components/_Abstract/helpers/index.js ***!
  \***********************************************/
/*! exports provided: trackPageView */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "trackPageView", function() { return trackPageView; });
function trackPageView(url) {
  try {
    window.gtag('config', 'UA-146911573-1', {
      page_location: url
    });
  } catch (error) {}
}

/***/ }),

/***/ "./components/myNavBar/Backdrop/Backdrop.js":
/*!**************************************************!*\
  !*** ./components/myNavBar/Backdrop/Backdrop.js ***!
  \**************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/core-js/reflect/construct */ "./node_modules/@babel/runtime-corejs2/core-js/reflect/construct.js");
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral */ "./node_modules/@babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/classCallCheck */ "./node_modules/@babel/runtime-corejs2/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/createClass */ "./node_modules/@babel/runtime-corejs2/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/possibleConstructorReturn */ "./node_modules/@babel/runtime-corejs2/helpers/esm/possibleConstructorReturn.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/getPrototypeOf */ "./node_modules/@babel/runtime-corejs2/helpers/esm/getPrototypeOf.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/inherits */ "./node_modules/@babel/runtime-corejs2/helpers/esm/inherits.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/defineProperty */ "./node_modules/@babel/runtime-corejs2/helpers/esm/defineProperty.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! styled-components */ "styled-components");
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(styled_components__WEBPACK_IMPORTED_MODULE_9__);








var _templateObject;
function _callSuper(t, o, e) { return o = Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(o), Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__["default"])(t, _isNativeReflectConstruct() ? _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(o, e || [], Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(t).constructor) : o.apply(t, e)); }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }


var Backdrop = /*#__PURE__*/function (_Component) {
  function Backdrop() {
    var _this;
    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__["default"])(this, Backdrop);
    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    _this = _callSuper(this, Backdrop, [].concat(args));
    Object(_babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_7__["default"])(_this, "state", {});
    return _this;
  }
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__["default"])(Backdrop, _Component);
  return Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__["default"])(Backdrop, [{
    key: "render",
    value: function render() {
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(Drop, {
        onClick: this.props.click
      });
    }
  }]);
}(react__WEBPACK_IMPORTED_MODULE_8__["Component"]);
/* harmony default export */ __webpack_exports__["default"] = (Backdrop);
var Drop = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject || (_templateObject = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\n    position: fixed;\n    width: 100vw;\n    height: 100%;\n    background: rgba(0, 0, 0, 0.8);\n    left: 0;\n    top: 0;\n    z-index: 100;\n"])));

/***/ }),

/***/ "./components/myNavBar/SlideDrawer/DrawerToggleButton.js":
/*!***************************************************************!*\
  !*** ./components/myNavBar/SlideDrawer/DrawerToggleButton.js ***!
  \***************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral */ "./node_modules/@babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! styled-components */ "styled-components");
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(styled_components__WEBPACK_IMPORTED_MODULE_2__);

var _templateObject, _templateObject2;


var DrawerToggleButton = function DrawerToggleButton(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(ToggleButton, {
    onClick: props.click
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(Image, {
    src: "static/images/menu-icon.svg",
    alt: "menu-icon"
  }));
};
/* harmony default export */ __webpack_exports__["default"] = (DrawerToggleButton);
var ToggleButton = styled_components__WEBPACK_IMPORTED_MODULE_2___default.a.button(_templateObject || (_templateObject = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\nbackground: transparent;\nborder: none;\ncursor: pointer;\npadding: 0;\nbox-sizing: border-box;\n:focus {\n    outline: none;\n}\n"])));
var Image = styled_components__WEBPACK_IMPORTED_MODULE_2___default.a.img(_templateObject2 || (_templateObject2 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\n@media (max-wdth: 768px){\n    margin-right: 8%;\n}\n"])));

/***/ }),

/***/ "./components/myNavBar/SlideDrawer/SlideDrawer.js":
/*!********************************************************!*\
  !*** ./components/myNavBar/SlideDrawer/SlideDrawer.js ***!
  \********************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/core-js/reflect/construct */ "./node_modules/@babel/runtime-corejs2/core-js/reflect/construct.js");
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/classCallCheck */ "./node_modules/@babel/runtime-corejs2/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/createClass */ "./node_modules/@babel/runtime-corejs2/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/possibleConstructorReturn */ "./node_modules/@babel/runtime-corejs2/helpers/esm/possibleConstructorReturn.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/getPrototypeOf */ "./node_modules/@babel/runtime-corejs2/helpers/esm/getPrototypeOf.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/inherits */ "./node_modules/@babel/runtime-corejs2/helpers/esm/inherits.js");
/* harmony import */ var styled_jsx_style__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! styled-jsx/style */ "./node_modules/styled-jsx/style.js");
/* harmony import */ var styled_jsx_style__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(styled_jsx_style__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! next/link */ "./node_modules/next/link.js");
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(next_link__WEBPACK_IMPORTED_MODULE_8__);







function _callSuper(t, o, e) { return o = Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_4__["default"])(o), Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_3__["default"])(t, _isNativeReflectConstruct() ? _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(o, e || [], Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_4__["default"])(t).constructor) : o.apply(t, e)); }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }


var SlideDrawer = /*#__PURE__*/function (_React$Component) {
  function SlideDrawer(props) {
    var _this;
    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_1__["default"])(this, SlideDrawer);
    _this = _callSuper(this, SlideDrawer, [props]);
    _this.state = {
      openDropdown: ""
    };
    // this.openSelectedDropdown = this.openSelectedDropdown.bind(this);
    // this.closeSelectedDropdown = this.closeSelectedDropdown.bind(this);
    _this.toggleDropdown = _this.toggleDropdown.bind(_this);
    return _this;
  }
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_5__["default"])(SlideDrawer, _React$Component);
  return Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_2__["default"])(SlideDrawer, [{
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
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("nav", {
        className: "jsx-2145072426" + " " + (drawerClasses || "")
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("img", {
        onClick: this.props.click,
        src: "static/images/close.svg",
        alt: "close logo",
        className: "jsx-2145072426"
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("img", {
        src: "/static/images/HomePage/Mobile/Homepage_herosection_img_leftplant_mobile.png",
        alt: "tache background",
        className: "jsx-2145072426" + " " + "sidedrawer-tache-background"
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("ul", {
        className: "jsx-2145072426"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("div", {
        style: {
          height: "90px",
          width: "100%",
          backgroundColor: 'white',
          marginBottom: "10%"
        },
        className: "jsx-2145072426"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_8___default.a, {
        prefetch: true,
        href: "/"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("img", {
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
      }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("li", {
        className: "jsx-2145072426"
      }, " ", /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_8___default.a, {
        prefetch: true,
        href: "/marques"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("a", {
        onClick: this.props.click,
        className: "jsx-2145072426"
      }, "Marques"))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("li", {
        id: "openLunettes",
        onClick: this.toggleDropdown,
        className: "jsx-2145072426" + " " + "principal-link"
      }, "Lunettes"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("div", {
        className: "jsx-2145072426" + " " + ((this.state.openDropdown === "openLunettes" ? "mobile-active-dropdown-link-container" : "mobile-dropdown-link-container") || "")
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("li", {
        className: "jsx-2145072426"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_8___default.a, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("a", {
        href: "lunettes-genre-mobile?type=".concat("Femme"),
        className: "jsx-2145072426" + " " + "secondary-link"
      }, "Femme"))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("li", {
        className: "jsx-2145072426"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_8___default.a, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("a", {
        href: "lunettes-genre-mobile?type=".concat("Homme"),
        className: "jsx-2145072426" + " " + "secondary-link"
      }, "Homme"))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("li", {
        className: "jsx-2145072426"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_8___default.a, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("a", {
        href: "lunettes-genre-mobile?type=".concat("Enfant"),
        className: "jsx-2145072426" + " " + "secondary-link"
      }, "Enfant")))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("li", {
        className: "jsx-2145072426"
      }, " ", /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_8___default.a, {
        href: "/verres"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("a", {
        onClick: this.props.click,
        className: "jsx-2145072426"
      }, "Verres")), " "), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("li", {
        className: "jsx-2145072426"
      }, " ", /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_8___default.a, {
        href: "/maison"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("a", {
        onClick: this.props.click,
        className: "jsx-2145072426"
      }, "La maison"))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("li", {
        className: "jsx-2145072426"
      }, " ", /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_8___default.a, {
        href: "/equipe"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("a", {
        onClick: this.props.click,
        className: "jsx-2145072426"
      }, "L'\xE9quipe"))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("li", {
        className: "jsx-2145072426"
      }, " ", /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_8___default.a, {
        href: "/services"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("a", {
        onClick: this.props.click,
        className: "jsx-2145072426"
      }, "Services")), " "), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("li", {
        id: "openContact",
        onClick: this.toggleDropdown,
        className: "jsx-2145072426" + " " + "principal-link"
      }, "\xC0 propos"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("div", {
        className: "jsx-2145072426" + " " + ((this.state.openDropdown === "openContact" ? "mobile-active-dropdown-link-container" : "mobile-dropdown-link-container") || "")
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("li", {
        className: "jsx-2145072426"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_8___default.a, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("a", {
        href: "/nous-rejoindre",
        className: "jsx-2145072426" + " " + "secondary-link"
      }, "Recrutement"))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("li", {
        className: "jsx-2145072426"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_8___default.a, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("a", {
        href: "/contact",
        className: "jsx-2145072426" + " " + "secondary-link"
      }, "Contact")))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("li", {
        className: "jsx-2145072426"
      }, " ", /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_8___default.a, {
        href: "/blog"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("a", {
        onClick: this.props.click,
        className: "jsx-2145072426"
      }, "Blog")))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(styled_jsx_style__WEBPACK_IMPORTED_MODULE_6___default.a, {
        id: "2145072426"
      }, ".mobile-active-dropdown-link-container{display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-flex-direction:column;-ms-flex-direction:column;flex-direction:column;-webkit-align-items:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;}.mobile-dropdown-link-container{display:none;}.side-drawer{height:100%;background:#f2f2ed;position:fixed;top:0;right:0;width:100vw;height:100vh;z-index:1003;-webkit-transform:translateX(100%);-ms-transform:translateX(100%);transform:translateX(100%);-webkit-transition:all 1s ease;transition:all 1s ease;}.side-drawer.open{-webkit-transform:translateX(0);-ms-transform:translateX(0);transform:translateX(0);}.side-drawer ul,.side-drawer.open ul{display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;padding:0;margin:0;-webkit-flex-direction:column;-ms-flex-direction:column;flex-direction:column;-webkit-align-items:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;}.side-drawer img{display:none;}.side-drawer.open img{display:block;position:absolute;top:30px;right:20px;}.side-drawer.open .cart-mobile{display:block;position:relative;top:auto;right:auto;}.cart-checkout-mobile{display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-align-items:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;}.side-drawer ul li{list-style-type:none;}.side-drawer ul a,.side-drawer.open ul a,.principal-link{-webkit-text-decoration:none;text-decoration:none;text-align:center;font-size:25px;font-weight:900;font-style:normal;font-stretch:normal;line-height:2.2;-webkit-letter-spacing:normal;-moz-letter-spacing:normal;-ms-letter-spacing:normal;letter-spacing:normal;text-align:center;color:var(--dark-blue-grey);}.side-drawer ul li,.side-drawer.open ul li{-webkit-text-decoration:none;text-decoration:none;text-align:center;font-size:25px;font-weight:900;font-style:normal;font-stretch:normal;line-height:2.2;-webkit-letter-spacing:normal;-moz-letter-spacing:normal;-ms-letter-spacing:normal;letter-spacing:normal;text-align:center;color:var(--dark-blue-grey);margin-left:10px;}.side-drawer ul .secondary-link,.side-drawer.open ul .secondary-link{-webkit-text-decoration:none;text-decoration:none;text-align:center;font-size:17px;font-weight:900;font-style:normal;font-stretch:normal;line-height:2.2;-webkit-letter-spacing:normal;-moz-letter-spacing:normal;-ms-letter-spacing:normal;letter-spacing:normal;text-align:center;color:var(--dark-blue-grey);}.side-drawer.open ul .last-one:hover{color:white;border-bottom:2px solid white;}.side-drawer.open .sidedrawer-tache-background{position:absolute;left:0;bottom:1O%;width:148px;}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9ob21lL3phbWFtYS9jb2RlLzAxLVByb2plY3RzLzAxLU5leHRKc1dlYnNpdGVzL2xhLXJvY2hlbGxlLW9wdGlxdWUvY29tcG9uZW50cy9teU5hdkJhci9TbGlkZURyYXdlci9TbGlkZURyYXdlci5qcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUEwRVcsQUFJMEIsQUFNQSxBQUtILEFBYVksQUFJWCxBQVFBLEFBR0MsQUFPQSxBQU9ELEFBS1EsQUFJQSxBQWFBLEFBY0EsQUFlVCxBQUtNLFlBakdDLEFBNkZXLENBbEc5QixBQThCRixDQUdvQixBQU9BLElBK0RYLEdBbkRULElBb0RhLE1BbEdJLENBNEJOLEFBT0EsSUFnRUcsS0F0RUQsQUFPQSxDQXlEYixJQTVGUSxFQW1HUixFQWxEb0IsQUFhQSxBQWNBLEVBM0VWLEFBNEJWLEFBT0EsUUFsQ2MsUUFnREcsQUFhQSxBQWNBLElBMUVGLEVBaEJXLEFBNEJkLEFBeUJTLFNBV0gsQUFhQSxBQWNBLENBbkVsQixBQUtXLENBWkksUUFhUyxLQVpLLENBK0NULEFBYUEsQUFjQSxrQkExQkUsQUFhQSxBQWNBLG9CQTFCSixBQWFBLEFBY0EsZUE3RkssQ0FtRUMsQUFhQSxBQWNBLGNBekN4QixJQXZCcUIsb0JBWkksc0RBakJ2QixBQWtCRixhQWlEb0IsQUFhQSxBQWNBLE1BaEVwQixZQXNDOEIsQUFhQSxBQWNBLDRCQTFCOUIsQUFhbUIsQUFjbkIsaUJBYkEiLCJmaWxlIjoiL2hvbWUvemFtYW1hL2NvZGUvMDEtUHJvamVjdHMvMDEtTmV4dEpzV2Vic2l0ZXMvbGEtcm9jaGVsbGUtb3B0aXF1ZS9jb21wb25lbnRzL215TmF2QmFyL1NsaWRlRHJhd2VyL1NsaWRlRHJhd2VyLmpzIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IFJlYWN0IGZyb20gJ3JlYWN0JztcblxuaW1wb3J0IExpbmsgZnJvbSBcIm5leHQvbGlua1wiXG5cblxuY2xhc3MgU2xpZGVEcmF3ZXIgZXh0ZW5kcyBSZWFjdC5Db21wb25lbnQge1xuICBjb25zdHJ1Y3Rvcihwcm9wcykge1xuICAgIHN1cGVyKHByb3BzKTtcbiAgICB0aGlzLnN0YXRlID0ge1xuICAgICAgb3BlbkRyb3Bkb3duOiBcIlwiLFxuICAgIH1cbiAgICAvLyB0aGlzLm9wZW5TZWxlY3RlZERyb3Bkb3duID0gdGhpcy5vcGVuU2VsZWN0ZWREcm9wZG93bi5iaW5kKHRoaXMpO1xuICAgIC8vIHRoaXMuY2xvc2VTZWxlY3RlZERyb3Bkb3duID0gdGhpcy5jbG9zZVNlbGVjdGVkRHJvcGRvd24uYmluZCh0aGlzKTtcbiAgICB0aGlzLnRvZ2dsZURyb3Bkb3duID0gdGhpcy50b2dnbGVEcm9wZG93bi5iaW5kKHRoaXMpO1xuICB9XG5cbiAgdG9nZ2xlRHJvcGRvd24oZSkge1xuICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICBjb25zdCBvcGVuRHJvcGRvd24gPSBlLnRhcmdldC5pZDtcbiAgICBpZiAodGhpcy5zdGF0ZS5vcGVuRHJvcGRvd24gIT09IG9wZW5Ecm9wZG93bikge1xuICAgICAgdGhpcy5zZXRTdGF0ZSh7IG9wZW5Ecm9wZG93biB9KTtcbiAgICB9XG4gICAgZWxzZSB7XG4gICAgICB0aGlzLnNldFN0YXRlKHsgb3BlbkRyb3Bkb3duOiBcIlwiIH0pO1xuXG4gICAgfVxuICB9XG5cbiAgcmVuZGVyKCkge1xuXG4gICAgbGV0IGRyYXdlckNsYXNzZXMgPSAnc2lkZS1kcmF3ZXInO1xuICAgIGlmICh0aGlzLnByb3BzLnNob3cpIHtcbiAgICAgIGRyYXdlckNsYXNzZXMgPSAnc2lkZS1kcmF3ZXIgb3Blbic7XG4gICAgfVxuICAgIHJldHVybiAoXG4gICAgICA8bmF2IGNsYXNzTmFtZT17ZHJhd2VyQ2xhc3Nlc30+XG4gICAgICAgIDxpbWcgb25DbGljaz17dGhpcy5wcm9wcy5jbGlja30gc3JjPVwic3RhdGljL2ltYWdlcy9jbG9zZS5zdmdcIiBhbHQ9XCJjbG9zZSBsb2dvXCIgLz5cbiAgICAgICAgPGltZyBjbGFzc05hbWU9XCJzaWRlZHJhd2VyLXRhY2hlLWJhY2tncm91bmRcIiBzcmM9XCIvc3RhdGljL2ltYWdlcy9Ib21lUGFnZS9Nb2JpbGUvSG9tZXBhZ2VfaGVyb3NlY3Rpb25faW1nX2xlZnRwbGFudF9tb2JpbGUucG5nXCIgYWx0PVwidGFjaGUgYmFja2dyb3VuZFwiIC8+XG4gICAgICAgIDx1bD5cbiAgICAgICAgICA8ZGl2IHN0eWxlPXt7IGhlaWdodDogXCI5MHB4XCIsIHdpZHRoOiBcIjEwMCVcIiwgYmFja2dyb3VuZENvbG9yOiAnd2hpdGUnLCBtYXJnaW5Cb3R0b206IFwiMTAlXCIgfX0+XG4gICAgICAgICAgICA8TGluayBwcmVmZXRjaCBocmVmPVwiL1wiID5cbiAgICAgICAgICAgICAgPGltZyBzdHlsZT17eyBwb3NpdGlvbjogJ2Fic29sdXRlJywgbGVmdDogJzIwcHgnLCB0b3A6ICcyMHB4Jywgd2lkdGg6IFwiNzBweFwiIH19IG9uQ2xpY2s9e3RoaXMucHJvcHMuY2xpY2t9IHNyYz1cIi9zdGF0aWMvaW1hZ2VzL05hdmJhcl9pY29uX2xvZ28uc3ZnXCIgYWx0PVwiY2xvc2UgbG9nb1wiIC8+XG4gICAgICAgICAgICA8L0xpbms+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGxpPiA8TGluayBwcmVmZXRjaCBocmVmPVwiL21hcnF1ZXNcIj48YSBvbkNsaWNrPXt0aGlzLnByb3BzLmNsaWNrfT5NYXJxdWVzPC9hPjwvTGluaz48L2xpPlxuICAgICAgICAgIDxsaSBpZD1cIm9wZW5MdW5ldHRlc1wiIGNsYXNzTmFtZT1cInByaW5jaXBhbC1saW5rXCIgb25DbGljaz17dGhpcy50b2dnbGVEcm9wZG93bn0gPkx1bmV0dGVzPC9saT5cbiAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT17dGhpcy5zdGF0ZS5vcGVuRHJvcGRvd24gPT09IFwib3Blbkx1bmV0dGVzXCIgPyBcIm1vYmlsZS1hY3RpdmUtZHJvcGRvd24tbGluay1jb250YWluZXJcIiA6IFwibW9iaWxlLWRyb3Bkb3duLWxpbmstY29udGFpbmVyXCJ9PlxuICAgICAgICAgICAgPGxpPjxMaW5rPjxhIGNsYXNzTmFtZT1cInNlY29uZGFyeS1saW5rXCIgaHJlZj17YGx1bmV0dGVzLWdlbnJlLW1vYmlsZT90eXBlPSR7XCJGZW1tZVwifWB9PkZlbW1lPC9hPjwvTGluaz48L2xpPlxuICAgICAgICAgICAgPGxpPjxMaW5rPjxhIGNsYXNzTmFtZT1cInNlY29uZGFyeS1saW5rXCIgaHJlZj17YGx1bmV0dGVzLWdlbnJlLW1vYmlsZT90eXBlPSR7XCJIb21tZVwifWB9PkhvbW1lPC9hPjwvTGluaz48L2xpPlxuICAgICAgICAgICAgPGxpPjxMaW5rPjxhIGNsYXNzTmFtZT1cInNlY29uZGFyeS1saW5rXCIgaHJlZj17YGx1bmV0dGVzLWdlbnJlLW1vYmlsZT90eXBlPSR7XCJFbmZhbnRcIn1gfT5FbmZhbnQ8L2E+PC9MaW5rPjwvbGk+XG4gICAgICAgICAgICB7LyogPGxpPjxMaW5rPjxhIGNsYXNzTmFtZT1cInNlY29uZGFyeS1saW5rXCIgaHJlZj17YGx1bmV0dGVzLW91dGxldC1tb2JpbGVgfT5WZW50ZXMgUHJpdsOpZXM8L2E+PC9MaW5rPjwvbGk+ICovfVxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxsaT4gPExpbmsgaHJlZj1cIi92ZXJyZXNcIj48YSBvbkNsaWNrPXt0aGlzLnByb3BzLmNsaWNrfSA+VmVycmVzPC9hPjwvTGluaz4gPC9saT5cbiAgICAgICAgICA8bGk+IDxMaW5rIGhyZWY9XCIvbWFpc29uXCI+PGEgb25DbGljaz17dGhpcy5wcm9wcy5jbGlja30gPkxhIG1haXNvbjwvYT48L0xpbms+PC9saT5cbiAgICAgICAgICA8bGk+IDxMaW5rIGhyZWY9XCIvZXF1aXBlXCI+PGEgb25DbGljaz17dGhpcy5wcm9wcy5jbGlja30gPkwnw6lxdWlwZTwvYT48L0xpbms+PC9saT5cbiAgICAgICAgICA8bGk+IDxMaW5rIGhyZWY9XCIvc2VydmljZXNcIj48YSBvbkNsaWNrPXt0aGlzLnByb3BzLmNsaWNrfSA+U2VydmljZXM8L2E+PC9MaW5rPiA8L2xpPlxuXG4gICAgICAgICAgPGxpIGlkPVwib3BlbkNvbnRhY3RcIiBjbGFzc05hbWU9XCJwcmluY2lwYWwtbGlua1wiIG9uQ2xpY2s9e3RoaXMudG9nZ2xlRHJvcGRvd259ID7DgCBwcm9wb3M8L2xpPlxuICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPXt0aGlzLnN0YXRlLm9wZW5Ecm9wZG93biA9PT0gXCJvcGVuQ29udGFjdFwiID8gXCJtb2JpbGUtYWN0aXZlLWRyb3Bkb3duLWxpbmstY29udGFpbmVyXCIgOiBcIm1vYmlsZS1kcm9wZG93bi1saW5rLWNvbnRhaW5lclwifT5cbiAgICAgICAgICAgIDxsaT48TGluaz48YSBjbGFzc05hbWU9XCJzZWNvbmRhcnktbGlua1wiIGhyZWY9XCIvbm91cy1yZWpvaW5kcmVcIj5SZWNydXRlbWVudDwvYT48L0xpbms+PC9saT5cbiAgICAgICAgICAgIDxsaT48TGluaz48YSBjbGFzc05hbWU9XCJzZWNvbmRhcnktbGlua1wiIGhyZWY9XCIvY29udGFjdFwiPkNvbnRhY3Q8L2E+PC9MaW5rPjwvbGk+XG4gICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICA8bGk+IDxMaW5rIGhyZWY9XCIvYmxvZ1wiPjxhIG9uQ2xpY2s9e3RoaXMucHJvcHMuY2xpY2t9ID5CbG9nPC9hPjwvTGluaz48L2xpPlxuXG5cbiAgICAgICAgICB7LyogPGxpIHN0eWxlPXt7IGRpc3BsYXk6ICdmbGV4JywgYWxpZ25JdGVtczogJ2NlbnRlcicgfX0+XG4gICAgICAgICAgICBQYW5pZXJcbiAgICAgICAgICAgIDxhIG9uQ2xpY2s9e3RoaXMucHJvcHMuY2xpY2t9IGhyZWY9XCIjXCIgY2xhc3NOYW1lPVwic25pcGNhcnQtY2hlY2tvdXQgY2FydC1jaGVja291dC1tb2JpbGVcIj5cbiAgICAgICAgICAgICAgPGltZyBjbGFzc05hbWU9J2NhcnQtbW9iaWxlJyBzcmM9XCIvc3RhdGljL2ltYWdlcy9jYXJ0X2ljb24uc3ZnXCIgYWx0PVwiY2FydCBtb2JpbGVcIiBzdHlsZT17eyBtYXJnaW5MZWZ0OiAnMTBweCcgfX0gLz5cbiAgICAgICAgICAgIDwvYT5cbiAgICAgICAgICA8L2xpPiAqL31cbiAgICAgICAgPC91bCA+XG4gICAgICAgIDxzdHlsZSBnbG9iYWwganN4PlxuICAgICAgICAgIHtgXG5cbiAgICAgICAgICAubW9iaWxlLWFjdGl2ZS1kcm9wZG93bi1saW5rLWNvbnRhaW5lciB7XG4gICAgICAgICAgICBkaXNwbGF5OiBmbGV4O1xuICAgICAgICAgICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICAgICAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgLm1vYmlsZS1kcm9wZG93bi1saW5rLWNvbnRhaW5lciB7XG4gICAgICAgICAgICBkaXNwbGF5OiBub25lO1xuICAgICAgICAgIH1cblxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgICAgICAgIC5zaWRlLWRyYXdlciB7XG4gICAgICAgICAgaGVpZ2h0OiAxMDAlO1xuICAgICAgICAgIGJhY2tncm91bmQ6ICNmMmYyZWQ7XG4gICAgICAgICAgcG9zaXRpb246IGZpeGVkO1xuICAgICAgICAgIHRvcDogMDtcbiAgICAgICAgICByaWdodDogMDtcbiAgICAgICAgICB3aWR0aDogMTAwdnc7XG4gICAgICAgICAgaGVpZ2h0OiAxMDB2aDtcbiAgICAgICAgICB6LWluZGV4OiAxMDAzO1xuICAgICAgICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWCgxMDAlKTtcbiAgICAgICAgICB0cmFuc2l0aW9uOiBhbGwgMXMgZWFzZTtcbiAgICAgICAgfVxuICAgICAgICBcbiAgICAgICAgLnNpZGUtZHJhd2VyLm9wZW4ge1xuICAgICAgICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWCgwKTtcbiAgICAgICAgfVxuICAgICAgICBcbiAgICAgICAgLnNpZGUtZHJhd2VyIHVsLCAuc2lkZS1kcmF3ZXIub3BlbiB1bCB7XG4gICAgICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgICAgICBwYWRkaW5nOiAwO1xuICAgICAgICAgIG1hcmdpbjogMDtcbiAgICAgICAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICAgICAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgICAgIH1cbiAgICAgICAgXG4gICAgICAgIC5zaWRlLWRyYXdlciBpbWcge1xuICAgICAgICAgIGRpc3BsYXk6IG5vbmU7XG4gICAgICAgIH1cbiAgICAgICAgLnNpZGUtZHJhd2VyLm9wZW4gaW1nIHtcbiAgICAgICAgICBkaXNwbGF5OiBibG9jaztcbiAgICAgICAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgICAgICAgdG9wOiAzMHB4O1xuICAgICAgICAgIHJpZ2h0OiAyMHB4O1xuICAgICAgICB9XG5cbiAgICAgICAgLnNpZGUtZHJhd2VyLm9wZW4gLmNhcnQtbW9iaWxlIHtcbiAgICAgICAgICBkaXNwbGF5OiBibG9jaztcbiAgICAgICAgICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gICAgICAgICAgdG9wOiBhdXRvO1xuICAgICAgICAgIHJpZ2h0OiBhdXRvO1xuICAgICAgICB9XG5cbiAgICAgICAgLmNhcnQtY2hlY2tvdXQtbW9iaWxle1xuICAgICAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICAgICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICAgICAgfVxuICAgICAgICBcbiAgICAgICAgLnNpZGUtZHJhd2VyIHVsIGxpIHtcbiAgICAgICAgICBsaXN0LXN0eWxlLXR5cGU6IG5vbmU7XG4gICAgICAgIH1cbiAgICAgICAgXG4gICAgICAgIC5zaWRlLWRyYXdlciB1bCBhLCAuc2lkZS1kcmF3ZXIub3BlbiB1bCBhLCAucHJpbmNpcGFsLWxpbmsge1xuICAgICAgICAgIHRleHQtZGVjb3JhdGlvbjogbm9uZTtcbiAgICAgICAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gICAgICAgICAgZm9udC1zaXplOiAyNXB4O1xuICAgICAgICAgIGZvbnQtd2VpZ2h0OiA5MDA7XG4gICAgICAgICAgZm9udC1zdHlsZTogbm9ybWFsO1xuICAgICAgICAgIGZvbnQtc3RyZXRjaDogbm9ybWFsO1xuICAgICAgICAgIGxpbmUtaGVpZ2h0OiAyLjI7XG4gICAgICAgICAgbGV0dGVyLXNwYWNpbmc6IG5vcm1hbDtcbiAgICAgICAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gICAgICAgICAgY29sb3I6IHZhcigtLWRhcmstYmx1ZS1ncmV5KTtcbiAgICAgICAgfVxuXG4gICAgICAgIC5zaWRlLWRyYXdlciB1bCBsaSAsIC5zaWRlLWRyYXdlci5vcGVuIHVsIGxpIHtcbiAgICAgICAgICB0ZXh0LWRlY29yYXRpb246IG5vbmU7XG4gICAgICAgICAgdGV4dC1hbGlnbjogY2VudGVyO1xuICAgICAgICAgIGZvbnQtc2l6ZTogMjVweDtcbiAgICAgICAgICBmb250LXdlaWdodDogOTAwO1xuICAgICAgICAgIGZvbnQtc3R5bGU6IG5vcm1hbDtcbiAgICAgICAgICBmb250LXN0cmV0Y2g6IG5vcm1hbDtcbiAgICAgICAgICBsaW5lLWhlaWdodDogMi4yO1xuICAgICAgICAgIGxldHRlci1zcGFjaW5nOiBub3JtYWw7XG4gICAgICAgICAgdGV4dC1hbGlnbjogY2VudGVyO1xuICAgICAgICAgIGNvbG9yOiB2YXIoLS1kYXJrLWJsdWUtZ3JleSk7XG4gICAgICAgICAgbWFyZ2luLWxlZnQ6IDEwcHg7XG4gICAgICAgIH1cblxuICAgICAgICAuc2lkZS1kcmF3ZXIgdWwgLnNlY29uZGFyeS1saW5rLCAuc2lkZS1kcmF3ZXIub3BlbiB1bCAuc2Vjb25kYXJ5LWxpbmsge1xuICAgICAgICAgIHRleHQtZGVjb3JhdGlvbjogbm9uZTtcbiAgICAgICAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gICAgICAgICAgZm9udC1zaXplOiAxN3B4O1xuICAgICAgICAgIGZvbnQtd2VpZ2h0OiA5MDA7XG4gICAgICAgICAgZm9udC1zdHlsZTogbm9ybWFsO1xuICAgICAgICAgIGZvbnQtc3RyZXRjaDogbm9ybWFsO1xuICAgICAgICAgIGxpbmUtaGVpZ2h0OiAyLjI7XG4gICAgICAgICAgbGV0dGVyLXNwYWNpbmc6IG5vcm1hbDtcbiAgICAgICAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gICAgICAgICAgY29sb3I6IHZhcigtLWRhcmstYmx1ZS1ncmV5KTtcbiAgICAgICAgfVxuXG4gICAgICAgIFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIFxuICAgICAgICAuc2lkZS1kcmF3ZXIub3BlbiB1bCAubGFzdC1vbmU6aG92ZXIge1xuICAgICAgICAgIGNvbG9yOiB3aGl0ZTtcbiAgICAgICAgICBib3JkZXItYm90dG9tOiAycHggc29saWQgd2hpdGU7XG4gICAgICAgIH1cbiAgICAgICAgXG4gICAgICAgIC5zaWRlLWRyYXdlci5vcGVuIC5zaWRlZHJhd2VyLXRhY2hlLWJhY2tncm91bmR7XG4gICAgICAgICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgICAgICAgIGxlZnQ6IDA7XG4gICAgICAgICAgYm90dG9tOiAxTyU7XG4gICAgICAgICAgd2lkdGg6IDE0OHB4O1xuICAgICAgICB9ICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIFxuICAgICAgICAgYH1cbiAgICAgICAgPC9zdHlsZT5cbiAgICAgIDwvbmF2PlxuICAgICk7XG4gIH1cbn1cbjtcblxuZXhwb3J0IGRlZmF1bHQgU2xpZGVEcmF3ZXI7Il19 */\n/*@ sourceURL=/home/zamama/code/01-Projects/01-NextJsWebsites/la-rochelle-optique/components/myNavBar/SlideDrawer/SlideDrawer.js */"));
    }
  }]);
}(react__WEBPACK_IMPORTED_MODULE_7___default.a.Component);
;
/* harmony default export */ __webpack_exports__["default"] = (SlideDrawer);

/***/ }),

/***/ "./components/myNavBar/Toolbar/Toolbar.js":
/*!************************************************!*\
  !*** ./components/myNavBar/Toolbar/Toolbar.js ***!
  \************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral */ "./node_modules/@babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! styled-components */ "styled-components");
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(styled_components__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! next/link */ "./node_modules/next/link.js");
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(next_link__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _SlideDrawer_DrawerToggleButton__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../SlideDrawer/DrawerToggleButton */ "./components/myNavBar/SlideDrawer/DrawerToggleButton.js");

var _templateObject;





var toolbar = function toolbar(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(Toolbar, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_SlideDrawer_DrawerToggleButton__WEBPACK_IMPORTED_MODULE_4__["default"], {
    click: props.drawerClickHandler
  }));
};
/* harmony default export */ __webpack_exports__["default"] = (toolbar);
var Toolbar = styled_components__WEBPACK_IMPORTED_MODULE_2___default.a.div(_templateObject || (_templateObject = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\ndisplay: none;\nposition: absolute;\ntop: 30px;\nright: 20px;\n@media (max-width: 1158px) {\ndisplay: flex;\nright: 15px;\n}\n"])));

/***/ }),

/***/ "./node_modules/@babel/runtime-corejs2/core-js/json/stringify.js":
/*!***********************************************************************!*\
  !*** ./node_modules/@babel/runtime-corejs2/core-js/json/stringify.js ***!
  \***********************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! core-js/library/fn/json/stringify */ "core-js/library/fn/json/stringify");

/***/ }),

/***/ "./node_modules/@babel/runtime-corejs2/core-js/object/create.js":
/*!**********************************************************************!*\
  !*** ./node_modules/@babel/runtime-corejs2/core-js/object/create.js ***!
  \**********************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! core-js/library/fn/object/create */ "core-js/library/fn/object/create");

/***/ }),

/***/ "./node_modules/@babel/runtime-corejs2/core-js/object/define-properties.js":
/*!*********************************************************************************!*\
  !*** ./node_modules/@babel/runtime-corejs2/core-js/object/define-properties.js ***!
  \*********************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! core-js/library/fn/object/define-properties */ "core-js/library/fn/object/define-properties");

/***/ }),

/***/ "./node_modules/@babel/runtime-corejs2/core-js/object/define-property.js":
/*!*******************************************************************************!*\
  !*** ./node_modules/@babel/runtime-corejs2/core-js/object/define-property.js ***!
  \*******************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! core-js/library/fn/object/define-property */ "core-js/library/fn/object/define-property");

/***/ }),

/***/ "./node_modules/@babel/runtime-corejs2/core-js/object/freeze.js":
/*!**********************************************************************!*\
  !*** ./node_modules/@babel/runtime-corejs2/core-js/object/freeze.js ***!
  \**********************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! core-js/library/fn/object/freeze */ "core-js/library/fn/object/freeze");

/***/ }),

/***/ "./node_modules/@babel/runtime-corejs2/core-js/object/get-prototype-of.js":
/*!********************************************************************************!*\
  !*** ./node_modules/@babel/runtime-corejs2/core-js/object/get-prototype-of.js ***!
  \********************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! core-js/library/fn/object/get-prototype-of */ "core-js/library/fn/object/get-prototype-of");

/***/ }),

/***/ "./node_modules/@babel/runtime-corejs2/core-js/object/set-prototype-of.js":
/*!********************************************************************************!*\
  !*** ./node_modules/@babel/runtime-corejs2/core-js/object/set-prototype-of.js ***!
  \********************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! core-js/library/fn/object/set-prototype-of */ "core-js/library/fn/object/set-prototype-of");

/***/ }),

/***/ "./node_modules/@babel/runtime-corejs2/core-js/promise.js":
/*!****************************************************************!*\
  !*** ./node_modules/@babel/runtime-corejs2/core-js/promise.js ***!
  \****************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! core-js/library/fn/promise */ "core-js/library/fn/promise");

/***/ }),

/***/ "./node_modules/@babel/runtime-corejs2/core-js/reflect/construct.js":
/*!**************************************************************************!*\
  !*** ./node_modules/@babel/runtime-corejs2/core-js/reflect/construct.js ***!
  \**************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! core-js/library/fn/reflect/construct */ "core-js/library/fn/reflect/construct");

/***/ }),

/***/ "./node_modules/@babel/runtime-corejs2/core-js/symbol.js":
/*!***************************************************************!*\
  !*** ./node_modules/@babel/runtime-corejs2/core-js/symbol.js ***!
  \***************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! core-js/library/fn/symbol */ "core-js/library/fn/symbol");

/***/ }),

/***/ "./node_modules/@babel/runtime-corejs2/core-js/symbol/iterator.js":
/*!************************************************************************!*\
  !*** ./node_modules/@babel/runtime-corejs2/core-js/symbol/iterator.js ***!
  \************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! core-js/library/fn/symbol/iterator */ "core-js/library/fn/symbol/iterator");

/***/ }),

/***/ "./node_modules/@babel/runtime-corejs2/helpers/assertThisInitialized.js":
/*!******************************************************************************!*\
  !*** ./node_modules/@babel/runtime-corejs2/helpers/assertThisInitialized.js ***!
  \******************************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

function _assertThisInitialized(self) {
  if (self === void 0) {
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  }

  return self;
}

module.exports = _assertThisInitialized;

/***/ }),

/***/ "./node_modules/@babel/runtime-corejs2/helpers/classCallCheck.js":
/*!***********************************************************************!*\
  !*** ./node_modules/@babel/runtime-corejs2/helpers/classCallCheck.js ***!
  \***********************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

function _classCallCheck(instance, Constructor) {
  if (!(instance instanceof Constructor)) {
    throw new TypeError("Cannot call a class as a function");
  }
}

module.exports = _classCallCheck;

/***/ }),

/***/ "./node_modules/@babel/runtime-corejs2/helpers/createClass.js":
/*!********************************************************************!*\
  !*** ./node_modules/@babel/runtime-corejs2/helpers/createClass.js ***!
  \********************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var _Object$defineProperty = __webpack_require__(/*! ../core-js/object/define-property */ "./node_modules/@babel/runtime-corejs2/core-js/object/define-property.js");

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

/***/ "./node_modules/@babel/runtime-corejs2/helpers/esm/assertThisInitialized.js":
/*!**********************************************************************************!*\
  !*** ./node_modules/@babel/runtime-corejs2/helpers/esm/assertThisInitialized.js ***!
  \**********************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return _assertThisInitialized; });
function _assertThisInitialized(self) {
  if (self === void 0) {
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  }

  return self;
}

/***/ }),

/***/ "./node_modules/@babel/runtime-corejs2/helpers/esm/asyncToGenerator.js":
/*!*****************************************************************************!*\
  !*** ./node_modules/@babel/runtime-corejs2/helpers/esm/asyncToGenerator.js ***!
  \*****************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return _asyncToGenerator; });
/* harmony import */ var _core_js_promise__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../core-js/promise */ "./node_modules/@babel/runtime-corejs2/core-js/promise.js");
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

/***/ "./node_modules/@babel/runtime-corejs2/helpers/esm/classCallCheck.js":
/*!***************************************************************************!*\
  !*** ./node_modules/@babel/runtime-corejs2/helpers/esm/classCallCheck.js ***!
  \***************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return _classCallCheck; });
function _classCallCheck(instance, Constructor) {
  if (!(instance instanceof Constructor)) {
    throw new TypeError("Cannot call a class as a function");
  }
}

/***/ }),

/***/ "./node_modules/@babel/runtime-corejs2/helpers/esm/createClass.js":
/*!************************************************************************!*\
  !*** ./node_modules/@babel/runtime-corejs2/helpers/esm/createClass.js ***!
  \************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return _createClass; });
/* harmony import */ var _core_js_object_define_property__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../core-js/object/define-property */ "./node_modules/@babel/runtime-corejs2/core-js/object/define-property.js");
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

/***/ "./node_modules/@babel/runtime-corejs2/helpers/esm/defineProperty.js":
/*!***************************************************************************!*\
  !*** ./node_modules/@babel/runtime-corejs2/helpers/esm/defineProperty.js ***!
  \***************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return _defineProperty; });
/* harmony import */ var _core_js_object_define_property__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../core-js/object/define-property */ "./node_modules/@babel/runtime-corejs2/core-js/object/define-property.js");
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

/***/ "./node_modules/@babel/runtime-corejs2/helpers/esm/getPrototypeOf.js":
/*!***************************************************************************!*\
  !*** ./node_modules/@babel/runtime-corejs2/helpers/esm/getPrototypeOf.js ***!
  \***************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return _getPrototypeOf; });
/* harmony import */ var _core_js_object_get_prototype_of__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../core-js/object/get-prototype-of */ "./node_modules/@babel/runtime-corejs2/core-js/object/get-prototype-of.js");
/* harmony import */ var _core_js_object_get_prototype_of__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_core_js_object_get_prototype_of__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _core_js_object_set_prototype_of__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../core-js/object/set-prototype-of */ "./node_modules/@babel/runtime-corejs2/core-js/object/set-prototype-of.js");
/* harmony import */ var _core_js_object_set_prototype_of__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_core_js_object_set_prototype_of__WEBPACK_IMPORTED_MODULE_1__);


function _getPrototypeOf(o) {
  _getPrototypeOf = _core_js_object_set_prototype_of__WEBPACK_IMPORTED_MODULE_1___default.a ? _core_js_object_get_prototype_of__WEBPACK_IMPORTED_MODULE_0___default.a : function _getPrototypeOf(o) {
    return o.__proto__ || _core_js_object_get_prototype_of__WEBPACK_IMPORTED_MODULE_0___default()(o);
  };
  return _getPrototypeOf(o);
}

/***/ }),

/***/ "./node_modules/@babel/runtime-corejs2/helpers/esm/inherits.js":
/*!*********************************************************************!*\
  !*** ./node_modules/@babel/runtime-corejs2/helpers/esm/inherits.js ***!
  \*********************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return _inherits; });
/* harmony import */ var _core_js_object_create__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../core-js/object/create */ "./node_modules/@babel/runtime-corejs2/core-js/object/create.js");
/* harmony import */ var _core_js_object_create__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_core_js_object_create__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _setPrototypeOf__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./setPrototypeOf */ "./node_modules/@babel/runtime-corejs2/helpers/esm/setPrototypeOf.js");


function _inherits(subClass, superClass) {
  if (typeof superClass !== "function" && superClass !== null) {
    throw new TypeError("Super expression must either be null or a function");
  }

  subClass.prototype = _core_js_object_create__WEBPACK_IMPORTED_MODULE_0___default()(superClass && superClass.prototype, {
    constructor: {
      value: subClass,
      writable: true,
      configurable: true
    }
  });
  if (superClass) Object(_setPrototypeOf__WEBPACK_IMPORTED_MODULE_1__["default"])(subClass, superClass);
}

/***/ }),

/***/ "./node_modules/@babel/runtime-corejs2/helpers/esm/possibleConstructorReturn.js":
/*!**************************************************************************************!*\
  !*** ./node_modules/@babel/runtime-corejs2/helpers/esm/possibleConstructorReturn.js ***!
  \**************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return _possibleConstructorReturn; });
/* harmony import */ var _helpers_esm_typeof__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../helpers/esm/typeof */ "./node_modules/@babel/runtime-corejs2/helpers/esm/typeof.js");
/* harmony import */ var _assertThisInitialized__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./assertThisInitialized */ "./node_modules/@babel/runtime-corejs2/helpers/esm/assertThisInitialized.js");


function _possibleConstructorReturn(self, call) {
  if (call && (Object(_helpers_esm_typeof__WEBPACK_IMPORTED_MODULE_0__["default"])(call) === "object" || typeof call === "function")) {
    return call;
  }

  return Object(_assertThisInitialized__WEBPACK_IMPORTED_MODULE_1__["default"])(self);
}

/***/ }),

/***/ "./node_modules/@babel/runtime-corejs2/helpers/esm/setPrototypeOf.js":
/*!***************************************************************************!*\
  !*** ./node_modules/@babel/runtime-corejs2/helpers/esm/setPrototypeOf.js ***!
  \***************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return _setPrototypeOf; });
/* harmony import */ var _core_js_object_set_prototype_of__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../core-js/object/set-prototype-of */ "./node_modules/@babel/runtime-corejs2/core-js/object/set-prototype-of.js");
/* harmony import */ var _core_js_object_set_prototype_of__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_core_js_object_set_prototype_of__WEBPACK_IMPORTED_MODULE_0__);

function _setPrototypeOf(o, p) {
  _setPrototypeOf = _core_js_object_set_prototype_of__WEBPACK_IMPORTED_MODULE_0___default.a || function _setPrototypeOf(o, p) {
    o.__proto__ = p;
    return o;
  };

  return _setPrototypeOf(o, p);
}

/***/ }),

/***/ "./node_modules/@babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral.js":
/*!**********************************************************************************!*\
  !*** ./node_modules/@babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral.js ***!
  \**********************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return _taggedTemplateLiteral; });
/* harmony import */ var _core_js_object_define_properties__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../core-js/object/define-properties */ "./node_modules/@babel/runtime-corejs2/core-js/object/define-properties.js");
/* harmony import */ var _core_js_object_define_properties__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_core_js_object_define_properties__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _core_js_object_freeze__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../core-js/object/freeze */ "./node_modules/@babel/runtime-corejs2/core-js/object/freeze.js");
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

/***/ "./node_modules/@babel/runtime-corejs2/helpers/esm/typeof.js":
/*!*******************************************************************!*\
  !*** ./node_modules/@babel/runtime-corejs2/helpers/esm/typeof.js ***!
  \*******************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return _typeof; });
/* harmony import */ var _core_js_symbol_iterator__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../core-js/symbol/iterator */ "./node_modules/@babel/runtime-corejs2/core-js/symbol/iterator.js");
/* harmony import */ var _core_js_symbol_iterator__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_core_js_symbol_iterator__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _core_js_symbol__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../core-js/symbol */ "./node_modules/@babel/runtime-corejs2/core-js/symbol.js");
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

/***/ "./node_modules/@babel/runtime-corejs2/helpers/getPrototypeOf.js":
/*!***********************************************************************!*\
  !*** ./node_modules/@babel/runtime-corejs2/helpers/getPrototypeOf.js ***!
  \***********************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var _Object$getPrototypeOf = __webpack_require__(/*! ../core-js/object/get-prototype-of */ "./node_modules/@babel/runtime-corejs2/core-js/object/get-prototype-of.js");

var _Object$setPrototypeOf = __webpack_require__(/*! ../core-js/object/set-prototype-of */ "./node_modules/@babel/runtime-corejs2/core-js/object/set-prototype-of.js");

function _getPrototypeOf(o) {
  module.exports = _getPrototypeOf = _Object$setPrototypeOf ? _Object$getPrototypeOf : function _getPrototypeOf(o) {
    return o.__proto__ || _Object$getPrototypeOf(o);
  };
  return _getPrototypeOf(o);
}

module.exports = _getPrototypeOf;

/***/ }),

/***/ "./node_modules/@babel/runtime-corejs2/helpers/inherits.js":
/*!*****************************************************************!*\
  !*** ./node_modules/@babel/runtime-corejs2/helpers/inherits.js ***!
  \*****************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var _Object$create = __webpack_require__(/*! ../core-js/object/create */ "./node_modules/@babel/runtime-corejs2/core-js/object/create.js");

var setPrototypeOf = __webpack_require__(/*! ./setPrototypeOf */ "./node_modules/@babel/runtime-corejs2/helpers/setPrototypeOf.js");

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

/***/ "./node_modules/@babel/runtime-corejs2/helpers/interopRequireDefault.js":
/*!******************************************************************************!*\
  !*** ./node_modules/@babel/runtime-corejs2/helpers/interopRequireDefault.js ***!
  \******************************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

function _interopRequireDefault(obj) {
  return obj && obj.__esModule ? obj : {
    default: obj
  };
}

module.exports = _interopRequireDefault;

/***/ }),

/***/ "./node_modules/@babel/runtime-corejs2/helpers/possibleConstructorReturn.js":
/*!**********************************************************************************!*\
  !*** ./node_modules/@babel/runtime-corejs2/helpers/possibleConstructorReturn.js ***!
  \**********************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var _typeof = __webpack_require__(/*! ../helpers/typeof */ "./node_modules/@babel/runtime-corejs2/helpers/typeof.js");

var assertThisInitialized = __webpack_require__(/*! ./assertThisInitialized */ "./node_modules/@babel/runtime-corejs2/helpers/assertThisInitialized.js");

function _possibleConstructorReturn(self, call) {
  if (call && (_typeof(call) === "object" || typeof call === "function")) {
    return call;
  }

  return assertThisInitialized(self);
}

module.exports = _possibleConstructorReturn;

/***/ }),

/***/ "./node_modules/@babel/runtime-corejs2/helpers/setPrototypeOf.js":
/*!***********************************************************************!*\
  !*** ./node_modules/@babel/runtime-corejs2/helpers/setPrototypeOf.js ***!
  \***********************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var _Object$setPrototypeOf = __webpack_require__(/*! ../core-js/object/set-prototype-of */ "./node_modules/@babel/runtime-corejs2/core-js/object/set-prototype-of.js");

function _setPrototypeOf(o, p) {
  module.exports = _setPrototypeOf = _Object$setPrototypeOf || function _setPrototypeOf(o, p) {
    o.__proto__ = p;
    return o;
  };

  return _setPrototypeOf(o, p);
}

module.exports = _setPrototypeOf;

/***/ }),

/***/ "./node_modules/@babel/runtime-corejs2/helpers/typeof.js":
/*!***************************************************************!*\
  !*** ./node_modules/@babel/runtime-corejs2/helpers/typeof.js ***!
  \***************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var _Symbol$iterator = __webpack_require__(/*! ../core-js/symbol/iterator */ "./node_modules/@babel/runtime-corejs2/core-js/symbol/iterator.js");

var _Symbol = __webpack_require__(/*! ../core-js/symbol */ "./node_modules/@babel/runtime-corejs2/core-js/symbol.js");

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

/***/ "./node_modules/next/dist/client/link.js":
/*!***********************************************!*\
  !*** ./node_modules/next/dist/client/link.js ***!
  \***********************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";

/* global __NEXT_DATA__ */

var _interopRequireDefault = __webpack_require__(/*! @babel/runtime-corejs2/helpers/interopRequireDefault */ "./node_modules/@babel/runtime-corejs2/helpers/interopRequireDefault.js");

var _stringify = _interopRequireDefault(__webpack_require__(/*! @babel/runtime-corejs2/core-js/json/stringify */ "./node_modules/@babel/runtime-corejs2/core-js/json/stringify.js"));

var _classCallCheck2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime-corejs2/helpers/classCallCheck */ "./node_modules/@babel/runtime-corejs2/helpers/classCallCheck.js"));

var _createClass2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime-corejs2/helpers/createClass */ "./node_modules/@babel/runtime-corejs2/helpers/createClass.js"));

var _possibleConstructorReturn2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime-corejs2/helpers/possibleConstructorReturn */ "./node_modules/@babel/runtime-corejs2/helpers/possibleConstructorReturn.js"));

var _getPrototypeOf2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime-corejs2/helpers/getPrototypeOf */ "./node_modules/@babel/runtime-corejs2/helpers/getPrototypeOf.js"));

var _inherits2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime-corejs2/helpers/inherits */ "./node_modules/@babel/runtime-corejs2/helpers/inherits.js"));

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

var url_1 = __webpack_require__(/*! url */ "url");

var react_1 = __importStar(__webpack_require__(/*! react */ "react"));

var prop_types_1 = __importDefault(__webpack_require__(/*! prop-types */ "prop-types"));

var router_1 = __importStar(__webpack_require__(/*! next/router */ "next/router"));

var utils_1 = __webpack_require__(/*! next-server/dist/lib/utils */ "next-server/dist/lib/utils");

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

if (true) {
  var warn = utils_1.execOnce(console.error); // This module gets removed by webpack.IgnorePlugin

  var exact = __webpack_require__(/*! prop-types-exact */ "prop-types-exact");

  Link.propTypes = exact({
    href: prop_types_1.default.oneOfType([prop_types_1.default.string, prop_types_1.default.object]).isRequired,
    as: prop_types_1.default.oneOfType([prop_types_1.default.string, prop_types_1.default.object]),
    prefetch: prop_types_1.default.bool,
    replace: prop_types_1.default.bool,
    shallow: prop_types_1.default.bool,
    passHref: prop_types_1.default.bool,
    scroll: prop_types_1.default.bool,
    children: prop_types_1.default.oneOfType([prop_types_1.default.element, function (props, propName) {
      var value = props[propName];

      if (typeof value === 'string') {
        warn("Warning: You're using a string directly inside <Link>. This usage has been deprecated. Please add an <a> tag as child of <Link>");
      }

      return null;
    }]).isRequired
  });
}

exports.default = Link;

/***/ }),

/***/ "./node_modules/next/link.js":
/*!***********************************!*\
  !*** ./node_modules/next/link.js ***!
  \***********************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! ./dist/client/link */ "./node_modules/next/dist/client/link.js")


/***/ }),

/***/ "./node_modules/string-hash/index.js":
/*!*******************************************!*\
  !*** ./node_modules/string-hash/index.js ***!
  \*******************************************/
/*! no static exports found */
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

/***/ "./node_modules/styled-jsx/dist/lib/stylesheet.js":
/*!********************************************************!*\
  !*** ./node_modules/styled-jsx/dist/lib/stylesheet.js ***!
  \********************************************************/
/*! no static exports found */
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
var isProd = process.env && "development" === 'production';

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

/***/ "./node_modules/styled-jsx/dist/style.js":
/*!***********************************************!*\
  !*** ./node_modules/styled-jsx/dist/style.js ***!
  \***********************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.flush = flush;
exports.default = void 0;

var _react = __webpack_require__(/*! react */ "react");

var _stylesheetRegistry = _interopRequireDefault(__webpack_require__(/*! ./stylesheet-registry */ "./node_modules/styled-jsx/dist/stylesheet-registry.js"));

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

/***/ "./node_modules/styled-jsx/dist/stylesheet-registry.js":
/*!*************************************************************!*\
  !*** ./node_modules/styled-jsx/dist/stylesheet-registry.js ***!
  \*************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;

var _stringHash = _interopRequireDefault(__webpack_require__(/*! string-hash */ "./node_modules/string-hash/index.js"));

var _stylesheet = _interopRequireDefault(__webpack_require__(/*! ./lib/stylesheet */ "./node_modules/styled-jsx/dist/lib/stylesheet.js"));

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

/***/ "./node_modules/styled-jsx/style.js":
/*!******************************************!*\
  !*** ./node_modules/styled-jsx/style.js ***!
  \******************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! ./dist/style */ "./node_modules/styled-jsx/dist/style.js")


/***/ }),

/***/ "./pages/index.js":
/*!************************!*\
  !*** ./pages/index.js ***!
  \************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_corejs2_core_js_promise__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/core-js/promise */ "./node_modules/@babel/runtime-corejs2/core-js/promise.js");
/* harmony import */ var _babel_runtime_corejs2_core_js_promise__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_promise__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _babel_runtime_corejs2_core_js_object_set_prototype_of__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime-corejs2/core-js/object/set-prototype-of */ "./node_modules/@babel/runtime-corejs2/core-js/object/set-prototype-of.js");
/* harmony import */ var _babel_runtime_corejs2_core_js_object_set_prototype_of__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_object_set_prototype_of__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_typeof__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/typeof */ "./node_modules/@babel/runtime-corejs2/helpers/esm/typeof.js");
/* harmony import */ var _babel_runtime_corejs2_core_js_object_get_prototype_of__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime-corejs2/core-js/object/get-prototype-of */ "./node_modules/@babel/runtime-corejs2/core-js/object/get-prototype-of.js");
/* harmony import */ var _babel_runtime_corejs2_core_js_object_get_prototype_of__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_object_get_prototype_of__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _babel_runtime_corejs2_core_js_object_create__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babel/runtime-corejs2/core-js/object/create */ "./node_modules/@babel/runtime-corejs2/core-js/object/create.js");
/* harmony import */ var _babel_runtime_corejs2_core_js_object_create__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_object_create__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _babel_runtime_corejs2_core_js_symbol__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babel/runtime-corejs2/core-js/symbol */ "./node_modules/@babel/runtime-corejs2/core-js/symbol.js");
/* harmony import */ var _babel_runtime_corejs2_core_js_symbol__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_symbol__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _babel_runtime_corejs2_core_js_object_define_property__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @babel/runtime-corejs2/core-js/object/define-property */ "./node_modules/@babel/runtime-corejs2/core-js/object/define-property.js");
/* harmony import */ var _babel_runtime_corejs2_core_js_object_define_property__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_object_define_property__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @babel/runtime-corejs2/core-js/reflect/construct */ "./node_modules/@babel/runtime-corejs2/core-js/reflect/construct.js");
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_asyncToGenerator__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/asyncToGenerator */ "./node_modules/@babel/runtime-corejs2/helpers/esm/asyncToGenerator.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/classCallCheck */ "./node_modules/@babel/runtime-corejs2/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/createClass */ "./node_modules/@babel/runtime-corejs2/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/possibleConstructorReturn */ "./node_modules/@babel/runtime-corejs2/helpers/esm/possibleConstructorReturn.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/getPrototypeOf */ "./node_modules/@babel/runtime-corejs2/helpers/esm/getPrototypeOf.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/inherits */ "./node_modules/@babel/runtime-corejs2/helpers/esm/inherits.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_14___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_14__);
/* harmony import */ var prismic_javascript__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! prismic-javascript */ "prismic-javascript");
/* harmony import */ var prismic_javascript__WEBPACK_IMPORTED_MODULE_15___default = /*#__PURE__*/__webpack_require__.n(prismic_javascript__WEBPACK_IMPORTED_MODULE_15__);
/* harmony import */ var next_dynamic__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! next/dynamic */ "next/dynamic");
/* harmony import */ var next_dynamic__WEBPACK_IMPORTED_MODULE_16___default = /*#__PURE__*/__webpack_require__.n(next_dynamic__WEBPACK_IMPORTED_MODULE_16__);
/* harmony import */ var _static_Preloader_LRO_preloader_desktop_json__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../static/Preloader/LRO-preloader-desktop.json */ "./static/Preloader/LRO-preloader-desktop.json");
var _static_Preloader_LRO_preloader_desktop_json__WEBPACK_IMPORTED_MODULE_17___namespace = /*#__PURE__*/__webpack_require__.t(/*! ../static/Preloader/LRO-preloader-desktop.json */ "./static/Preloader/LRO-preloader-desktop.json", 1);
/* harmony import */ var _static_Preloader_LRO_preloader_mobile_json__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../static/Preloader/LRO-preloader-mobile.json */ "./static/Preloader/LRO-preloader-mobile.json");
var _static_Preloader_LRO_preloader_mobile_json__WEBPACK_IMPORTED_MODULE_18___namespace = /*#__PURE__*/__webpack_require__.t(/*! ../static/Preloader/LRO-preloader-mobile.json */ "./static/Preloader/LRO-preloader-mobile.json", 1);
/* harmony import */ var _components_Layout__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../components/Layout */ "./components/Layout/index.js");
/* harmony import */ var _components_HomePage_Sections_HeroSection__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../components/HomePage/Sections/HeroSection */ "./components/HomePage/Sections/HeroSection.js");
/* harmony import */ var _components_HomePage_Sections_Section2__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../components/HomePage/Sections/Section2 */ "./components/HomePage/Sections/Section2.js");
/* harmony import */ var _components_BottomTextSlider_Slider__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../components/BottomTextSlider/Slider */ "./components/BottomTextSlider/Slider.js");
/* harmony import */ var _components_HomePage_Sections_Section4__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../components/HomePage/Sections/Section4 */ "./components/HomePage/Sections/Section4.js");
/* harmony import */ var _components_TextSlider_Slider__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ../components/TextSlider/Slider */ "./components/TextSlider/Slider.js");
/* harmony import */ var _components_HomePage_Sections_Section6__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ../components/HomePage/Sections/Section6 */ "./components/HomePage/Sections/Section6.js");
/* harmony import */ var _components_HomePage_Sections_Section6bis__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ../components/HomePage/Sections/Section6bis */ "./components/HomePage/Sections/Section6bis.js");
/* harmony import */ var _components_HomePage_Sections_Section7__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ../components/HomePage/Sections/Section7 */ "./components/HomePage/Sections/Section7.js");
/* harmony import */ var _components_HomePage_Mobile_Section1__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! ../components/HomePage/Mobile/Section1 */ "./components/HomePage/Mobile/Section1.js");
/* harmony import */ var _components_HomePage_Mobile_Section4__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! ../components/HomePage/Mobile/Section4 */ "./components/HomePage/Mobile/Section4.js");
/* harmony import */ var _components_HomePage_Mobile_Section6__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! ../components/HomePage/Mobile/Section6 */ "./components/HomePage/Mobile/Section6.js");
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! react-redux */ "react-redux");
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_31___default = /*#__PURE__*/__webpack_require__.n(react_redux__WEBPACK_IMPORTED_MODULE_31__);
/* harmony import */ var _store_actions_homeanimation__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! ../store/actions/homeanimation */ "./store/actions/homeanimation.js");















function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = _babel_runtime_corejs2_core_js_object_define_property__WEBPACK_IMPORTED_MODULE_6___default.a || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof _babel_runtime_corejs2_core_js_symbol__WEBPACK_IMPORTED_MODULE_5___default.a ? _babel_runtime_corejs2_core_js_symbol__WEBPACK_IMPORTED_MODULE_5___default.a : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return _babel_runtime_corejs2_core_js_object_define_property__WEBPACK_IMPORTED_MODULE_6___default()(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = _babel_runtime_corejs2_core_js_object_create__WEBPACK_IMPORTED_MODULE_4___default()(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = _babel_runtime_corejs2_core_js_object_get_prototype_of__WEBPACK_IMPORTED_MODULE_3___default.a, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = _babel_runtime_corejs2_core_js_object_create__WEBPACK_IMPORTED_MODULE_4___default()(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == Object(_babel_runtime_corejs2_helpers_esm_typeof__WEBPACK_IMPORTED_MODULE_2__["default"])(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator.return && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(Object(_babel_runtime_corejs2_helpers_esm_typeof__WEBPACK_IMPORTED_MODULE_2__["default"])(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return _babel_runtime_corejs2_core_js_object_set_prototype_of__WEBPACK_IMPORTED_MODULE_1___default.a ? _babel_runtime_corejs2_core_js_object_set_prototype_of__WEBPACK_IMPORTED_MODULE_1___default()(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = _babel_runtime_corejs2_core_js_object_create__WEBPACK_IMPORTED_MODULE_4___default()(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = _babel_runtime_corejs2_core_js_promise__WEBPACK_IMPORTED_MODULE_0___default.a); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, catch: function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function _callSuper(t, o, e) { return o = Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_12__["default"])(o), Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_11__["default"])(t, _isNativeReflectConstruct() ? _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_7___default()(o, e || [], Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_12__["default"])(t).constructor) : o.apply(t, e)); }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_7___default()(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
__webpack_require__(/*! intersection-observer */ "intersection-observer");


// import Lottie from 'lottie-react-web'
var Lottie = next_dynamic__WEBPACK_IMPORTED_MODULE_16___default()(function () {
  return Promise.resolve(/*! import() */).then(__webpack_require__.t.bind(null, /*! lottie-react-web */ "lottie-react-web", 7));
}, {
  ssr: false,
  loadableGenerated: {
    webpack: function webpack() {
      return [/*require.resolve*/(/*! lottie-react-web */ "lottie-react-web")];
    },
    modules: ["lottie-react-web"]
  }
});
















function mapStateToProps(state) {
  return {
    count: state.homeAnime.count
  };
}
var Index = /*#__PURE__*/function (_React$Component) {
  function Index(props) {
    var _this;
    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_9__["default"])(this, Index);
    _this = _callSuper(this, Index, [props]);
    _this.state = {
      displayMobile: false,
      goAnime: false,
      animationPause: true
    };
    return _this;
  }
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_13__["default"])(Index, _React$Component);
  return Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_10__["default"])(Index, [{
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
          _this2.props.dispatch(Object(_store_actions_homeanimation__WEBPACK_IMPORTED_MODULE_32__["homeAnimationCount"])(1));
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
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_14___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("div", {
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
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(Lottie, {
        isPaused: this.state.animationPause,
        heigh: "auto",
        options: {
          animationData: this.state.displayMobile ? _static_Preloader_LRO_preloader_mobile_json__WEBPACK_IMPORTED_MODULE_18__ : _static_Preloader_LRO_preloader_desktop_json__WEBPACK_IMPORTED_MODULE_17__,
          loop: false,
          autoplay: false
        }
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_components_Layout__WEBPACK_IMPORTED_MODULE_19__["default"], {
        home: true,
        title: MetaTitle,
        description: MetaDescription,
        ogTitle: SocialCardData.og_title && SocialCardData.og_title[0].text,
        ogDescription: SocialCardData.og_description && SocialCardData.og_description[0].text,
        ogImage: SocialCardData.og_image,
        ogUrl: SocialCardData.og_url && SocialCardData.og_url[0].text
      }, displayMobile ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_components_HomePage_Mobile_Section1__WEBPACK_IMPORTED_MODULE_28__["default"], {
        HeroSectionData: HeroSectionData
      }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_components_HomePage_Sections_HeroSection__WEBPACK_IMPORTED_MODULE_20__["default"], {
        HeroSectionData: HeroSectionData
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_components_HomePage_Sections_Section2__WEBPACK_IMPORTED_MODULE_21__["default"], {
        data: Section2Data
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_components_BottomTextSlider_Slider__WEBPACK_IMPORTED_MODULE_22__["default"], {
        data: Section3Data
      }), displayMobile ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_components_HomePage_Mobile_Section4__WEBPACK_IMPORTED_MODULE_29__["default"], {
        Section4Data: Section4Data
      }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_components_HomePage_Sections_Section4__WEBPACK_IMPORTED_MODULE_23__["default"], {
        Section4Data: Section4Data
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_components_TextSlider_Slider__WEBPACK_IMPORTED_MODULE_24__["default"], {
        data: Section5Data
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_components_HomePage_Sections_Section6bis__WEBPACK_IMPORTED_MODULE_26__["default"], null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_components_HomePage_Sections_Section7__WEBPACK_IMPORTED_MODULE_27__["default"], {
        data: Section7Data
      })));
    }
  }], [{
    key: "getInitialProps",
    value: function () {
      var _getInitialProps = Object(_babel_runtime_corejs2_helpers_esm_asyncToGenerator__WEBPACK_IMPORTED_MODULE_8__["default"])(/*#__PURE__*/_regeneratorRuntime().mark(function _callee(_ref) {
        var req, res, query, apiEndpoint, API, response, HeroSectionData, Section2Data, Section3Data, Section4Data, Section5Data, Section6Data, Section7Data, MetaTitle, MetaDescription, SocialCardData;
        return _regeneratorRuntime().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              req = _ref.req, res = _ref.res, query = _ref.query;
              apiEndpoint = "https://la-rochelle-optique.prismic.io/api/v2";
              _context.next = 4;
              return prismic_javascript__WEBPACK_IMPORTED_MODULE_15___default.a.api(apiEndpoint);
            case 4:
              API = _context.sent;
              _context.next = 7;
              return API.query(prismic_javascript__WEBPACK_IMPORTED_MODULE_15___default.a.Predicates.at("document.type", "home_page"));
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
}(react__WEBPACK_IMPORTED_MODULE_14___default.a.Component);
/* harmony default export */ __webpack_exports__["default"] = (Object(react_redux__WEBPACK_IMPORTED_MODULE_31__["connect"])(mapStateToProps)(Index));

/***/ }),

/***/ "./static/Preloader/LRO-preloader-desktop.json":
/*!*****************************************************!*\
  !*** ./static/Preloader/LRO-preloader-desktop.json ***!
  \*****************************************************/
/*! exports provided: v, fr, ip, op, w, h, nm, ddd, assets, fonts, layers, markers, chars, default */
/***/ (function(module) {

module.exports = {"v":"5.5.7","fr":60,"ip":0,"op":430,"w":1920,"h":1080,"nm":"Composition 1","ddd":0,"assets":[],"fonts":{"list":[{"fName":"GTSectraDisplay-Super","fFamily":"GT Sectra Display","fStyle":"Super","ascent":70.9991455078125}]},"layers":[{"ddd":0,"ind":1,"ty":4,"nm":"Calque 8/LRO_logo Silhouettes","td":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[960.32,191.42,0],"ix":2},"a":{"a":0,"k":[180.32,199.92,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[-0.136,0.081],[-3.953,1.675],[-4.444,1.292],[-4.757,0.939],[-4.716,0.654],[-4.499,0.422],[-3.926,0.245],[3.355,0.014],[3.408,-0.272],[3.244,-0.436],[2.644,-0.408],[0.409,0],[0.218,0.109],[-0.218,0.327],[-0.736,0.326],[-1.036,0.34],[-1.2,0.326],[-1.105,0.273],[-0.873,0.176],[-0.382,0.081],[-3.163,0.327],[-3.559,0.163],[-3.762,-0.041],[-3.504,-0.327],[-3.013,-0.654],[-2.072,-1.062],[0,0],[0.247,-0.299],[0.273,0.19],[0.49,0.286],[0.477,0.218],[0.56,0.19],[0.79,0.218],[3.341,0.463],[3.722,0.164],[3.926,-0.109],[3.804,-0.395],[3.517,-0.708],[2.863,-0.98],[-2.25,0.301],[-2.372,0.218],[-2.399,0.122],[-2.29,-0.055],[-2.126,-0.258],[-1.799,-0.517],[0,0],[0,0],[0.055,0.014],[0.054,0.028],[0,0],[4.567,-0.381],[4.867,-0.639],[4.99,-0.925],[4.663,-1.294],[4.144,-1.727],[3.218,-2.205],[0.15,0.014],[0.082,0.137],[-0.013,0.149]],"o":[[3.108,-2.151],[3.953,-1.674],[4.444,-1.294],[4.758,-0.939],[4.717,-0.654],[4.498,-0.422],[-2.863,-0.49],[-3.352,-0.014],[-3.408,0.272],[-3.244,0.435],[-0.628,0.137],[-0.381,0],[-0.218,-0.108],[0.163,-0.272],[0.736,-0.327],[1.036,-0.34],[1.2,-0.327],[1.104,-0.272],[0.872,-0.177],[2.263,-0.409],[3.162,-0.326],[3.558,-0.163],[3.762,0.041],[3.503,0.326],[3.012,0.654],[0,0],[0.3,0.218],[-0.244,0.245],[-0.682,-0.436],[-0.491,-0.286],[-0.477,-0.218],[-0.558,-0.191],[-2.646,-0.735],[-3.339,-0.462],[-3.721,-0.163],[-3.926,0.108],[-3.804,0.395],[-3.517,0.708],[2.018,-0.3],[2.249,-0.299],[2.372,-0.217],[2.399,-0.122],[2.29,0.054],[2.127,0.259],[0,0],[0,0],[-0.055,-0.027],[-0.054,-0.014],[0,0],[-3.845,0.218],[-4.567,0.381],[-4.866,0.64],[-4.989,0.926],[-4.662,1.293],[-4.144,1.729],[-0.136,0.082],[-0.15,-0.014],[-0.109,-0.136],[0.014,-0.15]],"v":[[-56.256,11.55],[-45.664,5.812],[-33.068,1.362],[-19.266,-1.987],[-5.055,-4.376],[8.768,-5.989],[21.406,-6.99],[12.079,-7.745],[1.938,-7.357],[-8.04,-6.295],[-16.873,-5.03],[-18.428,-4.825],[-19.327,-4.989],[-19.327,-5.642],[-17.978,-6.54],[-15.319,-7.541],[-11.965,-8.541],[-8.51,-9.44],[-5.545,-10.113],[-3.664,-10.501],[4.474,-11.604],[14.555,-12.339],[25.535,-12.523],[36.434,-11.971],[46.208,-10.501],[53.835,-7.929],[56.166,-6.459],[56.246,-5.683],[55.47,-5.601],[53.712,-6.683],[52.26,-7.439],[50.705,-8.051],[48.682,-8.664],[39.704,-10.461],[29.113,-11.4],[17.643,-11.481],[6.048,-10.726],[-4.932,-9.072],[-14.502,-6.54],[-8.101,-7.439],[-1.17,-8.215],[5.987,-8.725],[13.021,-8.827],[19.646,-8.358],[25.535,-7.194],[25.003,-6.459],[25.167,-6.132],[25.003,-6.193],[24.84,-6.255],[24.717,-6.091],[12.102,-5.193],[-2.049,-3.662],[-16.833,-1.314],[-31.31,2.015],[-44.519,6.547],[-55.561,12.448],[-55.99,12.55],[-56.338,12.325],[-56.481,11.897]],"c":true},"ix":2},"nm":"Tracé 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0.995999983245,0.709999952129,0.136999990426,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[180.355,199.911],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Groupe 1","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":0,"op":430,"st":0,"bm":0},{"ddd":0,"ind":2,"ty":4,"nm":"Calque de forme 3","tt":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[960,540,0],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[-30.625,6.25],[0,0],[18.75,-3.875],[-22.625,-16.125]],"o":[[0,0],[30.625,-6.25],[0,0],[-18.75,3.875],[22.625,16.125]],"v":[[-56.75,-335.625],[-20.375,-349.375],[26,-354.875],[-17.75,-354.625],[56.75,-354.25]],"c":false},"ix":2},"nm":"Tracé 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"st","c":{"a":0,"k":[0.996078431373,0.709803921569,0.137254901961,1],"ix":3},"o":{"a":0,"k":100,"ix":4},"w":{"a":0,"k":4,"ix":5},"lc":1,"lj":1,"ml":4,"bm":0,"nm":"Contour 1","mn":"ADBE Vector Graphic - Stroke","hd":false},{"ty":"tr","p":{"a":0,"k":[0,0],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Forme 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false},{"ty":"tm","s":{"a":1,"k":[{"i":{"x":[0],"y":[1]},"o":{"x":[0.64],"y":[0]},"t":100,"s":[100]},{"t":168,"s":[0]}],"ix":1},"e":{"a":0,"k":100,"ix":2},"o":{"a":0,"k":0,"ix":3},"m":1,"ix":2,"nm":"Raccorder les tracés 1","mn":"ADBE Vector Filter - Trim","hd":false}],"ip":0,"op":430,"st":0,"bm":0},{"ddd":0,"ind":3,"ty":4,"nm":"Optique/LRO_logo Silhouettes","td":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.03,"y":0},"t":92,"s":[960.983,116.105,0],"to":[0,6.333,0],"ti":[0,-6.333,0]},{"t":140,"s":[960.983,154.105,0]}],"ix":2},"a":{"a":0,"k":[180.983,122.105,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[101.988,11.68],[101.988,4.648],[89.638,4.648],[89.638,0.161],[100.693,0.161],[100.693,-6.777],[89.638,-6.777],[89.638,-10.848],[101.572,-10.848],[101.572,-17.693],[80.803,-17.693],[80.803,11.68]],"c":true},"ix":2},"nm":"Tracé 1","mn":"ADBE Vector Shape - Group","hd":false},{"ind":1,"ty":"sh","ix":2,"ks":{"a":0,"k":{"i":[[0,0],[0.74,-0.647],[1.017,0],[0.741,0.648],[0,1.619],[0,0],[0,0],[0,0],[-2.081,-2.081],[-4.626,0],[-2.082,2.081],[0,4.393],[0,0],[0,0]],"o":[[0,1.619],[-0.74,0.648],[-1.017,0],[-0.74,-0.647],[0,0],[0,0],[0,0],[0,4.393],[2.082,2.081],[4.625,0],[2.081,-2.081],[0,0],[0,0],[0,0]],"v":[[63.507,0.346],[62.442,3.492],[59.436,4.417],[56.429,3.492],[55.365,0.346],[55.365,-17.693],[46.53,-17.693],[46.53,-0.023],[49.63,9.043],[59.436,12.142],[69.242,9.043],[72.342,-0.023],[72.342,-17.693],[63.507,-17.693]],"c":true},"ix":2},"nm":"Tracé 2","mn":"ADBE Vector Shape - Group","hd":false},{"ind":2,"ty":"sh","ix":3,"ks":{"a":0,"k":{"i":[[0,-4.395],[4.163,0],[0,4.394],[-4.163,0]],"o":[[0,4.394],[-4.163,0],[0,-4.395],[4.163,0]],"v":[[30.564,-3.122],[24.597,4.741],[18.631,-3.122],[24.597,-10.939]],"c":true},"ix":2},"nm":"Tracé 3","mn":"ADBE Vector Shape - Group","hd":false},{"ind":3,"ty":"sh","ix":4,"ks":{"a":0,"k":{"i":[[0,9.39],[9.251,0],[0,-9.391],[-9.251,0],[0,0],[-1.851,-1.158],[0,0],[0.463,1.388]],"o":[[0,-9.391],[-9.251,0],[0,9.39],[0.462,0],[0.695,2.774],[0,0],[-1.155,-0.694],[0,0]],"v":[[39.585,-3.031],[24.597,-18.156],[9.61,-3.031],[24.597,12.142],[25.522,12.095],[29.547,18.156],[36.947,13.53],[33.71,9.598]],"c":true},"ix":2},"nm":"Tracé 4","mn":"ADBE Vector Shape - Group","hd":false},{"ind":4,"ty":"sh","ix":5,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0]],"v":[[2.507,-17.693],[-6.327,-17.693],[-6.327,11.68],[2.507,11.68]],"c":true},"ix":2},"nm":"Tracé 5","mn":"ADBE Vector Shape - Group","hd":false},{"ind":5,"ty":"sh","ix":6,"ks":{"a":0,"k":{"i":[[0,0]],"o":[[0,0]],"v":[[2.507,11.68]],"c":false},"ix":2},"nm":"Tracé 6","mn":"ADBE Vector Shape - Group","hd":false},{"ind":6,"ty":"sh","ix":7,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[-12.586,-10.848],[-12.586,-17.693],[-36.407,-17.693],[-36.407,-10.848],[-28.914,-10.848],[-28.914,11.68],[-20.079,11.68],[-20.079,-10.848]],"c":true},"ix":2},"nm":"Tracé 7","mn":"ADBE Vector Shape - Group","hd":false},{"ind":7,"ty":"sh","ix":8,"ks":{"a":0,"k":{"i":[[0,-1.387],[0.925,-0.695],[1.573,0],[0,0],[0,0],[0,0],[-0.694,-0.508]],"o":[[0,1.249],[-0.647,0.508],[0,0],[0,0],[0,0],[1.758,0],[0.925,0.694]],"v":[[-49.757,-7.518],[-51.099,-4.603],[-54.244,-3.956],[-56.048,-3.956],[-56.048,-11.079],[-54.244,-11.079],[-51.099,-10.432]],"c":true},"ix":2},"nm":"Tracé 8","mn":"ADBE Vector Shape - Group","hd":false},{"ind":8,"ty":"sh","ix":9,"ks":{"a":0,"k":{"i":[[0,3.931],[2.267,1.666],[2.775,0],[0,0],[0,0],[0,0],[0,0],[0,0],[-2.266,1.666]],"o":[[0,-3.931],[-2.266,-1.665],[0,0],[0,0],[0,0],[0,0],[0,0],[2.312,0],[2.267,-1.665]],"v":[[-40.922,-7.518],[-44.438,-15.474],[-53.041,-17.693],[-64.883,-17.693],[-64.883,11.68],[-56.048,11.68],[-56.048,2.659],[-53.041,2.659],[-44.438,0.439]],"c":true},"ix":2},"nm":"Tracé 9","mn":"ADBE Vector Shape - Group","hd":false},{"ind":9,"ty":"sh","ix":10,"ks":{"a":0,"k":{"i":[[0,-4.395],[4.163,0],[0,4.394],[-4.163,0]],"o":[[0,4.394],[-4.163,0],[0,-4.395],[4.163,0]],"v":[[-81.034,-3.122],[-87.001,4.741],[-92.968,-3.122],[-87.001,-10.939]],"c":true},"ix":2},"nm":"Tracé 10","mn":"ADBE Vector Shape - Group","hd":false},{"ind":10,"ty":"sh","ix":11,"ks":{"a":0,"k":{"i":[[0,9.39],[9.251,0],[0,-9.391],[-9.251,0]],"o":[[0,-9.391],[-9.251,0],[0,9.39],[9.251,0]],"v":[[-72.013,-3.031],[-87.001,-18.156],[-101.988,-3.031],[-87.001,12.142]],"c":true},"ix":2},"nm":"Tracé 11","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"mm","mm":1,"nm":"Fusionner les tracés 1","mn":"ADBE Vector Filter - Merge","hd":false},{"ty":"fl","c":{"a":0,"k":[1,1,1,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[180.983,122.105],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Groupe 1","np":13,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":0,"op":430,"st":0,"bm":0},{"ddd":0,"ind":4,"ty":4,"nm":"Calque de forme 2","tt":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[961.077,545.5,0],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[107.75,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[202,67],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[1,1,1,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[-1,-377.5],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":0,"op":430,"st":0,"bm":0},{"ddd":0,"ind":5,"ty":4,"nm":"La rochelle/LRO_logo Silhouettes","td":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.03,"y":0},"t":92,"s":[960.712,135.669,0],"to":[0,-3.917,0],"ti":[0,3.917,0]},{"t":140,"s":[960.712,112.169,0]}],"ix":2},"a":{"a":0,"k":[180.712,80.669,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[82.626,10.835],[97.02,10.835],[97.02,7.166],[86.513,7.166],[86.513,1.803],[96.611,1.803],[96.611,-1.772],[86.513,-1.772],[86.513,-7.228],[97.02,-7.228],[97.02,-10.803],[82.626,-10.803]],"c":true},"ix":2},"nm":"Tracé 1","mn":"ADBE Vector Shape - Group","hd":false},{"ind":1,"ty":"sh","ix":2,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[66.945,10.835],[80.084,10.835],[80.084,7.166],[70.833,7.166],[70.833,-10.803],[66.945,-10.803]],"c":true},"ix":2},"nm":"Tracé 2","mn":"ADBE Vector Shape - Group","hd":false},{"ind":2,"ty":"sh","ix":3,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[51.266,10.835],[64.404,10.835],[64.404,7.166],[55.154,7.166],[55.154,-10.803],[51.266,-10.803]],"c":true},"ix":2},"nm":"Tracé 3","mn":"ADBE Vector Shape - Group","hd":false},{"ind":3,"ty":"sh","ix":4,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[33.165,10.835],[47.561,10.835],[47.561,7.166],[37.055,7.166],[37.055,1.803],[47.152,1.803],[47.152,-1.772],[37.055,-1.772],[37.055,-7.228],[47.561,-7.228],[47.561,-10.803],[33.165,-10.803]],"c":true},"ix":2},"nm":"Tracé 4","mn":"ADBE Vector Shape - Group","hd":false},{"ind":4,"ty":"sh","ix":5,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[11.208,10.835],[15.096,10.835],[15.096,1.803],[24.566,1.803],[24.566,10.835],[28.456,10.835],[28.456,-10.803],[24.566,-10.803],[24.566,-1.772],[15.096,-1.772],[15.096,-10.803],[11.208,-10.803]],"c":true},"ix":2},"nm":"Tracé 5","mn":"ADBE Vector Shape - Group","hd":false},{"ind":5,"ty":"sh","ix":6,"ks":{"a":0,"k":{"i":[[-7.119,0],[-1.725,4.045],[0,0],[2.791,0],[0,4.296],[-4.579,0],[-0.815,-2.854],[0,0],[4.298,0],[0,-5.927]],"o":[[4.296,0],[0,0],[-1.16,2.917],[-4.642,0],[0,-4.014],[2.822,0],[0,0],[-1.756,-4.045],[-7.119,0],[0,5.927]],"v":[[-1.37,11.148],[8.1,4.908],[4.493,3.434],[-1.37,7.448],[-7.988,-0.141],[-1.434,-7.448],[4.43,-3.497],[8.068,-4.939],[-1.402,-11.148],[-11.846,0.016]],"c":true},"ix":2},"nm":"Tracé 6","mn":"ADBE Vector Shape - Group","hd":false},{"ind":6,"ty":"sh","ix":7,"ks":{"a":0,"k":{"i":[[4.641,0],[0,4.077],[-4.641,0],[0,-4.077]],"o":[[-4.641,0],[0,-4.077],[4.641,0],[0,4.077]],"v":[[-24.896,7.699],[-31.23,0.016],[-24.896,-7.667],[-18.561,0.016]],"c":true},"ix":2},"nm":"Tracé 7","mn":"ADBE Vector Shape - Group","hd":false},{"ind":7,"ty":"sh","ix":8,"ks":{"a":0,"k":{"i":[[-7.15,0],[0,5.896],[7.15,0],[0,-5.896]],"o":[[7.15,0],[0,-5.896],[-7.15,0],[0,5.896]],"v":[[-24.896,11.148],[-14.452,0.016],[-24.896,-11.117],[-35.339,0.016]],"c":true},"ix":2},"nm":"Tracé 8","mn":"ADBE Vector Shape - Group","hd":false},{"ind":8,"ty":"sh","ix":9,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,-1.757],[2.07,-0.095]],"o":[[0,0],[0,0],[2.227,0],[0,1.63],[0,0]],"v":[[-48.449,-1.583],[-48.449,-7.291],[-45.346,-7.291],[-41.738,-4.374],[-45.031,-1.583]],"c":true},"ix":2},"nm":"Tracé 9","mn":"ADBE Vector Shape - Group","hd":false},{"ind":9,"ty":"sh","ix":10,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,2.728],[4.045,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[2.446,-0.847],[0,-4.015],[0,0],[0,0]],"v":[[-52.369,10.866],[-48.481,10.866],[-48.481,1.584],[-45.848,1.584],[-40.516,10.866],[-36.094,10.866],[-42.115,1.208],[-37.882,-4.437],[-45.376,-10.772],[-52.369,-10.772]],"c":true},"ix":2},"nm":"Tracé 10","mn":"ADBE Vector Shape - Group","hd":false},{"ind":10,"ty":"sh","ix":11,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0]],"v":[[-76.292,2.807],[-73.408,-5.064],[-70.521,2.807]],"c":true},"ix":2},"nm":"Tracé 11","mn":"ADBE Vector Shape - Group","hd":false},{"ind":11,"ty":"sh","ix":12,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[-83.536,10.835],[-79.302,10.835],[-77.609,6.131],[-69.204,6.131],[-67.542,10.835],[-63.34,10.835],[-71.964,-10.803],[-74.88,-10.803]],"c":true},"ix":2},"nm":"Tracé 12","mn":"ADBE Vector Shape - Group","hd":false},{"ind":12,"ty":"sh","ix":13,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[-97.02,10.835],[-83.882,10.835],[-83.882,7.166],[-93.132,7.166],[-93.132,-10.803],[-97.02,-10.803]],"c":true},"ix":2},"nm":"Tracé 13","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"mm","mm":1,"nm":"Fusionner les tracés 1","mn":"ADBE Vector Filter - Merge","hd":false},{"ty":"fl","c":{"a":0,"k":[1,1,1,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[180.712,80.669],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Groupe 1","np":15,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":0,"op":430,"st":0,"bm":0},{"ddd":0,"ind":6,"ty":4,"nm":"Calque de forme 1","tt":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[957,535,0],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[212,44],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[1,1,1,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[3,-433],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":0,"op":430,"st":0,"bm":0},{"ddd":0,"ind":7,"ty":4,"nm":"eye reflect/LRO_logo Silhouettes","sr":1,"ks":{"o":{"a":1,"k":[{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":92,"s":[0]},{"t":96,"s":[100]}],"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[960.32,57.592,0],"ix":2},"a":{"a":0,"k":[180.32,26.092,0],"ix":1},"s":{"a":1,"k":[{"i":{"x":[0.08,0.08,0.08],"y":[1,1,1]},"o":{"x":[0.37,0.37,0.37],"y":[0,0,0]},"t":92,"s":[100,0,100]},{"t":140,"s":[100,100,100]}],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[-1.674,0],[0,1.662],[1.674,0],[0,-1.663]],"o":[[1.674,0],[0,-1.663],[-1.674,0],[0,1.662]],"v":[[0,3.01],[3.032,0.001],[0,-3.01],[-3.031,0.001]],"c":true},"ix":2},"nm":"Tracé 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[1,1,1,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[180.32,26.092],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Groupe 1","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":92,"op":430,"st":0,"bm":0},{"ddd":0,"ind":8,"ty":4,"nm":"black eye/LRO_logo Silhouettes","sr":1,"ks":{"o":{"a":1,"k":[{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":92,"s":[0]},{"t":96,"s":[100]}],"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[960.572,62.86,0],"ix":2},"a":{"a":0,"k":[180.572,31.36,0],"ix":1},"s":{"a":1,"k":[{"i":{"x":[0.08,0.08,0.08],"y":[1,1,1]},"o":{"x":[0.37,0.37,0.37],"y":[0,0,0]},"t":92,"s":[100,0,100]},{"t":140,"s":[100,100,100]}],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[-3.488,0],[0,3.464],[3.487,0],[0,-3.464]],"o":[[3.487,0],[0,-3.464],[-3.488,0],[0,3.464]],"v":[[0.001,6.272],[6.315,0],[0.001,-6.272],[-6.315,0]],"c":true},"ix":2},"nm":"Tracé 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0.2,0.2,0.2,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[180.572,31.36],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Groupe 1","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":92,"op":430,"st":0,"bm":0},{"ddd":0,"ind":9,"ty":4,"nm":"white eye/LRO_logo Silhouettes","sr":1,"ks":{"o":{"a":1,"k":[{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":92,"s":[0]},{"t":96,"s":[100]}],"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[960.572,62.86,0],"ix":2},"a":{"a":0,"k":[180.572,31.36,0],"ix":1},"s":{"a":1,"k":[{"i":{"x":[0.08,0.08,0.08],"y":[1,1,1]},"o":{"x":[0.37,0.37,0.37],"y":[0,0,0]},"t":92,"s":[100,0,100]},{"t":140,"s":[100,100,100]}],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[-6,0],[0,5.958],[5.999,0],[0,-5.958]],"o":[[5.999,0],[0,-5.958],[-6,0],[0,5.958]],"v":[[0.001,10.788],[10.862,0],[0.001,-10.788],[-10.862,0]],"c":true},"ix":2},"nm":"Tracé 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[1,1,1,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[180.572,31.36],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Groupe 1","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":92,"op":430,"st":0,"bm":0},{"ddd":0,"ind":10,"ty":4,"nm":"house/LRO_logo Silhouettes","sr":1,"ks":{"o":{"a":1,"k":[{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":40,"s":[0]},{"t":80,"s":[100]}],"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[960.32,57.416,0],"ix":2},"a":{"a":0,"k":[180.32,25.916,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[-1.133,1.045],[0,0],[-2.113,-1.951],[0,0],[0,-1.541],[0,0],[3.048,0],[0,0],[0,3.048]],"o":[[0,-1.541],[0,0],[2.114,-1.951],[0,0],[1.132,1.045],[0,0],[0,3.048],[0,0],[-3.048,0],[0,0]],"v":[[-22.736,-2.277],[-20.959,-6.333],[-3.741,-22.218],[3.744,-22.218],[20.96,-6.333],[22.736,-2.277],[22.736,18.65],[17.217,24.169],[-17.217,24.169],[-22.736,18.65]],"c":true},"ix":2},"nm":"Tracé 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0.995999983245,0.709999952129,0.136999990426,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[180.32,25.673],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Groupe 1","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":0,"op":430,"st":0,"bm":0},{"ddd":0,"ind":11,"ty":4,"nm":"triangle","sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":1,"k":[{"i":{"x":[0.637],"y":[1]},"o":{"x":[0.161],"y":[0]},"t":140,"s":[30]},{"i":{"x":[0.833],"y":[1]},"o":{"x":[0.167],"y":[0]},"t":260,"s":[115]},{"i":{"x":[0.833],"y":[1]},"o":{"x":[0.167],"y":[0]},"t":320,"s":[137]},{"t":420,"s":[161]}],"ix":10},"p":{"a":1,"k":[{"i":{"x":0.065,"y":0.903},"o":{"x":0.44,"y":0},"t":140,"s":[1976,1466.649,0],"to":[0,-223.39,0],"ti":[0,260.802,0]},{"i":{"x":0.63,"y":1},"o":{"x":0.219,"y":1},"t":200,"s":[1976,108.155,0],"to":[0,-7.717,0],"ti":[0,6.61,0]},{"i":{"x":0.63,"y":1},"o":{"x":0.167,"y":0},"t":320,"s":[1976,46.649,0],"to":[0,-230,0],"ti":[0,6.667,0]},{"t":420,"s":[1976,-273.351,0]}],"ix":2},"a":{"a":0,"k":[-21,-277.351,0],"ix":1},"s":{"a":0,"k":[199.19,199.19,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"sr","sy":2,"d":1,"pt":{"a":0,"k":3,"ix":3},"p":{"a":0,"k":[0,0],"ix":4},"r":{"a":0,"k":0,"ix":5},"or":{"a":0,"k":173.404,"ix":7},"os":{"a":0,"k":0,"ix":9},"ix":1,"nm":"Tracé polyétoile 1","mn":"ADBE Vector Shape - Star","hd":false},{"ty":"fl","c":{"a":0,"k":[0.996078431373,0.709803921569,0.137254901961,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[-21,-234],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Polyétoile 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":100,"op":430,"st":0,"bm":0},{"ddd":0,"ind":12,"ty":4,"nm":"circle","sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0.059,"y":0.88},"o":{"x":0.435,"y":0},"t":132,"s":[697.869,1217.967,0],"to":[0,-204.185,0],"ti":[0,233.576,0]},{"i":{"x":0.634,"y":1},"o":{"x":0.16,"y":1},"t":220,"s":[697.869,-21.466,0],"to":[0,-5.89,0],"ti":[0,5.149,0]},{"i":{"x":0.634,"y":1},"o":{"x":0.167,"y":0},"t":320,"s":[697.869,-50.033,0],"to":[0,-209.333,0],"ti":[0,6.667,0]},{"t":420,"s":[697.869,-330.033,0]}],"ix":2},"a":{"a":0,"k":[-297,-120,0],"ix":1},"s":{"a":0,"k":[79.94,79.94,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"d":1,"ty":"el","s":{"a":0,"k":[228,228],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"nm":"Tracé d'ellipse 1","mn":"ADBE Vector Shape - Ellipse","hd":false},{"ty":"fl","c":{"a":0,"k":[0,0.203921568627,0.835294117647,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[-297,-120],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Ellipse 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":104,"op":430,"st":4,"bm":0},{"ddd":0,"ind":13,"ty":4,"nm":"square","sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":1,"k":[{"i":{"x":[0.11],"y":[1]},"o":{"x":[0.14],"y":[0]},"t":124,"s":[92]},{"i":{"x":[0.833],"y":[1]},"o":{"x":[0.167],"y":[0]},"t":240,"s":[27]},{"i":{"x":[0.833],"y":[1]},"o":{"x":[0.81],"y":[0]},"t":340,"s":[21]},{"t":400,"s":[0]}],"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.38,"y":0},"t":124,"s":[517.5,1355.5,0],"to":[0,-101.787,0],"ti":[0,-2.213,0]},{"i":{"x":0.46,"y":1},"o":{"x":0.38,"y":0},"t":260,"s":[517.5,731.5,0],"to":[0,2,0],"ti":[0,0,0]},{"i":{"x":0.46,"y":1},"o":{"x":0.98,"y":0},"t":310,"s":[517.5,731.5,0],"to":[0,0,0],"ti":[0,0,0]},{"t":412,"s":[517.5,-348.5,0]}],"ix":2},"a":{"a":0,"k":[-271.5,-19.5,0],"ix":1},"s":{"a":0,"k":[104.38,104.38,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[273,273],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[0.964705882353,0.266666666667,0.239215686275,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[-271.5,-19.5],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":100,"op":430,"st":0,"bm":0},{"ddd":0,"ind":14,"ty":4,"nm":"Overlay","sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.36,"y":0},"t":140,"s":[960,540,0],"to":[0,-138.667,0],"ti":[0,138.667,0]},{"t":200,"s":[960,-292,0]}],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":1,"k":[{"i":{"x":[0.13,0.13,0.13],"y":[1,1,1]},"o":{"x":[0.69,0.69,0.69],"y":[0,0,0]},"t":0,"s":[100,100,100]},{"t":100,"s":[16.844,100,100]}],"ix":6}},"ao":0,"ef":[{"ty":5,"nm":"Bruit TLS","np":8,"mn":"ADBE Noise HLS2","ix":1,"en":1,"ef":[{"ty":7,"nm":"Bruit","mn":"ADBE Noise HLS2-0001","ix":1,"v":{"a":0,"k":1,"ix":1}},{"ty":0,"nm":"Teinte","mn":"ADBE Noise HLS2-0002","ix":2,"v":{"a":0,"k":0,"ix":2}},{"ty":0,"nm":"Luminosité","mn":"ADBE Noise HLS2-0003","ix":3,"v":{"a":0,"k":3,"ix":3}},{"ty":0,"nm":"Saturation","mn":"ADBE Noise HLS2-0004","ix":4,"v":{"a":0,"k":0,"ix":4}},{"ty":0,"nm":"Taille du grain","mn":"ADBE Noise HLS2-0005","ix":5,"v":{"a":0,"k":0.24,"ix":5}},{"ty":0,"nm":"Phase de bruit","mn":"ADBE Noise HLS2-0006","ix":6,"v":{"a":0,"k":0,"ix":6}}]}],"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[1920,1080],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[0.078431372549,0.223529411765,0.192156862745,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[0,0],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":0,"op":430,"st":0,"bm":0},{"ddd":0,"ind":15,"ty":5,"nm":"e","td":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.62,"y":0},"t":232,"s":[1112.825,625.112,0],"to":[0,-10,0],"ti":[0,10,0]},{"i":{"x":0.09,"y":0.09},"o":{"x":0.62,"y":0.62},"t":272,"s":[1112.825,565.112,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.09,"y":1},"o":{"x":0.21,"y":0},"t":360,"s":[1112.825,565.112,0],"to":[0,-16.667,0],"ti":[0,16.667,0]},{"t":414,"s":[1112.825,465.112,0]}],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"t":{"d":{"k":[{"s":{"s":73,"f":"GTSectraDisplay-Super","t":"e","j":2,"tr":0,"lh":87.6,"ls":0,"fc":[0.2,0.2,0.2]},"t":0}]},"p":{},"m":{"g":1,"a":{"a":0,"k":[0,0],"ix":2}},"a":[]},"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":16,"ty":4,"nm":"bienvenue mask 9","tt":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[946.5,540,0],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[383,71],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[0.2,0.2,0.2,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[13.5,-8.5],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":17,"ty":5,"nm":"u","td":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.39,"y":0},"t":228,"s":[1074.063,625.112,0],"to":[0,-10,0],"ti":[0,10,0]},{"i":{"x":0.09,"y":0.09},"o":{"x":0.167,"y":0.167},"t":268,"s":[1074.063,565.112,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.09,"y":1},"o":{"x":0.21,"y":0},"t":360,"s":[1074.063,565.112,0],"to":[0,-16.667,0],"ti":[0,16.667,0]},{"t":414,"s":[1074.063,465.112,0]}],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"t":{"d":{"k":[{"s":{"s":73,"f":"GTSectraDisplay-Super","t":"u","j":2,"tr":0,"lh":87.6,"ls":0,"fc":[0.2,0.2,0.2]},"t":0}]},"p":{},"m":{"g":1,"a":{"a":0,"k":[0,0],"ix":2}},"a":[]},"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":18,"ty":4,"nm":"bienvenue mask 8","tt":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[946.5,540,0],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[383,71],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[0.2,0.2,0.2,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[13.5,-8.5],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":19,"ty":5,"nm":"n","td":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.39,"y":0},"t":224,"s":[1030.445,625.112,0],"to":[0,-10,0],"ti":[0,10,0]},{"i":{"x":0.09,"y":0.09},"o":{"x":0.167,"y":0.167},"t":264,"s":[1030.445,565.112,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.09,"y":1},"o":{"x":0.21,"y":0},"t":360,"s":[1030.445,565.112,0],"to":[0,-16.667,0],"ti":[0,16.667,0]},{"t":414,"s":[1030.445,465.112,0]}],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"t":{"d":{"k":[{"s":{"s":73,"f":"GTSectraDisplay-Super","t":"n","j":2,"tr":0,"lh":87.6,"ls":0,"fc":[0.2,0.2,0.2]},"t":0}]},"p":{},"m":{"g":1,"a":{"a":0,"k":[0,0],"ix":2}},"a":[]},"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":20,"ty":4,"nm":"bienvenue mask 7","tt":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[946.5,540,0],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[383,71],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[0.2,0.2,0.2,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[13.5,-8.5],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":21,"ty":5,"nm":"e","td":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.39,"y":0},"t":220,"s":[990.258,625.112,0],"to":[0,-10,0],"ti":[0,10,0]},{"i":{"x":0.09,"y":0.09},"o":{"x":0.167,"y":0.167},"t":260,"s":[990.258,565.112,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.09,"y":1},"o":{"x":0.21,"y":0},"t":360,"s":[990.258,565.112,0],"to":[0,-16.667,0],"ti":[0,16.667,0]},{"t":414,"s":[990.258,465.112,0]}],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"t":{"d":{"k":[{"s":{"s":73,"f":"GTSectraDisplay-Super","t":"e","j":2,"tr":0,"lh":87.6,"ls":0,"fc":[0.2,0.2,0.2]},"t":0}]},"p":{},"m":{"g":1,"a":{"a":0,"k":[0,0],"ix":2}},"a":[]},"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":22,"ty":4,"nm":"bienvenue mask 6","tt":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[946.5,540,0],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[383,71],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[0.2,0.2,0.2,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[13.5,-8.5],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":23,"ty":5,"nm":"v","td":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.39,"y":0},"t":216,"s":[955.584,625.112,0],"to":[0,-10,0],"ti":[0,10,0]},{"i":{"x":0.09,"y":0.09},"o":{"x":0.167,"y":0.167},"t":256,"s":[955.584,565.112,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.09,"y":1},"o":{"x":0.21,"y":0},"t":360,"s":[955.584,565.112,0],"to":[0,-16.667,0],"ti":[0,16.667,0]},{"t":414,"s":[955.584,465.112,0]}],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"t":{"d":{"k":[{"s":{"s":73,"f":"GTSectraDisplay-Super","t":"v","j":2,"tr":0,"lh":87.6,"ls":0,"fc":[0.2,0.2,0.2]},"t":0}]},"p":{},"m":{"g":1,"a":{"a":0,"k":[0,0],"ix":2}},"a":[]},"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":24,"ty":4,"nm":"bienvenue mask 5","tt":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[946.5,540,0],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[383,71],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[0.2,0.2,0.2,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[13.5,-8.5],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":25,"ty":5,"nm":"n","td":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.39,"y":0},"t":212,"s":[917.441,625.112,0],"to":[0,-10,0],"ti":[0,10,0]},{"i":{"x":0.09,"y":0.09},"o":{"x":0.167,"y":0.167},"t":252,"s":[917.441,565.112,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.09,"y":1},"o":{"x":0.21,"y":0},"t":360,"s":[917.441,565.112,0],"to":[0,-16.667,0],"ti":[0,16.667,0]},{"t":414,"s":[917.441,465.112,0]}],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"t":{"d":{"k":[{"s":{"s":73,"f":"GTSectraDisplay-Super","t":"n","j":2,"tr":0,"lh":87.6,"ls":0,"fc":[0.2,0.2,0.2]},"t":0}]},"p":{},"m":{"g":1,"a":{"a":0,"k":[0,0],"ix":2}},"a":[]},"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":26,"ty":4,"nm":"bienvenue mask 4","tt":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[946.5,540,0],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[383,71],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[0.2,0.2,0.2,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[13.5,-8.5],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":27,"ty":5,"nm":"e","td":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.39,"y":0},"t":208,"s":[877.254,625.112,0],"to":[0,-10,0],"ti":[0,10,0]},{"i":{"x":0.09,"y":0.09},"o":{"x":0.167,"y":0.167},"t":248,"s":[877.254,565.112,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.09,"y":1},"o":{"x":0.21,"y":0},"t":360,"s":[877.254,565.112,0],"to":[0,-16.667,0],"ti":[0,16.667,0]},{"t":414,"s":[877.254,465.112,0]}],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"t":{"d":{"k":[{"s":{"s":73,"f":"GTSectraDisplay-Super","t":"e","j":2,"tr":0,"lh":87.6,"ls":0,"fc":[0.2,0.2,0.2]},"t":0}]},"p":{},"m":{"g":1,"a":{"a":0,"k":[0,0],"ix":2}},"a":[]},"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":28,"ty":4,"nm":"bienvenue mask 3","tt":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[946.5,540,0],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[383,71],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[0.2,0.2,0.2,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[13.5,-8.5],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":29,"ty":5,"nm":"i","td":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.39,"y":0},"t":204,"s":[847.835,625.112,0],"to":[0,-10,0],"ti":[0,10,0]},{"i":{"x":0.09,"y":0.09},"o":{"x":0.167,"y":0.167},"t":244,"s":[847.835,565.112,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.09,"y":1},"o":{"x":0.21,"y":0},"t":360,"s":[847.835,565.112,0],"to":[0,-16.667,0],"ti":[0,16.667,0]},{"t":414,"s":[847.835,465.112,0]}],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"t":{"d":{"k":[{"s":{"s":73,"f":"GTSectraDisplay-Super","t":"i","j":2,"tr":0,"lh":87.6,"ls":0,"fc":[0.2,0.2,0.2]},"t":0}]},"p":{},"m":{"g":1,"a":{"a":0,"k":[0,0],"ix":2}},"a":[]},"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":30,"ty":4,"nm":"bienvenue mask 2","tt":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[946.5,540,0],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[383,71],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[0.2,0.2,0.2,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[13.5,-8.5],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":31,"ty":5,"nm":"B","td":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.39,"y":0},"t":200,"s":[812.248,625.112,0],"to":[0,-10,0],"ti":[0,10,0]},{"i":{"x":0.09,"y":0.09},"o":{"x":0.39,"y":0.39},"t":240,"s":[812.248,565.112,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.09,"y":1},"o":{"x":0.21,"y":0},"t":360,"s":[812.248,565.112,0],"to":[0,-16.667,0],"ti":[0,16.667,0]},{"t":414,"s":[812.248,465.112,0]}],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"t":{"d":{"k":[{"s":{"s":73,"f":"GTSectraDisplay-Super","t":"B","j":2,"tr":0,"lh":87.6,"ls":0,"fc":[0.2,0.2,0.2]},"t":0}]},"p":{},"m":{"g":1,"a":{"a":0,"k":[0,0],"ix":2}},"a":[]},"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":32,"ty":4,"nm":"bienvenue mask","tt":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[946.5,540,0],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[383,71],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[0.2,0.2,0.2,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[13.5,-8.5],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":210,"op":430,"st":0,"bm":0}],"markers":[],"chars":[{"ch":"B","size":73,"style":"Super","w":61.3,"data":{"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[-4.4,3.28],[0,6.025],[0.866,2.041],[2.1,1.606],[3.466,1.072],[5.2,0.234],[-3.234,0.939],[-2,1.477],[-0.9,2.012],[0,2.348],[0.833,1.845],[1.633,1.475],[2.433,0.906],[3.266,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[8.066,-0.803],[4.4,-3.28],[0,-2.075],[-0.867,-2.041],[-2.1,-1.606],[-3.467,-1.07],[4.666,0],[3.233,-0.939],[2,-1.475],[0.9,-2.012],[0,-1.878],[-0.834,-1.844],[-1.634,-1.475],[-2.434,-0.906],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[36,0],[54.7,-6.123],[61.3,-20.081],[60,-26.255],[55.55,-31.727],[47.2,-35.744],[34.2,-37.7],[46.05,-39.108],[53.9,-42.731],[58.25,-47.964],[59.6,-54.505],[58.35,-60.089],[54.65,-65.069],[48.55,-68.641],[40,-70],[2,-70],[2,-67.5],[6,-66.5],[6,-3.5],[2,-2.5],[2,0]],"c":true},"ix":2},"nm":"B","mn":"ADBE Vector Shape - Group","hd":false},{"ind":1,"ty":"sh","ix":2,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[-1.867,-2.633],[0,-5.533],[0.4,-2.1],[0.733,-1.566],[1.033,-0.866],[1.2,0]],"o":[[0,0],[0,0],[2.4,0],[1.866,2.634],[0,2.467],[-0.4,2.1],[-0.734,1.567],[-1.034,0.867],[0,0]],"v":[[28,-3.5],[28,-36],[30.1,-36],[36.5,-32.05],[39.3,-19.8],[38.7,-12.95],[37,-7.45],[34.35,-3.8],[31,-2.5]],"c":true},"ix":2},"nm":"B","mn":"ADBE Vector Shape - Group","hd":false},{"ind":2,"ty":"sh","ix":3,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[-1.067,-2.3],[0,-4.066],[1.466,-2.9],[2.066,0]],"o":[[0,0],[0,0],[2.266,0],[1.066,2.3],[0,4.867],[-1.467,2.9],[0,0]],"v":[[28,-38.5],[28,-66.5],[31,-67.5],[36,-64.05],[37.6,-54.5],[35.4,-42.85],[30.1,-38.5]],"c":true},"ix":2},"nm":"B","mn":"ADBE Vector Shape - Group","hd":false}],"nm":"B","np":6,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}]},"fFamily":"GT Sectra Display"},{"ch":"i","size":73,"style":"Super","w":33.2,"data":{"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[31.2,0],[31.2,-2.5],[27.2,-3.5],[27.2,-49.5],[24.7,-49.5],[3,-45.856],[3.3,-43.1],[7.2,-43.1],[7.2,-3.5],[3.2,-2.5],[3.2,0]],"c":true},"ix":2},"nm":"i","mn":"ADBE Vector Shape - Group","hd":false},{"ind":1,"ty":"sh","ix":2,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[8.7,-63.4],[9.7,-54.767],[13.7,-54],[25.3,-54],[26.8,-62.2],[26.1,-70.4],[21.7,-71.3],[10.2,-70.4]],"c":true},"ix":2},"nm":"i","mn":"ADBE Vector Shape - Group","hd":false}],"nm":"i","np":5,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}]},"fFamily":"GT Sectra Display"},{"ch":"e","size":73,"style":"Super","w":50.9,"data":{"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[-1.834,1.067],[-1.667,1.234],[-1.6,1.534],[-1.734,1.934],[0,0],[1.5,-0.366],[2.266,0],[1.6,0.5],[1.4,1.067],[1.066,1.634],[0.6,2.267],[0,0],[0,0],[1.266,2.3],[1.9,1.434],[2.3,0.634],[2.066,0],[3.266,-1.6],[2.433,-2.4],[1.433,-3.2],[0,-3.866],[-1.267,-2.833],[-2.2,-2.033],[-3.067,-1.1],[-3.6,0]],"o":[[1.833,-1.066],[1.666,-1.233],[1.6,-1.533],[0,0],[-1.867,0.934],[-1.5,0.367],[-1.734,0],[-1.6,-0.5],[-1.4,-1.066],[-1.067,-1.633],[0,0],[0,0],[0,-3.333],[-1.267,-2.3],[-1.9,-1.433],[-2.3,-0.633],[-3.667,0.667],[-3.267,1.6],[-2.434,2.4],[-1.434,3.2],[0,3.467],[1.266,2.834],[2.2,2.034],[3.066,1.1],[2.066,-1]],"v":[[33.35,-1.6],[38.6,-5.05],[43.5,-9.2],[48.5,-14.4],[47.1,-16.3],[42.05,-14.35],[36.4,-13.8],[31.4,-14.55],[26.9,-16.9],[23.2,-20.95],[20.7,-26.8],[48.9,-26.8],[48.9,-31.9],[47,-40.35],[42.25,-45.95],[35.95,-49.05],[29.4,-50],[19,-46.6],[10.45,-40.6],[4.65,-32.2],[2.5,-21.6],[4.4,-12.15],[9.6,-4.85],[17.5,-0.15],[27.5,1.5]],"c":true},"ix":2},"nm":"e","mn":"ADBE Vector Shape - Group","hd":false},{"ind":1,"ty":"sh","ix":2,"ks":{"a":0,"k":{"i":[[-0.767,1.767],[-1.534,0],[-0.634,-1.333],[0,-3.666],[0,0],[0,0],[0,1.867]],"o":[[0.766,-1.766],[1.333,0],[0.633,1.334],[0,0],[0,0],[-0.2,-1.466],[0,-4.466]],"v":[[21.05,-43.65],[24.5,-46.3],[27.45,-44.3],[28.4,-36.8],[28.4,-29.3],[20.2,-29.3],[19.9,-34.3]],"c":true},"ix":2},"nm":"e","mn":"ADBE Vector Shape - Group","hd":false}],"nm":"e","np":5,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}]},"fFamily":"GT Sectra Display"},{"ch":"n","size":73,"style":"Super","w":61.7,"data":{"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[-0.734,0.3],[-1,0],[-0.434,-0.666],[0,-1],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0.033,1.134],[0.166,0.867],[0.333,0.634],[0.6,0.6],[1.466,0.567],[3,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0.733,-0.466],[0.733,-0.3],[0.933,0],[0.433,0.667],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,-1.666],[-0.034,-1.133],[-0.167,-0.866],[-0.334,-0.633],[-1,-1.066],[-1.467,-0.566],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[29.7,0],[29.7,-2.5],[27.2,-3.5],[27.2,-36.8],[28.7,-37.7],[30.9,-38.85],[33.5,-39.3],[35.55,-38.3],[36.2,-35.8],[36.2,-3.5],[33.7,-2.5],[33.7,0],[61.2,0],[61.2,-2.5],[57.2,-3.5],[57.2,-35.4],[57.15,-39.6],[56.85,-42.6],[56.1,-44.85],[54.7,-46.7],[51,-49.15],[44.3,-50],[27.2,-39.4],[27.2,-49.5],[24.7,-49.5],[3,-45.856],[3.3,-43.1],[7.2,-43.1],[7.2,-3.5],[3.2,-2.5],[3.2,0]],"c":true},"ix":2},"nm":"n","mn":"ADBE Vector Shape - Group","hd":false}],"nm":"n","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}]},"fFamily":"GT Sectra Display"},{"ch":"v","size":73,"style":"Super","w":54.8,"data":{"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[36.7,-11.3],[25.2,-45],[29.8,-46],[29.8,-48.5],[0.5,-48.5],[0.5,-46],[3,-45],[19.7,2.5],[37.4,-2],[51.3,-45],[54.3,-46],[54.3,-48.5],[43,-48.5],[43,-46],[47.6,-45]],"c":true},"ix":2},"nm":"v","mn":"ADBE Vector Shape - Group","hd":false}],"nm":"v","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}]},"fFamily":"GT Sectra Display"},{"ch":"u","size":73,"style":"Super","w":60.8,"data":{"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0.133,1.067],[0,1.934],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0.7,-0.3],[0.733,0],[0,2.6],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[-0.067,-1.197],[-0.2,-0.897],[-0.367,-0.666],[-0.6,-0.598],[-1.767,-0.631],[-2.534,0],[0,0],[0,0],[0,0]],"o":[[0,0],[-0.334,-1.333],[-0.134,-1.066],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[-0.667,0.334],[-0.7,0.3],[-2.467,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,1.663],[0.066,1.197],[0.2,0.898],[0.366,0.666],[1,0.998],[1.766,0.63],[0,0],[0,0],[0,0],[0,0]],"v":[[58.5,-6.1],[55.4,-6.1],[54.7,-9.7],[54.5,-14.2],[54.5,-49.5],[52.1,-49.5],[31,-45.4],[31,-43],[34.5,-43],[34.5,-11.3],[33.9,-11],[31.85,-10.05],[29.7,-9.6],[26,-13.5],[26,-49.5],[23.5,-49.5],[1.5,-45.4],[1.5,-43],[5,-43],[5,-13.566],[5.1,-9.275],[5.5,-6.133],[6.35,-3.788],[7.8,-1.892],[11.95,0.553],[18.4,1.5],[35,-8.8],[37,0.8],[58.8,-3.6]],"c":true},"ix":2},"nm":"u","mn":"ADBE Vector Shape - Group","hd":false}],"nm":"u","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}]},"fFamily":"GT Sectra Display"}]};

/***/ }),

/***/ "./static/Preloader/LRO-preloader-mobile.json":
/*!****************************************************!*\
  !*** ./static/Preloader/LRO-preloader-mobile.json ***!
  \****************************************************/
/*! exports provided: v, fr, ip, op, w, h, nm, ddd, assets, fonts, layers, markers, chars, default */
/***/ (function(module) {

module.exports = {"v":"5.5.7","fr":60,"ip":0,"op":300,"w":824,"h":1646,"nm":"Composition 2","ddd":0,"assets":[{"id":"comp_0","layers":[{"ddd":0,"ind":1,"ty":4,"nm":"triangle","sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":1,"k":[{"i":{"x":[0.637],"y":[1]},"o":{"x":[0.161],"y":[0]},"t":140,"s":[30]},{"i":{"x":[0.833],"y":[1]},"o":{"x":[0.167],"y":[0]},"t":182,"s":[115]},{"i":{"x":[0.833],"y":[1]},"o":{"x":[0.167],"y":[0]},"t":320,"s":[137]},{"t":420,"s":[161]}],"ix":10},"p":{"a":1,"k":[{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":142,"s":[937,1935.52,0],"to":[0,-342.667,0],"ti":[0,369.333,0]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":176,"s":[937,-120.48,0],"to":[0,-369.333,0],"ti":[0,26.667,0]},{"t":182,"s":[937,-280.48,0]}],"ix":2},"a":{"a":0,"k":[-21,-277.351,0],"ix":1},"s":{"a":0,"k":[199.19,199.19,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"sr","sy":2,"d":1,"pt":{"a":0,"k":3,"ix":3},"p":{"a":0,"k":[0,0],"ix":4},"r":{"a":0,"k":0,"ix":5},"or":{"a":0,"k":173.404,"ix":7},"os":{"a":0,"k":0,"ix":9},"ix":1,"nm":"Tracé polyétoile 1","mn":"ADBE Vector Shape - Star","hd":false},{"ty":"fl","c":{"a":0,"k":[0.996078431373,0.709803921569,0.137254901961,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[-21,-234],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Polyétoile 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":100,"op":430,"st":0,"bm":0},{"ddd":0,"ind":2,"ty":4,"nm":"circle","sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.435,"y":0},"t":105,"s":[314.869,2417.967,0],"to":[0,-104,0],"ti":[0,209.333,0]},{"i":{"x":0.059,"y":0.897},"o":{"x":0.435,"y":0},"t":132,"s":[314.869,1793.967,0],"to":[0,-204.185,0],"ti":[0,233.576,0]},{"i":{"x":0.634,"y":1},"o":{"x":0.301,"y":0.314},"t":220,"s":[314.869,354.534,0],"to":[0,-5.89,0],"ti":[0,5.149,0]},{"i":{"x":0.634,"y":1},"o":{"x":0.167,"y":0},"t":320,"s":[314.869,525.967,0],"to":[0,-209.333,0],"ti":[0,6.667,0]},{"t":420,"s":[314.869,245.967,0]}],"ix":2},"a":{"a":0,"k":[-297,660.589,0],"ix":1},"s":{"a":0,"k":[79.94,79.94,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"d":1,"ty":"el","s":{"a":0,"k":[228,228],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"nm":"Tracé d'ellipse 1","mn":"ADBE Vector Shape - Ellipse","hd":false},{"ty":"fl","c":{"a":0,"k":[0,0.203921568627,0.835294117647,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[-297,-120],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Ellipse 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":104,"op":430,"st":4,"bm":0},{"ddd":0,"ind":3,"ty":4,"nm":"square","parent":2,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":1,"k":[{"i":{"x":[0.11],"y":[1]},"o":{"x":[0.14],"y":[0]},"t":124,"s":[92]},{"i":{"x":[0.833],"y":[1]},"o":{"x":[0.167],"y":[0]},"t":240,"s":[27]},{"i":{"x":[0.833],"y":[1]},"o":{"x":[0.81],"y":[0]},"t":340,"s":[21]},{"t":400,"s":[0]}],"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.38,"y":0},"t":124,"s":[-522.631,52.046,0],"to":[0,-127.33,0],"ti":[0,-2.769,0]},{"i":{"x":0.46,"y":1},"o":{"x":0.38,"y":0},"t":260,"s":[-522.631,-728.543,0],"to":[0,2.502,0],"ti":[0,0,0]},{"i":{"x":0.46,"y":1},"o":{"x":0.98,"y":0},"t":310,"s":[-522.631,-728.543,0],"to":[0,0,0],"ti":[0,0,0]},{"t":412,"s":[-522.631,-2079.563,0]}],"ix":2},"a":{"a":0,"k":[-271.5,-19.5,0],"ix":1},"s":{"a":0,"k":[130.573,130.573,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[273,273],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[0.964705882353,0.266666666667,0.239215686275,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[-271.5,-19.5],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":100,"op":430,"st":0,"bm":0}]},{"id":"comp_1","layers":[{"ddd":0,"ind":1,"ty":4,"nm":"Calque 8/LRO_logo Silhouettes","td":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[540.32,611.42,0],"ix":2},"a":{"a":0,"k":[180.32,199.92,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[-0.136,0.081],[-3.953,1.675],[-4.444,1.292],[-4.757,0.939],[-4.716,0.654],[-4.499,0.422],[-3.926,0.245],[3.355,0.014],[3.408,-0.272],[3.244,-0.436],[2.644,-0.408],[0.409,0],[0.218,0.109],[-0.218,0.327],[-0.736,0.326],[-1.036,0.34],[-1.2,0.326],[-1.105,0.273],[-0.873,0.176],[-0.382,0.081],[-3.163,0.327],[-3.559,0.163],[-3.762,-0.041],[-3.504,-0.327],[-3.013,-0.654],[-2.072,-1.062],[0,0],[0.247,-0.299],[0.273,0.19],[0.49,0.286],[0.477,0.218],[0.56,0.19],[0.79,0.218],[3.341,0.463],[3.722,0.164],[3.926,-0.109],[3.804,-0.395],[3.517,-0.708],[2.863,-0.98],[-2.25,0.301],[-2.372,0.218],[-2.399,0.122],[-2.29,-0.055],[-2.126,-0.258],[-1.799,-0.517],[0,0],[0,0],[0.055,0.014],[0.054,0.028],[0,0],[4.567,-0.381],[4.867,-0.639],[4.99,-0.925],[4.663,-1.294],[4.144,-1.727],[3.218,-2.205],[0.15,0.014],[0.082,0.137],[-0.013,0.149]],"o":[[3.108,-2.151],[3.953,-1.674],[4.444,-1.294],[4.758,-0.939],[4.717,-0.654],[4.498,-0.422],[-2.863,-0.49],[-3.352,-0.014],[-3.408,0.272],[-3.244,0.435],[-0.628,0.137],[-0.381,0],[-0.218,-0.108],[0.163,-0.272],[0.736,-0.327],[1.036,-0.34],[1.2,-0.327],[1.104,-0.272],[0.872,-0.177],[2.263,-0.409],[3.162,-0.326],[3.558,-0.163],[3.762,0.041],[3.503,0.326],[3.012,0.654],[0,0],[0.3,0.218],[-0.244,0.245],[-0.682,-0.436],[-0.491,-0.286],[-0.477,-0.218],[-0.558,-0.191],[-2.646,-0.735],[-3.339,-0.462],[-3.721,-0.163],[-3.926,0.108],[-3.804,0.395],[-3.517,0.708],[2.018,-0.3],[2.249,-0.299],[2.372,-0.217],[2.399,-0.122],[2.29,0.054],[2.127,0.259],[0,0],[0,0],[-0.055,-0.027],[-0.054,-0.014],[0,0],[-3.845,0.218],[-4.567,0.381],[-4.866,0.64],[-4.989,0.926],[-4.662,1.293],[-4.144,1.729],[-0.136,0.082],[-0.15,-0.014],[-0.109,-0.136],[0.014,-0.15]],"v":[[-56.256,11.55],[-45.664,5.812],[-33.068,1.362],[-19.266,-1.987],[-5.055,-4.376],[8.768,-5.989],[21.406,-6.99],[12.079,-7.745],[1.938,-7.357],[-8.04,-6.295],[-16.873,-5.03],[-18.428,-4.825],[-19.327,-4.989],[-19.327,-5.642],[-17.978,-6.54],[-15.319,-7.541],[-11.965,-8.541],[-8.51,-9.44],[-5.545,-10.113],[-3.664,-10.501],[4.474,-11.604],[14.555,-12.339],[25.535,-12.523],[36.434,-11.971],[46.208,-10.501],[53.835,-7.929],[56.166,-6.459],[56.246,-5.683],[55.47,-5.601],[53.712,-6.683],[52.26,-7.439],[50.705,-8.051],[48.682,-8.664],[39.704,-10.461],[29.113,-11.4],[17.643,-11.481],[6.048,-10.726],[-4.932,-9.072],[-14.502,-6.54],[-8.101,-7.439],[-1.17,-8.215],[5.987,-8.725],[13.021,-8.827],[19.646,-8.358],[25.535,-7.194],[25.003,-6.459],[25.167,-6.132],[25.003,-6.193],[24.84,-6.255],[24.717,-6.091],[12.102,-5.193],[-2.049,-3.662],[-16.833,-1.314],[-31.31,2.015],[-44.519,6.547],[-55.561,12.448],[-55.99,12.55],[-56.338,12.325],[-56.481,11.897]],"c":true},"ix":2},"nm":"Tracé 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0.995999983245,0.709999952129,0.136999990426,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[180.355,199.911],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Groupe 1","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":0,"op":430,"st":0,"bm":0},{"ddd":0,"ind":2,"ty":4,"nm":"Calque de forme 3","tt":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[540,960,0],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[-30.625,6.25],[0,0],[18.75,-3.875],[-22.625,-16.125]],"o":[[0,0],[30.625,-6.25],[0,0],[-18.75,3.875],[22.625,16.125]],"v":[[-56.75,-335.625],[-20.375,-349.375],[26,-354.875],[-17.75,-354.625],[56.75,-354.25]],"c":false},"ix":2},"nm":"Tracé 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"st","c":{"a":0,"k":[0.996078431373,0.709803921569,0.137254901961,1],"ix":3},"o":{"a":0,"k":100,"ix":4},"w":{"a":0,"k":4,"ix":5},"lc":1,"lj":1,"ml":4,"bm":0,"nm":"Contour 1","mn":"ADBE Vector Graphic - Stroke","hd":false},{"ty":"tr","p":{"a":0,"k":[0,0],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Forme 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false},{"ty":"tm","s":{"a":1,"k":[{"i":{"x":[0],"y":[1]},"o":{"x":[0.64],"y":[0]},"t":100,"s":[100]},{"t":168,"s":[0]}],"ix":1},"e":{"a":0,"k":100,"ix":2},"o":{"a":0,"k":0,"ix":3},"m":1,"ix":2,"nm":"Raccorder les tracés 1","mn":"ADBE Vector Filter - Trim","hd":false}],"ip":-85,"op":430,"st":0,"bm":0},{"ddd":0,"ind":3,"ty":4,"nm":"Optique/LRO_logo Silhouettes","td":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.03,"y":0},"t":92,"s":[540.983,536.105,0],"to":[0,6.333,0],"ti":[0,-6.333,0]},{"t":140,"s":[540.983,574.105,0]}],"ix":2},"a":{"a":0,"k":[180.983,122.105,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[101.988,11.68],[101.988,4.648],[89.638,4.648],[89.638,0.161],[100.693,0.161],[100.693,-6.777],[89.638,-6.777],[89.638,-10.848],[101.572,-10.848],[101.572,-17.693],[80.803,-17.693],[80.803,11.68]],"c":true},"ix":2},"nm":"Tracé 1","mn":"ADBE Vector Shape - Group","hd":false},{"ind":1,"ty":"sh","ix":2,"ks":{"a":0,"k":{"i":[[0,0],[0.74,-0.647],[1.017,0],[0.741,0.648],[0,1.619],[0,0],[0,0],[0,0],[-2.081,-2.081],[-4.626,0],[-2.082,2.081],[0,4.393],[0,0],[0,0]],"o":[[0,1.619],[-0.74,0.648],[-1.017,0],[-0.74,-0.647],[0,0],[0,0],[0,0],[0,4.393],[2.082,2.081],[4.625,0],[2.081,-2.081],[0,0],[0,0],[0,0]],"v":[[63.507,0.346],[62.442,3.492],[59.436,4.417],[56.429,3.492],[55.365,0.346],[55.365,-17.693],[46.53,-17.693],[46.53,-0.023],[49.63,9.043],[59.436,12.142],[69.242,9.043],[72.342,-0.023],[72.342,-17.693],[63.507,-17.693]],"c":true},"ix":2},"nm":"Tracé 2","mn":"ADBE Vector Shape - Group","hd":false},{"ind":2,"ty":"sh","ix":3,"ks":{"a":0,"k":{"i":[[0,-4.395],[4.163,0],[0,4.394],[-4.163,0]],"o":[[0,4.394],[-4.163,0],[0,-4.395],[4.163,0]],"v":[[30.564,-3.122],[24.597,4.741],[18.631,-3.122],[24.597,-10.939]],"c":true},"ix":2},"nm":"Tracé 3","mn":"ADBE Vector Shape - Group","hd":false},{"ind":3,"ty":"sh","ix":4,"ks":{"a":0,"k":{"i":[[0,9.39],[9.251,0],[0,-9.391],[-9.251,0],[0,0],[-1.851,-1.158],[0,0],[0.463,1.388]],"o":[[0,-9.391],[-9.251,0],[0,9.39],[0.462,0],[0.695,2.774],[0,0],[-1.155,-0.694],[0,0]],"v":[[39.585,-3.031],[24.597,-18.156],[9.61,-3.031],[24.597,12.142],[25.522,12.095],[29.547,18.156],[36.947,13.53],[33.71,9.598]],"c":true},"ix":2},"nm":"Tracé 4","mn":"ADBE Vector Shape - Group","hd":false},{"ind":4,"ty":"sh","ix":5,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0]],"v":[[2.507,-17.693],[-6.327,-17.693],[-6.327,11.68],[2.507,11.68]],"c":true},"ix":2},"nm":"Tracé 5","mn":"ADBE Vector Shape - Group","hd":false},{"ind":5,"ty":"sh","ix":6,"ks":{"a":0,"k":{"i":[[0,0]],"o":[[0,0]],"v":[[2.507,11.68]],"c":false},"ix":2},"nm":"Tracé 6","mn":"ADBE Vector Shape - Group","hd":false},{"ind":6,"ty":"sh","ix":7,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[-12.586,-10.848],[-12.586,-17.693],[-36.407,-17.693],[-36.407,-10.848],[-28.914,-10.848],[-28.914,11.68],[-20.079,11.68],[-20.079,-10.848]],"c":true},"ix":2},"nm":"Tracé 7","mn":"ADBE Vector Shape - Group","hd":false},{"ind":7,"ty":"sh","ix":8,"ks":{"a":0,"k":{"i":[[0,-1.387],[0.925,-0.695],[1.573,0],[0,0],[0,0],[0,0],[-0.694,-0.508]],"o":[[0,1.249],[-0.647,0.508],[0,0],[0,0],[0,0],[1.758,0],[0.925,0.694]],"v":[[-49.757,-7.518],[-51.099,-4.603],[-54.244,-3.956],[-56.048,-3.956],[-56.048,-11.079],[-54.244,-11.079],[-51.099,-10.432]],"c":true},"ix":2},"nm":"Tracé 8","mn":"ADBE Vector Shape - Group","hd":false},{"ind":8,"ty":"sh","ix":9,"ks":{"a":0,"k":{"i":[[0,3.931],[2.267,1.666],[2.775,0],[0,0],[0,0],[0,0],[0,0],[0,0],[-2.266,1.666]],"o":[[0,-3.931],[-2.266,-1.665],[0,0],[0,0],[0,0],[0,0],[0,0],[2.312,0],[2.267,-1.665]],"v":[[-40.922,-7.518],[-44.438,-15.474],[-53.041,-17.693],[-64.883,-17.693],[-64.883,11.68],[-56.048,11.68],[-56.048,2.659],[-53.041,2.659],[-44.438,0.439]],"c":true},"ix":2},"nm":"Tracé 9","mn":"ADBE Vector Shape - Group","hd":false},{"ind":9,"ty":"sh","ix":10,"ks":{"a":0,"k":{"i":[[0,-4.395],[4.163,0],[0,4.394],[-4.163,0]],"o":[[0,4.394],[-4.163,0],[0,-4.395],[4.163,0]],"v":[[-81.034,-3.122],[-87.001,4.741],[-92.968,-3.122],[-87.001,-10.939]],"c":true},"ix":2},"nm":"Tracé 10","mn":"ADBE Vector Shape - Group","hd":false},{"ind":10,"ty":"sh","ix":11,"ks":{"a":0,"k":{"i":[[0,9.39],[9.251,0],[0,-9.391],[-9.251,0]],"o":[[0,-9.391],[-9.251,0],[0,9.39],[9.251,0]],"v":[[-72.013,-3.031],[-87.001,-18.156],[-101.988,-3.031],[-87.001,12.142]],"c":true},"ix":2},"nm":"Tracé 11","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"mm","mm":1,"nm":"Fusionner les tracés 1","mn":"ADBE Vector Filter - Merge","hd":false},{"ty":"fl","c":{"a":0,"k":[1,1,1,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[180.983,122.105],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Groupe 1","np":13,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":92,"op":430,"st":0,"bm":0},{"ddd":0,"ind":4,"ty":4,"nm":"Calque de forme 2","tt":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[541.077,965.5,0],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[107.75,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[202,67],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[1,1,1,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[-1,-377.5],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":92,"op":430,"st":0,"bm":0},{"ddd":0,"ind":5,"ty":4,"nm":"La rochelle/LRO_logo Silhouettes","td":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.03,"y":0},"t":92,"s":[540.712,555.669,0],"to":[0,-3.917,0],"ti":[0,3.917,0]},{"t":140,"s":[540.712,532.169,0]}],"ix":2},"a":{"a":0,"k":[180.712,80.669,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[82.626,10.835],[97.02,10.835],[97.02,7.166],[86.513,7.166],[86.513,1.803],[96.611,1.803],[96.611,-1.772],[86.513,-1.772],[86.513,-7.228],[97.02,-7.228],[97.02,-10.803],[82.626,-10.803]],"c":true},"ix":2},"nm":"Tracé 1","mn":"ADBE Vector Shape - Group","hd":false},{"ind":1,"ty":"sh","ix":2,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[66.945,10.835],[80.084,10.835],[80.084,7.166],[70.833,7.166],[70.833,-10.803],[66.945,-10.803]],"c":true},"ix":2},"nm":"Tracé 2","mn":"ADBE Vector Shape - Group","hd":false},{"ind":2,"ty":"sh","ix":3,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[51.266,10.835],[64.404,10.835],[64.404,7.166],[55.154,7.166],[55.154,-10.803],[51.266,-10.803]],"c":true},"ix":2},"nm":"Tracé 3","mn":"ADBE Vector Shape - Group","hd":false},{"ind":3,"ty":"sh","ix":4,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[33.165,10.835],[47.561,10.835],[47.561,7.166],[37.055,7.166],[37.055,1.803],[47.152,1.803],[47.152,-1.772],[37.055,-1.772],[37.055,-7.228],[47.561,-7.228],[47.561,-10.803],[33.165,-10.803]],"c":true},"ix":2},"nm":"Tracé 4","mn":"ADBE Vector Shape - Group","hd":false},{"ind":4,"ty":"sh","ix":5,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[11.208,10.835],[15.096,10.835],[15.096,1.803],[24.566,1.803],[24.566,10.835],[28.456,10.835],[28.456,-10.803],[24.566,-10.803],[24.566,-1.772],[15.096,-1.772],[15.096,-10.803],[11.208,-10.803]],"c":true},"ix":2},"nm":"Tracé 5","mn":"ADBE Vector Shape - Group","hd":false},{"ind":5,"ty":"sh","ix":6,"ks":{"a":0,"k":{"i":[[-7.119,0],[-1.725,4.045],[0,0],[2.791,0],[0,4.296],[-4.579,0],[-0.815,-2.854],[0,0],[4.298,0],[0,-5.927]],"o":[[4.296,0],[0,0],[-1.16,2.917],[-4.642,0],[0,-4.014],[2.822,0],[0,0],[-1.756,-4.045],[-7.119,0],[0,5.927]],"v":[[-1.37,11.148],[8.1,4.908],[4.493,3.434],[-1.37,7.448],[-7.988,-0.141],[-1.434,-7.448],[4.43,-3.497],[8.068,-4.939],[-1.402,-11.148],[-11.846,0.016]],"c":true},"ix":2},"nm":"Tracé 6","mn":"ADBE Vector Shape - Group","hd":false},{"ind":6,"ty":"sh","ix":7,"ks":{"a":0,"k":{"i":[[4.641,0],[0,4.077],[-4.641,0],[0,-4.077]],"o":[[-4.641,0],[0,-4.077],[4.641,0],[0,4.077]],"v":[[-24.896,7.699],[-31.23,0.016],[-24.896,-7.667],[-18.561,0.016]],"c":true},"ix":2},"nm":"Tracé 7","mn":"ADBE Vector Shape - Group","hd":false},{"ind":7,"ty":"sh","ix":8,"ks":{"a":0,"k":{"i":[[-7.15,0],[0,5.896],[7.15,0],[0,-5.896]],"o":[[7.15,0],[0,-5.896],[-7.15,0],[0,5.896]],"v":[[-24.896,11.148],[-14.452,0.016],[-24.896,-11.117],[-35.339,0.016]],"c":true},"ix":2},"nm":"Tracé 8","mn":"ADBE Vector Shape - Group","hd":false},{"ind":8,"ty":"sh","ix":9,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,-1.757],[2.07,-0.095]],"o":[[0,0],[0,0],[2.227,0],[0,1.63],[0,0]],"v":[[-48.449,-1.583],[-48.449,-7.291],[-45.346,-7.291],[-41.738,-4.374],[-45.031,-1.583]],"c":true},"ix":2},"nm":"Tracé 9","mn":"ADBE Vector Shape - Group","hd":false},{"ind":9,"ty":"sh","ix":10,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,2.728],[4.045,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[2.446,-0.847],[0,-4.015],[0,0],[0,0]],"v":[[-52.369,10.866],[-48.481,10.866],[-48.481,1.584],[-45.848,1.584],[-40.516,10.866],[-36.094,10.866],[-42.115,1.208],[-37.882,-4.437],[-45.376,-10.772],[-52.369,-10.772]],"c":true},"ix":2},"nm":"Tracé 10","mn":"ADBE Vector Shape - Group","hd":false},{"ind":10,"ty":"sh","ix":11,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0]],"v":[[-76.292,2.807],[-73.408,-5.064],[-70.521,2.807]],"c":true},"ix":2},"nm":"Tracé 11","mn":"ADBE Vector Shape - Group","hd":false},{"ind":11,"ty":"sh","ix":12,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[-83.536,10.835],[-79.302,10.835],[-77.609,6.131],[-69.204,6.131],[-67.542,10.835],[-63.34,10.835],[-71.964,-10.803],[-74.88,-10.803]],"c":true},"ix":2},"nm":"Tracé 12","mn":"ADBE Vector Shape - Group","hd":false},{"ind":12,"ty":"sh","ix":13,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[-97.02,10.835],[-83.882,10.835],[-83.882,7.166],[-93.132,7.166],[-93.132,-10.803],[-97.02,-10.803]],"c":true},"ix":2},"nm":"Tracé 13","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"mm","mm":1,"nm":"Fusionner les tracés 1","mn":"ADBE Vector Filter - Merge","hd":false},{"ty":"fl","c":{"a":0,"k":[0.2,0.2,0.2,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[180.712,80.669],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Groupe 1","np":15,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":92,"op":430,"st":0,"bm":0},{"ddd":0,"ind":6,"ty":4,"nm":"Calque de forme 1","tt":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[537,955,0],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[212,44],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[1,1,1,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[3,-433],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":92,"op":430,"st":0,"bm":0},{"ddd":0,"ind":7,"ty":4,"nm":"eye reflect/LRO_logo Silhouettes","sr":1,"ks":{"o":{"a":1,"k":[{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":92,"s":[0]},{"t":96,"s":[100]}],"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[540.32,477.592,0],"ix":2},"a":{"a":0,"k":[180.32,26.092,0],"ix":1},"s":{"a":1,"k":[{"i":{"x":[0.08,0.08,0.08],"y":[1,1,1]},"o":{"x":[0.37,0.37,0.37],"y":[0,0,0]},"t":92,"s":[100,0,100]},{"t":140,"s":[100,100,100]}],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[-1.674,0],[0,1.662],[1.674,0],[0,-1.663]],"o":[[1.674,0],[0,-1.663],[-1.674,0],[0,1.662]],"v":[[0,3.01],[3.032,0.001],[0,-3.01],[-3.031,0.001]],"c":true},"ix":2},"nm":"Tracé 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[1,1,1,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[180.32,26.092],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Groupe 1","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":92,"op":430,"st":0,"bm":0},{"ddd":0,"ind":8,"ty":4,"nm":"black eye/LRO_logo Silhouettes","sr":1,"ks":{"o":{"a":1,"k":[{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":92,"s":[0]},{"t":96,"s":[100]}],"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[540.572,482.86,0],"ix":2},"a":{"a":0,"k":[180.572,31.36,0],"ix":1},"s":{"a":1,"k":[{"i":{"x":[0.08,0.08,0.08],"y":[1,1,1]},"o":{"x":[0.37,0.37,0.37],"y":[0,0,0]},"t":92,"s":[100,0,100]},{"t":140,"s":[100,100,100]}],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[-3.488,0],[0,3.464],[3.487,0],[0,-3.464]],"o":[[3.487,0],[0,-3.464],[-3.488,0],[0,3.464]],"v":[[0.001,6.272],[6.315,0],[0.001,-6.272],[-6.315,0]],"c":true},"ix":2},"nm":"Tracé 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0.2,0.2,0.2,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[180.572,31.36],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Groupe 1","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":92,"op":430,"st":0,"bm":0},{"ddd":0,"ind":9,"ty":4,"nm":"white eye/LRO_logo Silhouettes","sr":1,"ks":{"o":{"a":1,"k":[{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":92,"s":[0]},{"t":96,"s":[100]}],"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[540.572,482.86,0],"ix":2},"a":{"a":0,"k":[180.572,31.36,0],"ix":1},"s":{"a":1,"k":[{"i":{"x":[0.08,0.08,0.08],"y":[1,1,1]},"o":{"x":[0.37,0.37,0.37],"y":[0,0,0]},"t":92,"s":[100,0,100]},{"t":140,"s":[100,100,100]}],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[-6,0],[0,5.958],[5.999,0],[0,-5.958]],"o":[[5.999,0],[0,-5.958],[-6,0],[0,5.958]],"v":[[0.001,10.788],[10.862,0],[0.001,-10.788],[-10.862,0]],"c":true},"ix":2},"nm":"Tracé 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[1,1,1,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[180.572,31.36],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Groupe 1","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":92,"op":430,"st":0,"bm":0},{"ddd":0,"ind":10,"ty":4,"nm":"house/LRO_logo Silhouettes","sr":1,"ks":{"o":{"a":1,"k":[{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":40,"s":[0]},{"t":80,"s":[100]}],"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[540.32,477.416,0],"ix":2},"a":{"a":0,"k":[180.32,25.916,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[-1.133,1.045],[0,0],[-2.113,-1.951],[0,0],[0,-1.541],[0,0],[3.048,0],[0,0],[0,3.048]],"o":[[0,-1.541],[0,0],[2.114,-1.951],[0,0],[1.132,1.045],[0,0],[0,3.048],[0,0],[-3.048,0],[0,0]],"v":[[-22.736,-2.277],[-20.959,-6.333],[-3.741,-22.218],[3.744,-22.218],[20.96,-6.333],[22.736,-2.277],[22.736,18.65],[17.217,24.169],[-17.217,24.169],[-22.736,18.65]],"c":true},"ix":2},"nm":"Tracé 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0.995999983245,0.709999952129,0.136999990426,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[180.32,25.673],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Groupe 1","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":0,"op":430,"st":0,"bm":0}]},{"id":"comp_2","layers":[{"ddd":0,"ind":1,"ty":5,"nm":"e","td":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.62,"y":0},"t":232,"s":[692.825,1045.112,0],"to":[0,-10,0],"ti":[0,10,0]},{"i":{"x":0.09,"y":0.09},"o":{"x":0.62,"y":0.62},"t":272,"s":[692.825,985.112,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.09,"y":1},"o":{"x":0.21,"y":0},"t":360,"s":[692.825,985.112,0],"to":[0,-16.667,0],"ti":[0,16.667,0]},{"t":414,"s":[692.825,885.112,0]}],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"t":{"d":{"k":[{"s":{"s":73,"f":"GTSectraDisplay-Super","t":"e","j":2,"tr":0,"lh":87.6,"ls":0,"fc":[0.2,0.2,0.2]},"t":0}]},"p":{},"m":{"g":1,"a":{"a":0,"k":[0,0],"ix":2}},"a":[]},"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":2,"ty":4,"nm":"bienvenue mask 9","tt":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[526.5,960,0],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[383,71],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[0.2,0.2,0.2,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[13.5,-8.5],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":3,"ty":5,"nm":"u","td":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.39,"y":0},"t":228,"s":[654.063,1045.112,0],"to":[0,-10,0],"ti":[0,10,0]},{"i":{"x":0.09,"y":0.09},"o":{"x":0.167,"y":0.167},"t":268,"s":[654.063,985.112,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.09,"y":1},"o":{"x":0.21,"y":0},"t":360,"s":[654.063,985.112,0],"to":[0,-16.667,0],"ti":[0,16.667,0]},{"t":414,"s":[654.063,885.112,0]}],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"t":{"d":{"k":[{"s":{"s":73,"f":"GTSectraDisplay-Super","t":"u","j":2,"tr":0,"lh":87.6,"ls":0,"fc":[0.2,0.2,0.2]},"t":0}]},"p":{},"m":{"g":1,"a":{"a":0,"k":[0,0],"ix":2}},"a":[]},"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":4,"ty":4,"nm":"bienvenue mask 8","tt":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[526.5,960,0],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[383,71],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[0.2,0.2,0.2,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[13.5,-8.5],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":5,"ty":5,"nm":"n","td":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.39,"y":0},"t":224,"s":[610.445,1045.112,0],"to":[0,-10,0],"ti":[0,10,0]},{"i":{"x":0.09,"y":0.09},"o":{"x":0.167,"y":0.167},"t":264,"s":[610.445,985.112,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.09,"y":1},"o":{"x":0.21,"y":0},"t":360,"s":[610.445,985.112,0],"to":[0,-16.667,0],"ti":[0,16.667,0]},{"t":414,"s":[610.445,885.112,0]}],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"t":{"d":{"k":[{"s":{"s":73,"f":"GTSectraDisplay-Super","t":"n","j":2,"tr":0,"lh":87.6,"ls":0,"fc":[0.2,0.2,0.2]},"t":0}]},"p":{},"m":{"g":1,"a":{"a":0,"k":[0,0],"ix":2}},"a":[]},"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":6,"ty":4,"nm":"bienvenue mask 7","tt":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[526.5,960,0],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[383,71],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[0.2,0.2,0.2,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[13.5,-8.5],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":7,"ty":5,"nm":"e","td":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.39,"y":0},"t":220,"s":[570.258,1045.112,0],"to":[0,-10,0],"ti":[0,10,0]},{"i":{"x":0.09,"y":0.09},"o":{"x":0.167,"y":0.167},"t":260,"s":[570.258,985.112,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.09,"y":1},"o":{"x":0.21,"y":0},"t":360,"s":[570.258,985.112,0],"to":[0,-16.667,0],"ti":[0,16.667,0]},{"t":414,"s":[570.258,885.112,0]}],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"t":{"d":{"k":[{"s":{"s":73,"f":"GTSectraDisplay-Super","t":"e","j":2,"tr":0,"lh":87.6,"ls":0,"fc":[0.2,0.2,0.2]},"t":0}]},"p":{},"m":{"g":1,"a":{"a":0,"k":[0,0],"ix":2}},"a":[]},"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":8,"ty":4,"nm":"bienvenue mask 6","tt":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[526.5,960,0],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[383,71],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[0.2,0.2,0.2,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[13.5,-8.5],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":9,"ty":5,"nm":"v","td":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.39,"y":0},"t":216,"s":[535.584,1045.112,0],"to":[0,-10,0],"ti":[0,10,0]},{"i":{"x":0.09,"y":0.09},"o":{"x":0.167,"y":0.167},"t":256,"s":[535.584,985.112,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.09,"y":1},"o":{"x":0.21,"y":0},"t":360,"s":[535.584,985.112,0],"to":[0,-16.667,0],"ti":[0,16.667,0]},{"t":414,"s":[535.584,885.112,0]}],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"t":{"d":{"k":[{"s":{"s":73,"f":"GTSectraDisplay-Super","t":"v","j":2,"tr":0,"lh":87.6,"ls":0,"fc":[0.2,0.2,0.2]},"t":0}]},"p":{},"m":{"g":1,"a":{"a":0,"k":[0,0],"ix":2}},"a":[]},"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":10,"ty":4,"nm":"bienvenue mask 5","tt":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[526.5,960,0],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[383,71],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[0.2,0.2,0.2,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[13.5,-8.5],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":11,"ty":5,"nm":"n","td":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.39,"y":0},"t":212,"s":[497.441,1045.112,0],"to":[0,-10,0],"ti":[0,10,0]},{"i":{"x":0.09,"y":0.09},"o":{"x":0.167,"y":0.167},"t":252,"s":[497.441,985.112,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.09,"y":1},"o":{"x":0.21,"y":0},"t":360,"s":[497.441,985.112,0],"to":[0,-16.667,0],"ti":[0,16.667,0]},{"t":414,"s":[497.441,885.112,0]}],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"t":{"d":{"k":[{"s":{"s":73,"f":"GTSectraDisplay-Super","t":"n","j":2,"tr":0,"lh":87.6,"ls":0,"fc":[0.2,0.2,0.2]},"t":0}]},"p":{},"m":{"g":1,"a":{"a":0,"k":[0,0],"ix":2}},"a":[]},"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":12,"ty":4,"nm":"bienvenue mask 4","tt":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[526.5,960,0],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[383,71],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[0.2,0.2,0.2,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[13.5,-8.5],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":13,"ty":5,"nm":"e","td":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.39,"y":0},"t":208,"s":[457.254,1045.112,0],"to":[0,-10,0],"ti":[0,10,0]},{"i":{"x":0.09,"y":0.09},"o":{"x":0.167,"y":0.167},"t":248,"s":[457.254,985.112,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.09,"y":1},"o":{"x":0.21,"y":0},"t":360,"s":[457.254,985.112,0],"to":[0,-16.667,0],"ti":[0,16.667,0]},{"t":414,"s":[457.254,885.112,0]}],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"t":{"d":{"k":[{"s":{"s":73,"f":"GTSectraDisplay-Super","t":"e","j":2,"tr":0,"lh":87.6,"ls":0,"fc":[0.2,0.2,0.2]},"t":0}]},"p":{},"m":{"g":1,"a":{"a":0,"k":[0,0],"ix":2}},"a":[]},"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":14,"ty":4,"nm":"bienvenue mask 3","tt":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[526.5,960,0],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[383,71],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[0.2,0.2,0.2,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[13.5,-8.5],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":15,"ty":5,"nm":"i","td":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.39,"y":0},"t":204,"s":[427.835,1045.112,0],"to":[0,-10,0],"ti":[0,10,0]},{"i":{"x":0.09,"y":0.09},"o":{"x":0.167,"y":0.167},"t":244,"s":[427.835,985.112,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.09,"y":1},"o":{"x":0.21,"y":0},"t":360,"s":[427.835,985.112,0],"to":[0,-16.667,0],"ti":[0,16.667,0]},{"t":414,"s":[427.835,885.112,0]}],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"t":{"d":{"k":[{"s":{"s":73,"f":"GTSectraDisplay-Super","t":"i","j":2,"tr":0,"lh":87.6,"ls":0,"fc":[0.2,0.2,0.2]},"t":0}]},"p":{},"m":{"g":1,"a":{"a":0,"k":[0,0],"ix":2}},"a":[]},"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":16,"ty":4,"nm":"bienvenue mask 2","tt":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[526.5,960,0],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[383,71],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[0.2,0.2,0.2,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[13.5,-8.5],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":17,"ty":5,"nm":"B","td":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.39,"y":0},"t":200,"s":[392.248,1045.112,0],"to":[0,-10,0],"ti":[0,10,0]},{"i":{"x":0.09,"y":0.09},"o":{"x":0.39,"y":0.39},"t":240,"s":[392.248,985.112,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.09,"y":1},"o":{"x":0.21,"y":0},"t":360,"s":[392.248,985.112,0],"to":[0,-16.667,0],"ti":[0,16.667,0]},{"t":414,"s":[392.248,885.112,0]}],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"t":{"d":{"k":[{"s":{"s":73,"f":"GTSectraDisplay-Super","t":"B","j":2,"tr":0,"lh":87.6,"ls":0,"fc":[0.2,0.2,0.2]},"t":0}]},"p":{},"m":{"g":1,"a":{"a":0,"k":[0,0],"ix":2}},"a":[]},"ip":210,"op":430,"st":0,"bm":0},{"ddd":0,"ind":18,"ty":4,"nm":"bienvenue mask","tt":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[526.5,960,0],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[383,71],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[0.2,0.2,0.2,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[13.5,-8.5],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":210,"op":430,"st":0,"bm":0}]}],"fonts":{"list":[{"fName":"GTSectraDisplay-Super","fFamily":"GT Sectra Display","fStyle":"Super","ascent":70.9991455078125}]},"layers":[{"ddd":0,"ind":1,"ty":0,"nm":"Précomp. 3","refId":"comp_0","sr":2,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[412,823,0],"ix":2},"a":{"a":0,"k":[412,823,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"w":824,"h":1646,"ip":-152,"op":708,"st":-152,"bm":0},{"ddd":0,"ind":2,"ty":0,"nm":"Précomp. 1","refId":"comp_1","sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[412,878,0],"ix":2},"a":{"a":0,"k":[540,960,0],"ix":1},"s":{"a":0,"k":[124.444,124.444,100],"ix":6}},"ao":0,"w":1080,"h":1920,"ip":0,"op":430,"st":0,"bm":0},{"ddd":0,"ind":3,"ty":0,"nm":"Précomp. 2","refId":"comp_2","sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[412,823,0],"ix":2},"a":{"a":0,"k":[540,960,0],"ix":1},"s":{"a":0,"k":[120,120,100],"ix":6}},"ao":0,"w":1080,"h":1920,"ip":-23,"op":380,"st":-50,"bm":0},{"ddd":0,"ind":4,"ty":4,"nm":"Overlay","sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0.03,"y":1},"o":{"x":0.5,"y":0},"t":140,"s":[412,823,0],"to":[0,-185.333,0],"ti":[0,185.333,0]},{"t":210,"s":[412,-289,0]}],"ix":2},"a":{"a":0,"k":[0,0,0],"ix":1},"s":{"a":0,"k":[114,129,100],"ix":6}},"ao":0,"ef":[{"ty":5,"nm":"Bruit TLS","np":8,"mn":"ADBE Noise HLS2","ix":1,"en":1,"ef":[{"ty":7,"nm":"Bruit","mn":"ADBE Noise HLS2-0001","ix":1,"v":{"a":0,"k":1,"ix":1}},{"ty":0,"nm":"Teinte","mn":"ADBE Noise HLS2-0002","ix":2,"v":{"a":0,"k":0,"ix":2}},{"ty":0,"nm":"Luminosité","mn":"ADBE Noise HLS2-0003","ix":3,"v":{"a":0,"k":3,"ix":3}},{"ty":0,"nm":"Saturation","mn":"ADBE Noise HLS2-0004","ix":4,"v":{"a":0,"k":0,"ix":4}},{"ty":0,"nm":"Taille du grain","mn":"ADBE Noise HLS2-0005","ix":5,"v":{"a":0,"k":0.24,"ix":5}},{"ty":0,"nm":"Phase de bruit","mn":"ADBE Noise HLS2-0006","ix":6,"v":{"a":0,"k":0,"ix":6}}]}],"shapes":[{"ty":"gr","it":[{"ty":"rc","d":1,"s":{"a":0,"k":[750,1334],"ix":2},"p":{"a":0,"k":[0,0],"ix":3},"r":{"a":0,"k":0,"ix":4},"nm":"Tracé rectangulaire 1","mn":"ADBE Vector Shape - Rect","hd":false},{"ty":"fl","c":{"a":0,"k":[0.078431372549,0.223529411765,0.192156862745,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fond 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[0,0],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transformer "}],"nm":"Rectangle 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":0,"op":306,"st":0,"bm":0}],"markers":[],"chars":[{"ch":"B","size":73,"style":"Super","w":61.3,"data":{"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[-4.4,3.28],[0,6.025],[0.866,2.041],[2.1,1.606],[3.466,1.072],[5.2,0.234],[-3.234,0.939],[-2,1.477],[-0.9,2.012],[0,2.348],[0.833,1.845],[1.633,1.475],[2.433,0.906],[3.266,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[8.066,-0.803],[4.4,-3.28],[0,-2.075],[-0.867,-2.041],[-2.1,-1.606],[-3.467,-1.07],[4.666,0],[3.233,-0.939],[2,-1.475],[0.9,-2.012],[0,-1.878],[-0.834,-1.844],[-1.634,-1.475],[-2.434,-0.906],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[36,0],[54.7,-6.123],[61.3,-20.081],[60,-26.255],[55.55,-31.727],[47.2,-35.744],[34.2,-37.7],[46.05,-39.108],[53.9,-42.731],[58.25,-47.964],[59.6,-54.505],[58.35,-60.089],[54.65,-65.069],[48.55,-68.641],[40,-70],[2,-70],[2,-67.5],[6,-66.5],[6,-3.5],[2,-2.5],[2,0]],"c":true},"ix":2},"nm":"B","mn":"ADBE Vector Shape - Group","hd":false},{"ind":1,"ty":"sh","ix":2,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[-1.867,-2.633],[0,-5.533],[0.4,-2.1],[0.733,-1.566],[1.033,-0.866],[1.2,0]],"o":[[0,0],[0,0],[2.4,0],[1.866,2.634],[0,2.467],[-0.4,2.1],[-0.734,1.567],[-1.034,0.867],[0,0]],"v":[[28,-3.5],[28,-36],[30.1,-36],[36.5,-32.05],[39.3,-19.8],[38.7,-12.95],[37,-7.45],[34.35,-3.8],[31,-2.5]],"c":true},"ix":2},"nm":"B","mn":"ADBE Vector Shape - Group","hd":false},{"ind":2,"ty":"sh","ix":3,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[-1.067,-2.3],[0,-4.066],[1.466,-2.9],[2.066,0]],"o":[[0,0],[0,0],[2.266,0],[1.066,2.3],[0,4.867],[-1.467,2.9],[0,0]],"v":[[28,-38.5],[28,-66.5],[31,-67.5],[36,-64.05],[37.6,-54.5],[35.4,-42.85],[30.1,-38.5]],"c":true},"ix":2},"nm":"B","mn":"ADBE Vector Shape - Group","hd":false}],"nm":"B","np":6,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}]},"fFamily":"GT Sectra Display"},{"ch":"i","size":73,"style":"Super","w":33.2,"data":{"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[31.2,0],[31.2,-2.5],[27.2,-3.5],[27.2,-49.5],[24.7,-49.5],[3,-45.856],[3.3,-43.1],[7.2,-43.1],[7.2,-3.5],[3.2,-2.5],[3.2,0]],"c":true},"ix":2},"nm":"i","mn":"ADBE Vector Shape - Group","hd":false},{"ind":1,"ty":"sh","ix":2,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[8.7,-63.4],[9.7,-54.767],[13.7,-54],[25.3,-54],[26.8,-62.2],[26.1,-70.4],[21.7,-71.3],[10.2,-70.4]],"c":true},"ix":2},"nm":"i","mn":"ADBE Vector Shape - Group","hd":false}],"nm":"i","np":5,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}]},"fFamily":"GT Sectra Display"},{"ch":"e","size":73,"style":"Super","w":50.9,"data":{"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[-1.834,1.067],[-1.667,1.234],[-1.6,1.534],[-1.734,1.934],[0,0],[1.5,-0.366],[2.266,0],[1.6,0.5],[1.4,1.067],[1.066,1.634],[0.6,2.267],[0,0],[0,0],[1.266,2.3],[1.9,1.434],[2.3,0.634],[2.066,0],[3.266,-1.6],[2.433,-2.4],[1.433,-3.2],[0,-3.866],[-1.267,-2.833],[-2.2,-2.033],[-3.067,-1.1],[-3.6,0]],"o":[[1.833,-1.066],[1.666,-1.233],[1.6,-1.533],[0,0],[-1.867,0.934],[-1.5,0.367],[-1.734,0],[-1.6,-0.5],[-1.4,-1.066],[-1.067,-1.633],[0,0],[0,0],[0,-3.333],[-1.267,-2.3],[-1.9,-1.433],[-2.3,-0.633],[-3.667,0.667],[-3.267,1.6],[-2.434,2.4],[-1.434,3.2],[0,3.467],[1.266,2.834],[2.2,2.034],[3.066,1.1],[2.066,-1]],"v":[[33.35,-1.6],[38.6,-5.05],[43.5,-9.2],[48.5,-14.4],[47.1,-16.3],[42.05,-14.35],[36.4,-13.8],[31.4,-14.55],[26.9,-16.9],[23.2,-20.95],[20.7,-26.8],[48.9,-26.8],[48.9,-31.9],[47,-40.35],[42.25,-45.95],[35.95,-49.05],[29.4,-50],[19,-46.6],[10.45,-40.6],[4.65,-32.2],[2.5,-21.6],[4.4,-12.15],[9.6,-4.85],[17.5,-0.15],[27.5,1.5]],"c":true},"ix":2},"nm":"e","mn":"ADBE Vector Shape - Group","hd":false},{"ind":1,"ty":"sh","ix":2,"ks":{"a":0,"k":{"i":[[-0.767,1.767],[-1.534,0],[-0.634,-1.333],[0,-3.666],[0,0],[0,0],[0,1.867]],"o":[[0.766,-1.766],[1.333,0],[0.633,1.334],[0,0],[0,0],[-0.2,-1.466],[0,-4.466]],"v":[[21.05,-43.65],[24.5,-46.3],[27.45,-44.3],[28.4,-36.8],[28.4,-29.3],[20.2,-29.3],[19.9,-34.3]],"c":true},"ix":2},"nm":"e","mn":"ADBE Vector Shape - Group","hd":false}],"nm":"e","np":5,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}]},"fFamily":"GT Sectra Display"},{"ch":"n","size":73,"style":"Super","w":61.7,"data":{"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[-0.734,0.3],[-1,0],[-0.434,-0.666],[0,-1],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0.033,1.134],[0.166,0.867],[0.333,0.634],[0.6,0.6],[1.466,0.567],[3,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0.733,-0.466],[0.733,-0.3],[0.933,0],[0.433,0.667],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,-1.666],[-0.034,-1.133],[-0.167,-0.866],[-0.334,-0.633],[-1,-1.066],[-1.467,-0.566],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[29.7,0],[29.7,-2.5],[27.2,-3.5],[27.2,-36.8],[28.7,-37.7],[30.9,-38.85],[33.5,-39.3],[35.55,-38.3],[36.2,-35.8],[36.2,-3.5],[33.7,-2.5],[33.7,0],[61.2,0],[61.2,-2.5],[57.2,-3.5],[57.2,-35.4],[57.15,-39.6],[56.85,-42.6],[56.1,-44.85],[54.7,-46.7],[51,-49.15],[44.3,-50],[27.2,-39.4],[27.2,-49.5],[24.7,-49.5],[3,-45.856],[3.3,-43.1],[7.2,-43.1],[7.2,-3.5],[3.2,-2.5],[3.2,0]],"c":true},"ix":2},"nm":"n","mn":"ADBE Vector Shape - Group","hd":false}],"nm":"n","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}]},"fFamily":"GT Sectra Display"},{"ch":"v","size":73,"style":"Super","w":54.8,"data":{"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[36.7,-11.3],[25.2,-45],[29.8,-46],[29.8,-48.5],[0.5,-48.5],[0.5,-46],[3,-45],[19.7,2.5],[37.4,-2],[51.3,-45],[54.3,-46],[54.3,-48.5],[43,-48.5],[43,-46],[47.6,-45]],"c":true},"ix":2},"nm":"v","mn":"ADBE Vector Shape - Group","hd":false}],"nm":"v","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}]},"fFamily":"GT Sectra Display"},{"ch":"u","size":73,"style":"Super","w":60.8,"data":{"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0.133,1.067],[0,1.934],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0.7,-0.3],[0.733,0],[0,2.6],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[-0.067,-1.197],[-0.2,-0.897],[-0.367,-0.666],[-0.6,-0.598],[-1.767,-0.631],[-2.534,0],[0,0],[0,0],[0,0]],"o":[[0,0],[-0.334,-1.333],[-0.134,-1.066],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[-0.667,0.334],[-0.7,0.3],[-2.467,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,1.663],[0.066,1.197],[0.2,0.898],[0.366,0.666],[1,0.998],[1.766,0.63],[0,0],[0,0],[0,0],[0,0]],"v":[[58.5,-6.1],[55.4,-6.1],[54.7,-9.7],[54.5,-14.2],[54.5,-49.5],[52.1,-49.5],[31,-45.4],[31,-43],[34.5,-43],[34.5,-11.3],[33.9,-11],[31.85,-10.05],[29.7,-9.6],[26,-13.5],[26,-49.5],[23.5,-49.5],[1.5,-45.4],[1.5,-43],[5,-43],[5,-13.566],[5.1,-9.275],[5.5,-6.133],[6.35,-3.788],[7.8,-1.892],[11.95,0.553],[18.4,1.5],[35,-8.8],[37,0.8],[58.8,-3.6]],"c":true},"ix":2},"nm":"u","mn":"ADBE Vector Shape - Group","hd":false}],"nm":"u","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}]},"fFamily":"GT Sectra Display"}]};

/***/ }),

/***/ "./store/actions/homeanimation.js":
/*!****************************************!*\
  !*** ./store/actions/homeanimation.js ***!
  \****************************************/
/*! exports provided: HOME_ANIMATION_COUNT, homeAnimationCount */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "HOME_ANIMATION_COUNT", function() { return HOME_ANIMATION_COUNT; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "homeAnimationCount", function() { return homeAnimationCount; });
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

/***/ 3:
/*!******************************!*\
  !*** multi ./pages/index.js ***!
  \******************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! /home/zamama/code/01-Projects/01-NextJsWebsites/la-rochelle-optique/pages/index.js */"./pages/index.js");


/***/ }),

/***/ "core-js/library/fn/json/stringify":
/*!****************************************************!*\
  !*** external "core-js/library/fn/json/stringify" ***!
  \****************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("core-js/library/fn/json/stringify");

/***/ }),

/***/ "core-js/library/fn/object/create":
/*!***************************************************!*\
  !*** external "core-js/library/fn/object/create" ***!
  \***************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("core-js/library/fn/object/create");

/***/ }),

/***/ "core-js/library/fn/object/define-properties":
/*!**************************************************************!*\
  !*** external "core-js/library/fn/object/define-properties" ***!
  \**************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("core-js/library/fn/object/define-properties");

/***/ }),

/***/ "core-js/library/fn/object/define-property":
/*!************************************************************!*\
  !*** external "core-js/library/fn/object/define-property" ***!
  \************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("core-js/library/fn/object/define-property");

/***/ }),

/***/ "core-js/library/fn/object/freeze":
/*!***************************************************!*\
  !*** external "core-js/library/fn/object/freeze" ***!
  \***************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("core-js/library/fn/object/freeze");

/***/ }),

/***/ "core-js/library/fn/object/get-prototype-of":
/*!*************************************************************!*\
  !*** external "core-js/library/fn/object/get-prototype-of" ***!
  \*************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("core-js/library/fn/object/get-prototype-of");

/***/ }),

/***/ "core-js/library/fn/object/set-prototype-of":
/*!*************************************************************!*\
  !*** external "core-js/library/fn/object/set-prototype-of" ***!
  \*************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("core-js/library/fn/object/set-prototype-of");

/***/ }),

/***/ "core-js/library/fn/promise":
/*!*********************************************!*\
  !*** external "core-js/library/fn/promise" ***!
  \*********************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("core-js/library/fn/promise");

/***/ }),

/***/ "core-js/library/fn/reflect/construct":
/*!*******************************************************!*\
  !*** external "core-js/library/fn/reflect/construct" ***!
  \*******************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("core-js/library/fn/reflect/construct");

/***/ }),

/***/ "core-js/library/fn/symbol":
/*!********************************************!*\
  !*** external "core-js/library/fn/symbol" ***!
  \********************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("core-js/library/fn/symbol");

/***/ }),

/***/ "core-js/library/fn/symbol/iterator":
/*!*****************************************************!*\
  !*** external "core-js/library/fn/symbol/iterator" ***!
  \*****************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("core-js/library/fn/symbol/iterator");

/***/ }),

/***/ "intersection-observer":
/*!****************************************!*\
  !*** external "intersection-observer" ***!
  \****************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("intersection-observer");

/***/ }),

/***/ "lodash":
/*!*************************!*\
  !*** external "lodash" ***!
  \*************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("lodash");

/***/ }),

/***/ "lottie-react-web":
/*!***********************************!*\
  !*** external "lottie-react-web" ***!
  \***********************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("lottie-react-web");

/***/ }),

/***/ "next-server/dist/lib/utils":
/*!*********************************************!*\
  !*** external "next-server/dist/lib/utils" ***!
  \*********************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("next-server/dist/lib/utils");

/***/ }),

/***/ "next/dynamic":
/*!*******************************!*\
  !*** external "next/dynamic" ***!
  \*******************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("next/dynamic");

/***/ }),

/***/ "next/head":
/*!****************************!*\
  !*** external "next/head" ***!
  \****************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("next/head");

/***/ }),

/***/ "next/router":
/*!******************************!*\
  !*** external "next/router" ***!
  \******************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("next/router");

/***/ }),

/***/ "prismic-javascript":
/*!*************************************!*\
  !*** external "prismic-javascript" ***!
  \*************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("prismic-javascript");

/***/ }),

/***/ "prop-types":
/*!*****************************!*\
  !*** external "prop-types" ***!
  \*****************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("prop-types");

/***/ }),

/***/ "prop-types-exact":
/*!***********************************!*\
  !*** external "prop-types-exact" ***!
  \***********************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("prop-types-exact");

/***/ }),

/***/ "react":
/*!************************!*\
  !*** external "react" ***!
  \************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("react");

/***/ }),

/***/ "react-google-tag-manager":
/*!*******************************************!*\
  !*** external "react-google-tag-manager" ***!
  \*******************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("react-google-tag-manager");

/***/ }),

/***/ "react-intersection-observer":
/*!**********************************************!*\
  !*** external "react-intersection-observer" ***!
  \**********************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("react-intersection-observer");

/***/ }),

/***/ "react-plx":
/*!****************************!*\
  !*** external "react-plx" ***!
  \****************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("react-plx");

/***/ }),

/***/ "react-pose":
/*!*****************************!*\
  !*** external "react-pose" ***!
  \*****************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("react-pose");

/***/ }),

/***/ "react-redux":
/*!******************************!*\
  !*** external "react-redux" ***!
  \******************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("react-redux");

/***/ }),

/***/ "styled-components":
/*!************************************!*\
  !*** external "styled-components" ***!
  \************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("styled-components");

/***/ }),

/***/ "url":
/*!**********************!*\
  !*** external "url" ***!
  \**********************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("url");

/***/ })

/******/ });
//# sourceMappingURL=index.js.map