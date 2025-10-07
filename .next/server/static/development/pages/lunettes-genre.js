module.exports =
/******/ (function(modules) { // webpackBootstrap
/******/ 	// The module cache
/******/ 	var installedModules = require('../../../ssr-module-cache.js');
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
/******/
/******/ 	// Load entry module and return exports
/******/ 	return __webpack_require__(__webpack_require__.s = 6);
/******/ })
/************************************************************************/
/******/ ({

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
      }, ".active-dropdown-link-container{position:absolute;width:250px;top:35px;left:-108px;padding:19%;display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-flex-direction:column;-ms-flex-direction:column;flex-direction:column;-webkit-align-items:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;background-color:#f2f2ed;z-index:2;}.active-dropdown-link-container a{margin:5%;}.triangle{position:absolute;top:-15px;width:0;height:0;border-left:15px solid transparent;border-right:15px solid transparent;border-bottom:15px solid #f2f2ed;}.dropdown-link-container{display:none;}.one-dropdown-link{cursor:pointer;position:relative;text-align:center;-webkit-text-decoration:none;text-decoration:none;font-size:17px;font-weight:normal;font-style:normal;font-stretch:normal;line-height:normal;-webkit-letter-spacing:normal;-moz-letter-spacing:normal;-ms-letter-spacing:normal;letter-spacing:normal;text-align:center;color:rgba(36,41,48,0.6);}.one-dropdown-link a{-webkit-text-decoration:none;text-decoration:none;}.active-dropdown-link-container .one-link{margin:5%;}@media (max-width:768px){.summary-container{display:none;}}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIkM6XFxVc2Vyc1xcb3RtYW5cXC5HdXN0YXZTaXRlc1xcbGEtcm9jaGVsbGUtb3B0aXF1ZS1wcm9kdWN0aW9uXFxjb21wb25lbnRzXFxEZXNrdG9wLW5hdmlnYXRpb24uanMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBMEdXLEFBS2lDLEFBYVYsQUFJVSxBQVVMLEFBSUUsQUFnQkksQUFLVCxBQUtHLFVBM0NqQixBQXVDQSxHQXpCQSxBQThCRSxFQTFCb0IsR0EvQk4sQUFpQkYsVUFDRixFQWpCQyxHQStCUyxHQWJULEdBakJHLE1Ba0J1QixLQTJCdkMsQ0E1Q2dCLEFBOEJTLFlBN0JSLGlCQWlCdUIscUJBY3JCLGVBYmtCLEFBY2QsbUJBQ0QsRUFoQ0ksWUFrQjFCLElBZXdCLG9CQUNELG1CQUNHLHVCQWxDSCxrRkFtQ0QsV0FsQ08sT0FtQ0csa0JBbENsQixPQW1DZCxHQWxDQSIsImZpbGUiOiJDOlxcVXNlcnNcXG90bWFuXFwuR3VzdGF2U2l0ZXNcXGxhLXJvY2hlbGxlLW9wdGlxdWUtcHJvZHVjdGlvblxcY29tcG9uZW50c1xcRGVza3RvcC1uYXZpZ2F0aW9uLmpzIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IFJlYWN0LCB7IENvbXBvbmVudCB9IGZyb20gJ3JlYWN0JztcclxuaW1wb3J0IHBvc2VkIGZyb20gJ3JlYWN0LXBvc2UnO1xyXG5pbXBvcnQgTGluayBmcm9tIFwibmV4dC9saW5rXCI7XHJcbmltcG9ydCBzdHlsZWQgZnJvbSBcInN0eWxlZC1jb21wb25lbnRzXCJcclxuXHJcbmNvbnN0IE5hdmJhciA9IHBvc2VkLm5hdih7XHJcbiAgb3Blbjoge1xyXG4gICAgZGVsYXlDaGlsZHJlbjogMTAwMCxcclxuICAgIHN0YWdnZXJDaGlsZHJlbjogMTAwLFxyXG4gIH0sXHJcbiAgY2xvc2VkOiB7IGRlbGF5OiAzMDAgfVxyXG59KTtcclxuY29uc3QgSXRlbSA9IHBvc2VkLmxpKHtcclxuICBvcGVuOiB7IG9wYWNpdHk6IDEgfSxcclxuICBjbG9zZWQ6IHsgb3BhY2l0eTogMCB9XHJcbn0pO1xyXG5cclxuY2xhc3MgTmF2aWdhdGlvbiBleHRlbmRzIENvbXBvbmVudCB7XHJcbiAgY29uc3RydWN0b3IocHJvcHMpIHtcclxuICAgIHN1cGVyKHByb3BzKTtcclxuICAgIHRoaXMuc3RhdGUgPSB7XHJcbiAgICAgIG9wZW5Ecm9wZG93bjogXCJcIixcclxuICAgIH07XHJcbiAgICB0aGlzLm9wZW5TZWxlY3RlZERyb3Bkb3duID0gdGhpcy5vcGVuU2VsZWN0ZWREcm9wZG93bi5iaW5kKHRoaXMpO1xyXG4gICAgdGhpcy5jbG9zZVNlbGVjdGVkRHJvcGRvd24gPSB0aGlzLmNsb3NlU2VsZWN0ZWREcm9wZG93bi5iaW5kKHRoaXMpO1xyXG4gIH1cclxuXHJcbiAgY29tcG9uZW50RGlkTW91bnQoKSB7XHJcbiAgICBzZXRUaW1lb3V0KHRoaXMuYW5pbWF0ZSwgMTAwKTtcclxuICB9XHJcblxyXG4gIGFuaW1hdGUgPSAoKSA9PiB0aGlzLnNldFN0YXRlKHsgaXNPcGVuOiAhdGhpcy5zdGF0ZS5pc09wZW4gfSk7XHJcblxyXG4gIGNsb3NlU2VsZWN0ZWREcm9wZG93bigpIHtcclxuICAgIHRoaXMuc2V0U3RhdGUoeyBvcGVuRHJvcGRvd246IFwiXCIgfSk7XHJcbiAgfVxyXG5cclxuICBvcGVuU2VsZWN0ZWREcm9wZG93bihlKSB7XHJcbiAgICBlLnByZXZlbnREZWZhdWx0KCk7XHJcbiAgICBjb25zdCBvcGVuRHJvcGRvd24gPSBlLnRhcmdldC5pZDtcclxuICAgIHRoaXMuc2V0U3RhdGUoeyBvcGVuRHJvcGRvd24gfSk7XHJcbiAgfVxyXG5cclxuICByZW5kZXIoKSB7XHJcbiAgICBjb25zdCB7IGlzT3BlbiB9ID0gdGhpcy5zdGF0ZTtcclxuXHJcbiAgICByZXR1cm4gKFxyXG4gICAgICA8UmVhY3QuRnJhZ21lbnQ+XHJcbiAgICAgICAgPE15TmF2IHBvc2U9e2lzT3BlbiA/ICdvcGVuJyA6ICdjbG9zZWQnfT5cclxuICAgICAgICAgIDxIYWxmTmF2PlxyXG4gICAgICAgICAgICA8T25lTGluaz5cclxuICAgICAgICAgICAgICA8TGluayBwcmVmZXRjaCBocmVmPVwiL21hcnF1ZXNcIj48T25lTGlua0E+TWFycXVlczwvT25lTGlua0E+PC9MaW5rPlxyXG4gICAgICAgICAgICA8L09uZUxpbms+XHJcbiAgICAgICAgICAgIDxPbmVMaW5rPlxyXG4gICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwib25lLWRyb3Bkb3duLWxpbmtcIj5cclxuICAgICAgICAgICAgICAgIDxMaW5rIGhyZWY9XCIvbHVuZXR0ZXNcIj48T25lTGlua0EgaWQ9XCJvcGVuTHVuZXR0ZXNcIiBvbk1vdXNlRW50ZXI9e3RoaXMub3BlblNlbGVjdGVkRHJvcGRvd259IGNsYXNzTmFtZT1cIm9uZS1saW5rXCIgPkx1bmV0dGVzPC9PbmVMaW5rQT48L0xpbms+XHJcbiAgICAgICAgICAgICAgICA8ZGl2IGlkPVwib3Blbkx1bmV0dGVzXCIgY2xhc3NOYW1lPXt0aGlzLnN0YXRlLm9wZW5Ecm9wZG93biA9PT0gXCJvcGVuTHVuZXR0ZXNcIiA/IFwiYWN0aXZlLWRyb3Bkb3duLWxpbmstY29udGFpbmVyXCIgOiBcImRyb3Bkb3duLWxpbmstY29udGFpbmVyXCJ9IG9uTW91c2VMZWF2ZT17dGhpcy5jbG9zZVNlbGVjdGVkRHJvcGRvd259ID5cclxuICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJ0cmlhbmdsZVwiID48L2Rpdj5cclxuICAgICAgICAgICAgICAgICAgPExpbmsgcHJlZmV0Y2ggaHJlZj1cIi9sdW5ldHRlcy1nZW5yZT90eXBlPUZlbW1lXCI+PE9uZUxpbmtBPkZlbW1lczwvT25lTGlua0E+PC9MaW5rPlxyXG4gICAgICAgICAgICAgICAgICA8TGluayBwcmVmZXRjaCBocmVmPVwiL2x1bmV0dGVzLWdlbnJlP3R5cGU9SG9tbWVcIj48T25lTGlua0E+SG9tbWVzPC9PbmVMaW5rQT48L0xpbms+XHJcbiAgICAgICAgICAgICAgICAgIDxMaW5rIHByZWZldGNoIGhyZWY9XCIvbHVuZXR0ZXMtZ2VucmU/dHlwZT1FbmZhbnRcIj48T25lTGlua0E+RW5mYW50czwvT25lTGlua0E+PC9MaW5rPlxyXG4gICAgICAgICAgICAgICAgICB7LyogPExpbmsgcHJlZmV0Y2ggaHJlZj1cIi9sdW5ldHRlcy1vdXRsZXRcIj48T25lTGlua0E+VmVudGVzIFByaXbDqWVzPC9PbmVMaW5rQT48L0xpbms+ICovfVxyXG4gICAgICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICAgIDwvT25lTGluaz5cclxuICAgICAgICAgICAgPE9uZUxpbms+XHJcbiAgICAgICAgICAgICAgPExpbmsgcHJlZmV0Y2ggaHJlZj1cIi92ZXJyZXNcIj48T25lTGlua0E+VmVycmVzPC9PbmVMaW5rQT48L0xpbms+XHJcbiAgICAgICAgICAgIDwvT25lTGluaz5cclxuICAgICAgICAgICAgPE9uZUxpbms+XHJcbiAgICAgICAgICAgICAgPExpbmsgcHJlZmV0Y2ggaHJlZj1cIi9tYWlzb25cIj48T25lTGlua0E+TGEgbWFpc29uPC9PbmVMaW5rQT48L0xpbms+XHJcbiAgICAgICAgICAgIDwvT25lTGluaz5cclxuICAgICAgICAgIDwvSGFsZk5hdj5cclxuXHJcbiAgICAgICAgICA8TGluayBwcmVmZXRjaCBocmVmPVwiL1wiID5cclxuICAgICAgICAgICAgPGEgY2xhc3NOYW1lPVwibG9nby1ob21lXCIgPlxyXG4gICAgICAgICAgICAgIDxpbWcgc3JjPVwiL3N0YXRpYy9pbWFnZXMvTmF2YmFyX2ljb25fbG9nby5zdmdcIiBhbHQ9XCJMYSBSb2NoZWxsZSBPcHRpcXVlIGxvZ29cIiAvPlxyXG4gICAgICAgICAgICA8L2E+XHJcbiAgICAgICAgICA8L0xpbms+XHJcblxyXG4gICAgICAgICAgPEhhbGZOYXZSaWdodCA+XHJcbiAgICAgICAgICAgIDxPbmVMaW5rID5cclxuICAgICAgICAgICAgICA8TGluayBwcmVmZXRjaCBocmVmPVwiL2VxdWlwZVwiPjxPbmVMaW5rQT5MJ8OpcXVpcGU8L09uZUxpbmtBPjwvTGluaz5cclxuICAgICAgICAgICAgPC9PbmVMaW5rPlxyXG4gICAgICAgICAgICA8T25lTGluaz5cclxuICAgICAgICAgICAgICA8TGluayBwcmVmZXRjaCBocmVmPVwiL3NlcnZpY2VzXCI+PE9uZUxpbmtBPlNlcnZpY2VzPC9PbmVMaW5rQT48L0xpbms+XHJcbiAgICAgICAgICAgIDwvT25lTGluaz5cclxuICAgICAgICAgICAgPE9uZUxpbms+XHJcbiAgICAgICAgICAgICAgPExpbmsgcHJlZmV0Y2ggaHJlZj1cIi9ibG9nXCI+PE9uZUxpbmtBPkJsb2c8L09uZUxpbmtBPjwvTGluaz5cclxuICAgICAgICAgICAgPC9PbmVMaW5rPlxyXG4gICAgICAgICAgICA8T25lTGluaz5cclxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cIm9uZS1kcm9wZG93bi1saW5rXCI+XHJcbiAgICAgICAgICAgICAgICA8TGluayBocmVmPVwiL25vdXMtcmVqb2luZHJlXCI+PE9uZUxpbmtBIGlkPVwib3BlbkFwcm9wb3NcIiBvbk1vdXNlRW50ZXI9e3RoaXMub3BlblNlbGVjdGVkRHJvcGRvd259IGNsYXNzTmFtZT1cIm9uZS1saW5rXCIgPsOAIHByb3BvczwvT25lTGlua0E+PC9MaW5rPlxyXG4gICAgICAgICAgICAgICAgPGRpdiBpZD1cIm9wZW5BcHJvcG9zXCIgY2xhc3NOYW1lPXt0aGlzLnN0YXRlLm9wZW5Ecm9wZG93biA9PT0gXCJvcGVuQXByb3Bvc1wiID8gXCJhY3RpdmUtZHJvcGRvd24tbGluay1jb250YWluZXJcIiA6IFwiZHJvcGRvd24tbGluay1jb250YWluZXJcIn0gb25Nb3VzZUxlYXZlPXt0aGlzLmNsb3NlU2VsZWN0ZWREcm9wZG93bn0gPlxyXG4gICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cInRyaWFuZ2xlXCIgPjwvZGl2PlxyXG4gICAgICAgICAgICAgICAgICA8TGluayBwcmVmZXRjaCBocmVmPVwiL25vdXMtcmVqb2luZHJlXCI+PE9uZUxpbmtBPlJlY3J1dGVtZW50PC9PbmVMaW5rQT48L0xpbms+XHJcbiAgICAgICAgICAgICAgICAgIDxMaW5rIHByZWZldGNoIGhyZWY9XCIvY29udGFjdFwiPjxPbmVMaW5rQT5Ob3VzIGNvbnRhY3RlcjwvT25lTGlua0E+PC9MaW5rPlxyXG4gICAgICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICAgIDwvT25lTGluaz5cclxuICAgICAgICAgICAgey8qIDxPbmVMaW5rPlxyXG4gICAgICAgICAgICAgIDxMaW5rPjxPbmVMaW5rQSBzdHlsZT17eyBvcGFjaXR5OiBcIjBcIiB9fT5Db250YWN0PC9PbmVMaW5rQT48L0xpbms+XHJcbiAgICAgICAgICAgIDwvT25lTGluaz4gKi99XHJcbiAgICAgICAgICA8L0hhbGZOYXZSaWdodD5cclxuICAgICAgICA8L015TmF2PlxyXG5cclxuICAgICAgICA8c3R5bGUganN4IGdsb2JhbD5cclxuICAgICAgICAgIHtgICAgICAgICAgICAgXHJcbiAgICAgICAgICAvKiAtLS0tLS0tLS0tLS0tLS0tLURyb3Bkb3duIE5hdmJhci0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tICovXHJcblxyXG4gICAgICAgICAgLmFjdGl2ZS1kcm9wZG93bi1saW5rLWNvbnRhaW5lciB7XHJcbiAgICAgICAgICAgICAgcG9zaXRpb246IGFic29sdXRlO1xyXG4gICAgICAgICAgICAgIHdpZHRoOiAyNTBweDtcclxuICAgICAgICAgICAgICB0b3A6IDM1cHg7XHJcbiAgICAgICAgICAgICAgbGVmdDogLTEwOHB4O1xyXG4gICAgICAgICAgICAgIHBhZGRpbmc6IDE5JTtcclxuICAgICAgICAgICAgICBkaXNwbGF5OiBmbGV4O1xyXG4gICAgICAgICAgICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XHJcbiAgICAgICAgICAgICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcclxuICAgICAgICAgICAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjZjJmMmVkO1xyXG4gICAgICAgICAgICAgIHotaW5kZXg6IDI7XHJcbiAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgLmFjdGl2ZS1kcm9wZG93bi1saW5rLWNvbnRhaW5lciBhe1xyXG4gICAgICAgICAgICBtYXJnaW46IDUlO1xyXG4gICAgICAgICAgfVxyXG4gICAgICAgICAgXHJcbiAgICAgICAgICAudHJpYW5nbGUge1xyXG4gICAgICAgICAgICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuICAgICAgICAgICAgICB0b3A6IC0xNXB4O1xyXG4gICAgICAgICAgICAgIHdpZHRoOiAwO1xyXG4gICAgICAgICAgICAgIGhlaWdodDogMDtcclxuICAgICAgICAgICAgICBib3JkZXItbGVmdDogMTVweCBzb2xpZCB0cmFuc3BhcmVudDtcclxuICAgICAgICAgICAgICBib3JkZXItcmlnaHQ6IDE1cHggc29saWQgdHJhbnNwYXJlbnQ7XHJcbiAgICAgICAgICAgICAgYm9yZGVyLWJvdHRvbTogMTVweCBzb2xpZCAjZjJmMmVkO1xyXG4gICAgICAgICAgfVxyXG4gICAgICAgICAgXHJcbiAgICAgICAgICAuZHJvcGRvd24tbGluay1jb250YWluZXIge1xyXG4gICAgICAgICAgICAgIGRpc3BsYXk6IG5vbmU7XHJcbiAgICAgICAgICB9XHJcbiAgICAgICAgICBcclxuICAgICAgICAgIC5vbmUtZHJvcGRvd24tbGluayB7XHJcbiAgICAgICAgICAgICAgY3Vyc29yOiBwb2ludGVyO1xyXG4gICAgICAgICAgICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcclxuICAgICAgICAgICAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XHJcbiAgICAgICAgICAgICAgdGV4dC1kZWNvcmF0aW9uOiBub25lO1xyXG4gICAgICAgICAgICAgIC8vIGZvbnQtZmFtaWx5OiAnQnJhbmRvbi1Hcm90ZXNxdWUnO1xyXG4gICAgICAgICAgICAgIGZvbnQtc2l6ZTogMTdweDtcclxuICAgICAgICAgICAgICBmb250LXdlaWdodDogbm9ybWFsO1xyXG4gICAgICAgICAgICAgIGZvbnQtc3R5bGU6IG5vcm1hbDtcclxuICAgICAgICAgICAgICBmb250LXN0cmV0Y2g6IG5vcm1hbDtcclxuICAgICAgICAgICAgICBsaW5lLWhlaWdodDogbm9ybWFsO1xyXG4gICAgICAgICAgICAgIGxldHRlci1zcGFjaW5nOiBub3JtYWw7XHJcbiAgICAgICAgICAgICAgdGV4dC1hbGlnbjogY2VudGVyO1xyXG4gICAgICAgICAgICAgIGNvbG9yOiByZ2JhKDM2LCA0MSwgNDgsIDAuNik7XHJcbiAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgLm9uZS1kcm9wZG93bi1saW5rIGF7XHJcbiAgICAgICAgICAgIHRleHQtZGVjb3JhdGlvbjogbm9uZTtcclxuICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICBcclxuICAgICAgICAgIC5hY3RpdmUtZHJvcGRvd24tbGluay1jb250YWluZXIgLm9uZS1saW5rIHtcclxuICAgICAgICAgICAgICBtYXJnaW46IDUlO1xyXG4gICAgICAgICAgfVxyXG5cclxuICAgICAgICAgIEBtZWRpYSAobWF4LXdpZHRoOiA3NjhweCl7XHJcbiAgICAgICAgICAgIC5zdW1tYXJ5LWNvbnRhaW5lcntcclxuICAgICAgICAgICAgICBkaXNwbGF5OiBub25lO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgYH1cclxuICAgICAgICA8L3N0eWxlPlxyXG4gICAgICA8L1JlYWN0LkZyYWdtZW50PlxyXG4gICAgKTtcclxuICB9XHJcbn1cclxuXHJcbmV4cG9ydCBkZWZhdWx0IE5hdmlnYXRpb247XHJcblxyXG5jb25zdCBNeU5hdiA9IHN0eWxlZChOYXZiYXIpYFxyXG4gICAgICB3aWR0aDogOTAlO1xyXG4gICAgICBwYWRkaW5nOiAwIDUlO1xyXG4gICAgICBoZWlnaHQ6IDE3NHB4O1xyXG4gICAgICBkaXNwbGF5OiBmbGV4O1xyXG4gICAgICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XHJcbiAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAgICAgIHRyYW5zaXRpb246IGFsbCAwLjdzO1xyXG4gICAgICBiYWNrZ3JvdW5kLWNvbG9yOiB3aGl0ZTtcclxuICBAbWVkaWEgKG1heC13aWR0aDogNzY4cHgpe1xyXG4gICAgICAgICAgZGlzcGxheTogbm9uZTtcclxuICAgICAgfVxyXG4gICAgYFxyXG5jb25zdCBPbmVMaW5rID0gc3R5bGVkKEl0ZW0pYFxyXG4gICAgY3Vyc29yOiBwb2ludGVyO1xyXG4gICAgbGlzdC1zdHlsZS10eXBlOiBub25lO1xyXG4gICAgb3BhY2l0eTogMDtcclxuICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcclxuICAgIFxyXG4gICAgYFxyXG5jb25zdCBPbmVMaW5rQSA9IHN0eWxlZC5hYFxyXG4gICAgICBkaXNwbGF5OiBibG9jaztcclxuICAgICAgd2hpdGUtc3BhY2U6IG5vd3JhcDtcclxuICAgICAgdGV4dC1kZWNvcmF0aW9uOiBub25lO1xyXG4gICAgICBmb250LWZhbWlseTogQXZlcnRhO1xyXG4gICAgICBmb250LXNpemU6IDE3cHg7XHJcbiAgICAgIGZvbnQtd2VpZ2h0OiBub3JtYWw7XHJcbiAgICAgIGZvbnQtc3R5bGU6IG5vcm1hbDtcclxuICAgICAgZm9udC1zdHJldGNoOiBub3JtYWw7XHJcbiAgICAgIGxpbmUtaGVpZ2h0OiBub3JtYWw7XHJcbiAgICAgIGxldHRlci1zcGFjaW5nOiBub3JtYWw7XHJcbiAgICAgIHRleHQtYWxpZ246IGNlbnRlcjtcclxuICAgICAgY29sb3I6IHZhcigtLWRhcmstZ3JleSk7XHJcbiAgICAgIDpob3ZlciB7XHJcbiAgICAgIGNvbG9yOiAjZmViNTIzO1xyXG4gICAgfVxyXG4gICAgYFxyXG5jb25zdCBIYWxmTmF2ID0gc3R5bGVkLmRpdmBcclxuICAgIHdpZHRoOiAzMyU7XHJcbiAgICBkaXNwbGF5OiBmbGV4O1xyXG4gICAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xyXG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcclxuICAgIGBcclxuXHJcbmNvbnN0IEhhbGZOYXZSaWdodCA9IHN0eWxlZC5kaXZgXHJcbiAgICB3aWR0aDogMzUlO1xyXG4gICAgZGlzcGxheTogZmxleDtcclxuICAgIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcclxuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbmAiXX0= */\n/*@ sourceURL=C:\\Users\\otman\\.GustavSites\\la-rochelle-optique-production\\components\\Desktop-navigation.js */"));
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
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["2328509285", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      }, title), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("meta", {
        name: "description",
        content: description,
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["2328509285", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("meta", {
        property: "og:title",
        content: ogTitle,
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["2328509285", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("meta", {
        property: "og:description",
        content: ogDescription,
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["2328509285", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("meta", {
        property: "og:image",
        content: ogImage && ogImage.url,
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["2328509285", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("meta", {
        property: "og:image:alt",
        content: ogImage && ogImage.alt,
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["2328509285", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("meta", {
        property: "og:url",
        content: ogUrl,
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["2328509285", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("header", {
        id: "header",
        ref: this.layoutRef,
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["2328509285", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]]) + " " + "fixed-header"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("div", {
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["2328509285", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]]) + " " + "header-wrapper"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(_Desktop_navigation__WEBPACK_IMPORTED_MODULE_12__["default"], null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(LinkContainer, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_10___default.a, {
        href: "tel:0546415880"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("a", {
        style: {
          padding: "10px 15px",
          fontSize: "13px"
        },
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["2328509285", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]]) + " " + "btn"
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
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["2328509285", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]]) + " " + "header-banner-container"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("img", {
        src: bannerImage ? this.state.displayMobile && bannerImage.mobile ? bannerImage.mobile.url : bannerImage.url : "",
        alt: bannerImage ? bannerImage.alt : "banner image",
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["2328509285", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]]) + " " + "banner-img-right"
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("img", {
        src: bannerImageLeft ? this.state.displayMobile && bannerImageLeft.mobile ? bannerImageLeft.mobile.url : bannerImageLeft.url : "/static/images/HomePage/Section1/Homepage_herosection_img_leftplant.png",
        alt: bannerImageLeft ? bannerImageLeft.alt : "banner image",
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["2328509285", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]]) + " " + "banner-img-left"
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("div", {
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["2328509285", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]]) + " " + "header-title-container"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("h4", {
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["2328509285", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      }, bannerSub), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("h1", {
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["2328509285", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      }, bannerTitle))), children, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(Footer, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(FooterMain, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(LogoConatiner, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("img", {
        src: "/static/images/Navbar_icon_logo.svg",
        alt: "logo La rochelle optique",
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["2328509285", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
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
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["2328509285", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("img", {
        src: "/static/images/Footer/Homepage_footersection_icon_facebook.png",
        alt: "facebook logo",
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["2328509285", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("a", {
        target: "_blank",
        href: "https://instagram.com/larochelleoptique?igshid=1pb9rz4jrduwg",
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["2328509285", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("img", {
        src: "/static/images/Footer/Homepage_footersection_icon_instagram.png",
        alt: "instagram logo",
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["2328509285", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      }))))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a, {
        id: "2328509285",
        dynamic: [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']
      }, "body{background-color:transparent;margin:0;}header{display:block;width:100vw;z-index:2;-webkit-transition:all 0.5s;transition:all 0.5s;background-color:#f2f2ed;}.header-wrapper{width:100%;margin:0;background-color:#f2f2ed;}.header-banner-container{display:".concat(home ? 'none' : 'block', ";height:430px;background-color:").concat(white ? 'white' : '#f2f2ed', ";background-image:url('/static/images/Beige_background-min.png');background-position:cover;background-size:cover;width:100vw;position:relative;}.header-banner-container .banner-img-right{position:absolute;right:0;top:0;width:484px;}.header-banner-container .banner-img-left{position:absolute;left:0;top:0;width:264px;height:430px;}.header-title-container{display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-box-pack:center;-webkit-justify-content:center;-ms-flex-pack:center;justify-content:center;-webkit-align-items:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-flex-direction:column;-ms-flex-direction:column;flex-direction:column;width:100%;height:100%;}.header-title-container h1{margin:0;font-family:Averta;font-size:66px;font-weight:900;font-style:normal;font-stretch:normal;line-height:1.03;-webkit-letter-spacing:normal;-moz-letter-spacing:normal;-ms-letter-spacing:normal;letter-spacing:normal;text-align:center;color:var(--dark-blue-grey);border-bottom:40px solid;border-image:url(").concat(titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg', ") 40;}.header-title-container h4{margin-top:0;font-family:GTSectraDisplayTrial;font-size:20px;font-weight:bold;font-style:normal;font-stretch:normal;line-height:normal;-webkit-letter-spacing:6.3px;-moz-letter-spacing:6.3px;-ms-letter-spacing:6.3px;letter-spacing:6.3px;text-align:center;color:var(--pastel-red);}.header-wrapper .btn{display:none;}@media (max-width:768px){header .logo-home{padding-left:0;}header .logo-home img{width:150px;}.header-wrapper{height:90px;background-color:white;position:fixed;top:0;left:0;z-index:1000;display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-box-pack:end;-webkit-justify-content:flex-end;-ms-flex-pack:end;justify-content:flex-end;-webkit-align-items:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;}.header-title-container{-webkit-box-pack:start;-webkit-justify-content:flex-start;-ms-flex-pack:start;justify-content:flex-start;}.header-title-container h4{margin-top:60px;}.header-banner-container{margin-top:90px;height:475px;background-image:url('/static/images/background_mobile.png');background-size:cover;}.header-banner-container .banner-img-right{position:absolute;right:0;top:142px;width:375px;}.header-banner-container .banner-img-left{display:none;position:absolute;left:0;top:auto;bottom:10%;width:90px;height:auto;}.header-title-container h1{font-size:45px;}.header-title-container h4{font-size:15px;}.header-wrapper .btn{display:block;border:solid 1px var(--dark-blue-grey);color:var(--dark-blue-grey);}.header-wrapper .btn:hover{color:white;}}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIkM6XFxVc2Vyc1xcb3RtYW5cXC5HdXN0YXZTaXRlc1xcbGEtcm9jaGVsbGUtb3B0aXF1ZS1wcm9kdWN0aW9uXFxjb21wb25lbnRzXFxMYXlvdXRcXGluZGV4LmpzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQXlMMkIsQUFHNEMsQUFLZixBQVFILEFBTTBCLEFBV25CLEFBT0EsQUFRTCxBQVNKLEFBZUksQUFhQSxBQVFJLEFBR0gsQUFJRSxBQVlhLEFBSVgsQUFJRixBQVFFLEFBT0wsQUFXSSxBQUlBLEFBS0QsQUFNRixTQXZHSyxFQXpDVixDQWdGVCxBQUkyQixBQTZEM0IsQ0F6RmlDLEFBYW5DLEFBa0RvQixDQS9ITixBQW1KNkIsQ0E5RHpDLEFBcURBLEFBSUEsQ0FsQ0EsQUFJYSxFQXZGTCxBQU9ELEFBd0ZDLEVBL0dpQixLQXdCbkIsQ0FoQ0ksQUF5QkosQUErRkksRUF2RUssQ0F2RE4sQUFzSG9ELEVBL0VqRCxBQThGTCxDQXJHSyxHQWtFTyxDQTNGQyxBQXdIUixDQTVHQyxDQWxCZixBQXFJVyxLQTlGSSxBQWdCRyxDQXZCbEIsQ0FsQkEsQ0F1RGlCLENBaUVKLENBUGIsRUE1R2dELEFBK0VwQyxHQXNEb0IsR0FoSGhDLEFBMkRhLEVBb0NBLENBL0VPLEVBY0QsRUE4QkEsTUFvQ0wsS0E1RlcsRUF5RE4sQ0E1Q0csQ0FjRixHQWtFcEIsQUFnQkUsR0FsSnlCLE1BK0dILE1BbEcwQyxBQW9ENUMsQ0FkSCxRQWtEakIsSUFwR0YsR0ErR0UsRUE1RHNCLEVBY0gsbUJBQ0UsZUE0QlEsVUFqRkgsYUF3QlAsYUF2Qkcsc0JBQ1YsV0FxQ00sQ0FwQ0EsZ0JBbURBLENBZFUsQ0FwQzlCLFNBOEV5QixPQTNCQyxXQWRDLENBaEJILFlBK0J4QixZQWRvRCxrREFDcEQsQUF3Q0ksSUF6RFMsV0FDQyxZQUNkIiwiZmlsZSI6IkM6XFxVc2Vyc1xcb3RtYW5cXC5HdXN0YXZTaXRlc1xcbGEtcm9jaGVsbGUtb3B0aXF1ZS1wcm9kdWN0aW9uXFxjb21wb25lbnRzXFxMYXlvdXRcXGluZGV4LmpzIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IFJlYWN0LCB7IENvbXBvbmVudCB9IGZyb20gJ3JlYWN0JztcclxuaW1wb3J0IExpbmsgZnJvbSBcIm5leHQvbGlua1wiO1xyXG5pbXBvcnQgSGVhZCBmcm9tIFwibmV4dC9oZWFkXCI7XHJcbmltcG9ydCBOYXZpZ2F0aW9uIGZyb20gXCJDb21wb25lbnRzL0Rlc2t0b3AtbmF2aWdhdGlvblwiO1xyXG5pbXBvcnQgVG9vbGJhciBmcm9tICdDb21wb25lbnRzL215TmF2QmFyL1Rvb2xiYXIvVG9vbGJhcic7XHJcbmltcG9ydCBTbGlkZURyYXdlciBmcm9tICdDb21wb25lbnRzL215TmF2QmFyL1NsaWRlRHJhd2VyL1NsaWRlRHJhd2VyJztcclxuaW1wb3J0IEJhY2tkcm9wIGZyb20gJ0NvbXBvbmVudHMvbXlOYXZCYXIvQmFja2Ryb3AvQmFja2Ryb3AnO1xyXG5pbXBvcnQgc3R5bGVkIGZyb20gXCJzdHlsZWQtY29tcG9uZW50c1wiXHJcbmltcG9ydCBHb29nbGVUYWdNYW5hZ2VyIGZyb20gJ0NvbXBvbmVudHMvX0Fic3RyYWN0L1RhZ01hbmFnZXInXHJcbmltcG9ydCBTY3JvbGxMb2NhdG9yIGZyb20gJ0NvbXBvbmVudHMvX0Fic3RyYWN0L1RhZ01hbmFnZXItU2Nyb2xsTG9jYXRvcidcclxuXHJcbmltcG9ydCBSb3V0ZXIgZnJvbSAnbmV4dC9yb3V0ZXInO1xyXG5pbXBvcnQgeyB0cmFja1BhZ2VWaWV3IH0gZnJvbSAnQ29tcG9uZW50cy9fQWJzdHJhY3QvaGVscGVycyc7XHJcbi8vIFxyXG4vLyBHVE0tTkQ1TEgyU1xyXG5cclxuY2xhc3MgTGF5b3V0IGV4dGVuZHMgQ29tcG9uZW50IHtcclxuICBjb25zdHJ1Y3Rvcihwcm9wcykge1xyXG4gICAgc3VwZXIocHJvcHMpO1xyXG4gICAgdGhpcy5zdGF0ZSA9IHtcclxuICAgICAgc2xpZGVEcmF3ZXJPcGVuOiBmYWxzZSxcclxuICAgICAgZGlzcGxheU1vYmlsZTogZmFsc2UsXHJcbiAgICB9LFxyXG4gICAgICB0aGlzLmxheW91dFJlZiA9IFJlYWN0LmNyZWF0ZVJlZigpXHJcblxyXG4gIH1cclxuXHJcbiAgZHJhd2VyVG9nZ2xlQ2xpY2tIYW5kbGVyID0gKCkgPT4ge1xyXG4gICAgdGhpcy5zZXRTdGF0ZSgocHJldlN0YXRlKSA9PiB7XHJcbiAgICAgIHJldHVybiB7IHNsaWRlRHJhd2VyT3BlbjogIXByZXZTdGF0ZS5zbGlkZURyYXdlck9wZW4gfTtcclxuICAgIH0pO1xyXG4gIH07XHJcblxyXG4gIGJhY2tkcm9wQ2xpY2tIYW5kbGVyID0gKCkgPT4ge1xyXG4gICAgdGhpcy5zZXRTdGF0ZSh7IHNsaWRlRHJhd2VyT3BlbjogZmFsc2UgfSk7XHJcbiAgfTtcclxuXHJcbiAgY29tcG9uZW50RGlkTW91bnQoKSB7XHJcbiAgICBpZiAodGhpcy5sYXlvdXRSZWYuY3VycmVudC5jbGllbnRXaWR0aCA8PSA3NjgpIHtcclxuICAgICAgdGhpcy5zZXRTdGF0ZSh7IGRpc3BsYXlNb2JpbGU6IHRydWUgfSlcclxuICAgIH1cclxuICAgIFJvdXRlci5vblJvdXRlQ2hhbmdlU3RhcnQgPSB1cmwgPT4ge1xyXG4gICAgICB0cmFja1BhZ2VWaWV3KHVybCk7XHJcbiAgICB9O1xyXG4gIH1cclxuXHJcbiAgcmVuZGVyKCkge1xyXG4gICAgbGV0IGJhY2tkcm9wO1xyXG4gICAgbGV0IHNsaWRlRHJhd2VyO1xyXG4gICAgaWYgKHRoaXMuc3RhdGUuc2xpZGVEcmF3ZXJPcGVuKSB7XHJcbiAgICAgIGJhY2tkcm9wID0gPEJhY2tkcm9wIGNsaWNrPXt0aGlzLmJhY2tkcm9wQ2xpY2tIYW5kbGVyfSAvPlxyXG4gICAgfVxyXG4gICAgY29uc3QgeyBjaGlsZHJlbiwgdGl0bGUsIGRlc2NyaXB0aW9uLCBiYW5uZXJJbWFnZSxcclxuICAgICAgdGl0bGVCb3JkZXIsIGJhbm5lckltYWdlTGVmdCwgYmFubmVyVGl0bGUsXHJcbiAgICAgIGJhbm5lclN1Yiwgd2hpdGUsIGhvbWUsIG9nVGl0bGUsXHJcbiAgICAgIG9nRGVzY3JpcHRpb24sIG9nVXJsLCBvZ0ltYWdlIH0gPSB0aGlzLnByb3BzO1xyXG4gICAgcmV0dXJuIChcclxuICAgICAgPFJlYWN0LkZyYWdtZW50PlxyXG5cclxuICAgICAgICA8SGVhZD5cclxuICAgICAgICAgIDxTY3JvbGxMb2NhdG9yIC8+XHJcbiAgICAgICAgICA8R29vZ2xlVGFnTWFuYWdlciBndG1JZD1cIkdUTS1ORDVMSDJTXCIgLz5cclxuXHJcbiAgICAgICAgICA8dGl0bGU+e3RpdGxlfTwvdGl0bGU+XHJcbiAgICAgICAgICA8bWV0YSBuYW1lPVwiZGVzY3JpcHRpb25cIiBjb250ZW50PXtkZXNjcmlwdGlvbn0gLz5cclxuICAgICAgICAgIHsvKiBGYWNlYm9vayBjYXJkcyAqL31cclxuICAgICAgICAgIDxtZXRhIHByb3BlcnR5PVwib2c6dGl0bGVcIiBjb250ZW50PXtvZ1RpdGxlfSAvPlxyXG4gICAgICAgICAgPG1ldGEgcHJvcGVydHk9XCJvZzpkZXNjcmlwdGlvblwiIGNvbnRlbnQ9e29nRGVzY3JpcHRpb259IC8+XHJcbiAgICAgICAgICA8bWV0YSBwcm9wZXJ0eT1cIm9nOmltYWdlXCIgY29udGVudD17b2dJbWFnZSAmJiBvZ0ltYWdlLnVybH0gLz5cclxuICAgICAgICAgIDxtZXRhIHByb3BlcnR5PVwib2c6aW1hZ2U6YWx0XCIgY29udGVudD17b2dJbWFnZSAmJiBvZ0ltYWdlLmFsdH0gLz5cclxuICAgICAgICAgIDxtZXRhIHByb3BlcnR5PVwib2c6dXJsXCIgY29udGVudD17b2dVcmx9IC8+XHJcbiAgICAgICAgPC9IZWFkPlxyXG5cclxuXHJcblxyXG4gICAgICAgIDxoZWFkZXIgaWQ9XCJoZWFkZXJcIiBjbGFzc05hbWU9XCJmaXhlZC1oZWFkZXJcIiByZWY9e3RoaXMubGF5b3V0UmVmfT5cclxuICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaGVhZGVyLXdyYXBwZXJcIiA+XHJcbiAgICAgICAgICAgIDxOYXZpZ2F0aW9uIC8+XHJcbiAgICAgICAgICAgIDxMaW5rQ29udGFpbmVyPlxyXG4gICAgICAgICAgICAgIDxMaW5rIGhyZWY9XCJ0ZWw6MDU0NjQxNTg4MFwiPjxhIHN0eWxlPXt7IHBhZGRpbmc6IFwiMTBweCAxNXB4XCIsIGZvbnRTaXplOiBcIjEzcHhcIiB9fSBjbGFzc05hbWU9XCJidG5cIj4wNSA0NiA0MSA1OCA4MDwvYT48L0xpbms+XHJcbiAgICAgICAgICAgIDwvTGlua0NvbnRhaW5lcj5cclxuICAgICAgICAgICAgPExpbmsgcHJlZmV0Y2ggaHJlZj1cIi9cIj5cclxuICAgICAgICAgICAgICA8SW1hZ2VMb2dvIHNyYz1cIi9zdGF0aWMvaW1hZ2VzL05hdmJhcl9pY29uX2xvZ28uc3ZnXCIgYWx0PVwibWVudS1pY29uXCIgLz5cclxuICAgICAgICAgICAgPC9MaW5rPlxyXG4gICAgICAgICAgICA8VG9vbGJhciBkcmF3ZXJDbGlja0hhbmRsZXI9e3RoaXMuZHJhd2VyVG9nZ2xlQ2xpY2tIYW5kbGVyfSAvPlxyXG4gICAgICAgICAgICA8U2xpZGVEcmF3ZXIgc2hvdz17dGhpcy5zdGF0ZS5zbGlkZURyYXdlck9wZW59IGNsaWNrPXt0aGlzLmJhY2tkcm9wQ2xpY2tIYW5kbGVyfSAvPlxyXG4gICAgICAgICAgICB7YmFja2Ryb3B9XHJcbiAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICA8L2hlYWRlcj5cclxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImhlYWRlci1iYW5uZXItY29udGFpbmVyXCIgPlxyXG4gICAgICAgICAgPGltZyBjbGFzc05hbWU9XCJiYW5uZXItaW1nLXJpZ2h0XCJcclxuICAgICAgICAgICAgc3JjPXtiYW5uZXJJbWFnZSA/XHJcbiAgICAgICAgICAgICAgdGhpcy5zdGF0ZS5kaXNwbGF5TW9iaWxlICYmIGJhbm5lckltYWdlLm1vYmlsZSA/XHJcbiAgICAgICAgICAgICAgICBiYW5uZXJJbWFnZS5tb2JpbGUudXJsIDpcclxuICAgICAgICAgICAgICAgIGJhbm5lckltYWdlLnVybFxyXG4gICAgICAgICAgICAgIDogXCJcIn1cclxuICAgICAgICAgICAgYWx0PXtiYW5uZXJJbWFnZSA/IGJhbm5lckltYWdlLmFsdCA6IFwiYmFubmVyIGltYWdlXCJ9IC8+XHJcbiAgICAgICAgICA8aW1nIGNsYXNzTmFtZT1cImJhbm5lci1pbWctbGVmdFwiIHNyYz17YmFubmVySW1hZ2VMZWZ0ID9cclxuICAgICAgICAgICAgdGhpcy5zdGF0ZS5kaXNwbGF5TW9iaWxlICYmIGJhbm5lckltYWdlTGVmdC5tb2JpbGUgP1xyXG4gICAgICAgICAgICAgIGJhbm5lckltYWdlTGVmdC5tb2JpbGUudXJsIDpcclxuICAgICAgICAgICAgICBiYW5uZXJJbWFnZUxlZnQudXJsIDpcclxuICAgICAgICAgICAgXCIvc3RhdGljL2ltYWdlcy9Ib21lUGFnZS9TZWN0aW9uMS9Ib21lcGFnZV9oZXJvc2VjdGlvbl9pbWdfbGVmdHBsYW50LnBuZ1wifVxyXG4gICAgICAgICAgICBhbHQ9e2Jhbm5lckltYWdlTGVmdCA/IGJhbm5lckltYWdlTGVmdC5hbHQgOiBcImJhbm5lciBpbWFnZVwifSAvPlxyXG4gICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJoZWFkZXItdGl0bGUtY29udGFpbmVyXCI+XHJcbiAgICAgICAgICAgIDxoND57YmFubmVyU3VifTwvaDQ+XHJcbiAgICAgICAgICAgIDxoMT57YmFubmVyVGl0bGV9PC9oMT5cclxuICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgIDwvZGl2PlxyXG5cclxuICAgICAgICB7Y2hpbGRyZW59XHJcblxyXG4gICAgICAgIDxGb290ZXI+XHJcbiAgICAgICAgICA8Rm9vdGVyTWFpbj5cclxuICAgICAgICAgICAgPExvZ29Db25hdGluZXI+XHJcbiAgICAgICAgICAgICAgPGltZyBzcmM9XCIvc3RhdGljL2ltYWdlcy9OYXZiYXJfaWNvbl9sb2dvLnN2Z1wiIGFsdD1cImxvZ28gTGEgcm9jaGVsbGUgb3B0aXF1ZVwiIC8+XHJcbiAgICAgICAgICAgIDwvTG9nb0NvbmF0aW5lcj5cclxuICAgICAgICAgICAgPExpc3RDb25hdGluZXI+XHJcbiAgICAgICAgICAgICAgPExpc3Q+XHJcbiAgICAgICAgICAgICAgICA8TGlzdFRpdGxlPlNlcnZpY2VzPC9MaXN0VGl0bGU+XHJcbiAgICAgICAgICAgICAgICA8TGluayBocmVmPScvbWFpc29uJz5cclxuICAgICAgICAgICAgICAgICAgPExpc3RlRWxlbWVudD5MYSBtYWlzb248L0xpc3RlRWxlbWVudD5cclxuICAgICAgICAgICAgICAgIDwvTGluaz5cclxuICAgICAgICAgICAgICAgIDxMaW5rIGhyZWY9Jy9lcXVpcGUnPlxyXG4gICAgICAgICAgICAgICAgICA8TGlzdGVFbGVtZW50Pkwnw6lxdWlwZTwvTGlzdGVFbGVtZW50PlxyXG4gICAgICAgICAgICAgICAgPC9MaW5rPlxyXG4gICAgICAgICAgICAgICAgPExpbmsgaHJlZj0nc2VydmljZXMnPlxyXG4gICAgICAgICAgICAgICAgICA8TGlzdGVFbGVtZW50PlNlcnZpY2VzPC9MaXN0ZUVsZW1lbnQ+XHJcbiAgICAgICAgICAgICAgICA8L0xpbms+XHJcbiAgICAgICAgICAgICAgICA8TGluayBocmVmPScvYmxvZyc+XHJcbiAgICAgICAgICAgICAgICAgIDxMaXN0ZUVsZW1lbnQ+QmxvZzwvTGlzdGVFbGVtZW50PlxyXG4gICAgICAgICAgICAgICAgPC9MaW5rPlxyXG4gICAgICAgICAgICAgICAgPExpbmsgaHJlZj0nL25vdXMtcmVqb2luZHJlJz5cclxuICAgICAgICAgICAgICAgICAgPExpc3RlRWxlbWVudD5SZWNydXRlbWVudDwvTGlzdGVFbGVtZW50PlxyXG4gICAgICAgICAgICAgICAgPC9MaW5rPlxyXG4gICAgICAgICAgICAgICAgPExpbmsgaHJlZj0nL2NvbnRhY3QnPlxyXG4gICAgICAgICAgICAgICAgICA8TGlzdGVFbGVtZW50Pk5vdXMgY29udGFjdGVyPC9MaXN0ZUVsZW1lbnQ+XHJcbiAgICAgICAgICAgICAgICA8L0xpbms+XHJcbiAgICAgICAgICAgICAgPC9MaXN0PlxyXG4gICAgICAgICAgICAgIDxMaXN0PlxyXG4gICAgICAgICAgICAgICAgPExpc3RUaXRsZT5Qcm9kdWl0czwvTGlzdFRpdGxlPlxyXG4gICAgICAgICAgICAgICAgPExpbmsgaHJlZj17dGhpcy5zdGF0ZS5kaXNwbGF5TW9iaWxlID8gYGx1bmV0dGVzLWdlbnJlLW1vYmlsZT90eXBlPSR7XCJIb21tZVwifWAgOiBgbHVuZXR0ZXMtZ2VucmU/dHlwZT0ke1wiSG9tbWVcIn1gfT5cclxuICAgICAgICAgICAgICAgICAgPExpc3RlRWxlbWVudD5Ib21tZXM8L0xpc3RlRWxlbWVudD5cclxuICAgICAgICAgICAgICAgIDwvTGluaz5cclxuICAgICAgICAgICAgICAgIDxMaW5rIGhyZWY9e3RoaXMuc3RhdGUuZGlzcGxheU1vYmlsZSA/IGBsdW5ldHRlcy1nZW5yZS1tb2JpbGU/dHlwZT0ke1wiRmVtbWVcIn1gIDogYGx1bmV0dGVzLWdlbnJlP3R5cGU9JHtcIkZlbW1lXCJ9YH0+XHJcbiAgICAgICAgICAgICAgICAgIDxMaXN0ZUVsZW1lbnQ+RmVtbWVzPC9MaXN0ZUVsZW1lbnQ+XHJcbiAgICAgICAgICAgICAgICA8L0xpbms+XHJcbiAgICAgICAgICAgICAgICA8TGluayBocmVmPXt0aGlzLnN0YXRlLmRpc3BsYXlNb2JpbGUgPyBgbHVuZXR0ZXMtZ2VucmUtbW9iaWxlP3R5cGU9JHtcIkVuZmFudFwifWAgOiBgbHVuZXR0ZXMtZ2VucmU/dHlwZT0ke1wiRW5mYW50XCJ9YH0+XHJcbiAgICAgICAgICAgICAgICAgIDxMaXN0ZUVsZW1lbnQ+RW5mYW50czwvTGlzdGVFbGVtZW50PlxyXG4gICAgICAgICAgICAgICAgPC9MaW5rPlxyXG4gICAgICAgICAgICAgICAgPExpbmsgaHJlZj0nL21hcnF1ZXMnPlxyXG4gICAgICAgICAgICAgICAgICA8TGlzdGVFbGVtZW50Pk1hcnF1ZXM8L0xpc3RlRWxlbWVudD5cclxuICAgICAgICAgICAgICAgIDwvTGluaz5cclxuICAgICAgICAgICAgICAgIDxMaW5rIGhyZWY9Jy92ZXJyZXMnPlxyXG4gICAgICAgICAgICAgICAgICA8TGlzdGVFbGVtZW50PlZlcnJlczwvTGlzdGVFbGVtZW50PlxyXG4gICAgICAgICAgICAgICAgPC9MaW5rPlxyXG4gICAgICAgICAgICAgIDwvTGlzdD5cclxuICAgICAgICAgICAgICA8TGlzdD5cclxuICAgICAgICAgICAgICAgIDxMaXN0VGl0bGU+TMOpZ2FsPC9MaXN0VGl0bGU+XHJcbiAgICAgICAgICAgICAgICB7LyogPExpbmsgaHJlZj1cIi9jZ3VcIj5cclxuICAgICAgICAgICAgICAgICAgPExpc3RlRWxlbWVudD5DR1U8L0xpc3RlRWxlbWVudD5cclxuICAgICAgICAgICAgICAgIDwvTGluaz4gKi99XHJcbiAgICAgICAgICAgICAgICA8TGluayBocmVmPVwiL3BvbGl0aXF1ZS1kZS1jb25maWRlbnRpYWxpdGVcIj5cclxuICAgICAgICAgICAgICAgICAgPExpc3RlRWxlbWVudD5Db25maWRlbnRpYWxpdMOpPC9MaXN0ZUVsZW1lbnQ+XHJcbiAgICAgICAgICAgICAgICA8L0xpbms+XHJcbiAgICAgICAgICAgICAgICA8TGluayBocmVmPVwiL2Nvb2tpZXNcIj5cclxuICAgICAgICAgICAgICAgICAgPExpc3RlRWxlbWVudD5Db29raWVzPC9MaXN0ZUVsZW1lbnQ+XHJcbiAgICAgICAgICAgICAgICA8L0xpbms+XHJcbiAgICAgICAgICAgICAgPC9MaXN0PlxyXG4gICAgICAgICAgICA8L0xpc3RDb25hdGluZXI+XHJcbiAgICAgICAgICA8L0Zvb3Rlck1haW4+XHJcbiAgICAgICAgICA8Rm9vdGVyQm90dG9tPlxyXG4gICAgICAgICAgICA8Qm90dG9tVGV4dD7CqSAyMDIwIExhIFJvY2hlbGxlIE9wdGlxdWUg4oCiIFRvdXMgZHJvaXRzIHLDqXNlcnbDqXM8L0JvdHRvbVRleHQ+XHJcbiAgICAgICAgICAgIDxCb3R0b21Mb2dvcz5cclxuICAgICAgICAgICAgICA8YSB0YXJnZXQ9J19ibGFuaycgaHJlZj1cImh0dHBzOi8vd3d3LmZhY2Vib29rLmNvbS9MYXJvY2hlbGxlb3B0aXF1ZS9cIj5cclxuICAgICAgICAgICAgICAgIDxpbWcgc3JjPVwiL3N0YXRpYy9pbWFnZXMvRm9vdGVyL0hvbWVwYWdlX2Zvb3RlcnNlY3Rpb25faWNvbl9mYWNlYm9vay5wbmdcIiBhbHQ9XCJmYWNlYm9vayBsb2dvXCIgLz5cclxuICAgICAgICAgICAgICA8L2E+XHJcbiAgICAgICAgICAgICAgPGEgdGFyZ2V0PSdfYmxhbmsnIGhyZWY9XCJodHRwczovL2luc3RhZ3JhbS5jb20vbGFyb2NoZWxsZW9wdGlxdWU/aWdzaGlkPTFwYjlyejRqcmR1d2dcIj5cclxuICAgICAgICAgICAgICAgIDxpbWcgc3JjPVwiL3N0YXRpYy9pbWFnZXMvRm9vdGVyL0hvbWVwYWdlX2Zvb3RlcnNlY3Rpb25faWNvbl9pbnN0YWdyYW0ucG5nXCIgYWx0PVwiaW5zdGFncmFtIGxvZ29cIiAvPlxyXG4gICAgICAgICAgICAgIDwvYT5cclxuICAgICAgICAgICAgICB7LyogPGltZyBzcmM9XCIvc3RhdGljL2ltYWdlcy9Gb290ZXIvSG9tZXBhZ2VfZm9vdGVyc2VjdGlvbl9pY29uX3R3aXR0ZXIucG5nXCIgYWx0PVwidHdpdHRlciBsb2dvXCIgLz4gKi99XHJcbiAgICAgICAgICAgIDwvQm90dG9tTG9nb3M+XHJcbiAgICAgICAgICA8L0Zvb3RlckJvdHRvbT5cclxuICAgICAgICA8L0Zvb3Rlcj5cclxuXHJcblxyXG4gICAgICAgIDxzdHlsZSBnbG9iYWwganN4PntgICAgICAgICAgIFxyXG4gICAgICAgICAgICBib2R5IHtcclxuICAgICAgICAgICAgICBiYWNrZ3JvdW5kLWNvbG9yOiB0cmFuc3BhcmVudDtcclxuICAgICAgICAgICAgICBtYXJnaW46IDA7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgICAgIFxyXG4gICAgICAgICAgICBoZWFkZXIge1xyXG4gICAgICAgICAgICAgIGRpc3BsYXk6IGJsb2NrO1xyXG4gICAgICAgICAgICAgIHdpZHRoOiAxMDB2dztcclxuICAgICAgICAgICAgICB6LWluZGV4OiAyO1xyXG4gICAgICAgICAgICAgIHRyYW5zaXRpb246IGFsbCAwLjVzO1xyXG4gICAgICAgICAgICAgIGJhY2tncm91bmQtY29sb3I6ICNmMmYyZWQ7XHJcbiAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgIC5oZWFkZXItd3JhcHBlcntcclxuICAgICAgICAgICAgICB3aWR0aDogMTAwJTtcclxuICAgICAgICAgICAgICBtYXJnaW46IDA7XHJcbiAgICAgICAgICAgICAgYmFja2dyb3VuZC1jb2xvcjogI2YyZjJlZDtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgICAgIFxyXG4gICAgICAgICAgICAuaGVhZGVyLWJhbm5lci1jb250YWluZXJ7XHJcbiAgICAgICAgICAgICAgZGlzcGxheTogJHsgaG9tZSA/ICdub25lJyA6ICdibG9jayd9O1xyXG4gICAgICAgICAgICAgIGhlaWdodDogNDMwcHg7XHJcbiAgICAgICAgICAgICAgYmFja2dyb3VuZC1jb2xvcjogJHsgd2hpdGUgPyAnd2hpdGUnIDogJyNmMmYyZWQnfTtcclxuICAgICAgICAgICAgICBiYWNrZ3JvdW5kLWltYWdlOiB1cmwoJy9zdGF0aWMvaW1hZ2VzL0JlaWdlX2JhY2tncm91bmQtbWluLnBuZycpO1xyXG4gICAgICAgICAgICAgIGJhY2tncm91bmQtcG9zaXRpb246IGNvdmVyO1xyXG4gICAgICAgICAgICAgIGJhY2tncm91bmQtc2l6ZTogY292ZXI7XHJcbiAgICAgICAgICAgICAgd2lkdGg6IDEwMHZ3O1xyXG4gICAgICAgICAgICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcclxuICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgLmhlYWRlci1iYW5uZXItY29udGFpbmVyIC5iYW5uZXItaW1nLXJpZ2h0e1xyXG4gICAgICAgICAgICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuICAgICAgICAgICAgICByaWdodDogMDtcclxuICAgICAgICAgICAgICB0b3A6IDA7XHJcbiAgICAgICAgICAgICAgd2lkdGg6IDQ4NHB4O1xyXG4gICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICAuaGVhZGVyLWJhbm5lci1jb250YWluZXIgLmJhbm5lci1pbWctbGVmdHtcclxuICAgICAgICAgICAgICBwb3NpdGlvbjogYWJzb2x1dGU7XHJcbiAgICAgICAgICAgICAgbGVmdDogMDtcclxuICAgICAgICAgICAgICB0b3A6IDA7XHJcbiAgICAgICAgICAgICAgd2lkdGg6IDI2NHB4O1xyXG4gICAgICAgICAgICAgIGhlaWdodDogNDMwcHg7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgXHJcbiAgICAgICAgICAgIC5oZWFkZXItdGl0bGUtY29udGFpbmVye1xyXG4gICAgICAgICAgICAgIGRpc3BsYXk6IGZsZXg7XHJcbiAgICAgICAgICAgICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XHJcbiAgICAgICAgICAgICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcclxuICAgICAgICAgICAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xyXG4gICAgICAgICAgICAgIHdpZHRoOiAxMDAlO1xyXG4gICAgICAgICAgICAgIGhlaWdodDogMTAwJTtcclxuICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgLmhlYWRlci10aXRsZS1jb250YWluZXIgaDF7XHJcbiAgICAgICAgICAgICAgbWFyZ2luOiAwO1xyXG4gICAgICAgICAgICAgIGZvbnQtZmFtaWx5OiBBdmVydGE7XHJcbiAgICAgICAgICAgICAgZm9udC1zaXplOiA2NnB4O1xyXG4gICAgICAgICAgICAgIGZvbnQtd2VpZ2h0OiA5MDA7XHJcbiAgICAgICAgICAgICAgZm9udC1zdHlsZTogbm9ybWFsO1xyXG4gICAgICAgICAgICAgIGZvbnQtc3RyZXRjaDogbm9ybWFsO1xyXG4gICAgICAgICAgICAgIGxpbmUtaGVpZ2h0OiAxLjAzO1xyXG4gICAgICAgICAgICAgIGxldHRlci1zcGFjaW5nOiBub3JtYWw7XHJcbiAgICAgICAgICAgICAgdGV4dC1hbGlnbjogY2VudGVyO1xyXG4gICAgICAgICAgICAgIGNvbG9yOiB2YXIoLS1kYXJrLWJsdWUtZ3JleSk7XHJcbiAgICAgICAgICAgICAgYm9yZGVyLWJvdHRvbTogNDBweCBzb2xpZDtcclxuICAgICAgICAgICAgICBib3JkZXItaW1hZ2U6IHVybCgke3RpdGxlQm9yZGVyID8gdGl0bGVCb3JkZXIgOiAnL3N0YXRpYy9pbWFnZXMvSG9tZVBhZ2UvU2VjdGlvbjEvSG9tZXBhZ2VfaGVyb3NlY3Rpb25faWNvbl93b3JkbGluZS5zdmcnfSkgNDA7XHJcbiAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgIC5oZWFkZXItdGl0bGUtY29udGFpbmVyIGg0e1xyXG4gICAgICAgICAgICAgIG1hcmdpbi10b3A6IDA7XHJcbiAgICAgICAgICAgICAgZm9udC1mYW1pbHk6IEdUU2VjdHJhRGlzcGxheVRyaWFsO1xyXG4gICAgICAgICAgICAgIGZvbnQtc2l6ZTogMjBweDtcclxuICAgICAgICAgICAgICBmb250LXdlaWdodDogYm9sZDtcclxuICAgICAgICAgICAgICBmb250LXN0eWxlOiBub3JtYWw7XHJcbiAgICAgICAgICAgICAgZm9udC1zdHJldGNoOiBub3JtYWw7XHJcbiAgICAgICAgICAgICAgbGluZS1oZWlnaHQ6IG5vcm1hbDtcclxuICAgICAgICAgICAgICBsZXR0ZXItc3BhY2luZzogNi4zcHg7XHJcbiAgICAgICAgICAgICAgdGV4dC1hbGlnbjogY2VudGVyO1xyXG4gICAgICAgICAgICAgIGNvbG9yOiB2YXIoLS1wYXN0ZWwtcmVkKTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgIFxyXG4gICAgICAgICAgICAuaGVhZGVyLXdyYXBwZXIgLmJ0bntcclxuICAgICAgICAgICAgICBkaXNwbGF5OiBub25lO1xyXG4gICAgICAgICAgICB9XHJcblxyXG5cclxuXHJcbiAgICAgICAgICAgIEBtZWRpYSAobWF4LXdpZHRoOiA3NjhweCl7XHJcbiAgICAgICAgICAgICAgIFxyXG4gICAgICAgICAgICAgIGhlYWRlciAubG9nby1ob21lIHtcclxuICAgICAgICAgICAgICAgIHBhZGRpbmctbGVmdDogMDtcclxuICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgaGVhZGVyIC5sb2dvLWhvbWUgaW1nIHtcclxuICAgICAgICAgICAgICAgIHdpZHRoOiAxNTBweDtcclxuICAgICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICAgICAgLmhlYWRlci13cmFwcGVye1xyXG4gICAgICAgICAgICAgICAgICBoZWlnaHQ6IDkwcHg7XHJcbiAgICAgICAgICAgICAgICAgIGJhY2tncm91bmQtY29sb3I6IHdoaXRlO1xyXG4gICAgICAgICAgICAgICAgICBwb3NpdGlvbjogZml4ZWQ7XHJcbiAgICAgICAgICAgICAgICAgIHRvcDogMDtcclxuICAgICAgICAgICAgICAgICAgbGVmdDogMDtcclxuICAgICAgICAgICAgICAgICAgei1pbmRleDogMTAwMDtcclxuICAgICAgICAgICAgICAgICAgZGlzcGxheTogZmxleDtcclxuICAgICAgICAgICAgICAgICAganVzdGlmeS1jb250ZW50OiBmbGV4LWVuZDtcclxuICAgICAgICAgICAgICAgICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcclxuICAgICAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgICAgLmhlYWRlci10aXRsZS1jb250YWluZXJ7XHJcbiAgICAgICAgICAgICAgICBqdXN0aWZ5LWNvbnRlbnQ6IGZsZXgtc3RhcnQ7XHJcbiAgICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgICAuaGVhZGVyLXRpdGxlLWNvbnRhaW5lciBoNHtcclxuICAgICAgICAgICAgICAgIG1hcmdpbi10b3A6IDYwcHg7XHJcbiAgICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgICAuaGVhZGVyLWJhbm5lci1jb250YWluZXJ7XHJcbiAgICAgICAgICAgICAgbWFyZ2luLXRvcDogOTBweDtcclxuICAgICAgICAgICAgICBoZWlnaHQ6IDQ3NXB4O1xyXG4gICAgICAgICAgICAgIGJhY2tncm91bmQtaW1hZ2U6IHVybCgnL3N0YXRpYy9pbWFnZXMvYmFja2dyb3VuZF9tb2JpbGUucG5nJyk7XHJcbiAgICAgICAgICAgICAgYmFja2dyb3VuZC1zaXplOiBjb3ZlcjtcclxuICAgICAgICAgICAgICB9XHJcblxyXG5cclxuICAgICAgICAgICAgLmhlYWRlci1iYW5uZXItY29udGFpbmVyIC5iYW5uZXItaW1nLXJpZ2h0e1xyXG4gICAgICAgICAgICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuICAgICAgICAgICAgICByaWdodDogMDtcclxuICAgICAgICAgICAgICB0b3A6IDE0MnB4O1xyXG4gICAgICAgICAgICAgIHdpZHRoOiAzNzVweDtcclxuICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgLmhlYWRlci1iYW5uZXItY29udGFpbmVyIC5iYW5uZXItaW1nLWxlZnR7XHJcbiAgICAgICAgICAgICAgZGlzcGxheTogbm9uZTtcclxuICAgICAgICAgICAgICBwb3NpdGlvbjogYWJzb2x1dGU7XHJcbiAgICAgICAgICAgICAgbGVmdDogMDtcclxuICAgICAgICAgICAgICB0b3A6IGF1dG87XHJcbiAgICAgICAgICAgICAgYm90dG9tOiAxMCU7XHJcbiAgICAgICAgICAgICAgd2lkdGg6IDkwcHg7XHJcbiAgICAgICAgICAgICAgaGVpZ2h0OiBhdXRvO1xyXG4gICAgICAgICAgICB9XHJcblxyXG5cclxuICAgICAgICAgICAgICAuaGVhZGVyLXRpdGxlLWNvbnRhaW5lciBoMXtcclxuICAgICAgICAgICAgICAgIGZvbnQtc2l6ZTogNDVweDsgICAgICAgICAgICAgICAgXHJcbiAgICAgICAgICAgICAgfVxyXG4gIFxyXG4gICAgICAgICAgICAgIC5oZWFkZXItdGl0bGUtY29udGFpbmVyIGg0e1xyXG4gICAgICAgICAgICAgICAgZm9udC1zaXplOiAxNXB4OyAgICAgICAgICAgICAgICBcclxuICAgICAgICAgICAgICB9XHJcblxyXG5cclxuICAgICAgICAgICAgICAuaGVhZGVyLXdyYXBwZXIgLmJ0bntcclxuICAgICAgICAgICAgICAgIGRpc3BsYXk6IGJsb2NrO1xyXG4gICAgICAgICAgICAgICAgYm9yZGVyOiBzb2xpZCAxcHggdmFyKC0tZGFyay1ibHVlLWdyZXkpO1xyXG4gICAgICAgICAgICAgICAgY29sb3I6IHZhcigtLWRhcmstYmx1ZS1ncmV5KTtcclxuICAgICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICAgIC5oZWFkZXItd3JhcHBlciAuYnRuOmhvdmVyeyAgICAgICAgICAgIFxyXG4gICAgICAgICAgICAgICAgY29sb3I6IHdoaXRlO1xyXG4gICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICB9XHJcblxyXG4gICAgICAgIGB9XHJcbiAgICAgICAgPC9zdHlsZT5cclxuXHJcbiAgICAgIDwvUmVhY3QuRnJhZ21lbnQ+XHJcblxyXG4gICAgKVxyXG4gIH1cclxuXHJcbn1cclxuXHJcbmV4cG9ydCBkZWZhdWx0IExheW91dDtcclxuXHJcbmNvbnN0IEZvb3RlciA9IHN0eWxlZC5mb290ZXJgXHJcbmhlaWdodDogNDUwcHg7XHJcbndpZHRoOiAxMDB2dztcclxuZGlzcGxheTogZmxleDtcclxuZmxleC1kaXJlY3Rpb246Y29sdW1uO1xyXG5hbGlnbi1pdGVtczogY2VudGVyO1xyXG5qdXN0aWZ5LWNvbnRlbnQ6IGZsZXgtZW5kO1xyXG5AbWVkaWEgKG1heC13aWR0aDogNzY4cHgpe1xyXG4gaGVpZ2h0OiBhdXRvO1xyXG59XHJcblxyXG5gXHJcbmNvbnN0IEZvb3Rlck1haW4gPSBzdHlsZWQuZGl2YFxyXG53aWR0aDogNzAlO1xyXG5wYWRkaW5nOiAwIDE1JTtcclxuaGVpZ2h0OiAzNTBweDtcclxuYmFja2dyb3VuZC1pbWFnZTogdXJsKCcvc3RhdGljL2ltYWdlcy9CZWlnZV9iYWNrZ3JvdW5kLW1pbi5wbmcnKTtcclxuYmFja2dyb3VuZC1wb3NpdGlvbjogY292ZXI7XHJcbmRpc3BsYXk6IGZsZXg7XHJcbmp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcclxuYWxpZ24taXRlbXM6IGNlbnRlcjtcclxuQG1lZGlhIChtYXgtd2lkdGg6IDc2OHB4KXtcclxuICBoZWlnaHQ6IDY0MHB4O1xyXG4gIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XHJcbiAgd2lkdGg6IDEwMCU7XHJcbmp1c3RpZnktY29udGVudDogc3BhY2UtZXZlbmx5O1xyXG59XHJcbmBcclxuXHJcbmNvbnN0IExvZ29Db25hdGluZXIgPSBzdHlsZWQuZGl2YFxyXG53aWR0aDogNDAlO1xyXG5AbWVkaWEgKG1heC13aWR0aDogNzY4cHgpe1xyXG4gIHdpZHRoOiBhdXRvO1xyXG4gIGZsZXgtd3JhcDogd3JhcDtcclxufVxyXG5gXHJcblxyXG5jb25zdCBMaXN0Q29uYXRpbmVyID0gc3R5bGVkLmRpdmBcclxud2lkdGg6IDYwJTtcclxuZGlzcGxheTogZmxleDtcclxuanVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xyXG5AbWVkaWEgKG1heC13aWR0aDogNzY4cHgpe1xyXG53aWR0aDogYXV0bztcclxuanVzdGlmeS1jb250ZW50OiBmbGV4LXN0YXJ0O1xyXG4gIGZsZXgtd3JhcDogd3JhcDtcclxufVxyXG5gXHJcbmNvbnN0IExpc3QgPSBzdHlsZWQudWxgXHJcbmRpc3BsYXk6IGZsZXg7XHJcbmZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XHJcbkBtZWRpYSAobWF4LXdpZHRoOiA3NjhweCl7XHJcbiAgd2lkdGg6IDQ1JTtcclxuICBwYWRkaW5nOiAwO1xyXG4gIG1hcmdpbi1sZWZ0OiA1JTtcclxufVxyXG5gXHJcblxyXG5jb25zdCBMaXN0VGl0bGUgPSBzdHlsZWQucGBcclxubWFyZ2luLXRvcDogMDtcclxuZm9udC1mYW1pbHk6IEF2ZXJ0YTtcclxuICBmb250LXNpemU6IDE3cHg7XHJcbiAgZm9udC13ZWlnaHQ6IGJvbGQ7XHJcbiAgZm9udC1zdHlsZTogbm9ybWFsO1xyXG4gIGZvbnQtc3RyZXRjaDogbm9ybWFsO1xyXG4gIGxpbmUtaGVpZ2h0OiAxLjI0O1xyXG4gIGxldHRlci1zcGFjaW5nOiBub3JtYWw7XHJcbiAgY29sb3I6IHZhcigtLWRhcmstZ3JleSk7XHJcbmBcclxuY29uc3QgTGlzdGVFbGVtZW50ID0gc3R5bGVkLmFgXHJcbnRleHQtZGVjb3JhdGlvbjogbm9uZTtcclxuICBmb250LWZhbWlseTogQXZlcnRhO1xyXG4gIGZvbnQtc2l6ZTogMTdweDtcclxuICBmb250LXdlaWdodDogbm9ybWFsO1xyXG4gIGZvbnQtc3R5bGU6IG5vcm1hbDtcclxuICBmb250LXN0cmV0Y2g6IG5vcm1hbDtcclxuICBsaW5lLWhlaWdodDogMS43MTtcclxuICBsZXR0ZXItc3BhY2luZzogbm9ybWFsO1xyXG4gIGNvbG9yOiB2YXIoLS1kYXJrLWdyZXkpO1xyXG4gIGxpc3Qtc3R5bGUtdHlwZTogbm9uZTtcclxuICBjdXJzb3I6IHBvaW50ZXI7XHJcbiAgYFxyXG5cclxuY29uc3QgRm9vdGVyQm90dG9tID0gc3R5bGVkLmRpdmBcclxuaGVpZ2h0OiAxMDBweDtcclxud2lkdGg6IDcwJTtcclxuZGlzcGxheTogZmxleDtcclxuanVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xyXG5hbGlnbi1pdGVtczogY2VudGVyO1xyXG5AbWVkaWEgKG1heC13aWR0aDogNzY4cHgpe1xyXG5mbGV4LWRpcmVjdGlvbjogY29sdW1uO1xyXG5oZWlnaHQ6IDE2N3B4O1xyXG5qdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWV2ZW5seTtcclxud2lkdGg6IDgwJTtcclxufVxyXG5cclxuYFxyXG5jb25zdCBCb3R0b21UZXh0ID0gc3R5bGVkLnBgXHJcbiAgZm9udC1mYW1pbHk6IEF2ZXJ0YTtcclxuICBmb250LXNpemU6IDEzcHg7XHJcbiAgZm9udC13ZWlnaHQ6IG5vcm1hbDtcclxuICBmb250LXN0eWxlOiBub3JtYWw7XHJcbiAgZm9udC1zdHJldGNoOiBub3JtYWw7XHJcbiAgbGluZS1oZWlnaHQ6IDIuMjM7XHJcbiAgbGV0dGVyLXNwYWNpbmc6IG5vcm1hbDtcclxuICBjb2xvcjogdmFyKC0tZGFyay1ncmV5KTtcclxuYFxyXG5jb25zdCBCb3R0b21Mb2dvcyA9IHN0eWxlZC5kaXZgXHJcbmRpc3BsYXk6IGZsZXg7XHJcbmp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2Vlbjtcclxud2lkdGg6IDIwJTtcclxuQG1lZGlhIChtYXgtd2lkdGg6IDc2OHB4KXtcclxud2lkdGg6IDYwJTtcclxufVxyXG5gXHJcblxyXG5jb25zdCBJbWFnZUxvZ28gPSBzdHlsZWQuaW1nYFxyXG5kaXNwbGF5OiBub25lO1xyXG5AbWVkaWEgKG1heC13aWR0aDogNzY4cHgpe1xyXG5kaXNwbGF5OiBibG9jaztcclxud2lkdGg6IDcwcHg7XHJcbnBvc2l0aW9uOiBhYnNvbHV0ZTtcclxudG9wOiAyMHB4O1xyXG5sZWZ0OiAyMHB4O1xyXG59XHJcbmBcclxuXHJcbmNvbnN0IExpbmtDb250YWluZXIgPSBzdHlsZWQuZGl2YFxyXG5tYXJnaW4tbGVmdDogMjAlO1xyXG5AbWVkaWEgKG1heC13aWR0aDogNzY4cHgpe1xyXG4gIG1hcmdpbi1sZWZ0OiAwO1xyXG4gIG1hcmdpbi1yaWdodDogNTVweDtcclxuICBtYXJnaW4tdG9wOiAtNXB4O1xyXG59XHJcbmAiXX0= */\n/*@ sourceURL=C:\\Users\\otman\\.GustavSites\\la-rochelle-optique-production\\components\\Layout\\index.js */")));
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
      }, ".mobile-active-dropdown-link-container{display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-flex-direction:column;-ms-flex-direction:column;flex-direction:column;-webkit-align-items:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;}.mobile-dropdown-link-container{display:none;}.side-drawer{height:100%;background:#f2f2ed;position:fixed;top:0;right:0;width:100vw;height:100vh;z-index:1003;-webkit-transform:translateX(100%);-ms-transform:translateX(100%);transform:translateX(100%);-webkit-transition:all 1s ease;transition:all 1s ease;}.side-drawer.open{-webkit-transform:translateX(0);-ms-transform:translateX(0);transform:translateX(0);}.side-drawer ul,.side-drawer.open ul{display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;padding:0;margin:0;-webkit-flex-direction:column;-ms-flex-direction:column;flex-direction:column;-webkit-align-items:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;}.side-drawer img{display:none;}.side-drawer.open img{display:block;position:absolute;top:30px;right:20px;}.side-drawer.open .cart-mobile{display:block;position:relative;top:auto;right:auto;}.cart-checkout-mobile{display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-align-items:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;}.side-drawer ul li{list-style-type:none;}.side-drawer ul a,.side-drawer.open ul a,.principal-link{-webkit-text-decoration:none;text-decoration:none;text-align:center;font-size:25px;font-weight:900;font-style:normal;font-stretch:normal;line-height:2.2;-webkit-letter-spacing:normal;-moz-letter-spacing:normal;-ms-letter-spacing:normal;letter-spacing:normal;text-align:center;color:var(--dark-blue-grey);}.side-drawer ul li,.side-drawer.open ul li{-webkit-text-decoration:none;text-decoration:none;text-align:center;font-size:25px;font-weight:900;font-style:normal;font-stretch:normal;line-height:2.2;-webkit-letter-spacing:normal;-moz-letter-spacing:normal;-ms-letter-spacing:normal;letter-spacing:normal;text-align:center;color:var(--dark-blue-grey);margin-left:10px;}.side-drawer ul .secondary-link,.side-drawer.open ul .secondary-link{-webkit-text-decoration:none;text-decoration:none;text-align:center;font-size:17px;font-weight:900;font-style:normal;font-stretch:normal;line-height:2.2;-webkit-letter-spacing:normal;-moz-letter-spacing:normal;-ms-letter-spacing:normal;letter-spacing:normal;text-align:center;color:var(--dark-blue-grey);}.side-drawer.open ul .last-one:hover{color:white;border-bottom:2px solid white;}.side-drawer.open .sidedrawer-tache-background{position:absolute;left:0;bottom:1O%;width:148px;}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIkM6XFxVc2Vyc1xcb3RtYW5cXC5HdXN0YXZTaXRlc1xcbGEtcm9jaGVsbGUtb3B0aXF1ZS1wcm9kdWN0aW9uXFxjb21wb25lbnRzXFxteU5hdkJhclxcU2xpZGVEcmF3ZXJcXFNsaWRlRHJhd2VyLmpzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQTBFVyxBQUkwQixBQU1BLEFBS0gsQUFhWSxBQUlYLEFBUUEsQUFHQyxBQU9BLEFBT0QsQUFLUSxBQUlBLEFBYUEsQUFjQSxBQWVULEFBS00sWUFqR0MsQUE2RlcsQ0FsRzlCLEFBOEJGLENBR29CLEFBT0EsSUErRFgsR0FuRFQsSUFvRGEsTUFsR0ksQ0E0Qk4sQUFPQSxJQWdFRyxLQXRFRCxBQU9BLENBeURiLElBNUZRLEVBbUdSLEVBbERvQixBQWFBLEFBY0EsRUEzRVYsQUE0QlYsQUFPQSxRQWxDYyxRQWdERyxBQWFBLEFBY0EsSUExRUYsRUFoQlcsQUE0QmQsQUF5QlMsU0FXSCxBQWFBLEFBY0EsQ0FuRWxCLEFBS1csQ0FaSSxRQWFTLEtBWkssQ0ErQ1QsQUFhQSxBQWNBLGtCQTFCRSxBQWFBLEFBY0Esb0JBMUJKLEFBYUEsQUFjQSxlQTdGSyxDQW1FQyxBQWFBLEFBY0EsY0F6Q3hCLElBdkJxQixvQkFaSSxzREFqQnZCLEFBa0JGLGFBaURvQixBQWFBLEFBY0EsTUFoRXBCLFlBc0M4QixBQWFBLEFBY0EsNEJBMUI5QixBQWFtQixBQWNuQixpQkFiQSIsImZpbGUiOiJDOlxcVXNlcnNcXG90bWFuXFwuR3VzdGF2U2l0ZXNcXGxhLXJvY2hlbGxlLW9wdGlxdWUtcHJvZHVjdGlvblxcY29tcG9uZW50c1xcbXlOYXZCYXJcXFNsaWRlRHJhd2VyXFxTbGlkZURyYXdlci5qcyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBSZWFjdCBmcm9tICdyZWFjdCc7XHJcblxyXG5pbXBvcnQgTGluayBmcm9tIFwibmV4dC9saW5rXCJcclxuXHJcblxyXG5jbGFzcyBTbGlkZURyYXdlciBleHRlbmRzIFJlYWN0LkNvbXBvbmVudCB7XHJcbiAgY29uc3RydWN0b3IocHJvcHMpIHtcclxuICAgIHN1cGVyKHByb3BzKTtcclxuICAgIHRoaXMuc3RhdGUgPSB7XHJcbiAgICAgIG9wZW5Ecm9wZG93bjogXCJcIixcclxuICAgIH1cclxuICAgIC8vIHRoaXMub3BlblNlbGVjdGVkRHJvcGRvd24gPSB0aGlzLm9wZW5TZWxlY3RlZERyb3Bkb3duLmJpbmQodGhpcyk7XHJcbiAgICAvLyB0aGlzLmNsb3NlU2VsZWN0ZWREcm9wZG93biA9IHRoaXMuY2xvc2VTZWxlY3RlZERyb3Bkb3duLmJpbmQodGhpcyk7XHJcbiAgICB0aGlzLnRvZ2dsZURyb3Bkb3duID0gdGhpcy50b2dnbGVEcm9wZG93bi5iaW5kKHRoaXMpO1xyXG4gIH1cclxuXHJcbiAgdG9nZ2xlRHJvcGRvd24oZSkge1xyXG4gICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xyXG4gICAgY29uc3Qgb3BlbkRyb3Bkb3duID0gZS50YXJnZXQuaWQ7XHJcbiAgICBpZiAodGhpcy5zdGF0ZS5vcGVuRHJvcGRvd24gIT09IG9wZW5Ecm9wZG93bikge1xyXG4gICAgICB0aGlzLnNldFN0YXRlKHsgb3BlbkRyb3Bkb3duIH0pO1xyXG4gICAgfVxyXG4gICAgZWxzZSB7XHJcbiAgICAgIHRoaXMuc2V0U3RhdGUoeyBvcGVuRHJvcGRvd246IFwiXCIgfSk7XHJcblxyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgcmVuZGVyKCkge1xyXG5cclxuICAgIGxldCBkcmF3ZXJDbGFzc2VzID0gJ3NpZGUtZHJhd2VyJztcclxuICAgIGlmICh0aGlzLnByb3BzLnNob3cpIHtcclxuICAgICAgZHJhd2VyQ2xhc3NlcyA9ICdzaWRlLWRyYXdlciBvcGVuJztcclxuICAgIH1cclxuICAgIHJldHVybiAoXHJcbiAgICAgIDxuYXYgY2xhc3NOYW1lPXtkcmF3ZXJDbGFzc2VzfT5cclxuICAgICAgICA8aW1nIG9uQ2xpY2s9e3RoaXMucHJvcHMuY2xpY2t9IHNyYz1cInN0YXRpYy9pbWFnZXMvY2xvc2Uuc3ZnXCIgYWx0PVwiY2xvc2UgbG9nb1wiIC8+XHJcbiAgICAgICAgPGltZyBjbGFzc05hbWU9XCJzaWRlZHJhd2VyLXRhY2hlLWJhY2tncm91bmRcIiBzcmM9XCIvc3RhdGljL2ltYWdlcy9Ib21lUGFnZS9Nb2JpbGUvSG9tZXBhZ2VfaGVyb3NlY3Rpb25faW1nX2xlZnRwbGFudF9tb2JpbGUucG5nXCIgYWx0PVwidGFjaGUgYmFja2dyb3VuZFwiIC8+XHJcbiAgICAgICAgPHVsPlxyXG4gICAgICAgICAgPGRpdiBzdHlsZT17eyBoZWlnaHQ6IFwiOTBweFwiLCB3aWR0aDogXCIxMDAlXCIsIGJhY2tncm91bmRDb2xvcjogJ3doaXRlJywgbWFyZ2luQm90dG9tOiBcIjEwJVwiIH19PlxyXG4gICAgICAgICAgICA8TGluayBwcmVmZXRjaCBocmVmPVwiL1wiID5cclxuICAgICAgICAgICAgICA8aW1nIHN0eWxlPXt7IHBvc2l0aW9uOiAnYWJzb2x1dGUnLCBsZWZ0OiAnMjBweCcsIHRvcDogJzIwcHgnLCB3aWR0aDogXCI3MHB4XCIgfX0gb25DbGljaz17dGhpcy5wcm9wcy5jbGlja30gc3JjPVwiL3N0YXRpYy9pbWFnZXMvTmF2YmFyX2ljb25fbG9nby5zdmdcIiBhbHQ9XCJjbG9zZSBsb2dvXCIgLz5cclxuICAgICAgICAgICAgPC9MaW5rPlxyXG4gICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICA8bGk+IDxMaW5rIHByZWZldGNoIGhyZWY9XCIvbWFycXVlc1wiPjxhIG9uQ2xpY2s9e3RoaXMucHJvcHMuY2xpY2t9Pk1hcnF1ZXM8L2E+PC9MaW5rPjwvbGk+XHJcbiAgICAgICAgICA8bGkgaWQ9XCJvcGVuTHVuZXR0ZXNcIiBjbGFzc05hbWU9XCJwcmluY2lwYWwtbGlua1wiIG9uQ2xpY2s9e3RoaXMudG9nZ2xlRHJvcGRvd259ID5MdW5ldHRlczwvbGk+XHJcbiAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT17dGhpcy5zdGF0ZS5vcGVuRHJvcGRvd24gPT09IFwib3Blbkx1bmV0dGVzXCIgPyBcIm1vYmlsZS1hY3RpdmUtZHJvcGRvd24tbGluay1jb250YWluZXJcIiA6IFwibW9iaWxlLWRyb3Bkb3duLWxpbmstY29udGFpbmVyXCJ9PlxyXG4gICAgICAgICAgICA8bGk+PExpbms+PGEgY2xhc3NOYW1lPVwic2Vjb25kYXJ5LWxpbmtcIiBocmVmPXtgbHVuZXR0ZXMtZ2VucmUtbW9iaWxlP3R5cGU9JHtcIkZlbW1lXCJ9YH0+RmVtbWU8L2E+PC9MaW5rPjwvbGk+XHJcbiAgICAgICAgICAgIDxsaT48TGluaz48YSBjbGFzc05hbWU9XCJzZWNvbmRhcnktbGlua1wiIGhyZWY9e2BsdW5ldHRlcy1nZW5yZS1tb2JpbGU/dHlwZT0ke1wiSG9tbWVcIn1gfT5Ib21tZTwvYT48L0xpbms+PC9saT5cclxuICAgICAgICAgICAgPGxpPjxMaW5rPjxhIGNsYXNzTmFtZT1cInNlY29uZGFyeS1saW5rXCIgaHJlZj17YGx1bmV0dGVzLWdlbnJlLW1vYmlsZT90eXBlPSR7XCJFbmZhbnRcIn1gfT5FbmZhbnQ8L2E+PC9MaW5rPjwvbGk+XHJcbiAgICAgICAgICAgIHsvKiA8bGk+PExpbms+PGEgY2xhc3NOYW1lPVwic2Vjb25kYXJ5LWxpbmtcIiBocmVmPXtgbHVuZXR0ZXMtb3V0bGV0LW1vYmlsZWB9PlZlbnRlcyBQcml2w6llczwvYT48L0xpbms+PC9saT4gKi99XHJcbiAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgIDxsaT4gPExpbmsgaHJlZj1cIi92ZXJyZXNcIj48YSBvbkNsaWNrPXt0aGlzLnByb3BzLmNsaWNrfSA+VmVycmVzPC9hPjwvTGluaz4gPC9saT5cclxuICAgICAgICAgIDxsaT4gPExpbmsgaHJlZj1cIi9tYWlzb25cIj48YSBvbkNsaWNrPXt0aGlzLnByb3BzLmNsaWNrfSA+TGEgbWFpc29uPC9hPjwvTGluaz48L2xpPlxyXG4gICAgICAgICAgPGxpPiA8TGluayBocmVmPVwiL2VxdWlwZVwiPjxhIG9uQ2xpY2s9e3RoaXMucHJvcHMuY2xpY2t9ID5MJ8OpcXVpcGU8L2E+PC9MaW5rPjwvbGk+XHJcbiAgICAgICAgICA8bGk+IDxMaW5rIGhyZWY9XCIvc2VydmljZXNcIj48YSBvbkNsaWNrPXt0aGlzLnByb3BzLmNsaWNrfSA+U2VydmljZXM8L2E+PC9MaW5rPiA8L2xpPlxyXG5cclxuICAgICAgICAgIDxsaSBpZD1cIm9wZW5Db250YWN0XCIgY2xhc3NOYW1lPVwicHJpbmNpcGFsLWxpbmtcIiBvbkNsaWNrPXt0aGlzLnRvZ2dsZURyb3Bkb3dufSA+w4AgcHJvcG9zPC9saT5cclxuICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPXt0aGlzLnN0YXRlLm9wZW5Ecm9wZG93biA9PT0gXCJvcGVuQ29udGFjdFwiID8gXCJtb2JpbGUtYWN0aXZlLWRyb3Bkb3duLWxpbmstY29udGFpbmVyXCIgOiBcIm1vYmlsZS1kcm9wZG93bi1saW5rLWNvbnRhaW5lclwifT5cclxuICAgICAgICAgICAgPGxpPjxMaW5rPjxhIGNsYXNzTmFtZT1cInNlY29uZGFyeS1saW5rXCIgaHJlZj1cIi9ub3VzLXJlam9pbmRyZVwiPlJlY3J1dGVtZW50PC9hPjwvTGluaz48L2xpPlxyXG4gICAgICAgICAgICA8bGk+PExpbms+PGEgY2xhc3NOYW1lPVwic2Vjb25kYXJ5LWxpbmtcIiBocmVmPVwiL2NvbnRhY3RcIj5Db250YWN0PC9hPjwvTGluaz48L2xpPlxyXG4gICAgICAgICAgPC9kaXY+XHJcblxyXG4gICAgICAgICAgPGxpPiA8TGluayBocmVmPVwiL2Jsb2dcIj48YSBvbkNsaWNrPXt0aGlzLnByb3BzLmNsaWNrfSA+QmxvZzwvYT48L0xpbms+PC9saT5cclxuXHJcblxyXG4gICAgICAgICAgey8qIDxsaSBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGFsaWduSXRlbXM6ICdjZW50ZXInIH19PlxyXG4gICAgICAgICAgICBQYW5pZXJcclxuICAgICAgICAgICAgPGEgb25DbGljaz17dGhpcy5wcm9wcy5jbGlja30gaHJlZj1cIiNcIiBjbGFzc05hbWU9XCJzbmlwY2FydC1jaGVja291dCBjYXJ0LWNoZWNrb3V0LW1vYmlsZVwiPlxyXG4gICAgICAgICAgICAgIDxpbWcgY2xhc3NOYW1lPSdjYXJ0LW1vYmlsZScgc3JjPVwiL3N0YXRpYy9pbWFnZXMvY2FydF9pY29uLnN2Z1wiIGFsdD1cImNhcnQgbW9iaWxlXCIgc3R5bGU9e3sgbWFyZ2luTGVmdDogJzEwcHgnIH19IC8+XHJcbiAgICAgICAgICAgIDwvYT5cclxuICAgICAgICAgIDwvbGk+ICovfVxyXG4gICAgICAgIDwvdWwgPlxyXG4gICAgICAgIDxzdHlsZSBnbG9iYWwganN4PlxyXG4gICAgICAgICAge2BcclxuXHJcbiAgICAgICAgICAubW9iaWxlLWFjdGl2ZS1kcm9wZG93bi1saW5rLWNvbnRhaW5lciB7XHJcbiAgICAgICAgICAgIGRpc3BsYXk6IGZsZXg7XHJcbiAgICAgICAgICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XHJcbiAgICAgICAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgLm1vYmlsZS1kcm9wZG93bi1saW5rLWNvbnRhaW5lciB7XHJcbiAgICAgICAgICAgIGRpc3BsYXk6IG5vbmU7XHJcbiAgICAgICAgICB9XHJcblxyXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxyXG4gICAgICAgICAuc2lkZS1kcmF3ZXIge1xyXG4gICAgICAgICAgaGVpZ2h0OiAxMDAlO1xyXG4gICAgICAgICAgYmFja2dyb3VuZDogI2YyZjJlZDtcclxuICAgICAgICAgIHBvc2l0aW9uOiBmaXhlZDtcclxuICAgICAgICAgIHRvcDogMDtcclxuICAgICAgICAgIHJpZ2h0OiAwO1xyXG4gICAgICAgICAgd2lkdGg6IDEwMHZ3O1xyXG4gICAgICAgICAgaGVpZ2h0OiAxMDB2aDtcclxuICAgICAgICAgIHotaW5kZXg6IDEwMDM7XHJcbiAgICAgICAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVgoMTAwJSk7XHJcbiAgICAgICAgICB0cmFuc2l0aW9uOiBhbGwgMXMgZWFzZTtcclxuICAgICAgICB9XHJcbiAgICAgICAgXHJcbiAgICAgICAgLnNpZGUtZHJhd2VyLm9wZW4ge1xyXG4gICAgICAgICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVYKDApO1xyXG4gICAgICAgIH1cclxuICAgICAgICBcclxuICAgICAgICAuc2lkZS1kcmF3ZXIgdWwsIC5zaWRlLWRyYXdlci5vcGVuIHVsIHtcclxuICAgICAgICAgIGRpc3BsYXk6IGZsZXg7XHJcbiAgICAgICAgICBwYWRkaW5nOiAwO1xyXG4gICAgICAgICAgbWFyZ2luOiAwO1xyXG4gICAgICAgICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcclxuICAgICAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAgICAgICAgfVxyXG4gICAgICAgIFxyXG4gICAgICAgIC5zaWRlLWRyYXdlciBpbWcge1xyXG4gICAgICAgICAgZGlzcGxheTogbm9uZTtcclxuICAgICAgICB9XHJcbiAgICAgICAgLnNpZGUtZHJhd2VyLm9wZW4gaW1nIHtcclxuICAgICAgICAgIGRpc3BsYXk6IGJsb2NrO1xyXG4gICAgICAgICAgcG9zaXRpb246IGFic29sdXRlO1xyXG4gICAgICAgICAgdG9wOiAzMHB4O1xyXG4gICAgICAgICAgcmlnaHQ6IDIwcHg7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICAuc2lkZS1kcmF3ZXIub3BlbiAuY2FydC1tb2JpbGUge1xyXG4gICAgICAgICAgZGlzcGxheTogYmxvY2s7XHJcbiAgICAgICAgICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgICAgICAgICB0b3A6IGF1dG87XHJcbiAgICAgICAgICByaWdodDogYXV0bztcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC5jYXJ0LWNoZWNrb3V0LW1vYmlsZXtcclxuICAgICAgICAgIGRpc3BsYXk6IGZsZXg7XHJcbiAgICAgICAgICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gICAgICAgIH1cclxuICAgICAgICBcclxuICAgICAgICAuc2lkZS1kcmF3ZXIgdWwgbGkge1xyXG4gICAgICAgICAgbGlzdC1zdHlsZS10eXBlOiBub25lO1xyXG4gICAgICAgIH1cclxuICAgICAgICBcclxuICAgICAgICAuc2lkZS1kcmF3ZXIgdWwgYSwgLnNpZGUtZHJhd2VyLm9wZW4gdWwgYSwgLnByaW5jaXBhbC1saW5rIHtcclxuICAgICAgICAgIHRleHQtZGVjb3JhdGlvbjogbm9uZTtcclxuICAgICAgICAgIHRleHQtYWxpZ246IGNlbnRlcjtcclxuICAgICAgICAgIGZvbnQtc2l6ZTogMjVweDtcclxuICAgICAgICAgIGZvbnQtd2VpZ2h0OiA5MDA7XHJcbiAgICAgICAgICBmb250LXN0eWxlOiBub3JtYWw7XHJcbiAgICAgICAgICBmb250LXN0cmV0Y2g6IG5vcm1hbDtcclxuICAgICAgICAgIGxpbmUtaGVpZ2h0OiAyLjI7XHJcbiAgICAgICAgICBsZXR0ZXItc3BhY2luZzogbm9ybWFsO1xyXG4gICAgICAgICAgdGV4dC1hbGlnbjogY2VudGVyO1xyXG4gICAgICAgICAgY29sb3I6IHZhcigtLWRhcmstYmx1ZS1ncmV5KTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC5zaWRlLWRyYXdlciB1bCBsaSAsIC5zaWRlLWRyYXdlci5vcGVuIHVsIGxpIHtcclxuICAgICAgICAgIHRleHQtZGVjb3JhdGlvbjogbm9uZTtcclxuICAgICAgICAgIHRleHQtYWxpZ246IGNlbnRlcjtcclxuICAgICAgICAgIGZvbnQtc2l6ZTogMjVweDtcclxuICAgICAgICAgIGZvbnQtd2VpZ2h0OiA5MDA7XHJcbiAgICAgICAgICBmb250LXN0eWxlOiBub3JtYWw7XHJcbiAgICAgICAgICBmb250LXN0cmV0Y2g6IG5vcm1hbDtcclxuICAgICAgICAgIGxpbmUtaGVpZ2h0OiAyLjI7XHJcbiAgICAgICAgICBsZXR0ZXItc3BhY2luZzogbm9ybWFsO1xyXG4gICAgICAgICAgdGV4dC1hbGlnbjogY2VudGVyO1xyXG4gICAgICAgICAgY29sb3I6IHZhcigtLWRhcmstYmx1ZS1ncmV5KTtcclxuICAgICAgICAgIG1hcmdpbi1sZWZ0OiAxMHB4O1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgLnNpZGUtZHJhd2VyIHVsIC5zZWNvbmRhcnktbGluaywgLnNpZGUtZHJhd2VyLm9wZW4gdWwgLnNlY29uZGFyeS1saW5rIHtcclxuICAgICAgICAgIHRleHQtZGVjb3JhdGlvbjogbm9uZTtcclxuICAgICAgICAgIHRleHQtYWxpZ246IGNlbnRlcjtcclxuICAgICAgICAgIGZvbnQtc2l6ZTogMTdweDtcclxuICAgICAgICAgIGZvbnQtd2VpZ2h0OiA5MDA7XHJcbiAgICAgICAgICBmb250LXN0eWxlOiBub3JtYWw7XHJcbiAgICAgICAgICBmb250LXN0cmV0Y2g6IG5vcm1hbDtcclxuICAgICAgICAgIGxpbmUtaGVpZ2h0OiAyLjI7XHJcbiAgICAgICAgICBsZXR0ZXItc3BhY2luZzogbm9ybWFsO1xyXG4gICAgICAgICAgdGV4dC1hbGlnbjogY2VudGVyO1xyXG4gICAgICAgICAgY29sb3I6IHZhcigtLWRhcmstYmx1ZS1ncmV5KTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgXHJcbiAgICAgICAgLnNpZGUtZHJhd2VyLm9wZW4gdWwgLmxhc3Qtb25lOmhvdmVyIHtcclxuICAgICAgICAgIGNvbG9yOiB3aGl0ZTtcclxuICAgICAgICAgIGJvcmRlci1ib3R0b206IDJweCBzb2xpZCB3aGl0ZTtcclxuICAgICAgICB9XHJcbiAgICAgICAgXHJcbiAgICAgICAgLnNpZGUtZHJhd2VyLm9wZW4gLnNpZGVkcmF3ZXItdGFjaGUtYmFja2dyb3VuZHtcclxuICAgICAgICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuICAgICAgICAgIGxlZnQ6IDA7XHJcbiAgICAgICAgICBib3R0b206IDFPJTtcclxuICAgICAgICAgIHdpZHRoOiAxNDhweDtcclxuICAgICAgICB9ICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIFxyXG4gICAgICAgICBgfVxyXG4gICAgICAgIDwvc3R5bGU+XHJcbiAgICAgIDwvbmF2PlxyXG4gICAgKTtcclxuICB9XHJcbn1cclxuO1xyXG5cclxuZXhwb3J0IGRlZmF1bHQgU2xpZGVEcmF3ZXI7Il19 */\n/*@ sourceURL=C:\\Users\\otman\\.GustavSites\\la-rochelle-optique-production\\components\\myNavBar\\SlideDrawer\\SlideDrawer.js */"));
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

/***/ "./pages/lunettes-genre.js":
/*!*********************************!*\
  !*** ./pages/lunettes-genre.js ***!
  \*********************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_corejs2_core_js_object_set_prototype_of__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/core-js/object/set-prototype-of */ "./node_modules/@babel/runtime-corejs2/core-js/object/set-prototype-of.js");
/* harmony import */ var _babel_runtime_corejs2_core_js_object_set_prototype_of__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_object_set_prototype_of__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_typeof__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/typeof */ "./node_modules/@babel/runtime-corejs2/helpers/esm/typeof.js");
/* harmony import */ var _babel_runtime_corejs2_core_js_object_get_prototype_of__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime-corejs2/core-js/object/get-prototype-of */ "./node_modules/@babel/runtime-corejs2/core-js/object/get-prototype-of.js");
/* harmony import */ var _babel_runtime_corejs2_core_js_object_get_prototype_of__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_object_get_prototype_of__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _babel_runtime_corejs2_core_js_object_create__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime-corejs2/core-js/object/create */ "./node_modules/@babel/runtime-corejs2/core-js/object/create.js");
/* harmony import */ var _babel_runtime_corejs2_core_js_object_create__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_object_create__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _babel_runtime_corejs2_core_js_symbol__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babel/runtime-corejs2/core-js/symbol */ "./node_modules/@babel/runtime-corejs2/core-js/symbol.js");
/* harmony import */ var _babel_runtime_corejs2_core_js_symbol__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_symbol__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _babel_runtime_corejs2_core_js_object_define_property__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babel/runtime-corejs2/core-js/object/define-property */ "./node_modules/@babel/runtime-corejs2/core-js/object/define-property.js");
/* harmony import */ var _babel_runtime_corejs2_core_js_object_define_property__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_object_define_property__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @babel/runtime-corejs2/core-js/reflect/construct */ "./node_modules/@babel/runtime-corejs2/core-js/reflect/construct.js");
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_asyncToGenerator__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/asyncToGenerator */ "./node_modules/@babel/runtime-corejs2/helpers/esm/asyncToGenerator.js");
/* harmony import */ var _babel_runtime_corejs2_core_js_promise__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @babel/runtime-corejs2/core-js/promise */ "./node_modules/@babel/runtime-corejs2/core-js/promise.js");
/* harmony import */ var _babel_runtime_corejs2_core_js_promise__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_promise__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/classCallCheck */ "./node_modules/@babel/runtime-corejs2/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/createClass */ "./node_modules/@babel/runtime-corejs2/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/possibleConstructorReturn */ "./node_modules/@babel/runtime-corejs2/helpers/esm/possibleConstructorReturn.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/getPrototypeOf */ "./node_modules/@babel/runtime-corejs2/helpers/esm/getPrototypeOf.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/inherits */ "./node_modules/@babel/runtime-corejs2/helpers/esm/inherits.js");
/* harmony import */ var styled_jsx_style__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! styled-jsx/style */ "./node_modules/styled-jsx/style.js");
/* harmony import */ var styled_jsx_style__WEBPACK_IMPORTED_MODULE_14___default = /*#__PURE__*/__webpack_require__.n(styled_jsx_style__WEBPACK_IMPORTED_MODULE_14__);
/* harmony import */ var isomorphic_fetch__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! isomorphic-fetch */ "isomorphic-fetch");
/* harmony import */ var isomorphic_fetch__WEBPACK_IMPORTED_MODULE_15___default = /*#__PURE__*/__webpack_require__.n(isomorphic_fetch__WEBPACK_IMPORTED_MODULE_15__);
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! next/link */ "./node_modules/next/link.js");
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_16___default = /*#__PURE__*/__webpack_require__.n(next_link__WEBPACK_IMPORTED_MODULE_16__);
/* harmony import */ var prismic_javascript__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! prismic-javascript */ "prismic-javascript");
/* harmony import */ var prismic_javascript__WEBPACK_IMPORTED_MODULE_17___default = /*#__PURE__*/__webpack_require__.n(prismic_javascript__WEBPACK_IMPORTED_MODULE_17__);
/* harmony import */ var _components_Layout__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../components/Layout */ "./components/Layout/index.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_19___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_19__);
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! react-redux */ "react-redux");
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_20___default = /*#__PURE__*/__webpack_require__.n(react_redux__WEBPACK_IMPORTED_MODULE_20__);
/* harmony import */ var _store_actions_lunettes__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../store/actions/lunettes */ "./store/actions/lunettes.js");















function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = _babel_runtime_corejs2_core_js_object_define_property__WEBPACK_IMPORTED_MODULE_5___default.a || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof _babel_runtime_corejs2_core_js_symbol__WEBPACK_IMPORTED_MODULE_4___default.a ? _babel_runtime_corejs2_core_js_symbol__WEBPACK_IMPORTED_MODULE_4___default.a : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return _babel_runtime_corejs2_core_js_object_define_property__WEBPACK_IMPORTED_MODULE_5___default()(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = _babel_runtime_corejs2_core_js_object_create__WEBPACK_IMPORTED_MODULE_3___default()(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = _babel_runtime_corejs2_core_js_object_get_prototype_of__WEBPACK_IMPORTED_MODULE_2___default.a, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = _babel_runtime_corejs2_core_js_object_create__WEBPACK_IMPORTED_MODULE_3___default()(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == Object(_babel_runtime_corejs2_helpers_esm_typeof__WEBPACK_IMPORTED_MODULE_1__["default"])(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator.return && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(Object(_babel_runtime_corejs2_helpers_esm_typeof__WEBPACK_IMPORTED_MODULE_1__["default"])(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return _babel_runtime_corejs2_core_js_object_set_prototype_of__WEBPACK_IMPORTED_MODULE_0___default.a ? _babel_runtime_corejs2_core_js_object_set_prototype_of__WEBPACK_IMPORTED_MODULE_0___default()(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = _babel_runtime_corejs2_core_js_object_create__WEBPACK_IMPORTED_MODULE_3___default()(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = _babel_runtime_corejs2_core_js_promise__WEBPACK_IMPORTED_MODULE_8___default.a); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, catch: function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function _callSuper(t, o, e) { return o = Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_12__["default"])(o), Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_11__["default"])(t, _isNativeReflectConstruct() ? _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_6___default()(o, e || [], Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_12__["default"])(t).constructor) : o.apply(t, e)); }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_6___default()(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }








function mapStateToProps(state) {
  return {
    Optique: state.products.Optique,
    Solaire: state.products.Solaire,
    AnneEtValentin: state.products.AnneEtValentin,
    Theo: state.products.Theo,
    Mykita: state.products.Mykita,
    OliverPeoples: state.products.OliverPeoples,
    CutlerGross: state.products.CutlerGross,
    CarolineAbram: state.products.CarolineAbram,
    Classique: state.products.Classique,
    Glamour: state.products.Glamour,
    Ludique: state.products.Ludique,
    Minimaliste: state.products.Minimaliste,
    Mode: state.products.Mode,
    Retro: state.products.Retro,
    Sport: state.products.Sport,
    Carree: state.products.Carree,
    Hexagonale: state.products.Hexagonale,
    Ovale: state.products.Ovale,
    Pantos: state.products.Pantos,
    Papillon: state.products.Papillon,
    Pilote: state.products.Pilote,
    Rectangle: state.products.Rectangle,
    Ronde: state.products.Ronde,
    Acetate: state.products.Acetate,
    Bois: state.products.Bois,
    Combine: state.products.Combine,
    Metal: state.products.Metal,
    Titane: state.products.Titane,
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
    Mate: state.products.Mate,
    Miel: state.products.Miel,
    Nude: state.products.Nude,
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
    selectedMarqueOptions: state.products.selectedMarqueOptions
  };
}
;
var PageLunettes = /*#__PURE__*/function (_React$Component) {
  function PageLunettes(props) {
    var _this;
    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_9__["default"])(this, PageLunettes);
    _this = _callSuper(this, PageLunettes, [props]);
    _this.state = {
      openFilter: [],
      products: props.initialProducts,
      playEye: false,
      currentEye: ""
    };
    _this.openType = _this.openType.bind(_this);
    _this.handleFliter = _this.handleFliter.bind(_this);
    return _this;
  }
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_13__["default"])(PageLunettes, _React$Component);
  return Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_10__["default"])(PageLunettes, [{
    key: "playEye",
    value: function playEye(e) {
      this.setState({
        playEye: true
      });
      this.setState({
        currentEye: e.target.id
      });
    }
  }, {
    key: "stopEye",
    value: function stopEye() {
      this.setState({
        playEye: false
      });
      this.setState({
        currentEye: ""
      });
    }
  }, {
    key: "componentDidMount",
    value: function componentDidMount() {
      var _this2 = this;
      this.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_21__["fetchProducts"])(this.props.type)).then(function () {
        _this2.handleFliter();
      });
    }
  }, {
    key: "resetItems",
    value: function resetItems() {
      var _this3 = this;
      this.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_21__["fetchProducts"])(this.props.type)).then(function () {
        _this3.handleFliter();
      });
    }
  }, {
    key: "filterClass",
    value: function filterClass(isChecked) {
      if (isChecked) {
        return "filter-selected";
      }
      return "";
    }
  }, {
    key: "openType",
    value: function openType(e) {
      e.preventDefault();
      var openFilter = e.target.id;
      if (this.state.openFilter !== openFilter) {
        this.setState({
          openFilter: openFilter
        });
      } else {
        this.setState({
          openFilter: ""
        });
      }
    }

    // -------------------------------------------
    // -------------------------------------------
  }, {
    key: "handleFliter",
    value: function handleFliter() {
      var _this$props = this.props,
        Classique = _this$props.Classique,
        Glamour = _this$props.Glamour,
        Ludique = _this$props.Ludique,
        Minimaliste = _this$props.Minimaliste,
        Mode = _this$props.Mode,
        Retro = _this$props.Retro,
        Sport = _this$props.Sport;
      var _this$props2 = this.props,
        Optique = _this$props2.Optique,
        Solaire = _this$props2.Solaire;
      var _this$props3 = this.props,
        Acetate = _this$props3.Acetate,
        Bois = _this$props3.Bois,
        Combine = _this$props3.Combine,
        Metal = _this$props3.Metal,
        Titane = _this$props3.Titane;
      var _this$props4 = this.props,
        Bleu = _this$props4.Bleu,
        Vert = _this$props4.Vert,
        Jaune = _this$props4.Jaune,
        Noir = _this$props4.Noir,
        Orange = _this$props4.Orange,
        Argentee = _this$props4.Argentee,
        EcailleFoncee = _this$props4.EcailleFoncee,
        Creme = _this$props4.Creme,
        Transparent = _this$props4.Transparent,
        Marron = _this$props4.Marron,
        Rose = _this$props4.Rose,
        Rouge = _this$props4.Rouge,
        Doree = _this$props4.Doree,
        EcailleClaire = _this$props4.EcailleClaire;
      var _this$props5 = this.props,
        Chrome = _this$props5.Chrome,
        Cuivre = _this$props5.Cuivre,
        Gun = _this$props5.Gun,
        Mate = _this$props5.Mate,
        Miel = _this$props5.Miel,
        Nude = _this$props5.Nude;
      var _this$props6 = this.props,
        Carree = _this$props6.Carree,
        Hexagonale = _this$props6.Hexagonale,
        Ovale = _this$props6.Ovale,
        Pantos = _this$props6.Pantos,
        Papillon = _this$props6.Papillon,
        Pilote = _this$props6.Pilote,
        Rectangle = _this$props6.Rectangle,
        Ronde = _this$props6.Ronde;
      var _this$props7 = this.props,
        AnneEtValentin = _this$props7.AnneEtValentin,
        Theo = _this$props7.Theo,
        Mykita = _this$props7.Mykita,
        OliverPeoples = _this$props7.OliverPeoples,
        CutlerGross = _this$props7.CutlerGross,
        CarolineAbram = _this$props7.CarolineAbram;
      var _this$props8 = this.props,
        Xsmall = _this$props8.Xsmall,
        Small = _this$props8.Small,
        Medium = _this$props8.Medium,
        Large = _this$props8.Large;
      var products = this.props.products;
      var _this$props9 = this.props,
        selectedCategorieOptions = _this$props9.selectedCategorieOptions,
        selectedStyleOptions = _this$props9.selectedStyleOptions,
        selectedMaterialOptions = _this$props9.selectedMaterialOptions,
        selectedCouleurOptions = _this$props9.selectedCouleurOptions,
        selectedFormeOptions = _this$props9.selectedFormeOptions,
        selectedMarqueOptions = _this$props9.selectedMarqueOptions,
        selectedTailleOptions = _this$props9.selectedTailleOptions;

      //Filter the products if a categorie category is selected with the array retrieved above
      if (Classique || Glamour || Ludique || Minimaliste || Mode || Retro || Sport) {
        products = products.filter(function (oneProduct) {
          return selectedStyleOptions.some(function (oneCat) {
            return oneProduct.Style.includes(oneCat);
          });
        });
      }
      //Filter the products if a categorie category is selected with the array retrieved above
      if (Optique || Solaire) {
        products = products.filter(function (oneProduct) {
          return selectedCategorieOptions.some(function (oneCat) {
            return oneProduct.Categorie.includes(oneCat);
          });
        });
      }
      if (Acetate || Bois || Combine || Metal || Titane) {
        products = products.filter(function (oneProduct) {
          return selectedMaterialOptions.some(function (oneCat) {
            return oneProduct.Materiau.includes(oneCat);
          });
        });
      }
      if (Chrome || Cuivre || Gun || Mate || Miel || Nude || Bleu || Vert || Jaune || Noir || Orange || Argentee || EcailleFoncee || Creme || Transparent || Marron || Rose || Rouge || Doree || EcailleClaire) {
        products = products.filter(function (oneProduct) {
          return selectedCouleurOptions.some(function (oneCat) {
            return oneProduct.Couleur.includes(oneCat);
          });
        });
      }
      if (Carree || Hexagonale || Ovale || Pantos || Papillon || Pilote || Rectangle || Ronde) {
        products = products.filter(function (oneProduct) {
          return selectedFormeOptions.some(function (oneCat) {
            return oneProduct.Forme.includes(oneCat);
          });
        });
      }
      if (AnneEtValentin || Theo || Mykita || OliverPeoples || CutlerGross || CarolineAbram) {
        products = products.filter(function (oneProduct) {
          return selectedMarqueOptions.some(function (oneCat) {
            return oneProduct.Marque.includes(oneCat);
          });
        });
      }
      if (Xsmall || Small || Medium || Large) {
        products = products.filter(function (oneProduct) {
          return selectedTailleOptions.some(function (oneCat) {
            return oneProduct.Marque.includes(oneCat);
          });
        });
      }
      this.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_21__["filteredProductArray"])(products));
      this.setState({
        products: products
      });
    }
  }, {
    key: "handleEvent",
    value: function handleEvent(event) {
      var _this4 = this;
      var _event$target = event.target,
        name = _event$target.name,
        checked = _event$target.checked,
        value = _event$target.value,
        dataset = _event$target.dataset;
      this.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_21__["filtertag"])(name, checked));
      var p = new _babel_runtime_corejs2_core_js_promise__WEBPACK_IMPORTED_MODULE_8___default.a(function (resolve, reject) {
        setTimeout(function () {
          resolve();
        }, 100);
      });
      p.then(function () {
        var _this4$props = _this4.props,
          selectedCategorieOptions = _this4$props.selectedCategorieOptions,
          selectedStyleOptions = _this4$props.selectedStyleOptions,
          selectedMaterialOptions = _this4$props.selectedMaterialOptions,
          selectedCouleurOptions = _this4$props.selectedCouleurOptions,
          selectedFormeOptions = _this4$props.selectedFormeOptions,
          selectedTailleOptions = _this4$props.selectedTailleOptions,
          selectedMarqueOptions = _this4$props.selectedMarqueOptions;
        if (dataset.filter === "Style" && checked) {
          selectedStyleOptions.push(value);
          _this4.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_21__["filterProduct"])("Style", selectedStyleOptions));
        } else if (dataset.filter === "Style" && !checked) {
          selectedStyleOptions = selectedStyleOptions.filter(function (oneValue) {
            return oneValue !== value;
          });
          _this4.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_21__["filterProduct"])("Style", selectedStyleOptions));
        }

        //Categories array retrieval for type categorie of the selected product
        if (dataset.filter === "Categorie" && checked) {
          selectedCategorieOptions.push(value);
          _this4.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_21__["filterProduct"])("Categorie", selectedCategorieOptions));
        } else if (dataset.filter === "Categorie" && !checked) {
          selectedCategorieOptions = selectedCategorieOptions.filter(function (oneValue) {
            return oneValue !== value;
          });
          _this4.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_21__["filterProduct"])("Categorie", selectedCategorieOptions));
        }

        //Material array retrieval for type categorie of the selected product
        if (dataset.filter === "Materiau" && checked) {
          selectedMaterialOptions.push(value);
          _this4.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_21__["filterProduct"])("Materiau", selectedMaterialOptions));
        } else if (dataset.filter === "Materiau" && !checked) {
          selectedMaterialOptions = selectedMaterialOptions.filter(function (oneValue) {
            return oneValue !== value;
          });
          _this4.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_21__["filterProduct"])("Materiau", selectedMaterialOptions));
        }

        //Couleur array retrieval for type categorie of the selected product
        if (dataset.filter === "Couleur" && checked) {
          selectedCouleurOptions.push(value);
          _this4.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_21__["filterProduct"])("Couleur", selectedCouleurOptions));
        } else if (dataset.filter === "Couleur" && !checked) {
          selectedCouleurOptions = selectedCouleurOptions.filter(function (oneValue) {
            return oneValue !== value;
          });
          _this4.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_21__["filterProduct"])("Couleur", selectedCouleurOptions));
        }

        //Forme array retrieval for type categorie of the selected product
        if (dataset.filter === "Forme" && checked) {
          selectedFormeOptions.push(value);
          _this4.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_21__["filterProduct"])("Forme", selectedFormeOptions));
        } else if (dataset.filter === "Forme" && !checked) {
          selectedFormeOptions = selectedFormeOptions.filter(function (oneValue) {
            return oneValue !== value;
          });
          _this4.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_21__["filterProduct"])("Forme", selectedFormeOptions));
        }

        //Taille array retrieval for type categorie of the selected product
        if (dataset.filter === "Taille" && checked) {
          selectedTailleOptions.push(value);
          _this4.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_21__["filterProduct"])("Taille", selectedTailleOptions));
        } else if (dataset.filter === "Taille" && !checked) {
          selectedTailleOptions = selectedTailleOptions.filter(function (oneValue) {
            return oneValue !== value;
          });
          _this4.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_21__["filterProduct"])("Taille", selectedTailleOptions));
        }

        //Marque array retrieval for type categorie of the selected product
        if (dataset.filter === "Marque" && checked) {
          selectedMarqueOptions.push(value);
          _this4.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_21__["filterProduct"])("Marque", selectedMarqueOptions));
        } else if (dataset.filter === "Marque" && !checked) {
          selectedMarqueOptions = selectedMarqueOptions.filter(function (oneValue) {
            return oneValue !== value;
          });
          _this4.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_21__["filterProduct"])("Marque", selectedMarqueOptions));
        }
        _this4.handleFliter();
      });
    }

    // ------------------------------------------
    //---------------------------------------------
  }, {
    key: "render",
    value: function render() {
      var _this5 = this;
      var _this$props10 = this.props,
        MetaTitle = _this$props10.MetaTitle,
        MetaDescription = _this$props10.MetaDescription,
        SocialCardData = _this$props10.SocialCardData;
      var Section1Data = this.props.Section1Data;
      var _this$props11 = this.props,
        Classique = _this$props11.Classique,
        Glamour = _this$props11.Glamour,
        Ludique = _this$props11.Ludique,
        Minimaliste = _this$props11.Minimaliste,
        Mode = _this$props11.Mode,
        Retro = _this$props11.Retro,
        Sport = _this$props11.Sport;
      var _this$props12 = this.props,
        Optique = _this$props12.Optique,
        Solaire = _this$props12.Solaire;
      var _this$props13 = this.props,
        Acetate = _this$props13.Acetate,
        Bois = _this$props13.Bois,
        Combine = _this$props13.Combine,
        Metal = _this$props13.Metal,
        Titane = _this$props13.Titane;
      var _this$props14 = this.props,
        Bleu = _this$props14.Bleu,
        Vert = _this$props14.Vert,
        Jaune = _this$props14.Jaune,
        Noir = _this$props14.Noir,
        Orange = _this$props14.Orange,
        Argentee = _this$props14.Argentee,
        EcailleFoncee = _this$props14.EcailleFoncee,
        Creme = _this$props14.Creme,
        Transparent = _this$props14.Transparent,
        Marron = _this$props14.Marron,
        Rose = _this$props14.Rose,
        Rouge = _this$props14.Rouge,
        Doree = _this$props14.Doree,
        EcailleClaire = _this$props14.EcailleClaire;
      var _this$props15 = this.props,
        Chrome = _this$props15.Chrome,
        Cuivre = _this$props15.Cuivre,
        Gun = _this$props15.Gun,
        Mate = _this$props15.Mate,
        Miel = _this$props15.Miel,
        Nude = _this$props15.Nude;
      var _this$props16 = this.props,
        Carree = _this$props16.Carree,
        Hexagonale = _this$props16.Hexagonale,
        Ovale = _this$props16.Ovale,
        Pantos = _this$props16.Pantos,
        Papillon = _this$props16.Papillon,
        Pilote = _this$props16.Pilote,
        Rectangle = _this$props16.Rectangle,
        Ronde = _this$props16.Ronde;
      var _this$props17 = this.props,
        AnneEtValentin = _this$props17.AnneEtValentin,
        Theo = _this$props17.Theo,
        Mykita = _this$props17.Mykita,
        OliverPeoples = _this$props17.OliverPeoples,
        CutlerGross = _this$props17.CutlerGross,
        CarolineAbram = _this$props17.CarolineAbram;
      var _this$props18 = this.props,
        Xsmall = _this$props18.Xsmall,
        Small = _this$props18.Small,
        Medium = _this$props18.Medium,
        Large = _this$props18.Large;
      var products = this.state.products;
      var productList = products.map(function (oneProduct) {
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("li", {
          ref: _this5.setRef,
          id: oneProduct._id
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_16___default.a, {
          prefetch: true,
          href: "/lunettes-details?product_id=".concat(oneProduct._id),
          key: oneProduct._id
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("div", {
          className: "product-list-item",
          id: oneProduct._id
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("div", {
          className: "product-list-item-image"
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("img", {
          src: oneProduct.Photo ? oneProduct.Photo[0].url : "",
          alt: oneProduct.Reference
        })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("p", {
          className: "ref-marque"
        }, oneProduct.Reference, " ", oneProduct.Marque, " "), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("p", {
          className: "couleur-tag"
        }, "Couleurs disponibles en magasin :"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("div", {
          className: "couleur-container"
        }, oneProduct.AutreCouleur.map(function (oneColor) {
          return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("img", {
            src: "./static/images/AssetsFiltre/Couleur/".concat(oneColor, ".svg"),
            alt: oneColor
          });
        })))));
      });

      // ------------------------------------------------------------------------------------------------------------------
      // ------------------------------------------------------------------------------------------------------------------
      // ------------------------------------------------------------------------------------------------------------------
      // ------------------------------------------------------------------------------------------------------------------

      var Categorie = [{
        name: Optique,
        label: "Optique",
        shownlabel: "Lunettes de vue"
      }, {
        name: Solaire,
        label: "Solaire",
        shownlabel: "Lunettes de soleil"
      }];
      var CategorieItems = Categorie.map(function (oneItem) {
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("label", {
          key: oneItem.label,
          className: "dropdown-item ".concat(_this5.filterClass(oneItem.name))
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("img", {
          className: "drop-down-item-img",
          src: "./static/images/AssetsFiltre/Categorie/".concat(oneItem.label, ".svg"),
          alt: oneItem.shownlabel
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("input", {
          className: "filter-input",
          type: "checkbox",
          value: oneItem.label,
          onChange: function onChange(event) {
            return _this5.handleEvent(event);
          },
          checked: oneItem.name,
          name: oneItem.label,
          "data-filter": "Categorie"
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("p", null, oneItem.shownlabel));
      });
      var CategorieItemsBottom = Categorie.map(function (oneItem) {
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("label", {
          key: oneItem.label,
          style: {
            display: oneItem.name ? "flex" : "none"
          },
          className: "dropdown-item-bottom ".concat(_this5.filterClass(oneItem.name))
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("img", {
          className: "drop-down-item-img",
          src: "./static/images/AssetsFiltre/Categorie/".concat(oneItem.label, ".svg"),
          alt: oneItem.shownlabel
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("input", {
          className: "filter-input",
          type: "checkbox",
          value: oneItem.label,
          onChange: function onChange(event) {
            return _this5.handleEvent(event);
          },
          checked: oneItem.name,
          name: oneItem.label,
          "data-filter": "Categorie"
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("p", null, oneItem.shownlabel), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("img", {
          className: "filter-close-logo",
          src: "./static/images/close-logo.svg",
          alt: "close"
        }));
      });

      // ------------------------------------------------------------------------------------------------------------------
      // ------------------------------------------------------------------------------------------------------------------
      // ------------------------------------------------------------------------------------------------------------------
      // ------------------------------------------------------------------------------------------------------------------

      var Styles = [{
        name: Classique,
        label: "Classique",
        shownlabel: "Classique"
      }, {
        name: Glamour,
        label: "Glamour",
        shownlabel: "Glamour"
      }, {
        name: Ludique,
        label: "Ludique",
        shownlabel: "Ludique"
      }, {
        name: Minimaliste,
        label: "Minimaliste",
        shownlabel: "Minimaliste"
      }, {
        name: Mode,
        label: "Mode",
        shownlabel: "Mode"
      }, {
        name: Retro,
        label: "Retro",
        shownlabel: "Retro"
      }, {
        name: Sport,
        label: "Sport",
        shownlabel: "Sport"
      }];
      var StylesItems = Styles.map(function (oneItem) {
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("label", {
          key: oneItem.label,
          className: "dropdown-item ".concat(_this5.filterClass(oneItem.name))
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("img", {
          className: "drop-down-item-img",
          src: "./static/images/AssetsFiltre/Style/".concat(oneItem.label, ".svg"),
          alt: oneItem.shownlabel
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("input", {
          className: "filter-input",
          type: "checkbox",
          value: oneItem.shownlabel,
          onChange: function onChange(event) {
            return _this5.handleEvent(event);
          },
          checked: oneItem.name,
          name: oneItem.label,
          "data-filter": "Style"
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("p", null, oneItem.shownlabel));
      });
      var StylesItemsBottom = Styles.map(function (oneItem) {
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("label", {
          key: oneItem.label,
          style: {
            display: oneItem.name ? "flex" : "none"
          },
          className: "dropdown-item-bottom ".concat(_this5.filterClass(oneItem.name))
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("img", {
          className: "drop-down-item-img",
          src: "./static/images/AssetsFiltre/Style/".concat(oneItem.label, ".svg"),
          alt: oneItem.shownlabel
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("input", {
          className: "filter-input",
          type: "checkbox",
          value: oneItem.shownlabel,
          onChange: function onChange(event) {
            return _this5.handleEvent(event);
          },
          checked: oneItem.name,
          name: oneItem.label,
          "data-filter": "Style"
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("p", null, oneItem.shownlabel), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("img", {
          className: "filter-close-logo",
          src: "./static/images/close-logo.svg",
          alt: "close"
        }));
      });

      // ------------------------------------------------------------------------------------------------------------------
      // ------------------------------------------------------------------------------------------------------------------
      // ------------------------------------------------------------------------------------------------------------------
      // ------------------------------------------------------------------------------------------------------------------

      var Marques = [{
        name: AnneEtValentin,
        label: "AnneEtValentin",
        shownlabel: "Anne & Valentin"
      }, {
        name: Theo,
        label: "Theo",
        shownlabel: "Theo"
      }, {
        name: Mykita,
        label: "Mykita",
        shownlabel: "Mykita"
      }, {
        name: OliverPeoples,
        label: "OliverPeoples",
        shownlabel: "Oliver Peoples"
      }, {
        name: CutlerGross,
        label: "CutlerGross",
        shownlabel: "Cutler And Gross"
      }, {
        name: CarolineAbram,
        label: "CarolineAbram",
        shownlabel: "Caroline Abram"
      }];
      var MarquesItems = Marques.map(function (oneItem) {
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("label", {
          key: oneItem.label,
          className: "dropdown-item ".concat(_this5.filterClass(oneItem.name))
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("img", {
          className: "drop-down-item-img",
          src: "./static/images/AssetsFiltre/Marque/".concat(oneItem.label, ".png"),
          alt: oneItem.shownlabel
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("input", {
          className: "filter-input",
          type: "checkbox",
          value: oneItem.shownlabel,
          onChange: function onChange(event) {
            return _this5.handleEvent(event);
          },
          checked: oneItem.name,
          name: oneItem.label,
          "data-filter": "Marque"
        }));
      });
      var MarquesItemsBottom = Marques.map(function (oneItem) {
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("label", {
          key: oneItem.label,
          style: {
            display: oneItem.name ? "flex" : "none"
          },
          className: "dropdown-item-bottom ".concat(_this5.filterClass(oneItem.name))
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("img", {
          className: "drop-down-item-img drop-down-item-img-marques",
          src: "./static/images/AssetsFiltre/Marque/".concat(oneItem.label, ".png"),
          alt: oneItem.shownlabel
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("input", {
          className: "filter-input",
          type: "checkbox",
          value: oneItem.shownlabel,
          onChange: function onChange(event) {
            return _this5.handleEvent(event);
          },
          checked: oneItem.name,
          name: oneItem.label,
          "data-filter": "Marque"
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("img", {
          className: "filter-close-logo",
          src: "./static/images/close-logo.svg",
          alt: "close"
        }));
      });

      // ------------------------------------------------------------------------------------------------------------------
      // ------------------------------------------------------------------------------------------------------------------
      // ------------------------------------------------------------------------------------------------------------------
      // ------------------------------------------------------------------------------------------------------------------

      var Forme = [{
        name: Carree,
        label: "Carree",
        shownlabel: "Carrée"
      }, {
        name: Hexagonale,
        label: "Hexagonale",
        shownlabel: "Hexagonale"
      }, {
        name: Ovale,
        label: "Ovale",
        shownlabel: "Ovale"
      }, {
        name: Pantos,
        label: "Pantos",
        shownlabel: "Pantos"
      }, {
        name: Papillon,
        label: "Papillon",
        shownlabel: "Papillon"
      }, {
        name: Pilote,
        label: "Pilote",
        shownlabel: "Pilote"
      }, {
        name: Rectangle,
        label: "Rectangle",
        shownlabel: "Rectangle"
      }, {
        name: Ronde,
        label: "Ronde",
        shownlabel: "Ronde"
      }];
      var FormeItems = Forme.map(function (oneItem) {
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("label", {
          key: oneItem.label,
          className: "dropdown-item ".concat(_this5.filterClass(oneItem.name))
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("img", {
          className: "drop-down-item-img",
          src: "./static/images/AssetsFiltre/Forme/".concat(oneItem.label, ".svg"),
          alt: oneItem.shownlabel
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("input", {
          className: "filter-input",
          type: "checkbox",
          value: oneItem.shownlabel,
          onChange: function onChange(event) {
            return _this5.handleEvent(event);
          },
          checked: oneItem.name,
          name: oneItem.label,
          "data-filter": "Forme"
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("p", null, oneItem.shownlabel));
      });
      var FormeItemsBottom = Forme.map(function (oneItem) {
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("label", {
          key: oneItem.label,
          style: {
            display: oneItem.name ? "flex" : "none"
          },
          className: "dropdown-item-bottom ".concat(_this5.filterClass(oneItem.name))
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("img", {
          className: "drop-down-item-img",
          src: "./static/images/AssetsFiltre/Forme/".concat(oneItem.label, ".svg"),
          alt: oneItem.shownlabel
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("input", {
          className: "filter-input",
          type: "checkbox",
          value: oneItem.shownlabel,
          onChange: function onChange(event) {
            return _this5.handleEvent(event);
          },
          checked: oneItem.name,
          name: oneItem.label,
          "data-filter": "Forme"
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("p", null, oneItem.shownlabel), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("img", {
          className: "filter-close-logo",
          src: "./static/images/close-logo.svg",
          alt: "close"
        }));
      });

      // ------------------------------------------------------------------------------------------------------------------
      // ------------------------------------------------------------------------------------------------------------------
      // ------------------------------------------------------------------------------------------------------------------
      // ------------------------------------------------------------------------------------------------------------------

      var Colors = [{
        name: Bleu,
        label: "Bleu",
        shownlabel: "Bleu"
      }, {
        name: Vert,
        label: "Vert",
        shownlabel: "Vert"
      }, {
        name: Jaune,
        label: "Jaune",
        shownlabel: "Jaune"
      }, {
        name: Noir,
        label: "Noir",
        shownlabel: "Noir"
      }, {
        name: Orange,
        label: "Orange",
        shownlabel: "Orange"
      }, {
        name: Argentee,
        label: "Argentee",
        shownlabel: "Argentée"
      }, {
        name: EcailleFoncee,
        label: "EcailleFoncee",
        shownlabel: "Ecaille foncée"
      }, {
        name: Creme,
        label: "Creme",
        shownlabel: "Crème"
      }, {
        name: Transparent,
        label: "Transparent",
        shownlabel: "Transparent"
      }, {
        name: Marron,
        label: "Marron",
        shownlabel: "Marron"
      }, {
        name: Rose,
        label: "Rose",
        shownlabel: "Rose"
      }, {
        name: Rouge,
        label: "Rouge",
        shownlabel: "Rouge"
      }, {
        name: Doree,
        label: "Doree",
        shownlabel: "Dorée"
      }, {
        name: EcailleClaire,
        label: "EcailleClaire",
        shownlabel: "Ecaille claire"
      }, {
        name: Chrome,
        label: "Chrome",
        shownlabel: "Chrome"
      }, {
        name: Cuivre,
        label: "Cuivre",
        shownlabel: "Cuivre"
      }, {
        name: Gun,
        label: "Gun",
        shownlabel: "Gun"
      }, {
        name: Mate,
        label: "Mate",
        shownlabel: "Mate"
      }, {
        name: Miel,
        label: "Miel",
        shownlabel: "Miel"
      }, {
        name: Nude,
        label: "Nude",
        shownlabel: "Nude"
      }];
      var ColorsItems = Colors.map(function (oneItem) {
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("label", {
          key: oneItem.label,
          className: "dropdown-item ".concat(_this5.filterClass(oneItem.name))
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("img", {
          className: "drop-down-item-img color-filter-image",
          src: "./static/images/AssetsFiltre/Couleur/".concat(oneItem.shownlabel, ".svg"),
          alt: oneItem.shownlabel
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("input", {
          className: "filter-input",
          type: "checkbox",
          value: oneItem.shownlabel,
          onChange: function onChange(event) {
            return _this5.handleEvent(event);
          },
          checked: oneItem.name,
          name: oneItem.label,
          "data-filter": "Couleur"
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("p", null, oneItem.shownlabel));
      });
      var ColorsItemsBottom = Colors.map(function (oneItem) {
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("label", {
          key: oneItem.label,
          style: {
            display: oneItem.name ? "flex" : "none"
          },
          className: "dropdown-item-bottom ".concat(_this5.filterClass(oneItem.name))
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("img", {
          className: "drop-down-item-img",
          src: "./static/images/AssetsFiltre/Couleur/".concat(oneItem.shownlabel, ".svg"),
          alt: oneItem.shownlabel
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("input", {
          className: "filter-input",
          type: "checkbox",
          value: oneItem.shownlabel,
          onChange: function onChange(event) {
            return _this5.handleEvent(event);
          },
          checked: oneItem.name,
          name: oneItem.label,
          "data-filter": "Couleur"
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("p", null, oneItem.shownlabel), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("img", {
          className: "filter-close-logo",
          src: "./static/images/close-logo.svg",
          alt: "close"
        }));
      });

      // ------------------------------------------------------------------------------------------------------------------
      // ------------------------------------------------------------------------------------------------------------------
      // ------------------------------------------------------------------------------------------------------------------
      // ------------------------------------------------------------------------------------------------------------------

      var Materials = [{
        name: Acetate,
        label: "Acetate",
        shownlabel: "Acétate"
      }, {
        name: Bois,
        label: "Bois",
        shownlabel: "Bois"
      }, {
        name: Combine,
        label: "Combine",
        shownlabel: "Combiné"
      }, {
        name: Metal,
        label: "Metal",
        shownlabel: "Métal"
      }, {
        name: Titane,
        label: "Titane",
        shownlabel: "Titane"
      }];
      var MaterialItems = Materials.map(function (oneItem) {
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("label", {
          key: oneItem.label,
          className: "dropdown-item ".concat(_this5.filterClass(oneItem.name))
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("img", {
          className: "drop-down-item-img",
          src: "./static/images/AssetsFiltre/Materiau/".concat(oneItem.label, ".svg"),
          alt: oneItem.shownlabel
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("input", {
          className: "filter-input",
          type: "checkbox",
          value: oneItem.shownlabel,
          onChange: function onChange(event) {
            return _this5.handleEvent(event);
          },
          checked: oneItem.name,
          name: oneItem.label,
          "data-filter": "Materiau"
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("p", null, oneItem.shownlabel));
      });
      var MaterialItemsBottom = Materials.map(function (oneItem) {
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("label", {
          key: oneItem.label,
          style: {
            display: oneItem.name ? "flex" : "none"
          },
          className: "dropdown-item-bottom ".concat(_this5.filterClass(oneItem.name))
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("img", {
          className: "drop-down-item-img",
          src: "./static/images/AssetsFiltre/Materiau/".concat(oneItem.label, ".svg"),
          alt: oneItem.shownlabel
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("input", {
          className: "filter-input",
          type: "checkbox",
          value: oneItem.shownlabel,
          onChange: function onChange(event) {
            return _this5.handleEvent(event);
          },
          checked: oneItem.name,
          name: oneItem.label,
          "data-filter": "Materiau"
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("p", null, oneItem.shownlabel), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("img", {
          className: "filter-close-logo",
          src: "./static/images/close-logo.svg",
          alt: "close"
        }));
      });

      // ------------------------------------------------------------------------------------------------------------------
      // ------------------------------------------------------------------------------------------------------------------
      // ------------------------------------------------------------------------------------------------------------------
      // ------------------------------------------------------------------------------------------------------------------

      var Tailles = [{
        name: Xsmall,
        label: "Xsmall",
        shownlabel: "Xsmall"
      }, {
        name: Small,
        label: "Small",
        shownlabel: "Small"
      }, {
        name: Medium,
        label: "Medium",
        shownlabel: "Medium"
      }, {
        name: Large,
        label: "Large",
        shownlabel: "Large"
      }];
      var TailleItems = Tailles.map(function (oneItem) {
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("label", {
          key: oneItem.label,
          className: "dropdown-item ".concat(_this5.filterClass(oneItem.name))
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("img", {
          className: "drop-down-item-img drop-down-item-img-tailles",
          src: "./static/images/AssetsFiltre/Taille/".concat(oneItem.label, ".svg"),
          alt: oneItem.shownlabel
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("input", {
          className: "filter-input",
          type: "checkbox",
          value: oneItem.shownlabel,
          onChange: function onChange(event) {
            return _this5.handleEvent(event);
          },
          checked: oneItem.name,
          name: oneItem.label,
          "data-filter": "Taille"
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("p", null, oneItem.shownlabel));
      });
      var TailleItemsBottom = Tailles.map(function (oneItem) {
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("label", {
          key: oneItem.label,
          style: {
            display: oneItem.name ? "flex" : "none"
          },
          className: "dropdown-item-bottom ".concat(_this5.filterClass(oneItem.name))
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("img", {
          className: "drop-down-item-img",
          src: "./static/images/AssetsFiltre/Taille/".concat(oneItem.label, ".svg"),
          alt: oneItem.shownlabel
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("input", {
          className: "filter-input",
          type: "checkbox",
          value: oneItem.shownlabel,
          onChange: function onChange(event) {
            return _this5.handleEvent(event);
          },
          checked: oneItem.name,
          name: oneItem.label,
          "data-filter": "Taille"
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("p", null, oneItem.shownlabel), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("img", {
          className: "filter-close-logo",
          src: "./static/images/close-logo.svg",
          alt: "close"
        }));
      });

      // ------------------------------------------------------------------------------------------------------------------
      // ------------------------------------------------------------------------------------------------------------------
      // ------------------------------------------------------------------------------------------------------------------
      // ------------------------------------------------------------------------------------------------------------------

      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_19___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement(_components_Layout__WEBPACK_IMPORTED_MODULE_18__["default"], {
        bannerSub: this.props.type === "Homme" ? Section1Data[0].banner_subtitle[0].text : this.props.type === "Femme" ? Section1Data[1].banner_subtitle[0].text : Section1Data[2].banner_subtitle[0].text,
        bannerTitle: this.props.type === "Homme" ? Section1Data[0].banner_title[0].text : this.props.type === "Femme" ? Section1Data[1].banner_title[0].text : Section1Data[2].banner_title[0].text,
        bannerImage: this.props.type === "Homme" ? Section1Data[0].layout_banner : this.props.type === "Femme" ? Section1Data[1].layout_banner : Section1Data[2].layout_banner,
        bannerImageLeft: this.props.type === "Homme" ? Section1Data[0].layout_banner_left : this.props.type === "Femme" ? Section1Data[1].layout_banner_left : Section1Data[2].layout_banner_left,
        titleBorder: this.props.type === "Homme" ? Section1Data[0].layout_title_border.url : this.props.type === "Femme" ? Section1Data[1].layout_title_border.url : Section1Data[2].layout_title_border.url,
        title: MetaTitle,
        description: MetaDescription,
        ogTitle: SocialCardData.og_title && SocialCardData.og_title[0].text,
        ogDescription: SocialCardData.og_description && SocialCardData.og_description[0].text,
        ogImage: SocialCardData.og_image,
        ogUrl: SocialCardData.og_url && SocialCardData.og_url[0].text
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("div", {
        className: "jsx-2549797287"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("div", {
        className: "jsx-2549797287" + " " + "filter-list"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("div", {
        className: "jsx-2549797287" + " " + "dropdown"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("div", {
        className: "jsx-2549797287" + " " + ((this.state.openFilter === "openCategorie" ? "active-filter-item" : "filter-item") || "")
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("p", {
        id: "openCategorie",
        onClick: this.openType,
        className: "jsx-2549797287"
      }, "Cat\xE9gorie"), this.state.openFilter === "openCategorie" ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("img", {
        src: "/static/images/triangle.svg",
        alt: "filter jaune arrow",
        id: "openCategorie",
        onClick: this.openType,
        className: "jsx-2549797287"
      }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("img", {
        src: "/static/images/filter-arrow.svg",
        alt: "filter arrow",
        id: "openCategorie",
        onClick: this.openType,
        className: "jsx-2549797287"
      }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("div", {
        className: "jsx-2549797287" + " " + "dropdown"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("div", {
        className: "jsx-2549797287" + " " + ((this.state.openFilter === "openStyle" ? "active-filter-item" : "filter-item") || "")
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("p", {
        id: "openStyle",
        onClick: this.openType,
        className: "jsx-2549797287"
      }, "Style"), this.state.openFilter === "openStyle" ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("img", {
        src: "/static/images/triangle.svg",
        alt: "filter jaune arrow",
        id: "openStyle",
        onClick: this.openType,
        className: "jsx-2549797287"
      }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("img", {
        src: "/static/images/filter-arrow.svg",
        alt: "filter arrow",
        id: "openStyle",
        onClick: this.openType,
        className: "jsx-2549797287"
      }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("div", {
        className: "jsx-2549797287" + " " + "dropdown"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("div", {
        className: "jsx-2549797287" + " " + ((this.state.openFilter === "openMarque" ? "active-filter-item" : "filter-item") || "")
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("p", {
        id: "openMarque",
        onClick: this.openType,
        className: "jsx-2549797287"
      }, "Marque"), this.state.openFilter === "openMarque" ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("img", {
        src: "/static/images/triangle.svg",
        alt: "filter jaune arrow",
        id: "openMarque",
        onClick: this.openType,
        className: "jsx-2549797287"
      }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("img", {
        src: "/static/images/filter-arrow.svg",
        alt: "filter arrow",
        id: "openMarque",
        onClick: this.openType,
        className: "jsx-2549797287"
      }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("div", {
        className: "jsx-2549797287" + " " + "dropdown"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("div", {
        className: "jsx-2549797287" + " " + ((this.state.openFilter === "openForme" ? "active-filter-item" : "filter-item") || "")
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("p", {
        id: "openForme",
        onClick: this.openType,
        className: "jsx-2549797287"
      }, "Forme"), this.state.openFilter === "openForme" ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("img", {
        src: "/static/images/triangle.svg",
        alt: "filter jaune arrow",
        id: "openForme",
        onClick: this.openType,
        className: "jsx-2549797287"
      }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("img", {
        src: "/static/images/filter-arrow.svg",
        alt: "filter arrow",
        id: "openForme",
        onClick: this.openType,
        className: "jsx-2549797287"
      }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("div", {
        className: "jsx-2549797287" + " " + "dropdown"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("div", {
        className: "jsx-2549797287" + " " + ((this.state.openFilter === "openCouleur" ? "active-filter-item" : "filter-item") || "")
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("p", {
        id: "openCouleur",
        onClick: this.openType,
        className: "jsx-2549797287"
      }, "Couleur"), this.state.openFilter === "openCouleur" ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("img", {
        src: "/static/images/triangle.svg",
        alt: "filter jaune arrow",
        id: "openCouleur",
        onClick: this.openType,
        className: "jsx-2549797287"
      }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("img", {
        src: "/static/images/filter-arrow.svg",
        alt: "filter arrow",
        id: "openCouleur",
        onClick: this.openType,
        className: "jsx-2549797287"
      }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("div", {
        className: "jsx-2549797287" + " " + "dropdown"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("div", {
        className: "jsx-2549797287" + " " + ((this.state.openFilter === "openMaterial" ? "active-filter-item active-filter-last-item" : "filter-item filter-last-item") || "")
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("p", {
        id: "openMaterial",
        onClick: this.openType,
        className: "jsx-2549797287"
      }, "Mat\xE9riau"), this.state.openFilter === "openMaterial" ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("img", {
        src: "/static/images/triangle.svg",
        alt: "filter jaune arrow",
        id: "openMaterial",
        onClick: this.openType,
        className: "jsx-2549797287"
      }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("img", {
        src: "/static/images/filter-arrow.svg",
        alt: "filter arrow",
        id: "openMaterial",
        onClick: this.openType,
        className: "jsx-2549797287"
      })))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("div", {
        className: "jsx-2549797287" + " " + "open-filter-container"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("div", {
        className: "jsx-2549797287" + " " + ((this.state.openFilter === "openCategorie" ? "open-dropdown-menu" : "dropdown-menu") || "")
      }, CategorieItems), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("div", {
        className: "jsx-2549797287" + " " + ((this.state.openFilter === "openStyle" ? "open-dropdown-menu" : "dropdown-menu") || "")
      }, StylesItems), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("div", {
        className: "jsx-2549797287" + " " + ((this.state.openFilter === "openMarque" ? "open-dropdown-menu open-dropdown-menu-marques" : "dropdown-menu") || "")
      }, MarquesItems), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("div", {
        className: "jsx-2549797287" + " " + ((this.state.openFilter === "openForme" ? "open-dropdown-menu" : "dropdown-menu") || "")
      }, FormeItems), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("div", {
        className: "jsx-2549797287" + " " + ((this.state.openFilter === "openCouleur" ? "open-dropdown-menu open-dropdown-menu-colors" : "dropdown-menu") || "")
      }, ColorsItems), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("div", {
        className: "jsx-2549797287" + " " + ((this.state.openFilter === "openMaterial" ? "open-dropdown-menu" : "dropdown-menu") || "")
      }, MaterialItems), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("div", {
        className: "jsx-2549797287" + " " + ((this.state.openFilter === "openTaille" ? "open-dropdown-menu" : "dropdown-menu") || "")
      }, TailleItems)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("div", {
        className: "jsx-2549797287" + " " + "open-filter-container"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("div", {
        className: "jsx-2549797287" + " " + "open-dropdown-menu open-dropdown-menu-bottom"
      }, CategorieItemsBottom, StylesItemsBottom, MarquesItemsBottom, FormeItemsBottom, ColorsItemsBottom, MaterialItemsBottom, TailleItemsBottom, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("p", {
        style: {
          display: this.props.filteredProductArray.length === this.props.products.length ? 'none' : 'block',
          marginBottom: "3.5%",
          cursor: "pointer",
          color: "var(--dark-grey)"
        },
        onClick: function onClick() {
          _this5.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_21__["reset"])());
          _this5.resetItems();
        },
        className: "jsx-2549797287"
      }, "R\xE9initialiser tous les filtres"))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement("ul", {
        className: "jsx-2549797287" + " " + "product-list"
      }, productList)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_19___default.a.createElement(styled_jsx_style__WEBPACK_IMPORTED_MODULE_14___default.a, {
        id: "2549797287"
      }, ".product-list{width:80vw;margin:5% 10vw;display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-flex-wrap:wrap;-ms-flex-wrap:wrap;flex-wrap:wrap;-webkit-box-pack:space-around;-webkit-justify-content:space-around;-ms-flex-pack:space-around;justify-content:space-around;padding:0;list-style-type:none;}.product-list li{width:45%;position:relative;}.product-list-item{background-color:#f2f2ed;box-sizing:border-box;margin-bottom:15%;display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-flex-direction:column;-ms-flex-direction:column;flex-direction:column;-webkit-align-items:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;border:2px solid transparent;cursor:pointer;position:relative;overflow:hidden;}.product-list-item-image{width:100%;position:relative;border:2px solid transparent;}.product-list-item:hover{border:2px solid #143931;}.product-list-item-image img{width:100%;margin-top:-7%;}.ref-marque{margin-top:-15%;font-family:Averta;font-size:18px;font-weight:bold;font-stretch:normal;font-style:normal;line-height:2.5;-webkit-letter-spacing:normal;-moz-letter-spacing:normal;-ms-letter-spacing:normal;letter-spacing:normal;color:#000000;z-index:1;}.product-list-item .couleur-container{width:80%;display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-box-pack:center;-webkit-justify-content:center;-ms-flex-pack:center;justify-content:center;margin:20px 0;}.couleur-tag{margin-top:-3%;font-size:17px;font-weight:normal;font-stretch:normal;font-style:normal;line-height:1.06;-webkit-letter-spacing:normal;-moz-letter-spacing:normal;-ms-letter-spacing:normal;letter-spacing:normal;color:var(--dark-grey);margin-bottom:0%;z-index:1;}.product-list-item .couleur-container img{width:18px;height:18px;margin:0 12.5px;z-index:1;}.no-result{margin:100px 0;display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-box-pack:center;-webkit-justify-content:center;-ms-flex-pack:center;justify-content:center;font-size:25px;}.filter-list{margin:5% 0 2% 0;display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-box-pack:center;-webkit-justify-content:center;-ms-flex-pack:center;justify-content:center;position:relative;}.filter-item{height:20px;padding-right:40px;margin-left:40px;border-right:solid 2px var(--mango);display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-align-items:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;cursor:pointer;}.filter-item p{font-family:Averta;font-size:16px;font-weight:normal;font-style:normal;font-stretch:normal;line-height:2.5;-webkit-letter-spacing:normal;-moz-letter-spacing:normal;-ms-letter-spacing:normal;letter-spacing:normal;text-align:center;color:var(--dark-grey);}.filter-last-item{border:none;}.filter-item img,.filter-last-item img{margin-left:5px;width:10px;}.active-filter-item{height:20px;padding-right:40px;margin-left:40px;border-right:solid 2px var(--mango);display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-align-items:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;cursor:pointer;}.active-filter-item p{font-family:Averta;font-size:16px;font-weight:normal;font-style:normal;font-stretch:normal;line-height:2.5;-webkit-letter-spacing:normal;-moz-letter-spacing:normal;-ms-letter-spacing:normal;letter-spacing:normal;text-align:center;color:var(--mango);}.active-filter-item img{fill:white;margin-left:5px;width:10px;}.active-filter-last-item{border:none;}.dropdown-menu{display:none;}.open-dropdown-menu{display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;}.open-dropdown-menu-bottom{display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;margin-top:3%;}.dropdown-item-bottom{padding:0% 2%;margin-right:35px;-webkit-flex-direction:row;-ms-flex-direction:row;flex-direction:row;-webkit-align-items:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:space-evenly;-webkit-justify-content:space-evenly;-ms-flex-pack:space-evenly;justify-content:space-evenly;border:1px solid #ffbf0000;cursor:pointer;width:-webkit-fit-content;width:-moz-fit-content;width:fit-content;white-space:nowrap;margin-bottom:2%;}.dropdown-item-bottom p{font-family:Averta;font-size:16px;font-weight:normal;font-style:normal;font-stretch:normal;line-height:2.5;-webkit-letter-spacing:normal;-moz-letter-spacing:normal;-ms-letter-spacing:normal;letter-spacing:normal;text-align:center;color:var(--dark-grey);}.open-dropdown-menu-bottom .drop-down-item-img-marques{width:80px;height:72px;}.open-dropdown-menu-bottom img{padding:0 5%;}.open-dropdown-menu-bottom .filter-selected{width:-webkit-fit-content;width:-moz-fit-content;width:fit-content;white-space:nowrap;background-color:transparent;border:1px solid black;}.open-dropdown-menu-bottom .filter-selected:hover{border:1px solid black;}.open-filter-container{width:80vw;margin:0 10%;}.open-dropdown-menu{display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-box-pack:center;-webkit-justify-content:center;-ms-flex-pack:center;justify-content:center;-webkit-align-items:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-flex-flow:wrap;-ms-flex-flow:wrap;flex-flow:wrap;}.open-dropdown-menu-style{-webkit-flex-flow:nowrap;-ms-flex-flow:nowrap;flex-flow:nowrap;}.dropdown-item{padding:1%;margin-bottom:1%;margin-right:35px;display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-flex-direction:column;-ms-flex-direction:column;flex-direction:column;-webkit-align-items:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:start;-webkit-justify-content:flex-start;-ms-flex-pack:start;justify-content:flex-start;border:1px solid #ffbf0000;}.dropdown-item .filter-input{font-size:20px;font-weight:normal;font-style:normal;font-stretch:normal;line-height:normal;-webkit-letter-spacing:0.4px;-moz-letter-spacing:0.4px;-ms-letter-spacing:0.4px;letter-spacing:0.4px;text-align:center;color:#333333;}.dropdown-item p{margin:0;font-family:Averta;font-size:16px;font-weight:normal;font-style:normal;font-stretch:normal;line-height:2.5;-webkit-letter-spacing:normal;-moz-letter-spacing:normal;-ms-letter-spacing:normal;letter-spacing:normal;text-align:center;color:var(--dark-grey);}.dropdown-item:hover{cursor:pointer;border:1px solid var(--mango);}.dropdown-item img{margin-bottom:5%;}.dropdown-item .drop-down-item-img{width:60px;height:30px;margin-bottom:15px;}.dropdown-item .drop-down-item-img-tailles{width:auto;height:auto;}.open-dropdown-menu-marques .drop-down-item-img{width:88px;height:auto;}.dropdown-item .drop-down-forme-img{width:60px;height:20px;}.dropdown-item .color-filter-image{width:20px;height:20px;}.filter-input{display:none;}.filter-selected{background-color:#f2f2ed;}.filter-selected:hover{border:1px solid transparent;}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIkM6XFxVc2Vyc1xcb3RtYW5cXC5HdXN0YXZTaXRlc1xcbGEtcm9jaGVsbGUtb3B0aXF1ZS1wcm9kdWN0aW9uXFxwYWdlc1xcbHVuZXR0ZXMtZ2VucmUuanMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBNDhCNEIsQUFRMEMsQUFVSCxBQUtlLEFBYVYsQUFPYyxBQUlkLEFBTUssQUFhTixBQU9LLEFBZUosQUFTRSxBQWNOLEFBT0wsQUFVSyxBQVlMLEFBSUksQUFLSixBQVVTLEFBWVYsQUFNQyxBQU1DLEFBSUEsQUFPRSxBQUtDLEFBWUssQUFZUixBQUtFLEFBSUssQUFPSyxBQU9kLEFBTUUsQUFPSSxBQUlOLEFBWUksQUFXSixBQWFJLEFBS0UsQUFJTixBQU1FLEFBS0EsQUFLRixBQUtBLEFBT0UsQUFJWSxBQUlNLFNBekRWLENBNVFHLEFBZ0RELENBMURBLEFBNEJLLEFBV0gsQUF5Q0gsQUFtRk4sQUFvREYsQUF1QkQsQUFpQkksQUE2Q0wsQUFNRSxBQUtBLEFBS0YsQUFLQSxDQW5OTyxBQXNCckIsQUFTcUIsQUE0QnJCLENBTUEsQUE2Q0EsQUE0R0EsQ0F6SXNCLENBOUhLLEFBd0JKLEFBa0xGLEFBd0JXLENBdFBELEFBMkZsQixDQWpDRSxBQWlNZixFQWhMZSxBQStCSSxBQW9EQSxJQTFIUyxBQXVJNUIsQUFlQSxBQXNFcUIsQUFNbkIsQUFLRixBQUtBLEFBS0EsQ0FuRkEsQ0FoT2dDLEFBb0J4QixBQXlTUixDQTNVdUIsQUF3Q2YsQ0FnR1IsQUEyQmEsQ0F6SkwsQUFxUFksQUF1QkQsQ0ExUHNCLEFBbVR6QyxDQTlRK0IsQ0E2Q1osQUErQkEsQ0FrREksRUF2RUosQUErQkksQUFvREEsQUFnRUgsQ0E5Tk8sR0F1SDNCLENBbkZvQixHQTROcEIsQ0F0QnVCLEVBWXZCLENBbkNlLENBalBhLENBZ0dVLEFBK0JBLENBNUVOLEFBaUJ4QixDQXJDcUIsRUE4TlAsQ0FuSkosQUErQkksQUFvREEsS0E5S2QsSUEwUGMsQ0E5QnRCLEVBMU91QixFQStCUyxBQWdMVCxFQTVKTyxFQXVEVixBQStCSSxBQW9EQSxDQWdFSCxFQTNGckIsQUFPa0IsQUEwRE8sTUFzQ0QsSUEvTlcsQUFzRHBCLEFBK0JBLEVBaUZrQixDQWhMSCxBQW9CRCxDQXNIM0IsQ0FqRytCLEVBY1IsQUFvQlQsQUErQkksQUFvREEsQUFnRUcsU0E3UUUsQUF5UkwsQ0ExRkcsR0EzSFcsQ0FwQk4sRUEyRU4sQUErQkksQUFvREEsUUFrQkMsQ0EwREQsSUExQkYsQ0EvTVUsaUJBZ0xsQyxDQWpOZ0Msa0JBZk8sQ0ErR2xCLEFBK0JBLGVBb0dBLFVBekxLLEtBK0JELEVBY0wsRUF1S0EsRUE5RWEsR0FySXpCLENBc01hLEtBdktiLEtBY1IsQ0FuQ21DLENBME1uQixFQW5KRSxBQStCSSxBQW9EQSxLQTlMTyxJQTBRUCxHQVh0QixFQTlOMEIsSUEyRUgsQUErQkEsQUFvREksRUExSUEsT0FzTkEsQ0F6T0wsU0FvQkYsQUFzRnBCLENBekdPLENBNkRVLEFBK0JBLEVBbEJqQixBQW1GQSxNQXpJUSxHQXFOUixJQTNLQSxBQStCQSxBQW1HaUIsY0FsUEcsVUFDVyxDQStQRixtQkFoUFUsQ0FkL0IsTUE2THVCLE1Bb0QvQixnQkFsT3lCLEtBK0tOLFVBOUtTLEtBK0tOLGFBOUtJLGdCQUNsQixRQTZPcUIsMkJBQzdCLEdBaEV1QixtQkFDRixpQkFDckIiLCJmaWxlIjoiQzpcXFVzZXJzXFxvdG1hblxcLkd1c3RhdlNpdGVzXFxsYS1yb2NoZWxsZS1vcHRpcXVlLXByb2R1Y3Rpb25cXHBhZ2VzXFxsdW5ldHRlcy1nZW5yZS5qcyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCAnaXNvbW9ycGhpYy1mZXRjaCdcclxuaW1wb3J0IExpbmsgZnJvbSBcIm5leHQvbGlua1wiXHJcbmltcG9ydCBQcmlzbWljIGZyb20gJ3ByaXNtaWMtamF2YXNjcmlwdCc7XHJcbmltcG9ydCBMYXlvdXQgZnJvbSBcIkNvbXBvbmVudHMvTGF5b3V0XCJcclxuaW1wb3J0IFJlYWN0IGZyb20gXCJyZWFjdFwiO1xyXG5pbXBvcnQgeyBjb25uZWN0IH0gZnJvbSBcInJlYWN0LXJlZHV4XCI7XHJcbmltcG9ydCB7IGZldGNoUHJvZHVjdHMsIGZpbHRlclByb2R1Y3QsIGZpbHRlcnRhZywgZmlsdGVyZWRQcm9kdWN0QXJyYXksIHJlc2V0IH0gZnJvbSBcIi4uL3N0b3JlL2FjdGlvbnMvbHVuZXR0ZXNcIjtcclxuaW1wb3J0ICdpc29tb3JwaGljLWZldGNoJ1xyXG5cclxuXHJcbmZ1bmN0aW9uIG1hcFN0YXRlVG9Qcm9wcyhzdGF0ZSkge1xyXG4gICAgcmV0dXJuIHtcclxuICAgICAgICBPcHRpcXVlOiBzdGF0ZS5wcm9kdWN0cy5PcHRpcXVlLFxyXG4gICAgICAgIFNvbGFpcmU6IHN0YXRlLnByb2R1Y3RzLlNvbGFpcmUsXHJcblxyXG4gICAgICAgIEFubmVFdFZhbGVudGluOiBzdGF0ZS5wcm9kdWN0cy5Bbm5lRXRWYWxlbnRpbixcclxuICAgICAgICBUaGVvOiBzdGF0ZS5wcm9kdWN0cy5UaGVvLFxyXG4gICAgICAgIE15a2l0YTogc3RhdGUucHJvZHVjdHMuTXlraXRhLFxyXG4gICAgICAgIE9saXZlclBlb3BsZXM6IHN0YXRlLnByb2R1Y3RzLk9saXZlclBlb3BsZXMsXHJcbiAgICAgICAgQ3V0bGVyR3Jvc3M6IHN0YXRlLnByb2R1Y3RzLkN1dGxlckdyb3NzLFxyXG4gICAgICAgIENhcm9saW5lQWJyYW06IHN0YXRlLnByb2R1Y3RzLkNhcm9saW5lQWJyYW0sXHJcblxyXG4gICAgICAgIENsYXNzaXF1ZTogc3RhdGUucHJvZHVjdHMuQ2xhc3NpcXVlLFxyXG4gICAgICAgIEdsYW1vdXI6IHN0YXRlLnByb2R1Y3RzLkdsYW1vdXIsXHJcbiAgICAgICAgTHVkaXF1ZTogc3RhdGUucHJvZHVjdHMuTHVkaXF1ZSxcclxuICAgICAgICBNaW5pbWFsaXN0ZTogc3RhdGUucHJvZHVjdHMuTWluaW1hbGlzdGUsXHJcbiAgICAgICAgTW9kZTogc3RhdGUucHJvZHVjdHMuTW9kZSxcclxuICAgICAgICBSZXRybzogc3RhdGUucHJvZHVjdHMuUmV0cm8sXHJcbiAgICAgICAgU3BvcnQ6IHN0YXRlLnByb2R1Y3RzLlNwb3J0LFxyXG5cclxuICAgICAgICBDYXJyZWU6IHN0YXRlLnByb2R1Y3RzLkNhcnJlZSxcclxuICAgICAgICBIZXhhZ29uYWxlOiBzdGF0ZS5wcm9kdWN0cy5IZXhhZ29uYWxlLFxyXG4gICAgICAgIE92YWxlOiBzdGF0ZS5wcm9kdWN0cy5PdmFsZSxcclxuICAgICAgICBQYW50b3M6IHN0YXRlLnByb2R1Y3RzLlBhbnRvcyxcclxuICAgICAgICBQYXBpbGxvbjogc3RhdGUucHJvZHVjdHMuUGFwaWxsb24sXHJcbiAgICAgICAgUGlsb3RlOiBzdGF0ZS5wcm9kdWN0cy5QaWxvdGUsXHJcbiAgICAgICAgUmVjdGFuZ2xlOiBzdGF0ZS5wcm9kdWN0cy5SZWN0YW5nbGUsXHJcbiAgICAgICAgUm9uZGU6IHN0YXRlLnByb2R1Y3RzLlJvbmRlLFxyXG5cclxuICAgICAgICBBY2V0YXRlOiBzdGF0ZS5wcm9kdWN0cy5BY2V0YXRlLFxyXG4gICAgICAgIEJvaXM6IHN0YXRlLnByb2R1Y3RzLkJvaXMsXHJcbiAgICAgICAgQ29tYmluZTogc3RhdGUucHJvZHVjdHMuQ29tYmluZSxcclxuICAgICAgICBNZXRhbDogc3RhdGUucHJvZHVjdHMuTWV0YWwsXHJcbiAgICAgICAgVGl0YW5lOiBzdGF0ZS5wcm9kdWN0cy5UaXRhbmUsXHJcblxyXG4gICAgICAgIEJsZXU6IHN0YXRlLnByb2R1Y3RzLkJsZXUsXHJcbiAgICAgICAgVmVydDogc3RhdGUucHJvZHVjdHMuVmVydCxcclxuICAgICAgICBKYXVuZTogc3RhdGUucHJvZHVjdHMuSmF1bmUsXHJcbiAgICAgICAgTm9pcjogc3RhdGUucHJvZHVjdHMuTm9pcixcclxuICAgICAgICBPcmFuZ2U6IHN0YXRlLnByb2R1Y3RzLk9yYW5nZSxcclxuICAgICAgICBBcmdlbnRlZTogc3RhdGUucHJvZHVjdHMuQXJnZW50ZWUsXHJcbiAgICAgICAgRWNhaWxsZUZvbmNlZTogc3RhdGUucHJvZHVjdHMuRWNhaWxsZUZvbmNlZSxcclxuICAgICAgICBDcmVtZTogc3RhdGUucHJvZHVjdHMuQ3JlbWUsXHJcbiAgICAgICAgVHJhbnNwYXJlbnQ6IHN0YXRlLnByb2R1Y3RzLlRyYW5zcGFyZW50LFxyXG4gICAgICAgIE1hcnJvbjogc3RhdGUucHJvZHVjdHMuTWFycm9uLFxyXG4gICAgICAgIFJvc2U6IHN0YXRlLnByb2R1Y3RzLlJvc2UsXHJcbiAgICAgICAgUm91Z2U6IHN0YXRlLnByb2R1Y3RzLlJvdWdlLFxyXG4gICAgICAgIERvcmVlOiBzdGF0ZS5wcm9kdWN0cy5Eb3JlZSxcclxuICAgICAgICBFY2FpbGxlQ2xhaXJlOiBzdGF0ZS5wcm9kdWN0cy5FY2FpbGxlQ2xhaXJlLFxyXG4gICAgICAgIENocm9tZTogc3RhdGUucHJvZHVjdHMuQ2hyb21lLFxyXG4gICAgICAgIEN1aXZyZTogc3RhdGUucHJvZHVjdHMuQ3VpdnJlLFxyXG4gICAgICAgIEd1bjogc3RhdGUucHJvZHVjdHMuR3VuLFxyXG4gICAgICAgIE1hdGU6IHN0YXRlLnByb2R1Y3RzLk1hdGUsXHJcbiAgICAgICAgTWllbDogc3RhdGUucHJvZHVjdHMuTWllbCxcclxuICAgICAgICBOdWRlOiBzdGF0ZS5wcm9kdWN0cy5OdWRlLFxyXG5cclxuXHJcblxyXG4gICAgICAgIFhzbWFsbDogc3RhdGUucHJvZHVjdHMuWHNtYWxsLFxyXG4gICAgICAgIFNtYWxsOiBzdGF0ZS5wcm9kdWN0cy5TbWFsbCxcclxuICAgICAgICBNZWRpdW06IHN0YXRlLnByb2R1Y3RzLk1lZGl1bSxcclxuICAgICAgICBMYXJnZTogc3RhdGUucHJvZHVjdHMuTGFyZ2UsXHJcblxyXG4gICAgICAgIHByb2R1Y3RzOiBzdGF0ZS5wcm9kdWN0cy5pdGVtcyxcclxuXHJcbiAgICAgICAgZmlsdGVyZWRQcm9kdWN0QXJyYXk6IHN0YXRlLnByb2R1Y3RzLmZpbHRlcmVkUHJvZHVjdEFycmF5LFxyXG4gICAgICAgIGxvYWRpbmc6IHN0YXRlLnByb2R1Y3RzLmxvYWRpbmcsXHJcbiAgICAgICAgZXJyb3I6IHN0YXRlLnByb2R1Y3RzLmVycm9yLFxyXG4gICAgICAgIHNlbGVjdGVkU3R5bGVPcHRpb25zOiBzdGF0ZS5wcm9kdWN0cy5zZWxlY3RlZFN0eWxlT3B0aW9ucyxcclxuICAgICAgICBzZWxlY3RlZENhdGVnb3JpZU9wdGlvbnM6IHN0YXRlLnByb2R1Y3RzLnNlbGVjdGVkQ2F0ZWdvcmllT3B0aW9ucyxcclxuICAgICAgICBzZWxlY3RlZE1hdGVyaWFsT3B0aW9uczogc3RhdGUucHJvZHVjdHMuc2VsZWN0ZWRNYXRlcmlhbE9wdGlvbnMsXHJcbiAgICAgICAgc2VsZWN0ZWRDb3VsZXVyT3B0aW9uczogc3RhdGUucHJvZHVjdHMuc2VsZWN0ZWRDb3VsZXVyT3B0aW9ucyxcclxuICAgICAgICBzZWxlY3RlZEZvcm1lT3B0aW9uczogc3RhdGUucHJvZHVjdHMuc2VsZWN0ZWRGb3JtZU9wdGlvbnMsXHJcbiAgICAgICAgc2VsZWN0ZWRUYWlsbGVPcHRpb25zOiBzdGF0ZS5wcm9kdWN0cy5zZWxlY3RlZFRhaWxsZU9wdGlvbnMsXHJcbiAgICAgICAgc2VsZWN0ZWRNYXJxdWVPcHRpb25zOiBzdGF0ZS5wcm9kdWN0cy5zZWxlY3RlZE1hcnF1ZU9wdGlvbnMsXHJcblxyXG4gICAgfVxyXG59O1xyXG5cclxuXHJcbmNsYXNzIFBhZ2VMdW5ldHRlcyBleHRlbmRzIFJlYWN0LkNvbXBvbmVudCB7XHJcblxyXG4gICAgY29uc3RydWN0b3IocHJvcHMpIHtcclxuICAgICAgICBzdXBlcihwcm9wcylcclxuXHJcbiAgICAgICAgdGhpcy5zdGF0ZSA9IHtcclxuICAgICAgICAgICAgb3BlbkZpbHRlcjogW10sXHJcbiAgICAgICAgICAgIHByb2R1Y3RzOiBwcm9wcy5pbml0aWFsUHJvZHVjdHMsXHJcbiAgICAgICAgICAgIHBsYXlFeWU6IGZhbHNlLFxyXG4gICAgICAgICAgICBjdXJyZW50RXllOiBcIlwiXHJcbiAgICAgICAgfVxyXG4gICAgICAgIHRoaXMub3BlblR5cGUgPSB0aGlzLm9wZW5UeXBlLmJpbmQodGhpcyk7XHJcbiAgICAgICAgdGhpcy5oYW5kbGVGbGl0ZXIgPSB0aGlzLmhhbmRsZUZsaXRlci5iaW5kKHRoaXMpO1xyXG4gICAgfVxyXG5cclxuICAgIHBsYXlFeWUoZSkge1xyXG4gICAgICAgIHRoaXMuc2V0U3RhdGUoeyBwbGF5RXllOiB0cnVlIH0pXHJcbiAgICAgICAgdGhpcy5zZXRTdGF0ZSh7IGN1cnJlbnRFeWU6IGUudGFyZ2V0LmlkIH0pXHJcbiAgICB9XHJcbiAgICBzdG9wRXllKCkge1xyXG4gICAgICAgIHRoaXMuc2V0U3RhdGUoeyBwbGF5RXllOiBmYWxzZSB9KVxyXG4gICAgICAgIHRoaXMuc2V0U3RhdGUoeyBjdXJyZW50RXllOiBcIlwiIH0pXHJcblxyXG4gICAgfVxyXG5cclxuICAgIGNvbXBvbmVudERpZE1vdW50KCkge1xyXG4gICAgICAgIHRoaXMucHJvcHMuZGlzcGF0Y2goZmV0Y2hQcm9kdWN0cyh0aGlzLnByb3BzLnR5cGUpKVxyXG4gICAgICAgICAgICAudGhlbigoKSA9PiB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLmhhbmRsZUZsaXRlcigpXHJcbiAgICAgICAgICAgIH0pXHJcbiAgICB9XHJcblxyXG4gICAgc3RhdGljIGFzeW5jIGdldEluaXRpYWxQcm9wcyh7IHJlcSwgcmVzLCBxdWVyeSB9KSB7XHJcbiAgICAgICAgY29uc3QgdHlwZSA9IHF1ZXJ5LnR5cGU7XHJcblxyXG4gICAgICAgIGNvbnN0IHJlcXVlc3QgPSBhd2FpdCBmZXRjaChgJHtwcm9jZXNzLmVudi5BUElfVVJMfS9sdW5ldHRlc2ApXHJcbiAgICAgICAgY29uc3QganJlcXVlc3QgPSBhd2FpdCByZXF1ZXN0Lmpzb24oKVxyXG4gICAgICAgIGNvbnN0IGluaXRpYWxQcm9kdWN0cyA9IGF3YWl0IGpyZXF1ZXN0LmZpbHRlcihvbmVQcm9kdWN0ID0+IHtcclxuICAgICAgICAgICAgcmV0dXJuIG9uZVByb2R1Y3QuR2VucmVbMF0gPT0gXCJNaXh0ZVwiIHx8IG9uZVByb2R1Y3QuR2VucmVbMF0gPT0gdHlwZTtcclxuICAgICAgICB9KVxyXG4gICAgICAgIGNvbnN0IGFwaUVuZHBvaW50ID0gJ2h0dHBzOi8vbGEtcm9jaGVsbGUtb3B0aXF1ZS5wcmlzbWljLmlvL2FwaS92Mic7XHJcbiAgICAgICAgY29uc3QgQVBJID0gYXdhaXQgUHJpc21pYy5hcGkoYXBpRW5kcG9pbnQpO1xyXG5cclxuICAgICAgICBjb25zdCByZXNwb25zZSA9IGF3YWl0IEFQSS5xdWVyeShQcmlzbWljLlByZWRpY2F0ZXMuYXQoJ2RvY3VtZW50LnR5cGUnLCAncGFnZV9sdW5ldHRlcycpKTtcclxuXHJcbiAgICAgICAgY29uc3QgTWV0YVRpdGxlID0gYXdhaXQgcmVzcG9uc2UucmVzdWx0c1swXS5kYXRhLnRpdGxlICYmIHJlc3BvbnNlLnJlc3VsdHNbMF0uZGF0YS50aXRsZVswXS50ZXh0O1xyXG4gICAgICAgIGNvbnN0IE1ldGFEZXNjcmlwdGlvbiA9IGF3YWl0IHJlc3BvbnNlLnJlc3VsdHNbMF0uZGF0YS5tZXRhX2Rlc2NyaXB0aW9uICYmIHJlc3BvbnNlLnJlc3VsdHNbMF0uZGF0YS5tZXRhX2Rlc2NyaXB0aW9uWzBdLnRleHQ7XHJcbiAgICAgICAgY29uc3QgU29jaWFsQ2FyZERhdGEgPSBhd2FpdCByZXNwb25zZS5yZXN1bHRzWzBdLmRhdGEuYm9keTEgJiYgcmVzcG9uc2UucmVzdWx0c1swXS5kYXRhLmJvZHkxWzBdLnByaW1hcnk7XHJcblxyXG4gICAgICAgIGNvbnN0IFNlY3Rpb24xRGF0YSA9IGF3YWl0IHJlc3BvbnNlLnJlc3VsdHNbMF0uZGF0YS5ib2R5WzBdLml0ZW1zO1xyXG4gICAgICAgIHJldHVybiB7XHJcbiAgICAgICAgICAgIE1ldGFUaXRsZSxcclxuICAgICAgICAgICAgTWV0YURlc2NyaXB0aW9uLFxyXG4gICAgICAgICAgICBTb2NpYWxDYXJkRGF0YSxcclxuICAgICAgICAgICAgdHlwZSxcclxuXHJcbiAgICAgICAgICAgIFNlY3Rpb24xRGF0YSxcclxuICAgICAgICAgICAgaW5pdGlhbFByb2R1Y3RzXHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIHJlc2V0SXRlbXMoKSB7XHJcbiAgICAgICAgdGhpcy5wcm9wcy5kaXNwYXRjaChmZXRjaFByb2R1Y3RzKHRoaXMucHJvcHMudHlwZSkpXHJcbiAgICAgICAgICAgIC50aGVuKCgpID0+IHtcclxuICAgICAgICAgICAgICAgIHRoaXMuaGFuZGxlRmxpdGVyKClcclxuICAgICAgICAgICAgfSlcclxuICAgIH1cclxuXHJcbiAgICBmaWx0ZXJDbGFzcyhpc0NoZWNrZWQpIHtcclxuICAgICAgICBpZiAoaXNDaGVja2VkKSB7XHJcbiAgICAgICAgICAgIHJldHVybiBcImZpbHRlci1zZWxlY3RlZFwiO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgcmV0dXJuIFwiXCI7XHJcbiAgICB9XHJcbiAgICBvcGVuVHlwZShlKSB7XHJcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xyXG4gICAgICAgIGNvbnN0IG9wZW5GaWx0ZXIgPSBlLnRhcmdldC5pZDtcclxuICAgICAgICBpZiAodGhpcy5zdGF0ZS5vcGVuRmlsdGVyICE9PSBvcGVuRmlsdGVyKSB7XHJcbiAgICAgICAgICAgIHRoaXMuc2V0U3RhdGUoeyBvcGVuRmlsdGVyIH0pO1xyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgIHRoaXMuc2V0U3RhdGUoeyBvcGVuRmlsdGVyOiBcIlwiIH0pO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcblxyXG4gICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxyXG4gICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxyXG5cclxuICAgIGhhbmRsZUZsaXRlcigpIHtcclxuICAgICAgICBsZXQgeyBDbGFzc2lxdWUsIEdsYW1vdXIsIEx1ZGlxdWUsIE1pbmltYWxpc3RlLCBNb2RlLCBSZXRybywgU3BvcnQgfSA9IHRoaXMucHJvcHM7XHJcbiAgICAgICAgbGV0IHsgT3B0aXF1ZSwgU29sYWlyZSB9ID0gdGhpcy5wcm9wcztcclxuICAgICAgICBsZXQgeyBBY2V0YXRlLCBCb2lzLCBDb21iaW5lLCBNZXRhbCwgVGl0YW5lIH0gPSB0aGlzLnByb3BzO1xyXG4gICAgICAgIGxldCB7IEJsZXUsIFZlcnQsIEphdW5lLCBOb2lyLCBPcmFuZ2UsIEFyZ2VudGVlLCBFY2FpbGxlRm9uY2VlLCBDcmVtZSwgVHJhbnNwYXJlbnQsIE1hcnJvbiwgUm9zZSwgUm91Z2UsIERvcmVlLCBFY2FpbGxlQ2xhaXJlIH0gPSB0aGlzLnByb3BzO1xyXG4gICAgICAgIGxldCB7IENocm9tZSwgQ3VpdnJlLCBHdW4sIE1hdGUsIE1pZWwsIE51ZGUgfSA9IHRoaXMucHJvcHM7XHJcbiAgICAgICAgbGV0IHsgQ2FycmVlLCBIZXhhZ29uYWxlLCBPdmFsZSwgUGFudG9zLCBQYXBpbGxvbiwgUGlsb3RlLCBSZWN0YW5nbGUsIFJvbmRlIH0gPSB0aGlzLnByb3BzO1xyXG4gICAgICAgIGxldCB7IEFubmVFdFZhbGVudGluLCBUaGVvLCBNeWtpdGEsIE9saXZlclBlb3BsZXMsIEN1dGxlckdyb3NzLCBDYXJvbGluZUFicmFtIH0gPSB0aGlzLnByb3BzO1xyXG4gICAgICAgIGxldCB7IFhzbWFsbCwgU21hbGwsIE1lZGl1bSwgTGFyZ2UgfSA9IHRoaXMucHJvcHM7XHJcblxyXG5cclxuICAgICAgICBsZXQgeyBwcm9kdWN0cyB9ID0gdGhpcy5wcm9wcztcclxuXHJcbiAgICAgICAgbGV0IHsgc2VsZWN0ZWRDYXRlZ29yaWVPcHRpb25zLCBzZWxlY3RlZFN0eWxlT3B0aW9ucywgc2VsZWN0ZWRNYXRlcmlhbE9wdGlvbnMsIHNlbGVjdGVkQ291bGV1ck9wdGlvbnMsIHNlbGVjdGVkRm9ybWVPcHRpb25zLCBzZWxlY3RlZE1hcnF1ZU9wdGlvbnMsIHNlbGVjdGVkVGFpbGxlT3B0aW9ucyB9ID0gdGhpcy5wcm9wc1xyXG5cclxuXHJcbiAgICAgICAgLy9GaWx0ZXIgdGhlIHByb2R1Y3RzIGlmIGEgY2F0ZWdvcmllIGNhdGVnb3J5IGlzIHNlbGVjdGVkIHdpdGggdGhlIGFycmF5IHJldHJpZXZlZCBhYm92ZVxyXG4gICAgICAgIGlmIChDbGFzc2lxdWUgfHwgR2xhbW91ciB8fCBMdWRpcXVlIHx8IE1pbmltYWxpc3RlIHx8IE1vZGUgfHwgUmV0cm8gfHwgU3BvcnQpIHtcclxuICAgICAgICAgICAgcHJvZHVjdHMgPSBwcm9kdWN0cy5maWx0ZXIob25lUHJvZHVjdCA9PiB7XHJcbiAgICAgICAgICAgICAgICByZXR1cm4gc2VsZWN0ZWRTdHlsZU9wdGlvbnMuc29tZShvbmVDYXQgPT4gb25lUHJvZHVjdC5TdHlsZS5pbmNsdWRlcyhvbmVDYXQpKVxyXG4gICAgICAgICAgICB9KVxyXG4gICAgICAgIH1cclxuICAgICAgICAvL0ZpbHRlciB0aGUgcHJvZHVjdHMgaWYgYSBjYXRlZ29yaWUgY2F0ZWdvcnkgaXMgc2VsZWN0ZWQgd2l0aCB0aGUgYXJyYXkgcmV0cmlldmVkIGFib3ZlXHJcbiAgICAgICAgaWYgKE9wdGlxdWUgfHwgU29sYWlyZSkge1xyXG4gICAgICAgICAgICBwcm9kdWN0cyA9IHByb2R1Y3RzLmZpbHRlcihvbmVQcm9kdWN0ID0+IHtcclxuICAgICAgICAgICAgICAgIHJldHVybiBzZWxlY3RlZENhdGVnb3JpZU9wdGlvbnMuc29tZShvbmVDYXQgPT4gb25lUHJvZHVjdC5DYXRlZ29yaWUuaW5jbHVkZXMob25lQ2F0KSlcclxuICAgICAgICAgICAgfSlcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmIChBY2V0YXRlIHx8IEJvaXMgfHwgQ29tYmluZSB8fCBNZXRhbCB8fCBUaXRhbmUpIHtcclxuICAgICAgICAgICAgcHJvZHVjdHMgPSBwcm9kdWN0cy5maWx0ZXIob25lUHJvZHVjdCA9PiB7XHJcbiAgICAgICAgICAgICAgICByZXR1cm4gc2VsZWN0ZWRNYXRlcmlhbE9wdGlvbnMuc29tZShvbmVDYXQgPT4gb25lUHJvZHVjdC5NYXRlcmlhdS5pbmNsdWRlcyhvbmVDYXQpKVxyXG4gICAgICAgICAgICB9KVxyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKENocm9tZSB8fCBDdWl2cmUgfHwgR3VuIHx8IE1hdGUgfHwgTWllbCB8fCBOdWRlIHx8IEJsZXUgfHwgVmVydCB8fCBKYXVuZSB8fCBOb2lyIHx8IE9yYW5nZSB8fCBBcmdlbnRlZSB8fCBFY2FpbGxlRm9uY2VlIHx8IENyZW1lIHx8IFRyYW5zcGFyZW50IHx8IE1hcnJvbiB8fCBSb3NlIHx8IFJvdWdlIHx8IERvcmVlIHx8IEVjYWlsbGVDbGFpcmUpIHtcclxuICAgICAgICAgICAgcHJvZHVjdHMgPSBwcm9kdWN0cy5maWx0ZXIob25lUHJvZHVjdCA9PiB7XHJcbiAgICAgICAgICAgICAgICByZXR1cm4gc2VsZWN0ZWRDb3VsZXVyT3B0aW9ucy5zb21lKG9uZUNhdCA9PiBvbmVQcm9kdWN0LkNvdWxldXIuaW5jbHVkZXMob25lQ2F0KSlcclxuICAgICAgICAgICAgfSlcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmIChDYXJyZWUgfHwgSGV4YWdvbmFsZSB8fCBPdmFsZSB8fCBQYW50b3MgfHwgUGFwaWxsb24gfHwgUGlsb3RlIHx8IFJlY3RhbmdsZSB8fCBSb25kZSkge1xyXG4gICAgICAgICAgICBwcm9kdWN0cyA9IHByb2R1Y3RzLmZpbHRlcihvbmVQcm9kdWN0ID0+IHtcclxuICAgICAgICAgICAgICAgIHJldHVybiBzZWxlY3RlZEZvcm1lT3B0aW9ucy5zb21lKG9uZUNhdCA9PiBvbmVQcm9kdWN0LkZvcm1lLmluY2x1ZGVzKG9uZUNhdCkpXHJcbiAgICAgICAgICAgIH0pXHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAoQW5uZUV0VmFsZW50aW4gfHwgVGhlbyB8fCBNeWtpdGEgfHwgT2xpdmVyUGVvcGxlcyB8fCBDdXRsZXJHcm9zcyB8fCBDYXJvbGluZUFicmFtKSB7XHJcbiAgICAgICAgICAgIHByb2R1Y3RzID0gcHJvZHVjdHMuZmlsdGVyKG9uZVByb2R1Y3QgPT4ge1xyXG4gICAgICAgICAgICAgICAgcmV0dXJuIHNlbGVjdGVkTWFycXVlT3B0aW9ucy5zb21lKG9uZUNhdCA9PiBvbmVQcm9kdWN0Lk1hcnF1ZS5pbmNsdWRlcyhvbmVDYXQpKVxyXG4gICAgICAgICAgICB9KVxyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKFhzbWFsbCB8fCBTbWFsbCB8fCBNZWRpdW0gfHwgTGFyZ2UpIHtcclxuICAgICAgICAgICAgcHJvZHVjdHMgPSBwcm9kdWN0cy5maWx0ZXIob25lUHJvZHVjdCA9PiB7XHJcbiAgICAgICAgICAgICAgICByZXR1cm4gc2VsZWN0ZWRUYWlsbGVPcHRpb25zLnNvbWUob25lQ2F0ID0+IG9uZVByb2R1Y3QuTWFycXVlLmluY2x1ZGVzKG9uZUNhdCkpXHJcbiAgICAgICAgICAgIH0pXHJcbiAgICAgICAgfVxyXG5cclxuXHJcblxyXG4gICAgICAgIHRoaXMucHJvcHMuZGlzcGF0Y2goZmlsdGVyZWRQcm9kdWN0QXJyYXkocHJvZHVjdHMpKVxyXG4gICAgICAgIHRoaXMuc2V0U3RhdGUoeyBwcm9kdWN0cyB9KVxyXG4gICAgfVxyXG5cclxuXHJcblxyXG4gICAgaGFuZGxlRXZlbnQoZXZlbnQpIHtcclxuICAgICAgICBjb25zdCB7IG5hbWUsIGNoZWNrZWQsIHZhbHVlLCBkYXRhc2V0IH0gPSBldmVudC50YXJnZXQ7XHJcblxyXG4gICAgICAgIHRoaXMucHJvcHMuZGlzcGF0Y2goZmlsdGVydGFnKG5hbWUsIGNoZWNrZWQpKVxyXG5cclxuICAgICAgICB2YXIgcCA9IG5ldyBQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHtcclxuICAgICAgICAgICAgc2V0VGltZW91dCgoKSA9PiB7XHJcbiAgICAgICAgICAgICAgICByZXNvbHZlKCk7XHJcbiAgICAgICAgICAgIH0sIDEwMCk7XHJcbiAgICAgICAgfSk7XHJcblxyXG4gICAgICAgIHAudGhlbigoKSA9PiB7XHJcbiAgICAgICAgICAgIGxldCB7IHNlbGVjdGVkQ2F0ZWdvcmllT3B0aW9ucywgc2VsZWN0ZWRTdHlsZU9wdGlvbnMsIHNlbGVjdGVkTWF0ZXJpYWxPcHRpb25zLCBzZWxlY3RlZENvdWxldXJPcHRpb25zLCBzZWxlY3RlZEZvcm1lT3B0aW9ucywgc2VsZWN0ZWRUYWlsbGVPcHRpb25zLCBzZWxlY3RlZE1hcnF1ZU9wdGlvbnMgfSA9IHRoaXMucHJvcHM7XHJcblxyXG4gICAgICAgICAgICBpZiAoZGF0YXNldC5maWx0ZXIgPT09IFwiU3R5bGVcIiAmJiBjaGVja2VkKSB7XHJcbiAgICAgICAgICAgICAgICBzZWxlY3RlZFN0eWxlT3B0aW9ucy5wdXNoKHZhbHVlKTtcclxuICAgICAgICAgICAgICAgIHRoaXMucHJvcHMuZGlzcGF0Y2goZmlsdGVyUHJvZHVjdChcIlN0eWxlXCIsIHNlbGVjdGVkU3R5bGVPcHRpb25zKSlcclxuXHJcbiAgICAgICAgICAgIH0gZWxzZSBpZiAoZGF0YXNldC5maWx0ZXIgPT09IFwiU3R5bGVcIiAmJiAhY2hlY2tlZCkge1xyXG4gICAgICAgICAgICAgICAgc2VsZWN0ZWRTdHlsZU9wdGlvbnMgPSBzZWxlY3RlZFN0eWxlT3B0aW9ucy5maWx0ZXIob25lVmFsdWUgPT4gb25lVmFsdWUgIT09IHZhbHVlKTtcclxuICAgICAgICAgICAgICAgIHRoaXMucHJvcHMuZGlzcGF0Y2goZmlsdGVyUHJvZHVjdChcIlN0eWxlXCIsIHNlbGVjdGVkU3R5bGVPcHRpb25zKSlcclxuICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgLy9DYXRlZ29yaWVzIGFycmF5IHJldHJpZXZhbCBmb3IgdHlwZSBjYXRlZ29yaWUgb2YgdGhlIHNlbGVjdGVkIHByb2R1Y3RcclxuICAgICAgICAgICAgaWYgKGRhdGFzZXQuZmlsdGVyID09PSBcIkNhdGVnb3JpZVwiICYmIGNoZWNrZWQpIHtcclxuICAgICAgICAgICAgICAgIHNlbGVjdGVkQ2F0ZWdvcmllT3B0aW9ucy5wdXNoKHZhbHVlKTtcclxuICAgICAgICAgICAgICAgIHRoaXMucHJvcHMuZGlzcGF0Y2goZmlsdGVyUHJvZHVjdChcIkNhdGVnb3JpZVwiLCBzZWxlY3RlZENhdGVnb3JpZU9wdGlvbnMpKVxyXG5cclxuICAgICAgICAgICAgfSBlbHNlIGlmIChkYXRhc2V0LmZpbHRlciA9PT0gXCJDYXRlZ29yaWVcIiAmJiAhY2hlY2tlZCkge1xyXG4gICAgICAgICAgICAgICAgc2VsZWN0ZWRDYXRlZ29yaWVPcHRpb25zID0gc2VsZWN0ZWRDYXRlZ29yaWVPcHRpb25zLmZpbHRlcihvbmVWYWx1ZSA9PiB7XHJcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIG9uZVZhbHVlICE9PSB2YWx1ZTtcclxuICAgICAgICAgICAgICAgIH0pXHJcbiAgICAgICAgICAgICAgICB0aGlzLnByb3BzLmRpc3BhdGNoKGZpbHRlclByb2R1Y3QoXCJDYXRlZ29yaWVcIiwgc2VsZWN0ZWRDYXRlZ29yaWVPcHRpb25zKSlcclxuICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgLy9NYXRlcmlhbCBhcnJheSByZXRyaWV2YWwgZm9yIHR5cGUgY2F0ZWdvcmllIG9mIHRoZSBzZWxlY3RlZCBwcm9kdWN0XHJcbiAgICAgICAgICAgIGlmIChkYXRhc2V0LmZpbHRlciA9PT0gXCJNYXRlcmlhdVwiICYmIGNoZWNrZWQpIHtcclxuICAgICAgICAgICAgICAgIHNlbGVjdGVkTWF0ZXJpYWxPcHRpb25zLnB1c2godmFsdWUpO1xyXG4gICAgICAgICAgICAgICAgdGhpcy5wcm9wcy5kaXNwYXRjaChmaWx0ZXJQcm9kdWN0KFwiTWF0ZXJpYXVcIiwgc2VsZWN0ZWRNYXRlcmlhbE9wdGlvbnMpKVxyXG5cclxuICAgICAgICAgICAgfSBlbHNlIGlmIChkYXRhc2V0LmZpbHRlciA9PT0gXCJNYXRlcmlhdVwiICYmICFjaGVja2VkKSB7XHJcbiAgICAgICAgICAgICAgICBzZWxlY3RlZE1hdGVyaWFsT3B0aW9ucyA9IHNlbGVjdGVkTWF0ZXJpYWxPcHRpb25zLmZpbHRlcihvbmVWYWx1ZSA9PiB7XHJcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIG9uZVZhbHVlICE9PSB2YWx1ZTtcclxuICAgICAgICAgICAgICAgIH0pXHJcbiAgICAgICAgICAgICAgICB0aGlzLnByb3BzLmRpc3BhdGNoKGZpbHRlclByb2R1Y3QoXCJNYXRlcmlhdVwiLCBzZWxlY3RlZE1hdGVyaWFsT3B0aW9ucykpXHJcbiAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgIC8vQ291bGV1ciBhcnJheSByZXRyaWV2YWwgZm9yIHR5cGUgY2F0ZWdvcmllIG9mIHRoZSBzZWxlY3RlZCBwcm9kdWN0XHJcbiAgICAgICAgICAgIGlmIChkYXRhc2V0LmZpbHRlciA9PT0gXCJDb3VsZXVyXCIgJiYgY2hlY2tlZCkge1xyXG4gICAgICAgICAgICAgICAgc2VsZWN0ZWRDb3VsZXVyT3B0aW9ucy5wdXNoKHZhbHVlKTtcclxuICAgICAgICAgICAgICAgIHRoaXMucHJvcHMuZGlzcGF0Y2goZmlsdGVyUHJvZHVjdChcIkNvdWxldXJcIiwgc2VsZWN0ZWRDb3VsZXVyT3B0aW9ucykpXHJcblxyXG4gICAgICAgICAgICB9IGVsc2UgaWYgKGRhdGFzZXQuZmlsdGVyID09PSBcIkNvdWxldXJcIiAmJiAhY2hlY2tlZCkge1xyXG4gICAgICAgICAgICAgICAgc2VsZWN0ZWRDb3VsZXVyT3B0aW9ucyA9IHNlbGVjdGVkQ291bGV1ck9wdGlvbnMuZmlsdGVyKG9uZVZhbHVlID0+IHtcclxuICAgICAgICAgICAgICAgICAgICByZXR1cm4gb25lVmFsdWUgIT09IHZhbHVlO1xyXG4gICAgICAgICAgICAgICAgfSlcclxuICAgICAgICAgICAgICAgIHRoaXMucHJvcHMuZGlzcGF0Y2goZmlsdGVyUHJvZHVjdChcIkNvdWxldXJcIiwgc2VsZWN0ZWRDb3VsZXVyT3B0aW9ucykpXHJcbiAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgIC8vRm9ybWUgYXJyYXkgcmV0cmlldmFsIGZvciB0eXBlIGNhdGVnb3JpZSBvZiB0aGUgc2VsZWN0ZWQgcHJvZHVjdFxyXG4gICAgICAgICAgICBpZiAoZGF0YXNldC5maWx0ZXIgPT09IFwiRm9ybWVcIiAmJiBjaGVja2VkKSB7XHJcbiAgICAgICAgICAgICAgICBzZWxlY3RlZEZvcm1lT3B0aW9ucy5wdXNoKHZhbHVlKTtcclxuICAgICAgICAgICAgICAgIHRoaXMucHJvcHMuZGlzcGF0Y2goZmlsdGVyUHJvZHVjdChcIkZvcm1lXCIsIHNlbGVjdGVkRm9ybWVPcHRpb25zKSlcclxuXHJcbiAgICAgICAgICAgIH0gZWxzZSBpZiAoZGF0YXNldC5maWx0ZXIgPT09IFwiRm9ybWVcIiAmJiAhY2hlY2tlZCkge1xyXG4gICAgICAgICAgICAgICAgc2VsZWN0ZWRGb3JtZU9wdGlvbnMgPSBzZWxlY3RlZEZvcm1lT3B0aW9ucy5maWx0ZXIob25lVmFsdWUgPT4ge1xyXG4gICAgICAgICAgICAgICAgICAgIHJldHVybiBvbmVWYWx1ZSAhPT0gdmFsdWU7XHJcbiAgICAgICAgICAgICAgICB9KVxyXG4gICAgICAgICAgICAgICAgdGhpcy5wcm9wcy5kaXNwYXRjaChmaWx0ZXJQcm9kdWN0KFwiRm9ybWVcIiwgc2VsZWN0ZWRGb3JtZU9wdGlvbnMpKVxyXG4gICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICAvL1RhaWxsZSBhcnJheSByZXRyaWV2YWwgZm9yIHR5cGUgY2F0ZWdvcmllIG9mIHRoZSBzZWxlY3RlZCBwcm9kdWN0XHJcbiAgICAgICAgICAgIGlmIChkYXRhc2V0LmZpbHRlciA9PT0gXCJUYWlsbGVcIiAmJiBjaGVja2VkKSB7XHJcbiAgICAgICAgICAgICAgICBzZWxlY3RlZFRhaWxsZU9wdGlvbnMucHVzaCh2YWx1ZSk7XHJcbiAgICAgICAgICAgICAgICB0aGlzLnByb3BzLmRpc3BhdGNoKGZpbHRlclByb2R1Y3QoXCJUYWlsbGVcIiwgc2VsZWN0ZWRUYWlsbGVPcHRpb25zKSlcclxuXHJcbiAgICAgICAgICAgIH0gZWxzZSBpZiAoZGF0YXNldC5maWx0ZXIgPT09IFwiVGFpbGxlXCIgJiYgIWNoZWNrZWQpIHtcclxuICAgICAgICAgICAgICAgIHNlbGVjdGVkVGFpbGxlT3B0aW9ucyA9IHNlbGVjdGVkVGFpbGxlT3B0aW9ucy5maWx0ZXIob25lVmFsdWUgPT4ge1xyXG4gICAgICAgICAgICAgICAgICAgIHJldHVybiBvbmVWYWx1ZSAhPT0gdmFsdWU7XHJcbiAgICAgICAgICAgICAgICB9KVxyXG4gICAgICAgICAgICAgICAgdGhpcy5wcm9wcy5kaXNwYXRjaChmaWx0ZXJQcm9kdWN0KFwiVGFpbGxlXCIsIHNlbGVjdGVkVGFpbGxlT3B0aW9ucykpXHJcbiAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgIC8vTWFycXVlIGFycmF5IHJldHJpZXZhbCBmb3IgdHlwZSBjYXRlZ29yaWUgb2YgdGhlIHNlbGVjdGVkIHByb2R1Y3RcclxuICAgICAgICAgICAgaWYgKGRhdGFzZXQuZmlsdGVyID09PSBcIk1hcnF1ZVwiICYmIGNoZWNrZWQpIHtcclxuICAgICAgICAgICAgICAgIHNlbGVjdGVkTWFycXVlT3B0aW9ucy5wdXNoKHZhbHVlKTtcclxuICAgICAgICAgICAgICAgIHRoaXMucHJvcHMuZGlzcGF0Y2goZmlsdGVyUHJvZHVjdChcIk1hcnF1ZVwiLCBzZWxlY3RlZE1hcnF1ZU9wdGlvbnMpKVxyXG5cclxuICAgICAgICAgICAgfSBlbHNlIGlmIChkYXRhc2V0LmZpbHRlciA9PT0gXCJNYXJxdWVcIiAmJiAhY2hlY2tlZCkge1xyXG4gICAgICAgICAgICAgICAgc2VsZWN0ZWRNYXJxdWVPcHRpb25zID0gc2VsZWN0ZWRNYXJxdWVPcHRpb25zLmZpbHRlcihvbmVWYWx1ZSA9PiB7XHJcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIG9uZVZhbHVlICE9PSB2YWx1ZTtcclxuICAgICAgICAgICAgICAgIH0pXHJcbiAgICAgICAgICAgICAgICB0aGlzLnByb3BzLmRpc3BhdGNoKGZpbHRlclByb2R1Y3QoXCJNYXJxdWVcIiwgc2VsZWN0ZWRNYXJxdWVPcHRpb25zKSlcclxuICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgdGhpcy5oYW5kbGVGbGl0ZXIoKVxyXG4gICAgICAgIH0pXHJcblxyXG4gICAgfVxyXG5cclxuXHJcblxyXG5cclxuICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxyXG4gICAgLy8tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cclxuXHJcblxyXG5cclxuICAgIHJlbmRlcigpIHtcclxuXHJcblxyXG4gICAgICAgIGNvbnN0IHsgTWV0YVRpdGxlLCBNZXRhRGVzY3JpcHRpb24sIFNvY2lhbENhcmREYXRhIH0gPSB0aGlzLnByb3BzO1xyXG5cclxuICAgICAgICBjb25zdCB7IFNlY3Rpb24xRGF0YSB9ID0gdGhpcy5wcm9wcztcclxuXHJcbiAgICAgICAgY29uc3QgeyBDbGFzc2lxdWUsIEdsYW1vdXIsIEx1ZGlxdWUsIE1pbmltYWxpc3RlLCBNb2RlLCBSZXRybywgU3BvcnQgfSA9IHRoaXMucHJvcHM7XHJcbiAgICAgICAgY29uc3QgeyBPcHRpcXVlLCBTb2xhaXJlIH0gPSB0aGlzLnByb3BzO1xyXG4gICAgICAgIGNvbnN0IHsgQWNldGF0ZSwgQm9pcywgQ29tYmluZSwgTWV0YWwsIFRpdGFuZSB9ID0gdGhpcy5wcm9wcztcclxuICAgICAgICBjb25zdCB7IEJsZXUsIFZlcnQsIEphdW5lLCBOb2lyLCBPcmFuZ2UsIEFyZ2VudGVlLCBFY2FpbGxlRm9uY2VlLCBDcmVtZSwgVHJhbnNwYXJlbnQsIE1hcnJvbiwgUm9zZSwgUm91Z2UsIERvcmVlLCBFY2FpbGxlQ2xhaXJlIH0gPSB0aGlzLnByb3BzO1xyXG4gICAgICAgIGNvbnN0IHsgQ2hyb21lLCBDdWl2cmUsIEd1biwgTWF0ZSwgTWllbCwgTnVkZSB9ID0gdGhpcy5wcm9wcztcclxuICAgICAgICBjb25zdCB7IENhcnJlZSwgSGV4YWdvbmFsZSwgT3ZhbGUsIFBhbnRvcywgUGFwaWxsb24sIFBpbG90ZSwgUmVjdGFuZ2xlLCBSb25kZSB9ID0gdGhpcy5wcm9wcztcclxuICAgICAgICBjb25zdCB7IEFubmVFdFZhbGVudGluLCBUaGVvLCBNeWtpdGEsIE9saXZlclBlb3BsZXMsIEN1dGxlckdyb3NzLCBDYXJvbGluZUFicmFtIH0gPSB0aGlzLnByb3BzO1xyXG4gICAgICAgIGNvbnN0IHsgWHNtYWxsLCBTbWFsbCwgTWVkaXVtLCBMYXJnZSB9ID0gdGhpcy5wcm9wcztcclxuXHJcblxyXG4gICAgICAgIGNvbnN0IHsgcHJvZHVjdHMgfSA9IHRoaXMuc3RhdGU7XHJcblxyXG4gICAgICAgIGNvbnN0IHByb2R1Y3RMaXN0ID0gcHJvZHVjdHMubWFwKChvbmVQcm9kdWN0KSA9PiB7XHJcbiAgICAgICAgICAgIHJldHVybiAoXHJcbiAgICAgICAgICAgICAgICA8bGkgcmVmPXt0aGlzLnNldFJlZn0gaWQ9e29uZVByb2R1Y3QuX2lkfT5cclxuICAgICAgICAgICAgICAgICAgICA8TGluayBwcmVmZXRjaCBocmVmPXtgL2x1bmV0dGVzLWRldGFpbHM/cHJvZHVjdF9pZD0ke29uZVByb2R1Y3QuX2lkfWB9IGtleT17b25lUHJvZHVjdC5faWR9ID5cclxuICAgICAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJwcm9kdWN0LWxpc3QtaXRlbVwiXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZD17b25lUHJvZHVjdC5faWR9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgID5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwicHJvZHVjdC1saXN0LWl0ZW0taW1hZ2VcIj5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8aW1nIHNyYz17b25lUHJvZHVjdC5QaG90byA/IG9uZVByb2R1Y3QuUGhvdG9bMF0udXJsIDogXCJcIn0gYWx0PXtvbmVQcm9kdWN0LlJlZmVyZW5jZX0gLz5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvZGl2PlxyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxwIGNsYXNzTmFtZT1cInJlZi1tYXJxdWVcIj57b25lUHJvZHVjdC5SZWZlcmVuY2V9IHtvbmVQcm9kdWN0Lk1hcnF1ZX0gPC9wPlxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgey8qIDxoMz57b25lUHJvZHVjdC5NYXJxdWV9PC9oMz4gKi99XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8cCBjbGFzc05hbWU9XCJjb3VsZXVyLXRhZ1wiID5Db3VsZXVycyBkaXNwb25pYmxlcyBlbiBtYWdhc2luIDo8L3A+XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImNvdWxldXItY29udGFpbmVyXCI+XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAge29uZVByb2R1Y3QuQXV0cmVDb3VsZXVyLm1hcChvbmVDb2xvciA9PiB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiAoXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8aW1nIHNyYz17YC4vc3RhdGljL2ltYWdlcy9Bc3NldHNGaWx0cmUvQ291bGV1ci8ke29uZUNvbG9yfS5zdmdgfSBhbHQ9e29uZUNvbG9yfSAvPlxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICApXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfSl9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgICAgICAgICAgICAgICAgPC9kaXY+XHJcblxyXG4gICAgICAgICAgICAgICAgICAgIDwvTGluaz5cclxuICAgICAgICAgICAgICAgIDwvbGk+XHJcbiAgICAgICAgICAgIClcclxuXHJcbiAgICAgICAgfSk7XHJcblxyXG5cclxuXHJcbiAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXHJcbiAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXHJcbiAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXHJcbiAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXHJcblxyXG5cclxuICAgICAgICBjb25zdCBDYXRlZ29yaWUgPSBbXHJcbiAgICAgICAgICAgIHsgbmFtZTogT3B0aXF1ZSwgbGFiZWw6IFwiT3B0aXF1ZVwiLCBzaG93bmxhYmVsOiBcIkx1bmV0dGVzIGRlIHZ1ZVwiIH0sXHJcbiAgICAgICAgICAgIHsgbmFtZTogU29sYWlyZSwgbGFiZWw6IFwiU29sYWlyZVwiLCBzaG93bmxhYmVsOiBcIkx1bmV0dGVzIGRlIHNvbGVpbFwiIH0sXHJcbiAgICAgICAgXTtcclxuICAgICAgICBjb25zdCBDYXRlZ29yaWVJdGVtcyA9IENhdGVnb3JpZS5tYXAoKG9uZUl0ZW0pID0+IHtcclxuICAgICAgICAgICAgcmV0dXJuIChcclxuICAgICAgICAgICAgICAgIDxsYWJlbCBrZXk9e29uZUl0ZW0ubGFiZWx9IGNsYXNzTmFtZT17YGRyb3Bkb3duLWl0ZW0gJHt0aGlzLmZpbHRlckNsYXNzKG9uZUl0ZW0ubmFtZSl9YH0+XHJcbiAgICAgICAgICAgICAgICAgICAgPGltZyBjbGFzc05hbWU9XCJkcm9wLWRvd24taXRlbS1pbWdcIlxyXG4gICAgICAgICAgICAgICAgICAgICAgICBzcmM9e2AuL3N0YXRpYy9pbWFnZXMvQXNzZXRzRmlsdHJlL0NhdGVnb3JpZS8ke29uZUl0ZW0ubGFiZWx9LnN2Z2B9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGFsdD17b25lSXRlbS5zaG93bmxhYmVsfSAvPlxyXG4gICAgICAgICAgICAgICAgICAgIDxpbnB1dFxyXG4gICAgICAgICAgICAgICAgICAgICAgICBjbGFzc05hbWU9XCJmaWx0ZXItaW5wdXRcIlxyXG4gICAgICAgICAgICAgICAgICAgICAgICB0eXBlPVwiY2hlY2tib3hcIlxyXG4gICAgICAgICAgICAgICAgICAgICAgICB2YWx1ZT17b25lSXRlbS5sYWJlbH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9e2V2ZW50ID0+IHRoaXMuaGFuZGxlRXZlbnQoZXZlbnQpfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICBjaGVja2VkPXtvbmVJdGVtLm5hbWV9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIG5hbWU9e29uZUl0ZW0ubGFiZWx9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGRhdGEtZmlsdGVyPVwiQ2F0ZWdvcmllXCIgLz5cclxuICAgICAgICAgICAgICAgICAgICA8cD57b25lSXRlbS5zaG93bmxhYmVsfTwvcD5cclxuICAgICAgICAgICAgICAgIDwvbGFiZWw+XHJcbiAgICAgICAgICAgIClcclxuICAgICAgICB9KTtcclxuICAgICAgICBjb25zdCBDYXRlZ29yaWVJdGVtc0JvdHRvbSA9IENhdGVnb3JpZS5tYXAoKG9uZUl0ZW0pID0+IHtcclxuICAgICAgICAgICAgcmV0dXJuIChcclxuICAgICAgICAgICAgICAgIDxsYWJlbCBrZXk9e29uZUl0ZW0ubGFiZWx9IHN0eWxlPXt7IGRpc3BsYXk6IG9uZUl0ZW0ubmFtZSA/IFwiZmxleFwiIDogXCJub25lXCIgfX1cclxuICAgICAgICAgICAgICAgICAgICBjbGFzc05hbWU9e2Bkcm9wZG93bi1pdGVtLWJvdHRvbSAke3RoaXMuZmlsdGVyQ2xhc3Mob25lSXRlbS5uYW1lKX1gfT5cclxuICAgICAgICAgICAgICAgICAgICA8aW1nIGNsYXNzTmFtZT1cImRyb3AtZG93bi1pdGVtLWltZ1wiXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHNyYz17YC4vc3RhdGljL2ltYWdlcy9Bc3NldHNGaWx0cmUvQ2F0ZWdvcmllLyR7b25lSXRlbS5sYWJlbH0uc3ZnYH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgYWx0PXtvbmVJdGVtLnNob3dubGFiZWx9IC8+XHJcbiAgICAgICAgICAgICAgICAgICAgPGlucHV0XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT1cImZpbHRlci1pbnB1dFwiXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHR5cGU9XCJjaGVja2JveFwiXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHZhbHVlPXtvbmVJdGVtLmxhYmVsfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICBvbkNoYW5nZT17ZXZlbnQgPT4gdGhpcy5oYW5kbGVFdmVudChldmVudCl9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGNoZWNrZWQ9e29uZUl0ZW0ubmFtZX1cclxuICAgICAgICAgICAgICAgICAgICAgICAgbmFtZT17b25lSXRlbS5sYWJlbH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgZGF0YS1maWx0ZXI9XCJDYXRlZ29yaWVcIiAvPlxyXG4gICAgICAgICAgICAgICAgICAgIDxwPntvbmVJdGVtLnNob3dubGFiZWx9PC9wPlxyXG4gICAgICAgICAgICAgICAgICAgIDxpbWcgY2xhc3NOYW1lPVwiZmlsdGVyLWNsb3NlLWxvZ29cIiBzcmM9XCIuL3N0YXRpYy9pbWFnZXMvY2xvc2UtbG9nby5zdmdcIiBhbHQ9XCJjbG9zZVwiIC8+XHJcbiAgICAgICAgICAgICAgICA8L2xhYmVsPlxyXG4gICAgICAgICAgICApXHJcbiAgICAgICAgfSk7XHJcblxyXG4gICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxyXG4gICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxyXG4gICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxyXG4gICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxyXG5cclxuICAgICAgICBjb25zdCBTdHlsZXMgPSBbXHJcbiAgICAgICAgICAgIHsgbmFtZTogQ2xhc3NpcXVlLCBsYWJlbDogXCJDbGFzc2lxdWVcIiwgc2hvd25sYWJlbDogXCJDbGFzc2lxdWVcIiB9LFxyXG4gICAgICAgICAgICB7IG5hbWU6IEdsYW1vdXIsIGxhYmVsOiBcIkdsYW1vdXJcIiwgc2hvd25sYWJlbDogXCJHbGFtb3VyXCIgfSxcclxuICAgICAgICAgICAgeyBuYW1lOiBMdWRpcXVlLCBsYWJlbDogXCJMdWRpcXVlXCIsIHNob3dubGFiZWw6IFwiTHVkaXF1ZVwiIH0sXHJcbiAgICAgICAgICAgIHsgbmFtZTogTWluaW1hbGlzdGUsIGxhYmVsOiBcIk1pbmltYWxpc3RlXCIsIHNob3dubGFiZWw6IFwiTWluaW1hbGlzdGVcIiB9LFxyXG4gICAgICAgICAgICB7IG5hbWU6IE1vZGUsIGxhYmVsOiBcIk1vZGVcIiwgc2hvd25sYWJlbDogXCJNb2RlXCIgfSxcclxuICAgICAgICAgICAgeyBuYW1lOiBSZXRybywgbGFiZWw6IFwiUmV0cm9cIiwgc2hvd25sYWJlbDogXCJSZXRyb1wiIH0sXHJcbiAgICAgICAgICAgIHsgbmFtZTogU3BvcnQsIGxhYmVsOiBcIlNwb3J0XCIsIHNob3dubGFiZWw6IFwiU3BvcnRcIiB9LFxyXG4gICAgICAgIF07XHJcbiAgICAgICAgY29uc3QgU3R5bGVzSXRlbXMgPSBTdHlsZXMubWFwKChvbmVJdGVtKSA9PiB7XHJcbiAgICAgICAgICAgIHJldHVybiAoXHJcbiAgICAgICAgICAgICAgICA8bGFiZWwga2V5PXtvbmVJdGVtLmxhYmVsfSBjbGFzc05hbWU9e2Bkcm9wZG93bi1pdGVtICR7dGhpcy5maWx0ZXJDbGFzcyhvbmVJdGVtLm5hbWUpfWB9PlxyXG4gICAgICAgICAgICAgICAgICAgIDxpbWcgY2xhc3NOYW1lPVwiZHJvcC1kb3duLWl0ZW0taW1nXCJcclxuICAgICAgICAgICAgICAgICAgICAgICAgc3JjPXtgLi9zdGF0aWMvaW1hZ2VzL0Fzc2V0c0ZpbHRyZS9TdHlsZS8ke29uZUl0ZW0ubGFiZWx9LnN2Z2B9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGFsdD17b25lSXRlbS5zaG93bmxhYmVsfSAvPlxyXG4gICAgICAgICAgICAgICAgICAgIDxpbnB1dFxyXG4gICAgICAgICAgICAgICAgICAgICAgICBjbGFzc05hbWU9XCJmaWx0ZXItaW5wdXRcIlxyXG4gICAgICAgICAgICAgICAgICAgICAgICB0eXBlPVwiY2hlY2tib3hcIlxyXG4gICAgICAgICAgICAgICAgICAgICAgICB2YWx1ZT17b25lSXRlbS5zaG93bmxhYmVsfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICBvbkNoYW5nZT17ZXZlbnQgPT4gdGhpcy5oYW5kbGVFdmVudChldmVudCl9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGNoZWNrZWQ9e29uZUl0ZW0ubmFtZX1cclxuICAgICAgICAgICAgICAgICAgICAgICAgbmFtZT17b25lSXRlbS5sYWJlbH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgZGF0YS1maWx0ZXI9XCJTdHlsZVwiIC8+XHJcbiAgICAgICAgICAgICAgICAgICAgPHA+e29uZUl0ZW0uc2hvd25sYWJlbH08L3A+XHJcbiAgICAgICAgICAgICAgICA8L2xhYmVsPlxyXG4gICAgICAgICAgICApXHJcbiAgICAgICAgfSk7XHJcbiAgICAgICAgY29uc3QgU3R5bGVzSXRlbXNCb3R0b20gPSBTdHlsZXMubWFwKChvbmVJdGVtKSA9PiB7XHJcbiAgICAgICAgICAgIHJldHVybiAoXHJcbiAgICAgICAgICAgICAgICA8bGFiZWwga2V5PXtvbmVJdGVtLmxhYmVsfSBzdHlsZT17eyBkaXNwbGF5OiBvbmVJdGVtLm5hbWUgPyBcImZsZXhcIiA6IFwibm9uZVwiIH19XHJcbiAgICAgICAgICAgICAgICAgICAgY2xhc3NOYW1lPXtgZHJvcGRvd24taXRlbS1ib3R0b20gJHt0aGlzLmZpbHRlckNsYXNzKG9uZUl0ZW0ubmFtZSl9YH0+XHJcbiAgICAgICAgICAgICAgICAgICAgPGltZyBjbGFzc05hbWU9XCJkcm9wLWRvd24taXRlbS1pbWdcIlxyXG4gICAgICAgICAgICAgICAgICAgICAgICBzcmM9e2AuL3N0YXRpYy9pbWFnZXMvQXNzZXRzRmlsdHJlL1N0eWxlLyR7b25lSXRlbS5sYWJlbH0uc3ZnYH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgYWx0PXtvbmVJdGVtLnNob3dubGFiZWx9IC8+XHJcbiAgICAgICAgICAgICAgICAgICAgPGlucHV0XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT1cImZpbHRlci1pbnB1dFwiXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHR5cGU9XCJjaGVja2JveFwiXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHZhbHVlPXtvbmVJdGVtLnNob3dubGFiZWx9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXtldmVudCA9PiB0aGlzLmhhbmRsZUV2ZW50KGV2ZW50KX1cclxuICAgICAgICAgICAgICAgICAgICAgICAgY2hlY2tlZD17b25lSXRlbS5uYW1lfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICBuYW1lPXtvbmVJdGVtLmxhYmVsfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICBkYXRhLWZpbHRlcj1cIlN0eWxlXCIgLz5cclxuICAgICAgICAgICAgICAgICAgICA8cD57b25lSXRlbS5zaG93bmxhYmVsfTwvcD5cclxuICAgICAgICAgICAgICAgICAgICA8aW1nIGNsYXNzTmFtZT1cImZpbHRlci1jbG9zZS1sb2dvXCIgc3JjPVwiLi9zdGF0aWMvaW1hZ2VzL2Nsb3NlLWxvZ28uc3ZnXCIgYWx0PVwiY2xvc2VcIiAvPlxyXG4gICAgICAgICAgICAgICAgPC9sYWJlbD5cclxuICAgICAgICAgICAgKVxyXG4gICAgICAgIH0pO1xyXG5cclxuXHJcblxyXG4gICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxyXG4gICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxyXG4gICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxyXG4gICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxyXG5cclxuICAgICAgICBjb25zdCBNYXJxdWVzID0gW1xyXG4gICAgICAgICAgICB7IG5hbWU6IEFubmVFdFZhbGVudGluLCBsYWJlbDogXCJBbm5lRXRWYWxlbnRpblwiLCBzaG93bmxhYmVsOiBcIkFubmUgJiBWYWxlbnRpblwiIH0sXHJcbiAgICAgICAgICAgIHsgbmFtZTogVGhlbywgbGFiZWw6IFwiVGhlb1wiLCBzaG93bmxhYmVsOiBcIlRoZW9cIiB9LFxyXG4gICAgICAgICAgICB7IG5hbWU6IE15a2l0YSwgbGFiZWw6IFwiTXlraXRhXCIsIHNob3dubGFiZWw6IFwiTXlraXRhXCIgfSxcclxuICAgICAgICAgICAgeyBuYW1lOiBPbGl2ZXJQZW9wbGVzLCBsYWJlbDogXCJPbGl2ZXJQZW9wbGVzXCIsIHNob3dubGFiZWw6IFwiT2xpdmVyIFBlb3BsZXNcIiB9LFxyXG4gICAgICAgICAgICB7IG5hbWU6IEN1dGxlckdyb3NzLCBsYWJlbDogXCJDdXRsZXJHcm9zc1wiLCBzaG93bmxhYmVsOiBcIkN1dGxlciBBbmQgR3Jvc3NcIiB9LFxyXG4gICAgICAgICAgICB7IG5hbWU6IENhcm9saW5lQWJyYW0sIGxhYmVsOiBcIkNhcm9saW5lQWJyYW1cIiwgc2hvd25sYWJlbDogXCJDYXJvbGluZSBBYnJhbVwiIH0sXHJcbiAgICAgICAgXTtcclxuXHJcbiAgICAgICAgY29uc3QgTWFycXVlc0l0ZW1zID0gTWFycXVlcy5tYXAoKG9uZUl0ZW0pID0+IHtcclxuICAgICAgICAgICAgcmV0dXJuIChcclxuICAgICAgICAgICAgICAgIDxsYWJlbCBrZXk9e29uZUl0ZW0ubGFiZWx9IGNsYXNzTmFtZT17YGRyb3Bkb3duLWl0ZW0gJHt0aGlzLmZpbHRlckNsYXNzKG9uZUl0ZW0ubmFtZSl9YH0+XHJcbiAgICAgICAgICAgICAgICAgICAgPGltZyBjbGFzc05hbWU9XCJkcm9wLWRvd24taXRlbS1pbWdcIlxyXG4gICAgICAgICAgICAgICAgICAgICAgICBzcmM9e2AuL3N0YXRpYy9pbWFnZXMvQXNzZXRzRmlsdHJlL01hcnF1ZS8ke29uZUl0ZW0ubGFiZWx9LnBuZ2B9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGFsdD17b25lSXRlbS5zaG93bmxhYmVsfSAvPlxyXG4gICAgICAgICAgICAgICAgICAgIDxpbnB1dFxyXG4gICAgICAgICAgICAgICAgICAgICAgICBjbGFzc05hbWU9XCJmaWx0ZXItaW5wdXRcIlxyXG4gICAgICAgICAgICAgICAgICAgICAgICB0eXBlPVwiY2hlY2tib3hcIlxyXG4gICAgICAgICAgICAgICAgICAgICAgICB2YWx1ZT17b25lSXRlbS5zaG93bmxhYmVsfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICBvbkNoYW5nZT17ZXZlbnQgPT4gdGhpcy5oYW5kbGVFdmVudChldmVudCl9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGNoZWNrZWQ9e29uZUl0ZW0ubmFtZX1cclxuICAgICAgICAgICAgICAgICAgICAgICAgbmFtZT17b25lSXRlbS5sYWJlbH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgZGF0YS1maWx0ZXI9XCJNYXJxdWVcIiAvPlxyXG4gICAgICAgICAgICAgICAgICAgIHsvKiA8cD57b25lSXRlbS5zaG93bmxhYmVsfTwvcD4gKi99XHJcbiAgICAgICAgICAgICAgICA8L2xhYmVsPlxyXG4gICAgICAgICAgICApXHJcbiAgICAgICAgfSk7XHJcbiAgICAgICAgY29uc3QgTWFycXVlc0l0ZW1zQm90dG9tID0gTWFycXVlcy5tYXAoKG9uZUl0ZW0pID0+IHtcclxuICAgICAgICAgICAgcmV0dXJuIChcclxuICAgICAgICAgICAgICAgIDxsYWJlbCBrZXk9e29uZUl0ZW0ubGFiZWx9IHN0eWxlPXt7IGRpc3BsYXk6IG9uZUl0ZW0ubmFtZSA/IFwiZmxleFwiIDogXCJub25lXCIgfX1cclxuICAgICAgICAgICAgICAgICAgICBjbGFzc05hbWU9e2Bkcm9wZG93bi1pdGVtLWJvdHRvbSAke3RoaXMuZmlsdGVyQ2xhc3Mob25lSXRlbS5uYW1lKX1gfT5cclxuICAgICAgICAgICAgICAgICAgICA8aW1nIGNsYXNzTmFtZT1cImRyb3AtZG93bi1pdGVtLWltZyBkcm9wLWRvd24taXRlbS1pbWctbWFycXVlc1wiXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHNyYz17YC4vc3RhdGljL2ltYWdlcy9Bc3NldHNGaWx0cmUvTWFycXVlLyR7b25lSXRlbS5sYWJlbH0ucG5nYH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgYWx0PXtvbmVJdGVtLnNob3dubGFiZWx9IC8+XHJcbiAgICAgICAgICAgICAgICAgICAgPGlucHV0XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT1cImZpbHRlci1pbnB1dFwiXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHR5cGU9XCJjaGVja2JveFwiXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHZhbHVlPXtvbmVJdGVtLnNob3dubGFiZWx9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXtldmVudCA9PiB0aGlzLmhhbmRsZUV2ZW50KGV2ZW50KX1cclxuICAgICAgICAgICAgICAgICAgICAgICAgY2hlY2tlZD17b25lSXRlbS5uYW1lfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICBuYW1lPXtvbmVJdGVtLmxhYmVsfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICBkYXRhLWZpbHRlcj1cIk1hcnF1ZVwiIC8+XHJcbiAgICAgICAgICAgICAgICAgICAgey8qIDxwPntvbmVJdGVtLnNob3dubGFiZWx9PC9wPiAqL31cclxuICAgICAgICAgICAgICAgICAgICA8aW1nIGNsYXNzTmFtZT1cImZpbHRlci1jbG9zZS1sb2dvXCIgc3JjPVwiLi9zdGF0aWMvaW1hZ2VzL2Nsb3NlLWxvZ28uc3ZnXCIgYWx0PVwiY2xvc2VcIiAvPlxyXG4gICAgICAgICAgICAgICAgPC9sYWJlbD5cclxuICAgICAgICAgICAgKVxyXG4gICAgICAgIH0pO1xyXG5cclxuICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cclxuICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cclxuICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cclxuICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cclxuXHJcbiAgICAgICAgY29uc3QgRm9ybWUgPSBbXHJcbiAgICAgICAgICAgIHsgbmFtZTogQ2FycmVlLCBsYWJlbDogXCJDYXJyZWVcIiwgc2hvd25sYWJlbDogXCJDYXJyw6llXCIgfSxcclxuICAgICAgICAgICAgeyBuYW1lOiBIZXhhZ29uYWxlLCBsYWJlbDogXCJIZXhhZ29uYWxlXCIsIHNob3dubGFiZWw6IFwiSGV4YWdvbmFsZVwiIH0sXHJcbiAgICAgICAgICAgIHsgbmFtZTogT3ZhbGUsIGxhYmVsOiBcIk92YWxlXCIsIHNob3dubGFiZWw6IFwiT3ZhbGVcIiB9LFxyXG4gICAgICAgICAgICB7IG5hbWU6IFBhbnRvcywgbGFiZWw6IFwiUGFudG9zXCIsIHNob3dubGFiZWw6IFwiUGFudG9zXCIgfSxcclxuICAgICAgICAgICAgeyBuYW1lOiBQYXBpbGxvbiwgbGFiZWw6IFwiUGFwaWxsb25cIiwgc2hvd25sYWJlbDogXCJQYXBpbGxvblwiIH0sXHJcbiAgICAgICAgICAgIHsgbmFtZTogUGlsb3RlLCBsYWJlbDogXCJQaWxvdGVcIiwgc2hvd25sYWJlbDogXCJQaWxvdGVcIiB9LFxyXG4gICAgICAgICAgICB7IG5hbWU6IFJlY3RhbmdsZSwgbGFiZWw6IFwiUmVjdGFuZ2xlXCIsIHNob3dubGFiZWw6IFwiUmVjdGFuZ2xlXCIgfSxcclxuICAgICAgICAgICAgeyBuYW1lOiBSb25kZSwgbGFiZWw6IFwiUm9uZGVcIiwgc2hvd25sYWJlbDogXCJSb25kZVwiIH0sXHJcbiAgICAgICAgXTtcclxuICAgICAgICBjb25zdCBGb3JtZUl0ZW1zID0gRm9ybWUubWFwKChvbmVJdGVtKSA9PiB7XHJcbiAgICAgICAgICAgIHJldHVybiAoXHJcbiAgICAgICAgICAgICAgICA8bGFiZWwga2V5PXtvbmVJdGVtLmxhYmVsfSBjbGFzc05hbWU9e2Bkcm9wZG93bi1pdGVtICR7dGhpcy5maWx0ZXJDbGFzcyhvbmVJdGVtLm5hbWUpfWB9PlxyXG4gICAgICAgICAgICAgICAgICAgIDxpbWcgY2xhc3NOYW1lPVwiZHJvcC1kb3duLWl0ZW0taW1nXCJcclxuICAgICAgICAgICAgICAgICAgICAgICAgc3JjPXtgLi9zdGF0aWMvaW1hZ2VzL0Fzc2V0c0ZpbHRyZS9Gb3JtZS8ke29uZUl0ZW0ubGFiZWx9LnN2Z2B9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGFsdD17b25lSXRlbS5zaG93bmxhYmVsfSAvPlxyXG4gICAgICAgICAgICAgICAgICAgIDxpbnB1dFxyXG4gICAgICAgICAgICAgICAgICAgICAgICBjbGFzc05hbWU9XCJmaWx0ZXItaW5wdXRcIlxyXG4gICAgICAgICAgICAgICAgICAgICAgICB0eXBlPVwiY2hlY2tib3hcIlxyXG4gICAgICAgICAgICAgICAgICAgICAgICB2YWx1ZT17b25lSXRlbS5zaG93bmxhYmVsfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICBvbkNoYW5nZT17ZXZlbnQgPT4gdGhpcy5oYW5kbGVFdmVudChldmVudCl9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGNoZWNrZWQ9e29uZUl0ZW0ubmFtZX1cclxuICAgICAgICAgICAgICAgICAgICAgICAgbmFtZT17b25lSXRlbS5sYWJlbH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgZGF0YS1maWx0ZXI9XCJGb3JtZVwiIC8+XHJcbiAgICAgICAgICAgICAgICAgICAgPHA+e29uZUl0ZW0uc2hvd25sYWJlbH08L3A+XHJcbiAgICAgICAgICAgICAgICA8L2xhYmVsPlxyXG4gICAgICAgICAgICApXHJcbiAgICAgICAgfSk7XHJcbiAgICAgICAgY29uc3QgRm9ybWVJdGVtc0JvdHRvbSA9IEZvcm1lLm1hcCgob25lSXRlbSkgPT4ge1xyXG4gICAgICAgICAgICByZXR1cm4gKFxyXG4gICAgICAgICAgICAgICAgPGxhYmVsIGtleT17b25lSXRlbS5sYWJlbH0gc3R5bGU9e3sgZGlzcGxheTogb25lSXRlbS5uYW1lID8gXCJmbGV4XCIgOiBcIm5vbmVcIiB9fVxyXG4gICAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT17YGRyb3Bkb3duLWl0ZW0tYm90dG9tICR7dGhpcy5maWx0ZXJDbGFzcyhvbmVJdGVtLm5hbWUpfWB9PlxyXG4gICAgICAgICAgICAgICAgICAgIDxpbWcgY2xhc3NOYW1lPVwiZHJvcC1kb3duLWl0ZW0taW1nXCJcclxuICAgICAgICAgICAgICAgICAgICAgICAgc3JjPXtgLi9zdGF0aWMvaW1hZ2VzL0Fzc2V0c0ZpbHRyZS9Gb3JtZS8ke29uZUl0ZW0ubGFiZWx9LnN2Z2B9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGFsdD17b25lSXRlbS5zaG93bmxhYmVsfSAvPlxyXG4gICAgICAgICAgICAgICAgICAgIDxpbnB1dFxyXG4gICAgICAgICAgICAgICAgICAgICAgICBjbGFzc05hbWU9XCJmaWx0ZXItaW5wdXRcIlxyXG4gICAgICAgICAgICAgICAgICAgICAgICB0eXBlPVwiY2hlY2tib3hcIlxyXG4gICAgICAgICAgICAgICAgICAgICAgICB2YWx1ZT17b25lSXRlbS5zaG93bmxhYmVsfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICBvbkNoYW5nZT17ZXZlbnQgPT4gdGhpcy5oYW5kbGVFdmVudChldmVudCl9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGNoZWNrZWQ9e29uZUl0ZW0ubmFtZX1cclxuICAgICAgICAgICAgICAgICAgICAgICAgbmFtZT17b25lSXRlbS5sYWJlbH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgZGF0YS1maWx0ZXI9XCJGb3JtZVwiIC8+XHJcbiAgICAgICAgICAgICAgICAgICAgPHA+e29uZUl0ZW0uc2hvd25sYWJlbH08L3A+XHJcbiAgICAgICAgICAgICAgICAgICAgPGltZyBjbGFzc05hbWU9XCJmaWx0ZXItY2xvc2UtbG9nb1wiIHNyYz1cIi4vc3RhdGljL2ltYWdlcy9jbG9zZS1sb2dvLnN2Z1wiIGFsdD1cImNsb3NlXCIgLz5cclxuICAgICAgICAgICAgICAgIDwvbGFiZWw+XHJcbiAgICAgICAgICAgIClcclxuICAgICAgICB9KTtcclxuXHJcbiAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXHJcbiAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXHJcbiAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXHJcbiAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXHJcblxyXG4gICAgICAgIGNvbnN0IENvbG9ycyA9IFtcclxuICAgICAgICAgICAgeyBuYW1lOiBCbGV1LCBsYWJlbDogXCJCbGV1XCIsIHNob3dubGFiZWw6IFwiQmxldVwiIH0sXHJcbiAgICAgICAgICAgIHsgbmFtZTogVmVydCwgbGFiZWw6IFwiVmVydFwiLCBzaG93bmxhYmVsOiBcIlZlcnRcIiB9LFxyXG4gICAgICAgICAgICB7IG5hbWU6IEphdW5lLCBsYWJlbDogXCJKYXVuZVwiLCBzaG93bmxhYmVsOiBcIkphdW5lXCIgfSxcclxuICAgICAgICAgICAgeyBuYW1lOiBOb2lyLCBsYWJlbDogXCJOb2lyXCIsIHNob3dubGFiZWw6IFwiTm9pclwiIH0sXHJcbiAgICAgICAgICAgIHsgbmFtZTogT3JhbmdlLCBsYWJlbDogXCJPcmFuZ2VcIiwgc2hvd25sYWJlbDogXCJPcmFuZ2VcIiB9LFxyXG4gICAgICAgICAgICB7IG5hbWU6IEFyZ2VudGVlLCBsYWJlbDogXCJBcmdlbnRlZVwiLCBzaG93bmxhYmVsOiBcIkFyZ2VudMOpZVwiIH0sXHJcbiAgICAgICAgICAgIHsgbmFtZTogRWNhaWxsZUZvbmNlZSwgbGFiZWw6IFwiRWNhaWxsZUZvbmNlZVwiLCBzaG93bmxhYmVsOiBcIkVjYWlsbGUgZm9uY8OpZVwiIH0sXHJcbiAgICAgICAgICAgIHsgbmFtZTogQ3JlbWUsIGxhYmVsOiBcIkNyZW1lXCIsIHNob3dubGFiZWw6IFwiQ3LDqG1lXCIgfSxcclxuICAgICAgICAgICAgeyBuYW1lOiBUcmFuc3BhcmVudCwgbGFiZWw6IFwiVHJhbnNwYXJlbnRcIiwgc2hvd25sYWJlbDogXCJUcmFuc3BhcmVudFwiIH0sXHJcbiAgICAgICAgICAgIHsgbmFtZTogTWFycm9uLCBsYWJlbDogXCJNYXJyb25cIiwgc2hvd25sYWJlbDogXCJNYXJyb25cIiB9LFxyXG4gICAgICAgICAgICB7IG5hbWU6IFJvc2UsIGxhYmVsOiBcIlJvc2VcIiwgc2hvd25sYWJlbDogXCJSb3NlXCIgfSxcclxuICAgICAgICAgICAgeyBuYW1lOiBSb3VnZSwgbGFiZWw6IFwiUm91Z2VcIiwgc2hvd25sYWJlbDogXCJSb3VnZVwiIH0sXHJcbiAgICAgICAgICAgIHsgbmFtZTogRG9yZWUsIGxhYmVsOiBcIkRvcmVlXCIsIHNob3dubGFiZWw6IFwiRG9yw6llXCIgfSxcclxuICAgICAgICAgICAgeyBuYW1lOiBFY2FpbGxlQ2xhaXJlLCBsYWJlbDogXCJFY2FpbGxlQ2xhaXJlXCIsIHNob3dubGFiZWw6IFwiRWNhaWxsZSBjbGFpcmVcIiB9LFxyXG4gICAgICAgICAgICB7IG5hbWU6IENocm9tZSwgbGFiZWw6IFwiQ2hyb21lXCIsIHNob3dubGFiZWw6IFwiQ2hyb21lXCIgfSxcclxuICAgICAgICAgICAgeyBuYW1lOiBDdWl2cmUsIGxhYmVsOiBcIkN1aXZyZVwiLCBzaG93bmxhYmVsOiBcIkN1aXZyZVwiIH0sXHJcbiAgICAgICAgICAgIHsgbmFtZTogR3VuLCBsYWJlbDogXCJHdW5cIiwgc2hvd25sYWJlbDogXCJHdW5cIiB9LFxyXG4gICAgICAgICAgICB7IG5hbWU6IE1hdGUsIGxhYmVsOiBcIk1hdGVcIiwgc2hvd25sYWJlbDogXCJNYXRlXCIgfSxcclxuICAgICAgICAgICAgeyBuYW1lOiBNaWVsLCBsYWJlbDogXCJNaWVsXCIsIHNob3dubGFiZWw6IFwiTWllbFwiIH0sXHJcbiAgICAgICAgICAgIHsgbmFtZTogTnVkZSwgbGFiZWw6IFwiTnVkZVwiLCBzaG93bmxhYmVsOiBcIk51ZGVcIiB9LFxyXG4gICAgICAgIF07XHJcblxyXG4gICAgICAgIGNvbnN0IENvbG9yc0l0ZW1zID0gQ29sb3JzLm1hcCgob25lSXRlbSkgPT4ge1xyXG4gICAgICAgICAgICByZXR1cm4gKFxyXG4gICAgICAgICAgICAgICAgPGxhYmVsIGtleT17b25lSXRlbS5sYWJlbH0gY2xhc3NOYW1lPXtgZHJvcGRvd24taXRlbSAke3RoaXMuZmlsdGVyQ2xhc3Mob25lSXRlbS5uYW1lKX1gfT5cclxuICAgICAgICAgICAgICAgICAgICA8aW1nIGNsYXNzTmFtZT1cImRyb3AtZG93bi1pdGVtLWltZyBjb2xvci1maWx0ZXItaW1hZ2VcIlxyXG4gICAgICAgICAgICAgICAgICAgICAgICBzcmM9e2AuL3N0YXRpYy9pbWFnZXMvQXNzZXRzRmlsdHJlL0NvdWxldXIvJHtvbmVJdGVtLnNob3dubGFiZWx9LnN2Z2B9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGFsdD17b25lSXRlbS5zaG93bmxhYmVsfSAvPlxyXG4gICAgICAgICAgICAgICAgICAgIDxpbnB1dFxyXG4gICAgICAgICAgICAgICAgICAgICAgICBjbGFzc05hbWU9XCJmaWx0ZXItaW5wdXRcIlxyXG4gICAgICAgICAgICAgICAgICAgICAgICB0eXBlPVwiY2hlY2tib3hcIlxyXG4gICAgICAgICAgICAgICAgICAgICAgICB2YWx1ZT17b25lSXRlbS5zaG93bmxhYmVsfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICBvbkNoYW5nZT17ZXZlbnQgPT4gdGhpcy5oYW5kbGVFdmVudChldmVudCl9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGNoZWNrZWQ9e29uZUl0ZW0ubmFtZX1cclxuICAgICAgICAgICAgICAgICAgICAgICAgbmFtZT17b25lSXRlbS5sYWJlbH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgZGF0YS1maWx0ZXI9XCJDb3VsZXVyXCIgLz5cclxuICAgICAgICAgICAgICAgICAgICA8cD57b25lSXRlbS5zaG93bmxhYmVsfTwvcD5cclxuICAgICAgICAgICAgICAgIDwvbGFiZWw+XHJcbiAgICAgICAgICAgIClcclxuICAgICAgICB9KTtcclxuICAgICAgICBjb25zdCBDb2xvcnNJdGVtc0JvdHRvbSA9IENvbG9ycy5tYXAoKG9uZUl0ZW0pID0+IHtcclxuICAgICAgICAgICAgcmV0dXJuIChcclxuICAgICAgICAgICAgICAgIDxsYWJlbCBrZXk9e29uZUl0ZW0ubGFiZWx9IHN0eWxlPXt7IGRpc3BsYXk6IG9uZUl0ZW0ubmFtZSA/IFwiZmxleFwiIDogXCJub25lXCIgfX1cclxuICAgICAgICAgICAgICAgICAgICBjbGFzc05hbWU9e2Bkcm9wZG93bi1pdGVtLWJvdHRvbSAke3RoaXMuZmlsdGVyQ2xhc3Mob25lSXRlbS5uYW1lKX1gfT5cclxuICAgICAgICAgICAgICAgICAgICA8aW1nIGNsYXNzTmFtZT1cImRyb3AtZG93bi1pdGVtLWltZ1wiXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHNyYz17YC4vc3RhdGljL2ltYWdlcy9Bc3NldHNGaWx0cmUvQ291bGV1ci8ke29uZUl0ZW0uc2hvd25sYWJlbH0uc3ZnYH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgYWx0PXtvbmVJdGVtLnNob3dubGFiZWx9IC8+XHJcbiAgICAgICAgICAgICAgICAgICAgPGlucHV0XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT1cImZpbHRlci1pbnB1dFwiXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHR5cGU9XCJjaGVja2JveFwiXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHZhbHVlPXtvbmVJdGVtLnNob3dubGFiZWx9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXtldmVudCA9PiB0aGlzLmhhbmRsZUV2ZW50KGV2ZW50KX1cclxuICAgICAgICAgICAgICAgICAgICAgICAgY2hlY2tlZD17b25lSXRlbS5uYW1lfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICBuYW1lPXtvbmVJdGVtLmxhYmVsfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICBkYXRhLWZpbHRlcj1cIkNvdWxldXJcIiAvPlxyXG4gICAgICAgICAgICAgICAgICAgIDxwPntvbmVJdGVtLnNob3dubGFiZWx9PC9wPlxyXG4gICAgICAgICAgICAgICAgICAgIDxpbWcgY2xhc3NOYW1lPVwiZmlsdGVyLWNsb3NlLWxvZ29cIiBzcmM9XCIuL3N0YXRpYy9pbWFnZXMvY2xvc2UtbG9nby5zdmdcIiBhbHQ9XCJjbG9zZVwiIC8+XHJcbiAgICAgICAgICAgICAgICA8L2xhYmVsPlxyXG4gICAgICAgICAgICApXHJcbiAgICAgICAgfSk7XHJcblxyXG4gICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxyXG4gICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxyXG4gICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxyXG4gICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxyXG5cclxuXHJcbiAgICAgICAgY29uc3QgTWF0ZXJpYWxzID0gW1xyXG4gICAgICAgICAgICB7IG5hbWU6IEFjZXRhdGUsIGxhYmVsOiBcIkFjZXRhdGVcIiwgc2hvd25sYWJlbDogXCJBY8OpdGF0ZVwiIH0sXHJcbiAgICAgICAgICAgIHsgbmFtZTogQm9pcywgbGFiZWw6IFwiQm9pc1wiLCBzaG93bmxhYmVsOiBcIkJvaXNcIiB9LFxyXG4gICAgICAgICAgICB7IG5hbWU6IENvbWJpbmUsIGxhYmVsOiBcIkNvbWJpbmVcIiwgc2hvd25sYWJlbDogXCJDb21iaW7DqVwiIH0sXHJcbiAgICAgICAgICAgIHsgbmFtZTogTWV0YWwsIGxhYmVsOiBcIk1ldGFsXCIsIHNob3dubGFiZWw6IFwiTcOpdGFsXCIgfSxcclxuICAgICAgICAgICAgeyBuYW1lOiBUaXRhbmUsIGxhYmVsOiBcIlRpdGFuZVwiLCBzaG93bmxhYmVsOiBcIlRpdGFuZVwiIH0sXHJcbiAgICAgICAgXTtcclxuICAgICAgICBjb25zdCBNYXRlcmlhbEl0ZW1zID0gTWF0ZXJpYWxzLm1hcCgob25lSXRlbSkgPT4ge1xyXG4gICAgICAgICAgICByZXR1cm4gKFxyXG4gICAgICAgICAgICAgICAgPGxhYmVsIGtleT17b25lSXRlbS5sYWJlbH0gY2xhc3NOYW1lPXtgZHJvcGRvd24taXRlbSAke3RoaXMuZmlsdGVyQ2xhc3Mob25lSXRlbS5uYW1lKX1gfT5cclxuICAgICAgICAgICAgICAgICAgICA8aW1nIGNsYXNzTmFtZT1cImRyb3AtZG93bi1pdGVtLWltZ1wiXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHNyYz17YC4vc3RhdGljL2ltYWdlcy9Bc3NldHNGaWx0cmUvTWF0ZXJpYXUvJHtvbmVJdGVtLmxhYmVsfS5zdmdgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICBhbHQ9e29uZUl0ZW0uc2hvd25sYWJlbH0gLz5cclxuICAgICAgICAgICAgICAgICAgICA8aW5wdXRcclxuICAgICAgICAgICAgICAgICAgICAgICAgY2xhc3NOYW1lPVwiZmlsdGVyLWlucHV0XCJcclxuICAgICAgICAgICAgICAgICAgICAgICAgdHlwZT1cImNoZWNrYm94XCJcclxuICAgICAgICAgICAgICAgICAgICAgICAgdmFsdWU9e29uZUl0ZW0uc2hvd25sYWJlbH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9e2V2ZW50ID0+IHRoaXMuaGFuZGxlRXZlbnQoZXZlbnQpfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICBjaGVja2VkPXtvbmVJdGVtLm5hbWV9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIG5hbWU9e29uZUl0ZW0ubGFiZWx9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGRhdGEtZmlsdGVyPVwiTWF0ZXJpYXVcIiAvPlxyXG4gICAgICAgICAgICAgICAgICAgIDxwPntvbmVJdGVtLnNob3dubGFiZWx9PC9wPlxyXG4gICAgICAgICAgICAgICAgPC9sYWJlbD5cclxuICAgICAgICAgICAgKVxyXG4gICAgICAgIH0pO1xyXG4gICAgICAgIGNvbnN0IE1hdGVyaWFsSXRlbXNCb3R0b20gPSBNYXRlcmlhbHMubWFwKChvbmVJdGVtKSA9PiB7XHJcbiAgICAgICAgICAgIHJldHVybiAoXHJcbiAgICAgICAgICAgICAgICA8bGFiZWwga2V5PXtvbmVJdGVtLmxhYmVsfSBzdHlsZT17eyBkaXNwbGF5OiBvbmVJdGVtLm5hbWUgPyBcImZsZXhcIiA6IFwibm9uZVwiIH19XHJcbiAgICAgICAgICAgICAgICAgICAgY2xhc3NOYW1lPXtgZHJvcGRvd24taXRlbS1ib3R0b20gJHt0aGlzLmZpbHRlckNsYXNzKG9uZUl0ZW0ubmFtZSl9YH0+XHJcbiAgICAgICAgICAgICAgICAgICAgPGltZyBjbGFzc05hbWU9XCJkcm9wLWRvd24taXRlbS1pbWdcIlxyXG4gICAgICAgICAgICAgICAgICAgICAgICBzcmM9e2AuL3N0YXRpYy9pbWFnZXMvQXNzZXRzRmlsdHJlL01hdGVyaWF1LyR7b25lSXRlbS5sYWJlbH0uc3ZnYH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgYWx0PXtvbmVJdGVtLnNob3dubGFiZWx9IC8+XHJcbiAgICAgICAgICAgICAgICAgICAgPGlucHV0XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT1cImZpbHRlci1pbnB1dFwiXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHR5cGU9XCJjaGVja2JveFwiXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHZhbHVlPXtvbmVJdGVtLnNob3dubGFiZWx9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXtldmVudCA9PiB0aGlzLmhhbmRsZUV2ZW50KGV2ZW50KX1cclxuICAgICAgICAgICAgICAgICAgICAgICAgY2hlY2tlZD17b25lSXRlbS5uYW1lfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICBuYW1lPXtvbmVJdGVtLmxhYmVsfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICBkYXRhLWZpbHRlcj1cIk1hdGVyaWF1XCIgLz5cclxuICAgICAgICAgICAgICAgICAgICA8cD57b25lSXRlbS5zaG93bmxhYmVsfTwvcD5cclxuICAgICAgICAgICAgICAgICAgICA8aW1nIGNsYXNzTmFtZT1cImZpbHRlci1jbG9zZS1sb2dvXCIgc3JjPVwiLi9zdGF0aWMvaW1hZ2VzL2Nsb3NlLWxvZ28uc3ZnXCIgYWx0PVwiY2xvc2VcIiAvPlxyXG4gICAgICAgICAgICAgICAgPC9sYWJlbD5cclxuICAgICAgICAgICAgKVxyXG4gICAgICAgIH0pO1xyXG5cclxuXHJcbiAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXHJcbiAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXHJcbiAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXHJcbiAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXHJcblxyXG4gICAgICAgIGNvbnN0IFRhaWxsZXMgPSBbXHJcbiAgICAgICAgICAgIHsgbmFtZTogWHNtYWxsLCBsYWJlbDogXCJYc21hbGxcIiwgc2hvd25sYWJlbDogXCJYc21hbGxcIiB9LFxyXG4gICAgICAgICAgICB7IG5hbWU6IFNtYWxsLCBsYWJlbDogXCJTbWFsbFwiLCBzaG93bmxhYmVsOiBcIlNtYWxsXCIgfSxcclxuICAgICAgICAgICAgeyBuYW1lOiBNZWRpdW0sIGxhYmVsOiBcIk1lZGl1bVwiLCBzaG93bmxhYmVsOiBcIk1lZGl1bVwiIH0sXHJcbiAgICAgICAgICAgIHsgbmFtZTogTGFyZ2UsIGxhYmVsOiBcIkxhcmdlXCIsIHNob3dubGFiZWw6IFwiTGFyZ2VcIiB9LFxyXG4gICAgICAgIF07XHJcbiAgICAgICAgY29uc3QgVGFpbGxlSXRlbXMgPSBUYWlsbGVzLm1hcCgob25lSXRlbSkgPT4ge1xyXG4gICAgICAgICAgICByZXR1cm4gKFxyXG4gICAgICAgICAgICAgICAgPGxhYmVsIGtleT17b25lSXRlbS5sYWJlbH0gY2xhc3NOYW1lPXtgZHJvcGRvd24taXRlbSAke3RoaXMuZmlsdGVyQ2xhc3Mob25lSXRlbS5uYW1lKX1gfT5cclxuICAgICAgICAgICAgICAgICAgICA8aW1nIGNsYXNzTmFtZT1cImRyb3AtZG93bi1pdGVtLWltZyBkcm9wLWRvd24taXRlbS1pbWctdGFpbGxlc1wiXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHNyYz17YC4vc3RhdGljL2ltYWdlcy9Bc3NldHNGaWx0cmUvVGFpbGxlLyR7b25lSXRlbS5sYWJlbH0uc3ZnYH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgYWx0PXtvbmVJdGVtLnNob3dubGFiZWx9IC8+XHJcbiAgICAgICAgICAgICAgICAgICAgPGlucHV0XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT1cImZpbHRlci1pbnB1dFwiXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHR5cGU9XCJjaGVja2JveFwiXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHZhbHVlPXtvbmVJdGVtLnNob3dubGFiZWx9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXtldmVudCA9PiB0aGlzLmhhbmRsZUV2ZW50KGV2ZW50KX1cclxuICAgICAgICAgICAgICAgICAgICAgICAgY2hlY2tlZD17b25lSXRlbS5uYW1lfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICBuYW1lPXtvbmVJdGVtLmxhYmVsfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICBkYXRhLWZpbHRlcj1cIlRhaWxsZVwiIC8+XHJcbiAgICAgICAgICAgICAgICAgICAgPHA+e29uZUl0ZW0uc2hvd25sYWJlbH08L3A+XHJcbiAgICAgICAgICAgICAgICA8L2xhYmVsPlxyXG4gICAgICAgICAgICApXHJcbiAgICAgICAgfSk7XHJcbiAgICAgICAgY29uc3QgVGFpbGxlSXRlbXNCb3R0b20gPSBUYWlsbGVzLm1hcCgob25lSXRlbSkgPT4ge1xyXG4gICAgICAgICAgICByZXR1cm4gKFxyXG4gICAgICAgICAgICAgICAgPGxhYmVsIGtleT17b25lSXRlbS5sYWJlbH0gc3R5bGU9e3sgZGlzcGxheTogb25lSXRlbS5uYW1lID8gXCJmbGV4XCIgOiBcIm5vbmVcIiB9fVxyXG4gICAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT17YGRyb3Bkb3duLWl0ZW0tYm90dG9tICR7dGhpcy5maWx0ZXJDbGFzcyhvbmVJdGVtLm5hbWUpfWB9PlxyXG4gICAgICAgICAgICAgICAgICAgIDxpbWcgY2xhc3NOYW1lPVwiZHJvcC1kb3duLWl0ZW0taW1nXCJcclxuICAgICAgICAgICAgICAgICAgICAgICAgc3JjPXtgLi9zdGF0aWMvaW1hZ2VzL0Fzc2V0c0ZpbHRyZS9UYWlsbGUvJHtvbmVJdGVtLmxhYmVsfS5zdmdgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICBhbHQ9e29uZUl0ZW0uc2hvd25sYWJlbH0gLz5cclxuICAgICAgICAgICAgICAgICAgICA8aW5wdXRcclxuICAgICAgICAgICAgICAgICAgICAgICAgY2xhc3NOYW1lPVwiZmlsdGVyLWlucHV0XCJcclxuICAgICAgICAgICAgICAgICAgICAgICAgdHlwZT1cImNoZWNrYm94XCJcclxuICAgICAgICAgICAgICAgICAgICAgICAgdmFsdWU9e29uZUl0ZW0uc2hvd25sYWJlbH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9e2V2ZW50ID0+IHRoaXMuaGFuZGxlRXZlbnQoZXZlbnQpfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICBjaGVja2VkPXtvbmVJdGVtLm5hbWV9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIG5hbWU9e29uZUl0ZW0ubGFiZWx9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGRhdGEtZmlsdGVyPVwiVGFpbGxlXCIgLz5cclxuICAgICAgICAgICAgICAgICAgICA8cD57b25lSXRlbS5zaG93bmxhYmVsfTwvcD5cclxuICAgICAgICAgICAgICAgICAgICA8aW1nIGNsYXNzTmFtZT1cImZpbHRlci1jbG9zZS1sb2dvXCIgc3JjPVwiLi9zdGF0aWMvaW1hZ2VzL2Nsb3NlLWxvZ28uc3ZnXCIgYWx0PVwiY2xvc2VcIiAvPlxyXG4gICAgICAgICAgICAgICAgPC9sYWJlbD5cclxuICAgICAgICAgICAgKVxyXG4gICAgICAgIH0pO1xyXG5cclxuICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cclxuICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cclxuICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cclxuICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cclxuXHJcblxyXG4gICAgICAgIHJldHVybiAoXHJcbiAgICAgICAgICAgIDxSZWFjdC5GcmFnbWVudD5cclxuICAgICAgICAgICAgICAgIDxMYXlvdXRcclxuICAgICAgICAgICAgICAgICAgICBiYW5uZXJTdWI9e3RoaXMucHJvcHMudHlwZSA9PT0gXCJIb21tZVwiID8gU2VjdGlvbjFEYXRhWzBdLmJhbm5lcl9zdWJ0aXRsZVswXS50ZXh0IDogdGhpcy5wcm9wcy50eXBlID09PSBcIkZlbW1lXCIgPyBTZWN0aW9uMURhdGFbMV0uYmFubmVyX3N1YnRpdGxlWzBdLnRleHQgOiBTZWN0aW9uMURhdGFbMl0uYmFubmVyX3N1YnRpdGxlWzBdLnRleHR9XHJcbiAgICAgICAgICAgICAgICAgICAgYmFubmVyVGl0bGU9e3RoaXMucHJvcHMudHlwZSA9PT0gXCJIb21tZVwiID8gU2VjdGlvbjFEYXRhWzBdLmJhbm5lcl90aXRsZVswXS50ZXh0IDogdGhpcy5wcm9wcy50eXBlID09PSBcIkZlbW1lXCIgPyBTZWN0aW9uMURhdGFbMV0uYmFubmVyX3RpdGxlWzBdLnRleHQgOiBTZWN0aW9uMURhdGFbMl0uYmFubmVyX3RpdGxlWzBdLnRleHR9XHJcbiAgICAgICAgICAgICAgICAgICAgYmFubmVySW1hZ2U9e3RoaXMucHJvcHMudHlwZSA9PT0gXCJIb21tZVwiID8gU2VjdGlvbjFEYXRhWzBdLmxheW91dF9iYW5uZXIgOiB0aGlzLnByb3BzLnR5cGUgPT09IFwiRmVtbWVcIiA/IFNlY3Rpb24xRGF0YVsxXS5sYXlvdXRfYmFubmVyIDogU2VjdGlvbjFEYXRhWzJdLmxheW91dF9iYW5uZXJ9XHJcbiAgICAgICAgICAgICAgICAgICAgYmFubmVySW1hZ2VMZWZ0PXt0aGlzLnByb3BzLnR5cGUgPT09IFwiSG9tbWVcIiA/IFNlY3Rpb24xRGF0YVswXS5sYXlvdXRfYmFubmVyX2xlZnQgOiB0aGlzLnByb3BzLnR5cGUgPT09IFwiRmVtbWVcIiA/IFNlY3Rpb24xRGF0YVsxXS5sYXlvdXRfYmFubmVyX2xlZnQgOiBTZWN0aW9uMURhdGFbMl0ubGF5b3V0X2Jhbm5lcl9sZWZ0fVxyXG4gICAgICAgICAgICAgICAgICAgIHRpdGxlQm9yZGVyPXt0aGlzLnByb3BzLnR5cGUgPT09IFwiSG9tbWVcIiA/IFNlY3Rpb24xRGF0YVswXS5sYXlvdXRfdGl0bGVfYm9yZGVyLnVybCA6IHRoaXMucHJvcHMudHlwZSA9PT0gXCJGZW1tZVwiID8gU2VjdGlvbjFEYXRhWzFdLmxheW91dF90aXRsZV9ib3JkZXIudXJsIDogU2VjdGlvbjFEYXRhWzJdLmxheW91dF90aXRsZV9ib3JkZXIudXJsfVxyXG5cclxuICAgICAgICAgICAgICAgICAgICB0aXRsZT17TWV0YVRpdGxlfVxyXG4gICAgICAgICAgICAgICAgICAgIGRlc2NyaXB0aW9uPXtNZXRhRGVzY3JpcHRpb259XHJcbiAgICAgICAgICAgICAgICAgICAgb2dUaXRsZT17U29jaWFsQ2FyZERhdGEub2dfdGl0bGUgJiYgU29jaWFsQ2FyZERhdGEub2dfdGl0bGVbMF0udGV4dH1cclxuICAgICAgICAgICAgICAgICAgICBvZ0Rlc2NyaXB0aW9uPXtTb2NpYWxDYXJkRGF0YS5vZ19kZXNjcmlwdGlvbiAmJiBTb2NpYWxDYXJkRGF0YS5vZ19kZXNjcmlwdGlvblswXS50ZXh0fVxyXG4gICAgICAgICAgICAgICAgICAgIG9nSW1hZ2U9e1NvY2lhbENhcmREYXRhLm9nX2ltYWdlfVxyXG4gICAgICAgICAgICAgICAgICAgIG9nVXJsPXtTb2NpYWxDYXJkRGF0YS5vZ191cmwgJiYgU29jaWFsQ2FyZERhdGEub2dfdXJsWzBdLnRleHR9ID5cclxuICAgICAgICAgICAgICAgICAgICA8ZGl2PlxyXG4gICAgICAgICAgICAgICAgICAgICAgICB7LyogPGJ1dHRvbiBvbkNsaWNrPXsoKSA9PiB7IHRoaXMucHJvcHMuZGlzcGF0Y2goZmlsdGVyUHJvZHVjdChcIkhvbW1lXCIpKSB9fSA+RmlsdGVyPC9idXR0b24+ICovfVxyXG5cclxuXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHsvKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLSAqL31cclxuICAgICAgICAgICAgICAgICAgICAgICAgey8qIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tICovfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICB7LyogLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0gKi99XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHsvKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLSAqL31cclxuICAgICAgICAgICAgICAgICAgICAgICAgey8qIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tICovfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICB7LyogLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0gKi99XHJcblxyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJmaWx0ZXItbGlzdFwiPlxyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiZHJvcGRvd25cIj5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT17dGhpcy5zdGF0ZS5vcGVuRmlsdGVyID09PSBcIm9wZW5DYXRlZ29yaWVcIiA/IFwiYWN0aXZlLWZpbHRlci1pdGVtXCIgOiBcImZpbHRlci1pdGVtXCJ9ICAgPlxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8cCBpZD1cIm9wZW5DYXRlZ29yaWVcIiBvbkNsaWNrPXt0aGlzLm9wZW5UeXBlfSA+Q2F0w6lnb3JpZTwvcD5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAge3RoaXMuc3RhdGUub3BlbkZpbHRlciA9PT0gXCJvcGVuQ2F0ZWdvcmllXCIgP1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPGltZyBzcmM9XCIvc3RhdGljL2ltYWdlcy90cmlhbmdsZS5zdmdcIiBhbHQ9XCJmaWx0ZXIgamF1bmUgYXJyb3dcIiBpZD1cIm9wZW5DYXRlZ29yaWVcIiBvbkNsaWNrPXt0aGlzLm9wZW5UeXBlfSAvPiA6XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8aW1nIHNyYz1cIi9zdGF0aWMvaW1hZ2VzL2ZpbHRlci1hcnJvdy5zdmdcIiBhbHQ9XCJmaWx0ZXIgYXJyb3dcIiBpZD1cIm9wZW5DYXRlZ29yaWVcIiBvbkNsaWNrPXt0aGlzLm9wZW5UeXBlfSAvPn1cclxuXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cclxuXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImRyb3Bkb3duXCI+XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9e3RoaXMuc3RhdGUub3BlbkZpbHRlciA9PT0gXCJvcGVuU3R5bGVcIiA/IFwiYWN0aXZlLWZpbHRlci1pdGVtXCIgOiBcImZpbHRlci1pdGVtXCJ9ICAgPlxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8cCBpZD1cIm9wZW5TdHlsZVwiIG9uQ2xpY2s9e3RoaXMub3BlblR5cGV9ID5TdHlsZTwvcD5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAge3RoaXMuc3RhdGUub3BlbkZpbHRlciA9PT0gXCJvcGVuU3R5bGVcIiA/XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8aW1nIHNyYz1cIi9zdGF0aWMvaW1hZ2VzL3RyaWFuZ2xlLnN2Z1wiIGFsdD1cImZpbHRlciBqYXVuZSBhcnJvd1wiIGlkPVwib3BlblN0eWxlXCIgb25DbGljaz17dGhpcy5vcGVuVHlwZX0gLz4gOlxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPGltZyBzcmM9XCIvc3RhdGljL2ltYWdlcy9maWx0ZXItYXJyb3cuc3ZnXCIgYWx0PVwiZmlsdGVyIGFycm93XCIgaWQ9XCJvcGVuU3R5bGVcIiBvbkNsaWNrPXt0aGlzLm9wZW5UeXBlfSAvPn1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvZGl2PlxyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiZHJvcGRvd25cIj5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT17dGhpcy5zdGF0ZS5vcGVuRmlsdGVyID09PSBcIm9wZW5NYXJxdWVcIiA/IFwiYWN0aXZlLWZpbHRlci1pdGVtXCIgOiBcImZpbHRlci1pdGVtXCJ9ICAgPlxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8cCBpZD1cIm9wZW5NYXJxdWVcIiBvbkNsaWNrPXt0aGlzLm9wZW5UeXBlfSA+TWFycXVlPC9wPlxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB7dGhpcy5zdGF0ZS5vcGVuRmlsdGVyID09PSBcIm9wZW5NYXJxdWVcIiA/XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8aW1nIHNyYz1cIi9zdGF0aWMvaW1hZ2VzL3RyaWFuZ2xlLnN2Z1wiIGFsdD1cImZpbHRlciBqYXVuZSBhcnJvd1wiIGlkPVwib3Blbk1hcnF1ZVwiIG9uQ2xpY2s9e3RoaXMub3BlblR5cGV9IC8+IDpcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxpbWcgc3JjPVwiL3N0YXRpYy9pbWFnZXMvZmlsdGVyLWFycm93LnN2Z1wiIGFsdD1cImZpbHRlciBhcnJvd1wiIGlkPVwib3Blbk1hcnF1ZVwiIG9uQ2xpY2s9e3RoaXMub3BlblR5cGV9IC8+fVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9kaXY+XHJcblxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJkcm9wZG93blwiPlxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPXt0aGlzLnN0YXRlLm9wZW5GaWx0ZXIgPT09IFwib3BlbkZvcm1lXCIgPyBcImFjdGl2ZS1maWx0ZXItaXRlbVwiIDogXCJmaWx0ZXItaXRlbVwifSAgID5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPHAgaWQ9XCJvcGVuRm9ybWVcIiBvbkNsaWNrPXt0aGlzLm9wZW5UeXBlfSA+Rm9ybWU8L3A+XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHt0aGlzLnN0YXRlLm9wZW5GaWx0ZXIgPT09IFwib3BlbkZvcm1lXCIgP1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPGltZyBzcmM9XCIvc3RhdGljL2ltYWdlcy90cmlhbmdsZS5zdmdcIiBhbHQ9XCJmaWx0ZXIgamF1bmUgYXJyb3dcIiBpZD1cIm9wZW5Gb3JtZVwiIG9uQ2xpY2s9e3RoaXMub3BlblR5cGV9IC8+IDpcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxpbWcgc3JjPVwiL3N0YXRpYy9pbWFnZXMvZmlsdGVyLWFycm93LnN2Z1wiIGFsdD1cImZpbHRlciBhcnJvd1wiIGlkPVwib3BlbkZvcm1lXCIgb25DbGljaz17dGhpcy5vcGVuVHlwZX0gLz59XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cclxuXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImRyb3Bkb3duXCI+XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9e3RoaXMuc3RhdGUub3BlbkZpbHRlciA9PT0gXCJvcGVuQ291bGV1clwiID8gXCJhY3RpdmUtZmlsdGVyLWl0ZW1cIiA6IFwiZmlsdGVyLWl0ZW1cIn0gICA+XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxwIGlkPVwib3BlbkNvdWxldXJcIiBvbkNsaWNrPXt0aGlzLm9wZW5UeXBlfSA+Q291bGV1cjwvcD5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAge3RoaXMuc3RhdGUub3BlbkZpbHRlciA9PT0gXCJvcGVuQ291bGV1clwiID9cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxpbWcgc3JjPVwiL3N0YXRpYy9pbWFnZXMvdHJpYW5nbGUuc3ZnXCIgYWx0PVwiZmlsdGVyIGphdW5lIGFycm93XCIgaWQ9XCJvcGVuQ291bGV1clwiIG9uQ2xpY2s9e3RoaXMub3BlblR5cGV9IC8+IDpcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxpbWcgc3JjPVwiL3N0YXRpYy9pbWFnZXMvZmlsdGVyLWFycm93LnN2Z1wiIGFsdD1cImZpbHRlciBhcnJvd1wiIGlkPVwib3BlbkNvdWxldXJcIiBvbkNsaWNrPXt0aGlzLm9wZW5UeXBlfSAvPn1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvZGl2PlxyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiZHJvcGRvd25cIj5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT17dGhpcy5zdGF0ZS5vcGVuRmlsdGVyID09PSBcIm9wZW5NYXRlcmlhbFwiID8gXCJhY3RpdmUtZmlsdGVyLWl0ZW0gYWN0aXZlLWZpbHRlci1sYXN0LWl0ZW1cIiA6IFwiZmlsdGVyLWl0ZW0gZmlsdGVyLWxhc3QtaXRlbVwifSAgID5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPHAgaWQ9XCJvcGVuTWF0ZXJpYWxcIiBvbkNsaWNrPXt0aGlzLm9wZW5UeXBlfSA+TWF0w6lyaWF1PC9wPlxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB7dGhpcy5zdGF0ZS5vcGVuRmlsdGVyID09PSBcIm9wZW5NYXRlcmlhbFwiID9cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxpbWcgc3JjPVwiL3N0YXRpYy9pbWFnZXMvdHJpYW5nbGUuc3ZnXCIgYWx0PVwiZmlsdGVyIGphdW5lIGFycm93XCIgaWQ9XCJvcGVuTWF0ZXJpYWxcIiBvbkNsaWNrPXt0aGlzLm9wZW5UeXBlfSAvPiA6XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8aW1nIHNyYz1cIi9zdGF0aWMvaW1hZ2VzL2ZpbHRlci1hcnJvdy5zdmdcIiBhbHQ9XCJmaWx0ZXIgYXJyb3dcIiBpZD1cIm9wZW5NYXRlcmlhbFwiIG9uQ2xpY2s9e3RoaXMub3BlblR5cGV9IC8+fVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9kaXY+XHJcblxyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHsvKiA8ZGl2IGNsYXNzTmFtZT1cImRyb3Bkb3duXCI+XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9e3RoaXMuc3RhdGUub3BlbkZpbHRlciA9PT0gXCJvcGVuVGFpbGxlXCIgPyBcImFjdGl2ZS1maWx0ZXItaXRlbSAgYWN0aXZlLWZpbHRlci1sYXN0LWl0ZW0gXCIgOiBcImZpbHRlci1pdGVtICBmaWx0ZXItbGFzdC1pdGVtXCJ9ICAgPlxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8cCBpZD1cIm9wZW5UYWlsbGVcIiBvbkNsaWNrPXt0aGlzLm9wZW5UeXBlfSA+VGFpbGxlPC9wPlxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB7dGhpcy5zdGF0ZS5vcGVuRmlsdGVyID09PSBcIm9wZW5UYWlsbGVcIiA/XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8aW1nIHNyYz1cIi9zdGF0aWMvaW1hZ2VzL3RyaWFuZ2xlLnN2Z1wiIGFsdD1cImZpbHRlciBqYXVuZSBhcnJvd1wiIGlkPVwib3BlblRhaWxsZVwiIG9uQ2xpY2s9e3RoaXMub3BlblR5cGV9IC8+IDpcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxpbWcgc3JjPVwiL3N0YXRpYy9pbWFnZXMvZmlsdGVyLWFycm93LnN2Z1wiIGFsdD1cImZpbHRlciBhcnJvd1wiIGlkPVwib3BlblRhaWxsZVwiIG9uQ2xpY2s9e3RoaXMub3BlblR5cGV9IC8+fVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9kaXY+ICovfVxyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgPC9kaXY+XHJcblxyXG4gICAgICAgICAgICAgICAgICAgICAgICB7LyogLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0gKi99XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHsvKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLSAqL31cclxuICAgICAgICAgICAgICAgICAgICAgICAgey8qIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tICovfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICB7LyogLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0gKi99XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHsvKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLSAqL31cclxuICAgICAgICAgICAgICAgICAgICAgICAgey8qIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tICovfVxyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJvcGVuLWZpbHRlci1jb250YWluZXJcIiA+XHJcblxyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPXt0aGlzLnN0YXRlLm9wZW5GaWx0ZXIgPT09IFwib3BlbkNhdGVnb3JpZVwiID8gXCJvcGVuLWRyb3Bkb3duLW1lbnVcIiA6IFwiZHJvcGRvd24tbWVudVwifSA+XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAge0NhdGVnb3JpZUl0ZW1zfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9kaXY+XHJcblxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9e3RoaXMuc3RhdGUub3BlbkZpbHRlciA9PT0gXCJvcGVuU3R5bGVcIiA/IFwib3Blbi1kcm9wZG93bi1tZW51XCIgOiBcImRyb3Bkb3duLW1lbnVcIn0gPlxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHtTdHlsZXNJdGVtc31cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvZGl2PlxyXG5cclxuXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT17dGhpcy5zdGF0ZS5vcGVuRmlsdGVyID09PSBcIm9wZW5NYXJxdWVcIiA/IFwib3Blbi1kcm9wZG93bi1tZW51IG9wZW4tZHJvcGRvd24tbWVudS1tYXJxdWVzXCIgOiBcImRyb3Bkb3duLW1lbnVcIn0gPlxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHtNYXJxdWVzSXRlbXN9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cclxuXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT17dGhpcy5zdGF0ZS5vcGVuRmlsdGVyID09PSBcIm9wZW5Gb3JtZVwiID8gXCJvcGVuLWRyb3Bkb3duLW1lbnVcIiA6IFwiZHJvcGRvd24tbWVudVwifSA+XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAge0Zvcm1lSXRlbXN9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cclxuXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT17dGhpcy5zdGF0ZS5vcGVuRmlsdGVyID09PSBcIm9wZW5Db3VsZXVyXCIgPyBcIm9wZW4tZHJvcGRvd24tbWVudSBvcGVuLWRyb3Bkb3duLW1lbnUtY29sb3JzXCIgOiBcImRyb3Bkb3duLW1lbnVcIn0gPlxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHtDb2xvcnNJdGVtc31cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvZGl2PlxyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPXt0aGlzLnN0YXRlLm9wZW5GaWx0ZXIgPT09IFwib3Blbk1hdGVyaWFsXCIgPyBcIm9wZW4tZHJvcGRvd24tbWVudVwiIDogXCJkcm9wZG93bi1tZW51XCJ9ID5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB7TWF0ZXJpYWxJdGVtc31cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvZGl2PlxyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPXt0aGlzLnN0YXRlLm9wZW5GaWx0ZXIgPT09IFwib3BlblRhaWxsZVwiID8gXCJvcGVuLWRyb3Bkb3duLW1lbnVcIiA6IFwiZHJvcGRvd24tbWVudVwifSA+XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAge1RhaWxsZUl0ZW1zfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9kaXY+XHJcblxyXG5cclxuXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIDwvZGl2PlxyXG5cclxuXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHsvKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1vcGVuLWRyb3Bkb3duLW1lbnUtYm90dG9tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLSAqL31cclxuICAgICAgICAgICAgICAgICAgICAgICAgey8qIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tICovfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICB7LyogLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0gKi99XHJcblxyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJvcGVuLWZpbHRlci1jb250YWluZXJcIiA+XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cIm9wZW4tZHJvcGRvd24tbWVudSBvcGVuLWRyb3Bkb3duLW1lbnUtYm90dG9tXCIgPlxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHtDYXRlZ29yaWVJdGVtc0JvdHRvbX1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB7U3R5bGVzSXRlbXNCb3R0b219XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAge01hcnF1ZXNJdGVtc0JvdHRvbX1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB7Rm9ybWVJdGVtc0JvdHRvbX1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB7Q29sb3JzSXRlbXNCb3R0b219XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAge01hdGVyaWFsSXRlbXNCb3R0b219XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAge1RhaWxsZUl0ZW1zQm90dG9tfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxwIHN0eWxlPXt7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGRpc3BsYXk6IHRoaXMucHJvcHMuZmlsdGVyZWRQcm9kdWN0QXJyYXkubGVuZ3RoID09PSB0aGlzLnByb3BzLnByb2R1Y3RzLmxlbmd0aCA/ICdub25lJyA6ICdibG9jaycsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG1hcmdpbkJvdHRvbTogXCIzLjUlXCIsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGN1cnNvcjogXCJwb2ludGVyXCIsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNvbG9yOiBcInZhcigtLWRhcmstZ3JleSlcIlxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH19IG9uQ2xpY2s9eygpID0+IHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy5wcm9wcy5kaXNwYXRjaChyZXNldCgpKTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy5yZXNldEl0ZW1zKCk7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfX0+XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIFLDqWluaXRpYWxpc2VyIHRvdXMgbGVzIGZpbHRyZXM8L3A+XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cclxuXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIDwvZGl2PlxyXG5cclxuXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHsvKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLSAqL31cclxuICAgICAgICAgICAgICAgICAgICAgICAgey8qIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tICovfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICB7LyogLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0gKi99XHJcblxyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgPHVsIGNsYXNzTmFtZT1cInByb2R1Y3QtbGlzdFwiID5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHtwcm9kdWN0TGlzdH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgPC91bD5cclxuICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cclxuXHJcbiAgICAgICAgICAgICAgICAgICAgPHN0eWxlIGdsb2JhbCBqc3g+XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGBcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIC8qIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLSAqL1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgLyogLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tICovXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAvKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0gKi9cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIC8qIC0tLS0tLS0tLS0tLS0tLVByb2R1Y3RzLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLSAqL1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAucHJvZHVjdC1saXN0IHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgd2lkdGg6IDgwdnc7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG1hcmdpbjogNSUgMTB2dztcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZGlzcGxheTogZmxleDtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZmxleC13cmFwOiB3cmFwO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWFyb3VuZDtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcGFkZGluZzogMDtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbGlzdC1zdHlsZS10eXBlOiBub25lO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAucHJvZHVjdC1saXN0IGxpe1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgd2lkdGg6IDQ1JTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgLnByb2R1Y3QtbGlzdC1pdGVtIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGJhY2tncm91bmQtY29sb3I6ICNmMmYyZWQ7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGJveC1zaXppbmc6IGJvcmRlci1ib3g7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG1hcmdpbi1ib3R0b206IDE1JTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZGlzcGxheTogZmxleDtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYm9yZGVyOiAycHggc29saWQgdHJhbnNwYXJlbnQ7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGN1cnNvcjogcG9pbnRlcjtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICBvdmVyZmxvdzogaGlkZGVuO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIC5wcm9kdWN0LWxpc3QtaXRlbS1pbWFnZSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgd2lkdGg6IDEwMCU7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGJvcmRlcjogMnB4IHNvbGlkIHRyYW5zcGFyZW50O1xyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAucHJvZHVjdC1saXN0LWl0ZW06aG92ZXIge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGJvcmRlcjogMnB4IHNvbGlkICMxNDM5MzE7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgLnByb2R1Y3QtbGlzdC1pdGVtLWltYWdlIGltZ3tcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB3aWR0aDogMTAwJTsgICAgIFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG1hcmdpbi10b3A6IC03JTtcclxuXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgLnJlZi1tYXJxdWV7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbWFyZ2luLXRvcDogLTE1JTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBmb250LWZhbWlseTogQXZlcnRhO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGZvbnQtc2l6ZTogMThweDtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBmb250LXdlaWdodDogYm9sZDtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBmb250LXN0cmV0Y2g6IG5vcm1hbDtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBmb250LXN0eWxlOiBub3JtYWw7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbGluZS1oZWlnaHQ6IDIuNTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBsZXR0ZXItc3BhY2luZzogbm9ybWFsO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNvbG9yOiAjMDAwMDAwO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHotaW5kZXg6IDE7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgLnByb2R1Y3QtbGlzdC1pdGVtIC5jb3VsZXVyLWNvbnRhaW5lcntcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB3aWR0aDogODAlO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGRpc3BsYXk6IGZsZXg7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbWFyZ2luOiAyMHB4IDA7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgLmNvdWxldXItdGFne1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG1hcmdpbi10b3A6IC0zJTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBmb250LXNpemU6IDE3cHg7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZm9udC13ZWlnaHQ6IG5vcm1hbDtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBmb250LXN0cmV0Y2g6IG5vcm1hbDtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBmb250LXN0eWxlOiBub3JtYWw7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbGluZS1oZWlnaHQ6IDEuMDY7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbGV0dGVyLXNwYWNpbmc6IG5vcm1hbDtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjb2xvcjogdmFyKC0tZGFyay1ncmV5KTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbWFyZ2luLWJvdHRvbTogMCU7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHotaW5kZXg6IDE7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICBcclxuXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAucHJvZHVjdC1saXN0LWl0ZW0gLmNvdWxldXItY29udGFpbmVyIGltZ3tcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB3aWR0aDogMThweDtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBoZWlnaHQ6IDE4cHg7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbWFyZ2luOiAwIDEyLjVweDtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgei1pbmRleDogMTtcclxuXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgLm5vLXJlc3VsdCB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG1hcmdpbjogMTAwcHggMDtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZGlzcGxheTogZmxleDtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGZvbnQtc2l6ZTogMjVweDtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBcclxuICAgICAgICAgICAgICAgICAgICAvKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0gKi9cclxuICAgICAgICAgICAgICAgICAgICAvKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0gKi9cclxuICAgICAgICAgICAgICAgICAgICAvKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0gKi9cclxuICAgICAgICAgICAgICAgICAgICAvKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0gKi9cclxuICAgICAgICAgICAgICAgICAgICAvKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0gKi9cclxuICAgICAgICAgICAgICAgICAgICAvKiAtLS0tLS0tLS0tLS0tLS0tLS0tLSBGaWx0ZXIgLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tICovXHJcblxyXG4gICAgICAgICAgICAgICAgICAgIC5maWx0ZXItbGlzdCB7XHJcbiAgICAgICAgICAgICAgICAgICAgICBtYXJnaW46IDUlIDAgMiUgMDtcclxuICAgICAgICAgICAgICAgICAgICAgIGRpc3BsYXk6IGZsZXg7XHJcbiAgICAgICAgICAgICAgICAgICAgICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcclxuICAgICAgICAgICAgICAgICAgICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcclxuICAgICAgICAgICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICAgICAgICAgIC5maWx0ZXItaXRlbSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICBoZWlnaHQ6IDIwcHg7XHJcbiAgICAgICAgICAgICAgICAgICAgICBwYWRkaW5nLXJpZ2h0OiA0MHB4O1xyXG4gICAgICAgICAgICAgICAgICAgICAgbWFyZ2luLWxlZnQ6IDQwcHg7XHJcbiAgICAgICAgICAgICAgICAgICAgICBib3JkZXItcmlnaHQ6IHNvbGlkIDJweCB2YXIoLS1tYW5nbyk7XHJcbiAgICAgICAgICAgICAgICAgICAgICBkaXNwbGF5OiBmbGV4O1xyXG4gICAgICAgICAgICAgICAgICAgICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcclxuICAgICAgICAgICAgICAgICAgICAgIGN1cnNvcjogcG9pbnRlcjtcclxuICAgICAgICAgICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICAgICAgICAgIC5maWx0ZXItaXRlbSBwIHsgICAgICAgICAgICBcclxuICAgICAgICAgICAgICAgICAgICBmb250LWZhbWlseTogQXZlcnRhO1xyXG4gICAgICAgICAgICAgICAgICAgIGZvbnQtc2l6ZTogMTZweDtcclxuICAgICAgICAgICAgICAgICAgICBmb250LXdlaWdodDogbm9ybWFsO1xyXG4gICAgICAgICAgICAgICAgICAgIGZvbnQtc3R5bGU6IG5vcm1hbDtcclxuICAgICAgICAgICAgICAgICAgICBmb250LXN0cmV0Y2g6IG5vcm1hbDtcclxuICAgICAgICAgICAgICAgICAgICBsaW5lLWhlaWdodDogMi41O1xyXG4gICAgICAgICAgICAgICAgICAgIGxldHRlci1zcGFjaW5nOiBub3JtYWw7XHJcbiAgICAgICAgICAgICAgICAgICAgdGV4dC1hbGlnbjogY2VudGVyO1xyXG4gICAgICAgICAgICAgICAgICAgIGNvbG9yOiB2YXIoLS1kYXJrLWdyZXkpO1xyXG4gICAgICAgICAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgICAgICAgICAgLmZpbHRlci1sYXN0LWl0ZW0ge1xyXG4gICAgICAgICAgICAgICAgICAgICAgYm9yZGVyOiBub25lO1xyXG4gICAgICAgICAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgICAgICAgICAgLmZpbHRlci1pdGVtIGltZywgLmZpbHRlci1sYXN0LWl0ZW0gaW1nIHtcclxuICAgICAgICAgICAgICAgICAgICAgIG1hcmdpbi1sZWZ0OiA1cHg7XHJcbiAgICAgICAgICAgICAgICAgICAgICB3aWR0aDogMTBweDtcclxuICAgICAgICAgICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICAgICAgICAgIC5hY3RpdmUtZmlsdGVyLWl0ZW0ge1xyXG4gICAgICAgICAgICAgICAgICAgICAgaGVpZ2h0OiAyMHB4O1xyXG4gICAgICAgICAgICAgICAgICAgICAgcGFkZGluZy1yaWdodDogNDBweDtcclxuICAgICAgICAgICAgICAgICAgICAgIG1hcmdpbi1sZWZ0OiA0MHB4O1xyXG4gICAgICAgICAgICAgICAgICAgICAgYm9yZGVyLXJpZ2h0OiBzb2xpZCAycHggdmFyKC0tbWFuZ28pO1xyXG4gICAgICAgICAgICAgICAgICAgICAgZGlzcGxheTogZmxleDtcclxuICAgICAgICAgICAgICAgICAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAgICAgICAgICAgICAgICAgICAgICBjdXJzb3I6IHBvaW50ZXI7XHJcbiAgICAgICAgICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgICAgICAgICAuYWN0aXZlLWZpbHRlci1pdGVtIHAge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBmb250LWZhbWlseTogQXZlcnRhO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBmb250LXNpemU6IDE2cHg7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGZvbnQtd2VpZ2h0OiBub3JtYWw7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGZvbnQtc3R5bGU6IG5vcm1hbDtcclxuICAgICAgICAgICAgICAgICAgICAgICAgZm9udC1zdHJldGNoOiBub3JtYWw7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGxpbmUtaGVpZ2h0OiAyLjU7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGxldHRlci1zcGFjaW5nOiBub3JtYWw7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHRleHQtYWxpZ246IGNlbnRlcjtcclxuICAgICAgICAgICAgICAgICAgICAgICAgY29sb3I6IHZhcigtLW1hbmdvKTtcclxuICAgICAgICAgICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICAgICAgICAgIC5hY3RpdmUtZmlsdGVyLWl0ZW0gaW1nIHtcclxuICAgICAgICAgICAgICAgICAgICAgIGZpbGw6IHdoaXRlO1xyXG4gICAgICAgICAgICAgICAgICAgICAgbWFyZ2luLWxlZnQ6IDVweDtcclxuICAgICAgICAgICAgICAgICAgICAgIHdpZHRoOiAxMHB4O1xyXG4gICAgICAgICAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgICAgICAgICAgLmFjdGl2ZS1maWx0ZXItbGFzdC1pdGVtIHtcclxuICAgICAgICAgICAgICAgICAgICAgIGJvcmRlcjogbm9uZTtcclxuICAgICAgICAgICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICAgICAgICAgIC8qIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tICovXHJcblxyXG4gICAgICAgICAgICAgICAgICAgIC5kcm9wZG93bi1tZW51IHtcclxuICAgICAgICAgICAgICAgICAgICAgIGRpc3BsYXk6IG5vbmU7XHJcbiAgICAgICAgICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgICAgICAgICAub3Blbi1kcm9wZG93bi1tZW51IHtcclxuICAgICAgICAgICAgICAgICAgICAgIGRpc3BsYXk6IGZsZXg7XHJcbiAgICAgICAgICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgICAgICAgICAvKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0gKi9cclxuXHJcblxyXG4gICAgICAgICAgICAgICAgICAgIC5vcGVuLWRyb3Bkb3duLW1lbnUtYm90dG9tIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgZGlzcGxheTogZmxleDtcclxuICAgICAgICAgICAgICAgICAgICAgICAgbWFyZ2luLXRvcDogMyU7XHJcbiAgICAgICAgICAgICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICAgICAgICAgIC5kcm9wZG93bi1pdGVtLWJvdHRvbSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHBhZGRpbmc6IDAlIDIlO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBtYXJnaW4tcmlnaHQ6IDM1cHg7IFxyXG4gICAgICAgICAgICAgICAgICAgICAgICBmbGV4LWRpcmVjdGlvbjogcm93O1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWV2ZW5seTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgYm9yZGVyOiAxcHggc29saWQgI2ZmYmYwMDAwO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBjdXJzb3I6IHBvaW50ZXI7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHdpZHRoOiBmaXQtY29udGVudDtcclxuICAgICAgICAgICAgICAgICAgICAgICAgd2hpdGUtc3BhY2U6IG5vd3JhcDtcclxuICAgICAgICAgICAgICAgICAgICAgICAgbWFyZ2luLWJvdHRvbTogMiU7XHJcbiAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgICAgIC5kcm9wZG93bi1pdGVtLWJvdHRvbSBwe1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBmb250LWZhbWlseTogQXZlcnRhO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBmb250LXNpemU6IDE2cHg7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGZvbnQtd2VpZ2h0OiBub3JtYWw7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGZvbnQtc3R5bGU6IG5vcm1hbDtcclxuICAgICAgICAgICAgICAgICAgICAgICAgZm9udC1zdHJldGNoOiBub3JtYWw7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGxpbmUtaGVpZ2h0OiAyLjU7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGxldHRlci1zcGFjaW5nOiBub3JtYWw7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHRleHQtYWxpZ246IGNlbnRlcjtcclxuICAgICAgICAgICAgICAgICAgICAgICAgY29sb3I6IHZhcigtLWRhcmstZ3JleSk7XHJcbiAgICAgICAgICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgICAgICAgICAub3Blbi1kcm9wZG93bi1tZW51LWJvdHRvbSAuZHJvcC1kb3duLWl0ZW0taW1nLW1hcnF1ZXN7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHdpZHRoOiA4MHB4O1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBoZWlnaHQ6IDcycHg7XHJcbiAgICAgICAgICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgICAgICAgICAub3Blbi1kcm9wZG93bi1tZW51LWJvdHRvbSBpbWd7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHBhZGRpbmc6IDAgNSU7XHJcbiAgICAgICAgICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgICAgICAgICAub3Blbi1kcm9wZG93bi1tZW51LWJvdHRvbSAuZmlsdGVyLXNlbGVjdGVke1xyXG4gICAgICAgICAgICAgICAgICAgICAgICB3aWR0aDogZml0LWNvbnRlbnQ7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHdoaXRlLXNwYWNlOiBub3dyYXA7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGJhY2tncm91bmQtY29sb3I6IHRyYW5zcGFyZW50O1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBib3JkZXI6IDFweCBzb2xpZCBibGFjaztcclxuICAgICAgICAgICAgICAgICAgICB9ICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIFxyXG5cclxuICAgICAgICAgICAgICAgICAgICAub3Blbi1kcm9wZG93bi1tZW51LWJvdHRvbSAuZmlsdGVyLXNlbGVjdGVkOmhvdmVye1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBib3JkZXI6IDFweCBzb2xpZCBibGFjaztcclxuICAgICAgICAgICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICAgICAgICAgIC8qIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLSAqL1xyXG5cclxuICAgICAgICAgICAgICAgICAgICAgXHJcbiAgICAgICAgICAgICAgICAgICAgLm9wZW4tZmlsdGVyLWNvbnRhaW5lciB7XHJcbiAgICAgICAgICAgICAgICAgICAgICB3aWR0aDogODB2dztcclxuICAgICAgICAgICAgICAgICAgICAgIG1hcmdpbjogMCAxMCU7XHJcbiAgICAgICAgICAgICAgICAgICAgfSBcclxuXHJcbiAgICAgICAgICAgICAgICAgICAgXHJcbiAgICAgICAgICAgICAgICAgICAgLm9wZW4tZHJvcGRvd24tbWVudSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICBkaXNwbGF5OiBmbGV4O1xyXG4gICAgICAgICAgICAgICAgICAgICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XHJcbiAgICAgICAgICAgICAgICAgICAgICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gICAgICAgICAgICAgICAgICAgICAgZmxleC1mbG93OiB3cmFwO1xyXG4gICAgICAgICAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgICAgICAgICAgLm9wZW4tZHJvcGRvd24tbWVudS1zdHlsZSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICBmbGV4LWZsb3c6IG5vd3JhcDtcclxuICAgICAgICAgICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICAgICAgICAgIC5kcm9wZG93bi1pdGVtIHtcclxuICAgICAgICAgICAgICAgICAgICAgIHBhZGRpbmc6IDElO1xyXG4gICAgICAgICAgICAgICAgICAgICAgbWFyZ2luLWJvdHRvbTogMSU7XHJcbiAgICAgICAgICAgICAgICAgICAgICBtYXJnaW4tcmlnaHQ6IDM1cHg7XHJcbiAgICAgICAgICAgICAgICAgICAgICBkaXNwbGF5OiBmbGV4O1xyXG4gICAgICAgICAgICAgICAgICAgICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcclxuICAgICAgICAgICAgICAgICAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAgICAgICAgICAgICAgICAgICAgICBqdXN0aWZ5LWNvbnRlbnQ6IGZsZXgtc3RhcnQ7XHJcbiAgICAgICAgICAgICAgICAgICAgICBib3JkZXI6IDFweCBzb2xpZCAjZmZiZjAwMDA7XHJcbiAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgICAgIFxyXG5cclxuICAgICAgICAgICAgICAgICAgICAuZHJvcGRvd24taXRlbSAuZmlsdGVyLWlucHV0IHtcclxuICAgICAgICAgICAgICAgICAgICAgIGZvbnQtc2l6ZTogMjBweDtcclxuICAgICAgICAgICAgICAgICAgICAgIGZvbnQtd2VpZ2h0OiBub3JtYWw7XHJcbiAgICAgICAgICAgICAgICAgICAgICBmb250LXN0eWxlOiBub3JtYWw7XHJcbiAgICAgICAgICAgICAgICAgICAgICBmb250LXN0cmV0Y2g6IG5vcm1hbDtcclxuICAgICAgICAgICAgICAgICAgICAgIGxpbmUtaGVpZ2h0OiBub3JtYWw7XHJcbiAgICAgICAgICAgICAgICAgICAgICBsZXR0ZXItc3BhY2luZzogMC40cHg7XHJcbiAgICAgICAgICAgICAgICAgICAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XHJcbiAgICAgICAgICAgICAgICAgICAgICBjb2xvcjogIzMzMzMzMztcclxuICAgICAgICAgICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICAgICAgICAgIC5kcm9wZG93bi1pdGVtIHB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIG1hcmdpbjogMDtcclxuICAgICAgICAgICAgICAgICAgICAgICAgZm9udC1mYW1pbHk6IEF2ZXJ0YTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgZm9udC1zaXplOiAxNnB4O1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBmb250LXdlaWdodDogbm9ybWFsO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBmb250LXN0eWxlOiBub3JtYWw7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGZvbnQtc3RyZXRjaDogbm9ybWFsO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBsaW5lLWhlaWdodDogMi41O1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBsZXR0ZXItc3BhY2luZzogbm9ybWFsO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbG9yOiB2YXIoLS1kYXJrLWdyZXkpO1xyXG4gICAgICAgICAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgICAgICAgICAgLmRyb3Bkb3duLWl0ZW06aG92ZXIge1xyXG4gICAgICAgICAgICAgICAgICAgICAgY3Vyc29yOiBwb2ludGVyO1xyXG4gICAgICAgICAgICAgICAgICAgICAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tbWFuZ28pO1xyXG4gICAgICAgICAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgICAgICAgICAgLmRyb3Bkb3duLWl0ZW0gaW1nIHtcclxuICAgICAgICAgICAgICAgICAgICAgIG1hcmdpbi1ib3R0b206IDUlO1xyXG4gICAgICAgICAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgICAgICAgICAgLmRyb3Bkb3duLWl0ZW0gLmRyb3AtZG93bi1pdGVtLWltZyB7XHJcbiAgICAgICAgICAgICAgICAgICAgICB3aWR0aDogNjBweDtcclxuICAgICAgICAgICAgICAgICAgICAgIGhlaWdodDogMzBweDtcclxuICAgICAgICAgICAgICAgICAgICAgIG1hcmdpbi1ib3R0b206IDE1cHg7XHJcbiAgICAgICAgICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgICAgICAgICAuZHJvcGRvd24taXRlbSAuZHJvcC1kb3duLWl0ZW0taW1nLXRhaWxsZXMge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICB3aWR0aDogYXV0bztcclxuICAgICAgICAgICAgICAgICAgICAgICAgaGVpZ2h0OiBhdXRvO1xyXG4gICAgICAgICAgICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgICAgICAgICAub3Blbi1kcm9wZG93bi1tZW51LW1hcnF1ZXMgLmRyb3AtZG93bi1pdGVtLWltZ3tcclxuICAgICAgICAgICAgICAgICAgICAgICAgd2lkdGg6IDg4cHg7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGhlaWdodDogYXV0bztcclxuICAgICAgICAgICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICAgICAgICAgIC5kcm9wZG93bi1pdGVtIC5kcm9wLWRvd24tZm9ybWUtaW1nIHtcclxuICAgICAgICAgICAgICAgICAgICAgIHdpZHRoOiA2MHB4O1xyXG4gICAgICAgICAgICAgICAgICAgICAgaGVpZ2h0OiAyMHB4O1xyXG4gICAgICAgICAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgICAgICAgICAgLmRyb3Bkb3duLWl0ZW0gLmNvbG9yLWZpbHRlci1pbWFnZSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICB3aWR0aDogMjBweDtcclxuICAgICAgICAgICAgICAgICAgICAgIGhlaWdodDogMjBweDtcclxuICAgICAgICAgICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICAgICAgICAgIC8qIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tICovXHJcblxyXG4gICAgICAgICAgICAgICAgICAgIC5maWx0ZXItaW5wdXQge1xyXG4gICAgICAgICAgICAgICAgICAgICAgZGlzcGxheTogbm9uZTtcclxuICAgICAgICAgICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICAgICAgICAgIC5maWx0ZXItc2VsZWN0ZWQge1xyXG4gICAgICAgICAgICAgICAgICAgICAgYmFja2dyb3VuZC1jb2xvcjogI2YyZjJlZDsgICAgICAgICAgICAgICAgICAgICAgXHJcbiAgICAgICAgICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgICAgICAgICAuZmlsdGVyLXNlbGVjdGVkOmhvdmVyIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgYm9yZGVyOiAxcHggc29saWQgdHJhbnNwYXJlbnQ7XHJcbiAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICBgXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgICAgICA8L3N0eWxlPlxyXG5cclxuICAgICAgICAgICAgICAgIDwvTGF5b3V0PlxyXG4gICAgICAgICAgICA8L1JlYWN0LkZyYWdtZW50ID5cclxuICAgICAgICApO1xyXG4gICAgfVxyXG59XHJcblxyXG5cclxuZXhwb3J0IGRlZmF1bHQgY29ubmVjdChtYXBTdGF0ZVRvUHJvcHMpKFBhZ2VMdW5ldHRlcyk7Il19 */\n/*@ sourceURL=C:\\Users\\otman\\.GustavSites\\la-rochelle-optique-production\\pages\\lunettes-genre.js */")));
    }
  }], [{
    key: "getInitialProps",
    value: function () {
      var _getInitialProps = Object(_babel_runtime_corejs2_helpers_esm_asyncToGenerator__WEBPACK_IMPORTED_MODULE_7__["default"])(/*#__PURE__*/_regeneratorRuntime().mark(function _callee(_ref) {
        var req, res, query, type, request, jrequest, initialProducts, apiEndpoint, API, response, MetaTitle, MetaDescription, SocialCardData, Section1Data;
        return _regeneratorRuntime().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              req = _ref.req, res = _ref.res, query = _ref.query;
              type = query.type;
              _context.next = 4;
              return fetch("".concat("http://localhost:3000/api", "/lunettes"));
            case 4:
              request = _context.sent;
              _context.next = 7;
              return request.json();
            case 7:
              jrequest = _context.sent;
              _context.next = 10;
              return jrequest.filter(function (oneProduct) {
                return oneProduct.Genre[0] == "Mixte" || oneProduct.Genre[0] == type;
              });
            case 10:
              initialProducts = _context.sent;
              apiEndpoint = 'https://la-rochelle-optique.prismic.io/api/v2';
              _context.next = 14;
              return prismic_javascript__WEBPACK_IMPORTED_MODULE_17___default.a.api(apiEndpoint);
            case 14:
              API = _context.sent;
              _context.next = 17;
              return API.query(prismic_javascript__WEBPACK_IMPORTED_MODULE_17___default.a.Predicates.at('document.type', 'page_lunettes'));
            case 17:
              response = _context.sent;
              _context.next = 20;
              return response.results[0].data.title;
            case 20:
              _context.t0 = _context.sent;
              if (!_context.t0) {
                _context.next = 23;
                break;
              }
              _context.t0 = response.results[0].data.title[0].text;
            case 23:
              MetaTitle = _context.t0;
              _context.next = 26;
              return response.results[0].data.meta_description;
            case 26:
              _context.t1 = _context.sent;
              if (!_context.t1) {
                _context.next = 29;
                break;
              }
              _context.t1 = response.results[0].data.meta_description[0].text;
            case 29:
              MetaDescription = _context.t1;
              _context.next = 32;
              return response.results[0].data.body1;
            case 32:
              _context.t2 = _context.sent;
              if (!_context.t2) {
                _context.next = 35;
                break;
              }
              _context.t2 = response.results[0].data.body1[0].primary;
            case 35:
              SocialCardData = _context.t2;
              _context.next = 38;
              return response.results[0].data.body[0].items;
            case 38:
              Section1Data = _context.sent;
              return _context.abrupt("return", {
                MetaTitle: MetaTitle,
                MetaDescription: MetaDescription,
                SocialCardData: SocialCardData,
                type: type,
                Section1Data: Section1Data,
                initialProducts: initialProducts
              });
            case 40:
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
}(react__WEBPACK_IMPORTED_MODULE_19___default.a.Component);
/* harmony default export */ __webpack_exports__["default"] = (Object(react_redux__WEBPACK_IMPORTED_MODULE_20__["connect"])(mapStateToProps)(PageLunettes));

/***/ }),

/***/ "./store/actions/lunettes.js":
/*!***********************************!*\
  !*** ./store/actions/lunettes.js ***!
  \***********************************/
/*! exports provided: fetchProducts, fetchProductsOutlet, FETCH_PRODUCTS_BEGIN, FETCH_PRODUCTS_SUCCESS, FETCH_PRODUCTS_FAILURE, FILTER_PRODUCTS, FILTER_TAG, FILTERED_PRODUCT_ARRAY, RESET, fetchProductsBegin, fetchProductsSuccess, fetchProductsFailure, filterProduct, filtertag, filteredProductArray, reset */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "fetchProducts", function() { return fetchProducts; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "fetchProductsOutlet", function() { return fetchProductsOutlet; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "FETCH_PRODUCTS_BEGIN", function() { return FETCH_PRODUCTS_BEGIN; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "FETCH_PRODUCTS_SUCCESS", function() { return FETCH_PRODUCTS_SUCCESS; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "FETCH_PRODUCTS_FAILURE", function() { return FETCH_PRODUCTS_FAILURE; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "FILTER_PRODUCTS", function() { return FILTER_PRODUCTS; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "FILTER_TAG", function() { return FILTER_TAG; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "FILTERED_PRODUCT_ARRAY", function() { return FILTERED_PRODUCT_ARRAY; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "RESET", function() { return RESET; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "fetchProductsBegin", function() { return fetchProductsBegin; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "fetchProductsSuccess", function() { return fetchProductsSuccess; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "fetchProductsFailure", function() { return fetchProductsFailure; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "filterProduct", function() { return filterProduct; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "filtertag", function() { return filtertag; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "filteredProductArray", function() { return filteredProductArray; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "reset", function() { return reset; });
/* harmony import */ var isomorphic_fetch__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! isomorphic-fetch */ "isomorphic-fetch");
/* harmony import */ var isomorphic_fetch__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(isomorphic_fetch__WEBPACK_IMPORTED_MODULE_0__);

var cors = __webpack_require__(/*! cors */ "cors");
function fetchProducts(kind) {
  return function (dispatch) {
    dispatch(fetchProductsBegin());
    return fetch("".concat("http://localhost:3000/api", "/lunettes"), {
      mode: 'cors'
    }).then(handleErrors).then(function (res) {
      return res.json();
    }).then(function (products) {
      products = products.filter(function (oneProduct) {
        if (kind == "Femme" || kind == "Homme") {
          return oneProduct.Genre[0] == "Mixte" || oneProduct.Genre[0] == kind;
        } else {
          return oneProduct.Genre[0] == kind;
        }
      });
      dispatch(fetchProductsSuccess(products));
      return products;
    }).catch(function (error) {
      return dispatch(fetchProductsFailure(error));
    });
  };
}
function fetchProductsOutlet(kind) {
  return function (dispatch) {
    dispatch(fetchProductsBegin());
    return fetch("".concat("http://localhost:3000/api", "/lunettes-outlet"), {
      mode: 'cors'
    }).then(handleErrors).then(function (res) {
      return res.json();
    }).then(function (products) {
      dispatch(fetchProductsSuccess(products));
      return products;
    }).catch(function (error) {
      return dispatch(fetchProductsFailure(error));
    });
  };
}

// Handle HTTP errors since fetch won't.
function handleErrors(response) {
  if (!response.ok) {
    throw Error(response.statusText);
  }
  return response;
}
var FETCH_PRODUCTS_BEGIN = 'FETCH_PRODUCTS_BEGIN';
var FETCH_PRODUCTS_SUCCESS = 'FETCH_PRODUCTS_SUCCESS';
var FETCH_PRODUCTS_FAILURE = 'FETCH_PRODUCTS_FAILURE';
var FILTER_PRODUCTS = 'FILTER_PRODUCTS';
var FILTER_TAG = 'FILTER_TAG';
var FILTERED_PRODUCT_ARRAY = 'FILTERED_PRODUCT_ARRAY';
var RESET = 'RESET';
var fetchProductsBegin = function fetchProductsBegin() {
  return {
    type: FETCH_PRODUCTS_BEGIN
  };
};
var fetchProductsSuccess = function fetchProductsSuccess(products) {
  return {
    type: FETCH_PRODUCTS_SUCCESS,
    payload: {
      products: products
    }
  };
};
var fetchProductsFailure = function fetchProductsFailure(error) {
  return {
    type: FETCH_PRODUCTS_FAILURE,
    payload: {
      error: error
    }
  };
};
var filterProduct = function filterProduct(type, filterArray) {
  return {
    type: FILTER_PRODUCTS,
    payload: {
      type: type,
      filterArray: filterArray
    }
  };
};
var filtertag = function filtertag(tag, value) {
  return {
    type: FILTER_TAG,
    payload: {
      tag: tag,
      value: value
    }
  };
};
var filteredProductArray = function filteredProductArray(_filteredProductArray) {
  return {
    type: FILTERED_PRODUCT_ARRAY,
    payload: {
      filteredProductArray: _filteredProductArray
    }
  };
};
var reset = function reset() {
  return {
    type: RESET
  };
};

/***/ }),

/***/ 6:
/*!***************************************!*\
  !*** multi ./pages/lunettes-genre.js ***!
  \***************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! C:\Users\otman\.GustavSites\la-rochelle-optique-production\pages\lunettes-genre.js */"./pages/lunettes-genre.js");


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

/***/ "cors":
/*!***********************!*\
  !*** external "cors" ***!
  \***********************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("cors");

/***/ }),

/***/ "isomorphic-fetch":
/*!***********************************!*\
  !*** external "isomorphic-fetch" ***!
  \***********************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("isomorphic-fetch");

/***/ }),

/***/ "next-server/dist/lib/utils":
/*!*********************************************!*\
  !*** external "next-server/dist/lib/utils" ***!
  \*********************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("next-server/dist/lib/utils");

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
//# sourceMappingURL=lunettes-genre.js.map