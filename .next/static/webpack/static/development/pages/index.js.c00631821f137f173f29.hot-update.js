webpackHotUpdate("static/development/pages/index.js",{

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
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! styled-components */ "./node_modules/styled-components/dist/styled-components.browser.esm.js");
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
          item_image: '/static/images/Equipe/Mobile/slide03-jeremie.png'
        }, {
          item_image: '/static/images/Equipe/Mobile/slide04-claire.png'
        }, {
          item_image: '/static/images/Equipe/Mobile/slide05-gael.png'
        }, {
          item_image: '/static/images/Equipe/Mobile/slide06-emma.png'
        }, {
          item_image: '/static/images/Equipe/Mobile/slide07-katia.png'
        }, {
          item_image: '/static/images/Equipe/Mobile/slide08-pauline.png'
        }, {
          item_image: '/static/images/Equipe/Mobile/slide09-justine.png'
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
var Section = styled_components__WEBPACK_IMPORTED_MODULE_8__["default"].div(_templateObject || (_templateObject = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nwidth: 100vw;\nheight: 900px;\nbackground-color: #f2f2ed;\nposition: relative;\noverflow: visible;\n@media (max-width: 1440px){\nheight: 900px;\npadding-top: 50px;\n}\n"])));
var Wrapper = styled_components__WEBPACK_IMPORTED_MODULE_8__["default"].div(_templateObject2 || (_templateObject2 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nwidth: 100%;\nheight: 100%;\ndisplay: flex;\nflex-direction: column;\njustify-content: space-between;\npadding-top: 5%;\nbackground-image: url('/static/images/Beige_background-min.png');\nbackground-size: cover;\n"])));
var TitleContainer = styled_components__WEBPACK_IMPORTED_MODULE_8__["default"].div(_templateObject3 || (_templateObject3 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\ndisplay: flex;\nflex-direction: column;\njustify-content: center;\nalign-items: center;"])));
var Subtitle = styled_components__WEBPACK_IMPORTED_MODULE_8__["default"].h3(_templateObject4 || (_templateObject4 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nmargin-top: 0;\ntext-align: center;\n@media (max-width: 768px){\n    line-height: 1.2;\n}\n"])));
var UnderlinedTitle = styled_components__WEBPACK_IMPORTED_MODULE_8__["default"].h2(_templateObject5 || (_templateObject5 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__["default"])(["\nmargin: 0;\nfont-family: GTSectraDisplayTrial-Super;\nfont-size: 100px;\nfont-weight: normal;\nfont-style: normal;\nfont-stretch: normal;\nline-height: 0.57;\nletter-spacing: normal;\ncolor: var(--pastel-red);\ntext-align: center;\npadding-bottom: 20px;\n/* border-bottom: 40px solid; */\n/* border-image: url('/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg') 40; */\n@media (max-width: 768px){\n    line-height: 1.2;\n}\n"])));

/***/ })

})
//# sourceMappingURL=index.js.c00631821f137f173f29.hot-update.js.map