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
/******/ 	return __webpack_require__(__webpack_require__.s = 4);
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
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral */ "./node_modules/@babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/classCallCheck */ "./node_modules/@babel/runtime-corejs2/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/createClass */ "./node_modules/@babel/runtime-corejs2/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/possibleConstructorReturn */ "./node_modules/@babel/runtime-corejs2/helpers/esm/possibleConstructorReturn.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/getPrototypeOf */ "./node_modules/@babel/runtime-corejs2/helpers/esm/getPrototypeOf.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/assertThisInitialized */ "./node_modules/@babel/runtime-corejs2/helpers/esm/assertThisInitialized.js");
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










function _templateObject5() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\n    width: 35%;\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n"]);

  _templateObject5 = function _templateObject5() {
    return data;
  };

  return data;
}

function _templateObject4() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\n    width: 33%;\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    "]);

  _templateObject4 = function _templateObject4() {
    return data;
  };

  return data;
}

function _templateObject3() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\n      display: block;\n      white-space: nowrap;\n      text-decoration: none;\n      font-family: Averta;\n      font-size: 17px;\n      font-weight: normal;\n      font-style: normal;\n      font-stretch: normal;\n      line-height: normal;\n      letter-spacing: normal;\n      text-align: center;\n      color: var(--dark-grey);\n      :hover {\n      color: #feb523;\n    }\n    "]);

  _templateObject3 = function _templateObject3() {
    return data;
  };

  return data;
}

function _templateObject2() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\n    cursor: pointer;\n    list-style-type: none;\n    opacity: 0;\n    position: relative;\n    \n    "]);

  _templateObject2 = function _templateObject2() {
    return data;
  };

  return data;
}

function _templateObject() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\n      width: 90%;\n      padding: 0 5%;\n      height: 174px;\n      display: flex;\n      justify-content: space-between;\n      align-items: center;\n      transition: all 0.7s;\n      background-color: white;\n  @media (max-width: 768px){\n          display: none;\n      }\n    "]);

  _templateObject = function _templateObject() {
    return data;
  };

  return data;
}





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

var Navigation =
/*#__PURE__*/
function (_Component) {
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__["default"])(Navigation, _Component);

  function Navigation(props) {
    var _this;

    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_1__["default"])(this, Navigation);

    _this = Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_3__["default"])(this, Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_4__["default"])(Navigation).call(this, props));

    Object(_babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_7__["default"])(Object(_babel_runtime_corejs2_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_5__["default"])(_this), "animate", function () {
      return _this.setState({
        isOpen: !_this.state.isOpen
      });
    });

    _this.state = {
      openDropdown: ""
    };
    _this.openSelectedDropdown = _this.openSelectedDropdown.bind(Object(_babel_runtime_corejs2_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_5__["default"])(_this));
    _this.closeSelectedDropdown = _this.closeSelectedDropdown.bind(Object(_babel_runtime_corejs2_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_5__["default"])(_this));
    return _this;
  }

  Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_2__["default"])(Navigation, [{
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
      return react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_9___default.a.Fragment, null, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(MyNav, {
        pose: isOpen ? 'open' : 'closed'
      }, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(HalfNav, null, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(OneLink, null, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_11___default.a, {
        prefetch: true,
        href: "/marques"
      }, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(OneLinkA, null, "Marques"))), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(OneLink, null, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("div", {
        className: "jsx-3481854792" + " " + "one-dropdown-link"
      }, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_11___default.a, {
        href: "/lunettes"
      }, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(OneLinkA, {
        id: "openLunettes",
        onMouseEnter: this.openSelectedDropdown,
        className: "one-link"
      }, "Lunettes")), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("div", {
        id: "openLunettes",
        onMouseLeave: this.closeSelectedDropdown,
        className: "jsx-3481854792" + " " + ((this.state.openDropdown === "openLunettes" ? "active-dropdown-link-container" : "dropdown-link-container") || "")
      }, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("div", {
        className: "jsx-3481854792" + " " + "triangle"
      }), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_11___default.a, {
        prefetch: true,
        href: "/lunettes-genre?type=Femme"
      }, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(OneLinkA, null, "Femmes")), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_11___default.a, {
        prefetch: true,
        href: "/lunettes-genre?type=Homme"
      }, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(OneLinkA, null, "Hommes")), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_11___default.a, {
        prefetch: true,
        href: "/lunettes-genre?type=Enfant"
      }, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(OneLinkA, null, "Enfants"))))), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(OneLink, null, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_11___default.a, {
        prefetch: true,
        href: "/verres"
      }, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(OneLinkA, null, "Verres"))), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(OneLink, null, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_11___default.a, {
        prefetch: true,
        href: "/maison"
      }, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(OneLinkA, null, "La maison")))), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_11___default.a, {
        prefetch: true,
        href: "/"
      }, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("a", {
        className: "jsx-3481854792" + " " + "logo-home"
      }, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("img", {
        src: "/static/images/Navbar_icon_logo.svg",
        alt: "La Rochelle Optique logo",
        className: "jsx-3481854792"
      }))), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(HalfNavRight, null, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(OneLink, null, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_11___default.a, {
        prefetch: true,
        href: "/equipe"
      }, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(OneLinkA, null, "L'\xE9quipe"))), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(OneLink, null, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_11___default.a, {
        prefetch: true,
        href: "/services"
      }, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(OneLinkA, null, "Services"))), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(OneLink, null, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_11___default.a, {
        prefetch: true,
        href: "/blog"
      }, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(OneLinkA, null, "Blog"))), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(OneLink, null, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("div", {
        className: "jsx-3481854792" + " " + "one-dropdown-link"
      }, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_11___default.a, {
        href: "/nous-rejoindre"
      }, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(OneLinkA, {
        id: "openApropos",
        onMouseEnter: this.openSelectedDropdown,
        className: "one-link"
      }, "\xC0 propos")), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("div", {
        id: "openApropos",
        onMouseLeave: this.closeSelectedDropdown,
        className: "jsx-3481854792" + " " + ((this.state.openDropdown === "openApropos" ? "active-dropdown-link-container" : "dropdown-link-container") || "")
      }, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("div", {
        className: "jsx-3481854792" + " " + "triangle"
      }), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_11___default.a, {
        prefetch: true,
        href: "/nous-rejoindre"
      }, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(OneLinkA, null, "Recrutement")), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_11___default.a, {
        prefetch: true,
        href: "/contact"
      }, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(OneLinkA, null, "Nous contacter"))))))), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a, {
        id: "3481854792"
      }, ".active-dropdown-link-container{position:absolute;width:250px;top:35px;left:-108px;padding:19%;display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-flex-direction:column;-ms-flex-direction:column;flex-direction:column;-webkit-align-items:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;background-color:#f2f2ed;z-index:2;}.active-dropdown-link-container a{margin:5%;}.triangle{position:absolute;top:-15px;width:0;height:0;border-left:15px solid transparent;border-right:15px solid transparent;border-bottom:15px solid #f2f2ed;}.dropdown-link-container{display:none;}.one-dropdown-link{cursor:pointer;position:relative;text-align:center;-webkit-text-decoration:none;text-decoration:none;font-size:17px;font-weight:normal;font-style:normal;font-stretch:normal;line-height:normal;-webkit-letter-spacing:normal;-moz-letter-spacing:normal;-ms-letter-spacing:normal;letter-spacing:normal;text-align:center;color:rgba(36,41,48,0.6);}.one-dropdown-link a{-webkit-text-decoration:none;text-decoration:none;}.active-dropdown-link-container .one-link{margin:5%;}@media (max-width:768px){.summary-container{display:none;}}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9ob21lL3phbWFtYS9jb2RlLzAxLVByb2plY3RzLzAxLU5leHRKc1dlYnNpdGVzL2xhLXJvY2hlbGxlLW9wdGlxdWUvY29tcG9uZW50cy9EZXNrdG9wLW5hdmlnYXRpb24uanMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBMEdXLEFBS2lDLEFBYVYsQUFJVSxBQVVMLEFBSUUsQUFnQkksQUFLVCxBQUtHLFVBM0NqQixBQXVDQSxHQXpCQSxBQThCRSxFQTFCb0IsR0EvQk4sQUFpQkYsVUFDRixFQWpCQyxHQStCUyxHQWJULEdBakJHLE1Ba0J1QixLQTJCdkMsQ0E1Q2dCLEFBOEJTLFlBN0JSLGlCQWlCdUIscUJBY3JCLGVBYmtCLEFBY2QsbUJBQ0QsRUFoQ0ksWUFrQjFCLElBZXdCLG9CQUNELG1CQUNHLHVCQWxDSCxrRkFtQ0QsV0FsQ08sT0FtQ0csa0JBbENsQixPQW1DZCxHQWxDQSIsImZpbGUiOiIvaG9tZS96YW1hbWEvY29kZS8wMS1Qcm9qZWN0cy8wMS1OZXh0SnNXZWJzaXRlcy9sYS1yb2NoZWxsZS1vcHRpcXVlL2NvbXBvbmVudHMvRGVza3RvcC1uYXZpZ2F0aW9uLmpzIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IFJlYWN0LCB7IENvbXBvbmVudCB9IGZyb20gJ3JlYWN0JztcbmltcG9ydCBwb3NlZCBmcm9tICdyZWFjdC1wb3NlJztcbmltcG9ydCBMaW5rIGZyb20gXCJuZXh0L2xpbmtcIjtcbmltcG9ydCBzdHlsZWQgZnJvbSBcInN0eWxlZC1jb21wb25lbnRzXCJcblxuY29uc3QgTmF2YmFyID0gcG9zZWQubmF2KHtcbiAgb3Blbjoge1xuICAgIGRlbGF5Q2hpbGRyZW46IDEwMDAsXG4gICAgc3RhZ2dlckNoaWxkcmVuOiAxMDAsXG4gIH0sXG4gIGNsb3NlZDogeyBkZWxheTogMzAwIH1cbn0pO1xuY29uc3QgSXRlbSA9IHBvc2VkLmxpKHtcbiAgb3BlbjogeyBvcGFjaXR5OiAxIH0sXG4gIGNsb3NlZDogeyBvcGFjaXR5OiAwIH1cbn0pO1xuXG5jbGFzcyBOYXZpZ2F0aW9uIGV4dGVuZHMgQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocHJvcHMpIHtcbiAgICBzdXBlcihwcm9wcyk7XG4gICAgdGhpcy5zdGF0ZSA9IHtcbiAgICAgIG9wZW5Ecm9wZG93bjogXCJcIixcbiAgICB9O1xuICAgIHRoaXMub3BlblNlbGVjdGVkRHJvcGRvd24gPSB0aGlzLm9wZW5TZWxlY3RlZERyb3Bkb3duLmJpbmQodGhpcyk7XG4gICAgdGhpcy5jbG9zZVNlbGVjdGVkRHJvcGRvd24gPSB0aGlzLmNsb3NlU2VsZWN0ZWREcm9wZG93bi5iaW5kKHRoaXMpO1xuICB9XG5cbiAgY29tcG9uZW50RGlkTW91bnQoKSB7XG4gICAgc2V0VGltZW91dCh0aGlzLmFuaW1hdGUsIDEwMCk7XG4gIH1cblxuICBhbmltYXRlID0gKCkgPT4gdGhpcy5zZXRTdGF0ZSh7IGlzT3BlbjogIXRoaXMuc3RhdGUuaXNPcGVuIH0pO1xuXG4gIGNsb3NlU2VsZWN0ZWREcm9wZG93bigpIHtcbiAgICB0aGlzLnNldFN0YXRlKHsgb3BlbkRyb3Bkb3duOiBcIlwiIH0pO1xuICB9XG5cbiAgb3BlblNlbGVjdGVkRHJvcGRvd24oZSkge1xuICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICBjb25zdCBvcGVuRHJvcGRvd24gPSBlLnRhcmdldC5pZDtcbiAgICB0aGlzLnNldFN0YXRlKHsgb3BlbkRyb3Bkb3duIH0pO1xuICB9XG5cbiAgcmVuZGVyKCkge1xuICAgIGNvbnN0IHsgaXNPcGVuIH0gPSB0aGlzLnN0YXRlO1xuXG4gICAgcmV0dXJuIChcbiAgICAgIDxSZWFjdC5GcmFnbWVudD5cbiAgICAgICAgPE15TmF2IHBvc2U9e2lzT3BlbiA/ICdvcGVuJyA6ICdjbG9zZWQnfT5cbiAgICAgICAgICA8SGFsZk5hdj5cbiAgICAgICAgICAgIDxPbmVMaW5rPlxuICAgICAgICAgICAgICA8TGluayBwcmVmZXRjaCBocmVmPVwiL21hcnF1ZXNcIj48T25lTGlua0E+TWFycXVlczwvT25lTGlua0E+PC9MaW5rPlxuICAgICAgICAgICAgPC9PbmVMaW5rPlxuICAgICAgICAgICAgPE9uZUxpbms+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwib25lLWRyb3Bkb3duLWxpbmtcIj5cbiAgICAgICAgICAgICAgICA8TGluayBocmVmPVwiL2x1bmV0dGVzXCI+PE9uZUxpbmtBIGlkPVwib3Blbkx1bmV0dGVzXCIgb25Nb3VzZUVudGVyPXt0aGlzLm9wZW5TZWxlY3RlZERyb3Bkb3dufSBjbGFzc05hbWU9XCJvbmUtbGlua1wiID5MdW5ldHRlczwvT25lTGlua0E+PC9MaW5rPlxuICAgICAgICAgICAgICAgIDxkaXYgaWQ9XCJvcGVuTHVuZXR0ZXNcIiBjbGFzc05hbWU9e3RoaXMuc3RhdGUub3BlbkRyb3Bkb3duID09PSBcIm9wZW5MdW5ldHRlc1wiID8gXCJhY3RpdmUtZHJvcGRvd24tbGluay1jb250YWluZXJcIiA6IFwiZHJvcGRvd24tbGluay1jb250YWluZXJcIn0gb25Nb3VzZUxlYXZlPXt0aGlzLmNsb3NlU2VsZWN0ZWREcm9wZG93bn0gPlxuICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJ0cmlhbmdsZVwiID48L2Rpdj5cbiAgICAgICAgICAgICAgICAgIDxMaW5rIHByZWZldGNoIGhyZWY9XCIvbHVuZXR0ZXMtZ2VucmU/dHlwZT1GZW1tZVwiPjxPbmVMaW5rQT5GZW1tZXM8L09uZUxpbmtBPjwvTGluaz5cbiAgICAgICAgICAgICAgICAgIDxMaW5rIHByZWZldGNoIGhyZWY9XCIvbHVuZXR0ZXMtZ2VucmU/dHlwZT1Ib21tZVwiPjxPbmVMaW5rQT5Ib21tZXM8L09uZUxpbmtBPjwvTGluaz5cbiAgICAgICAgICAgICAgICAgIDxMaW5rIHByZWZldGNoIGhyZWY9XCIvbHVuZXR0ZXMtZ2VucmU/dHlwZT1FbmZhbnRcIj48T25lTGlua0E+RW5mYW50czwvT25lTGlua0E+PC9MaW5rPlxuICAgICAgICAgICAgICAgICAgey8qIDxMaW5rIHByZWZldGNoIGhyZWY9XCIvbHVuZXR0ZXMtb3V0bGV0XCI+PE9uZUxpbmtBPlZlbnRlcyBQcml2w6llczwvT25lTGlua0E+PC9MaW5rPiAqL31cbiAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8L09uZUxpbms+XG4gICAgICAgICAgICA8T25lTGluaz5cbiAgICAgICAgICAgICAgPExpbmsgcHJlZmV0Y2ggaHJlZj1cIi92ZXJyZXNcIj48T25lTGlua0E+VmVycmVzPC9PbmVMaW5rQT48L0xpbms+XG4gICAgICAgICAgICA8L09uZUxpbms+XG4gICAgICAgICAgICA8T25lTGluaz5cbiAgICAgICAgICAgICAgPExpbmsgcHJlZmV0Y2ggaHJlZj1cIi9tYWlzb25cIj48T25lTGlua0E+TGEgbWFpc29uPC9PbmVMaW5rQT48L0xpbms+XG4gICAgICAgICAgICA8L09uZUxpbms+XG4gICAgICAgICAgPC9IYWxmTmF2PlxuXG4gICAgICAgICAgPExpbmsgcHJlZmV0Y2ggaHJlZj1cIi9cIiA+XG4gICAgICAgICAgICA8YSBjbGFzc05hbWU9XCJsb2dvLWhvbWVcIiA+XG4gICAgICAgICAgICAgIDxpbWcgc3JjPVwiL3N0YXRpYy9pbWFnZXMvTmF2YmFyX2ljb25fbG9nby5zdmdcIiBhbHQ9XCJMYSBSb2NoZWxsZSBPcHRpcXVlIGxvZ29cIiAvPlxuICAgICAgICAgICAgPC9hPlxuICAgICAgICAgIDwvTGluaz5cblxuICAgICAgICAgIDxIYWxmTmF2UmlnaHQgPlxuICAgICAgICAgICAgPE9uZUxpbmsgPlxuICAgICAgICAgICAgICA8TGluayBwcmVmZXRjaCBocmVmPVwiL2VxdWlwZVwiPjxPbmVMaW5rQT5MJ8OpcXVpcGU8L09uZUxpbmtBPjwvTGluaz5cbiAgICAgICAgICAgIDwvT25lTGluaz5cbiAgICAgICAgICAgIDxPbmVMaW5rPlxuICAgICAgICAgICAgICA8TGluayBwcmVmZXRjaCBocmVmPVwiL3NlcnZpY2VzXCI+PE9uZUxpbmtBPlNlcnZpY2VzPC9PbmVMaW5rQT48L0xpbms+XG4gICAgICAgICAgICA8L09uZUxpbms+XG4gICAgICAgICAgICA8T25lTGluaz5cbiAgICAgICAgICAgICAgPExpbmsgcHJlZmV0Y2ggaHJlZj1cIi9ibG9nXCI+PE9uZUxpbmtBPkJsb2c8L09uZUxpbmtBPjwvTGluaz5cbiAgICAgICAgICAgIDwvT25lTGluaz5cbiAgICAgICAgICAgIDxPbmVMaW5rPlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cIm9uZS1kcm9wZG93bi1saW5rXCI+XG4gICAgICAgICAgICAgICAgPExpbmsgaHJlZj1cIi9ub3VzLXJlam9pbmRyZVwiPjxPbmVMaW5rQSBpZD1cIm9wZW5BcHJvcG9zXCIgb25Nb3VzZUVudGVyPXt0aGlzLm9wZW5TZWxlY3RlZERyb3Bkb3dufSBjbGFzc05hbWU9XCJvbmUtbGlua1wiID7DgCBwcm9wb3M8L09uZUxpbmtBPjwvTGluaz5cbiAgICAgICAgICAgICAgICA8ZGl2IGlkPVwib3BlbkFwcm9wb3NcIiBjbGFzc05hbWU9e3RoaXMuc3RhdGUub3BlbkRyb3Bkb3duID09PSBcIm9wZW5BcHJvcG9zXCIgPyBcImFjdGl2ZS1kcm9wZG93bi1saW5rLWNvbnRhaW5lclwiIDogXCJkcm9wZG93bi1saW5rLWNvbnRhaW5lclwifSBvbk1vdXNlTGVhdmU9e3RoaXMuY2xvc2VTZWxlY3RlZERyb3Bkb3dufSA+XG4gICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cInRyaWFuZ2xlXCIgPjwvZGl2PlxuICAgICAgICAgICAgICAgICAgPExpbmsgcHJlZmV0Y2ggaHJlZj1cIi9ub3VzLXJlam9pbmRyZVwiPjxPbmVMaW5rQT5SZWNydXRlbWVudDwvT25lTGlua0E+PC9MaW5rPlxuICAgICAgICAgICAgICAgICAgPExpbmsgcHJlZmV0Y2ggaHJlZj1cIi9jb250YWN0XCI+PE9uZUxpbmtBPk5vdXMgY29udGFjdGVyPC9PbmVMaW5rQT48L0xpbms+XG4gICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPC9PbmVMaW5rPlxuICAgICAgICAgICAgey8qIDxPbmVMaW5rPlxuICAgICAgICAgICAgICA8TGluaz48T25lTGlua0Egc3R5bGU9e3sgb3BhY2l0eTogXCIwXCIgfX0+Q29udGFjdDwvT25lTGlua0E+PC9MaW5rPlxuICAgICAgICAgICAgPC9PbmVMaW5rPiAqL31cbiAgICAgICAgICA8L0hhbGZOYXZSaWdodD5cbiAgICAgICAgPC9NeU5hdj5cblxuICAgICAgICA8c3R5bGUganN4IGdsb2JhbD5cbiAgICAgICAgICB7YCAgICAgICAgICAgIFxuICAgICAgICAgIC8qIC0tLS0tLS0tLS0tLS0tLS0tRHJvcGRvd24gTmF2YmFyLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0gKi9cblxuICAgICAgICAgIC5hY3RpdmUtZHJvcGRvd24tbGluay1jb250YWluZXIge1xuICAgICAgICAgICAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgICAgICAgICAgIHdpZHRoOiAyNTBweDtcbiAgICAgICAgICAgICAgdG9wOiAzNXB4O1xuICAgICAgICAgICAgICBsZWZ0OiAtMTA4cHg7XG4gICAgICAgICAgICAgIHBhZGRpbmc6IDE5JTtcbiAgICAgICAgICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgICAgICAgICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICAgICAgICAgICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICAgICAgICAgICAgYmFja2dyb3VuZC1jb2xvcjogI2YyZjJlZDtcbiAgICAgICAgICAgICAgei1pbmRleDogMjtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICAuYWN0aXZlLWRyb3Bkb3duLWxpbmstY29udGFpbmVyIGF7XG4gICAgICAgICAgICBtYXJnaW46IDUlO1xuICAgICAgICAgIH1cbiAgICAgICAgICBcbiAgICAgICAgICAudHJpYW5nbGUge1xuICAgICAgICAgICAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgICAgICAgICAgIHRvcDogLTE1cHg7XG4gICAgICAgICAgICAgIHdpZHRoOiAwO1xuICAgICAgICAgICAgICBoZWlnaHQ6IDA7XG4gICAgICAgICAgICAgIGJvcmRlci1sZWZ0OiAxNXB4IHNvbGlkIHRyYW5zcGFyZW50O1xuICAgICAgICAgICAgICBib3JkZXItcmlnaHQ6IDE1cHggc29saWQgdHJhbnNwYXJlbnQ7XG4gICAgICAgICAgICAgIGJvcmRlci1ib3R0b206IDE1cHggc29saWQgI2YyZjJlZDtcbiAgICAgICAgICB9XG4gICAgICAgICAgXG4gICAgICAgICAgLmRyb3Bkb3duLWxpbmstY29udGFpbmVyIHtcbiAgICAgICAgICAgICAgZGlzcGxheTogbm9uZTtcbiAgICAgICAgICB9XG4gICAgICAgICAgXG4gICAgICAgICAgLm9uZS1kcm9wZG93bi1saW5rIHtcbiAgICAgICAgICAgICAgY3Vyc29yOiBwb2ludGVyO1xuICAgICAgICAgICAgICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gICAgICAgICAgICAgIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgICAgICAgICAgICAgdGV4dC1kZWNvcmF0aW9uOiBub25lO1xuICAgICAgICAgICAgICAvLyBmb250LWZhbWlseTogJ0JyYW5kb24tR3JvdGVzcXVlJztcbiAgICAgICAgICAgICAgZm9udC1zaXplOiAxN3B4O1xuICAgICAgICAgICAgICBmb250LXdlaWdodDogbm9ybWFsO1xuICAgICAgICAgICAgICBmb250LXN0eWxlOiBub3JtYWw7XG4gICAgICAgICAgICAgIGZvbnQtc3RyZXRjaDogbm9ybWFsO1xuICAgICAgICAgICAgICBsaW5lLWhlaWdodDogbm9ybWFsO1xuICAgICAgICAgICAgICBsZXR0ZXItc3BhY2luZzogbm9ybWFsO1xuICAgICAgICAgICAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gICAgICAgICAgICAgIGNvbG9yOiByZ2JhKDM2LCA0MSwgNDgsIDAuNik7XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgLm9uZS1kcm9wZG93bi1saW5rIGF7XG4gICAgICAgICAgICB0ZXh0LWRlY29yYXRpb246IG5vbmU7XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgXG4gICAgICAgICAgLmFjdGl2ZS1kcm9wZG93bi1saW5rLWNvbnRhaW5lciAub25lLWxpbmsge1xuICAgICAgICAgICAgICBtYXJnaW46IDUlO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIEBtZWRpYSAobWF4LXdpZHRoOiA3NjhweCl7XG4gICAgICAgICAgICAuc3VtbWFyeS1jb250YWluZXJ7XG4gICAgICAgICAgICAgIGRpc3BsYXk6IG5vbmU7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgYH1cbiAgICAgICAgPC9zdHlsZT5cbiAgICAgIDwvUmVhY3QuRnJhZ21lbnQ+XG4gICAgKTtcbiAgfVxufVxuXG5leHBvcnQgZGVmYXVsdCBOYXZpZ2F0aW9uO1xuXG5jb25zdCBNeU5hdiA9IHN0eWxlZChOYXZiYXIpYFxuICAgICAgd2lkdGg6IDkwJTtcbiAgICAgIHBhZGRpbmc6IDAgNSU7XG4gICAgICBoZWlnaHQ6IDE3NHB4O1xuICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcbiAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgICB0cmFuc2l0aW9uOiBhbGwgMC43cztcbiAgICAgIGJhY2tncm91bmQtY29sb3I6IHdoaXRlO1xuICBAbWVkaWEgKG1heC13aWR0aDogNzY4cHgpe1xuICAgICAgICAgIGRpc3BsYXk6IG5vbmU7XG4gICAgICB9XG4gICAgYFxuY29uc3QgT25lTGluayA9IHN0eWxlZChJdGVtKWBcbiAgICBjdXJzb3I6IHBvaW50ZXI7XG4gICAgbGlzdC1zdHlsZS10eXBlOiBub25lO1xuICAgIG9wYWNpdHk6IDA7XG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xuICAgIFxuICAgIGBcbmNvbnN0IE9uZUxpbmtBID0gc3R5bGVkLmFgXG4gICAgICBkaXNwbGF5OiBibG9jaztcbiAgICAgIHdoaXRlLXNwYWNlOiBub3dyYXA7XG4gICAgICB0ZXh0LWRlY29yYXRpb246IG5vbmU7XG4gICAgICBmb250LWZhbWlseTogQXZlcnRhO1xuICAgICAgZm9udC1zaXplOiAxN3B4O1xuICAgICAgZm9udC13ZWlnaHQ6IG5vcm1hbDtcbiAgICAgIGZvbnQtc3R5bGU6IG5vcm1hbDtcbiAgICAgIGZvbnQtc3RyZXRjaDogbm9ybWFsO1xuICAgICAgbGluZS1oZWlnaHQ6IG5vcm1hbDtcbiAgICAgIGxldHRlci1zcGFjaW5nOiBub3JtYWw7XG4gICAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gICAgICBjb2xvcjogdmFyKC0tZGFyay1ncmV5KTtcbiAgICAgIDpob3ZlciB7XG4gICAgICBjb2xvcjogI2ZlYjUyMztcbiAgICB9XG4gICAgYFxuY29uc3QgSGFsZk5hdiA9IHN0eWxlZC5kaXZgXG4gICAgd2lkdGg6IDMzJTtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgIGBcblxuY29uc3QgSGFsZk5hdlJpZ2h0ID0gc3R5bGVkLmRpdmBcbiAgICB3aWR0aDogMzUlO1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG5gIl19 */\n/*@ sourceURL=/home/zamama/code/01-Projects/01-NextJsWebsites/la-rochelle-optique/components/Desktop-navigation.js */"));
    }
  }]);

  return Navigation;
}(react__WEBPACK_IMPORTED_MODULE_9__["Component"]);

/* harmony default export */ __webpack_exports__["default"] = (Navigation);
var MyNav = styled_components__WEBPACK_IMPORTED_MODULE_12___default()(Navbar)(_templateObject());
var OneLink = styled_components__WEBPACK_IMPORTED_MODULE_12___default()(Item)(_templateObject2());
var OneLinkA = styled_components__WEBPACK_IMPORTED_MODULE_12___default.a.a(_templateObject3());
var HalfNav = styled_components__WEBPACK_IMPORTED_MODULE_12___default.a.div(_templateObject4());
var HalfNavRight = styled_components__WEBPACK_IMPORTED_MODULE_12___default.a.div(_templateObject5());

/***/ }),

/***/ "./components/GreenParagraphLunettes/index.js":
/*!****************************************************!*\
  !*** ./components/GreenParagraphLunettes/index.js ***!
  \****************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral */ "./node_modules/@babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral.js");
/* harmony import */ var styled_jsx_style__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! styled-jsx/style */ "./node_modules/styled-jsx/style.js");
/* harmony import */ var styled_jsx_style__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(styled_jsx_style__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! styled-components */ "styled-components");
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(styled_components__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! next/link */ "./node_modules/next/link.js");
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(next_link__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var react_plx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react-plx */ "react-plx");
/* harmony import */ var react_plx__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(react_plx__WEBPACK_IMPORTED_MODULE_5__);



function _templateObject10() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\nwidth: 150px;\n"]);

  _templateObject10 = function _templateObject10() {
    return data;
  };

  return data;
}

function _templateObject9() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\ndisplay: block;\nz-index: ", ";\nwidth: 100%;\nheight: 100%;\n"]);

  _templateObject9 = function _templateObject9() {
    return data;
  };

  return data;
}

function _templateObject8() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\n    text-decoration: none;\n    padding: 15px 20px;\n    font-size: 17px;\n    font-weight: normal;\n    font-style: normal;\n    font-stretch: normal;\n    line-height: 1.06;\n    letter-spacing: normal;\n    text-align: center;\n    border: solid 1px #ffffff;\n    border-radius: 15px;\n    color: #ffffff;\n    transition: all 0.5s ease;\n    cursor: pointer;\n    &:hover {\n    background-color: white;\n    color: var(--dark-blue-grey);\n    }\n"]);

  _templateObject8 = function _templateObject8() {
    return data;
  };

  return data;
}

function _templateObject7() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\n@media (max-width: 768px){\nwidth: 90%;\n margin: 0 5% 10%;\n}\n"]);

  _templateObject7 = function _templateObject7() {
    return data;
  };

  return data;
}

function _templateObject6() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\nwidth: 60%;\ntext-align: ", ";\ncolor: var(--dark-grey);\n@media (max-width: 768px){\n\n}\n"]);

  _templateObject6 = function _templateObject6() {
    return data;
  };

  return data;
}

function _templateObject5() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\nwidth: 60%;\nmargin-top: 0;\ntext-align: ", ";\ncolor: #ffffff;\n@media (max-width: 768px){\nfont-size: 40px;\nwidth: 90%; \nmargin: 10% 5%;\nline-height: 1.2;\n}\n"]);

  _templateObject5 = function _templateObject5() {
    return data;
  };

  return data;
}

function _templateObject4() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\nwidth: 60%;\nposition: relative;\npadding-left: 20%;\ndisplay: flex;\nflex-direction: column;\n@media (max-width: 768px){\n    width: 100%;\n    justify-content: center;\n    padding-left: 0;\n    padding-bottom: 10%;\n}\n"]);

  _templateObject4 = function _templateObject4() {
    return data;
  };

  return data;
}

function _templateObject3() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\nwidth: 40%;\n@media (max-width: 768px){\n    width: 100%;\n}\n"]);

  _templateObject3 = function _templateObject3() {
    return data;
  };

  return data;
}

function _templateObject2() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\ndisplay: flex;\njustify-content: center;\nalign-items: center;\n@media (max-width: 768px){\n    width: 100%;\n    flex-direction: column;\n}\n"]);

  _templateObject2 = function _templateObject2() {
    return data;
  };

  return data;
}

function _templateObject() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\nwidth: 100%;\nbackground-color: var(--dark-blue-grey);\n"]);

  _templateObject = function _templateObject() {
    return data;
  };

  return data;
}





var parallaxYellowAsset = [{
  start: 'self',
  duration: 800,
  properties: [{
    startValue: 150,
    endValue: 0,
    property: 'translateY'
  }, {
    startValue: 0.3,
    endValue: 1,
    property: 'scale'
  }]
}];

var GreenBlocText = function GreenBlocText(props) {
  return react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(Bloc, null, react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(Wrapper, null, react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(BlocLeft, null, react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(Image, {
    zindex: props.zindex,
    src: props.image
  })), react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(BlocRight, null, react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(Title, {
    align: props.align
  }, props.title), react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(Paragraph, {
    align: props.align
  }, props.paragraph), react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(LinkButton, null, react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_4___default.a, {
    href: props.href
  }, react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(LinkButtonA, null, props.button))), react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(react_plx__WEBPACK_IMPORTED_MODULE_5___default.a, {
    className: "Lunettes-YellowAsset",
    parallaxData: parallaxYellowAsset
  }, react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(YellowImage, {
    src: "/static/images/PageEquipe/Equipe_sectionlunettes_icon_parallaxtriangle.svg"
  })))), react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(styled_jsx_style__WEBPACK_IMPORTED_MODULE_1___default.a, {
    id: "795865986"
  }, ".Lunettes-YellowAsset{position:absolute;left:-55px;}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9ob21lL3phbWFtYS9jb2RlLzAxLVByb2plY3RzLzAxLU5leHRKc1dlYnNpdGVzL2xhLXJvY2hlbGxlLW9wdGlxdWUvY29tcG9uZW50cy9HcmVlblBhcmFncmFwaEx1bmV0dGVzL2luZGV4LmpzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQTZDaUIsQUFHMkMsa0JBQ1AsV0FDZiIsImZpbGUiOiIvaG9tZS96YW1hbWEvY29kZS8wMS1Qcm9qZWN0cy8wMS1OZXh0SnNXZWJzaXRlcy9sYS1yb2NoZWxsZS1vcHRpcXVlL2NvbXBvbmVudHMvR3JlZW5QYXJhZ3JhcGhMdW5ldHRlcy9pbmRleC5qcyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBSZWFjdCwgeyBDb21wb25lbnQgfSBmcm9tICdyZWFjdCc7XG5pbXBvcnQgc3R5bGVkIGZyb20gXCJzdHlsZWQtY29tcG9uZW50c1wiXG5pbXBvcnQgTGluayBmcm9tIFwibmV4dC9saW5rXCJcbmltcG9ydCBQbHggZnJvbSAncmVhY3QtcGx4JztcblxuXG5jb25zdCBwYXJhbGxheFllbGxvd0Fzc2V0ID0gW1xuICAgIHtcbiAgICAgICAgc3RhcnQ6ICdzZWxmJyxcbiAgICAgICAgZHVyYXRpb246IDgwMCxcbiAgICAgICAgcHJvcGVydGllczogW1xuICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgIHN0YXJ0VmFsdWU6IDE1MCxcbiAgICAgICAgICAgICAgICBlbmRWYWx1ZTogMCxcbiAgICAgICAgICAgICAgICBwcm9wZXJ0eTogJ3RyYW5zbGF0ZVknLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICBzdGFydFZhbHVlOiAwLjMsXG4gICAgICAgICAgICAgICAgZW5kVmFsdWU6IDEsXG4gICAgICAgICAgICAgICAgcHJvcGVydHk6ICdzY2FsZScsXG4gICAgICAgICAgICB9LFxuICAgICAgICBdLFxuICAgIH0sXG5dO1xuXG5cbmNvbnN0IEdyZWVuQmxvY1RleHQgPSAocHJvcHMpID0+IHtcbiAgICByZXR1cm4gKFxuICAgICAgICA8QmxvYyA+XG4gICAgICAgICAgICA8V3JhcHBlcj5cbiAgICAgICAgICAgICAgICA8QmxvY0xlZnQ+XG4gICAgICAgICAgICAgICAgICAgIDxJbWFnZSB6aW5kZXg9e3Byb3BzLnppbmRleH0gc3JjPXtwcm9wcy5pbWFnZX0gLz5cbiAgICAgICAgICAgICAgICA8L0Jsb2NMZWZ0PlxuICAgICAgICAgICAgICAgIDxCbG9jUmlnaHQ+XG4gICAgICAgICAgICAgICAgICAgIDxUaXRsZSBhbGlnbj17cHJvcHMuYWxpZ259ID57cHJvcHMudGl0bGV9PC9UaXRsZT5cbiAgICAgICAgICAgICAgICAgICAgPFBhcmFncmFwaCBhbGlnbj17cHJvcHMuYWxpZ259ID57cHJvcHMucGFyYWdyYXBofTwvUGFyYWdyYXBoPlxuICAgICAgICAgICAgICAgICAgICA8TGlua0J1dHRvbj5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxMaW5rIGhyZWY9e3Byb3BzLmhyZWZ9PjxMaW5rQnV0dG9uQT57cHJvcHMuYnV0dG9ufTwvTGlua0J1dHRvbkE+PC9MaW5rPlxuICAgICAgICAgICAgICAgICAgICA8L0xpbmtCdXR0b24+XG4gICAgICAgICAgICAgICAgICAgIDxQbHggY2xhc3NOYW1lPSdMdW5ldHRlcy1ZZWxsb3dBc3NldCcgcGFyYWxsYXhEYXRhPXtwYXJhbGxheFllbGxvd0Fzc2V0fT5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxZZWxsb3dJbWFnZSBzcmM9Jy9zdGF0aWMvaW1hZ2VzL1BhZ2VFcXVpcGUvRXF1aXBlX3NlY3Rpb25sdW5ldHRlc19pY29uX3BhcmFsbGF4dHJpYW5nbGUuc3ZnJyAvPlxuICAgICAgICAgICAgICAgICAgICA8L1BseD5cbiAgICAgICAgICAgICAgICA8L0Jsb2NSaWdodD5cbiAgICAgICAgICAgIDwvV3JhcHBlcj5cbiAgICAgICAgICAgIDxzdHlsZSBqc3ggZ2xvYmFsPlxuICAgICAgICAgICAgICAgIHtgXG4gICAgICAgICAgICAgICAgICAgIC5MdW5ldHRlcy1ZZWxsb3dBc3NldHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGxlZnQ6IC01NXB4O1xuICAgICAgICAgICAgICAgICAgICB9ICAgICAgICAgICAgICAgICAgICBcbiAgICAgICAgICAgICAgICAgICAgYH1cbiAgICAgICAgICAgIDwvc3R5bGU+XG4gICAgICAgIDwvQmxvYz5cbiAgICApO1xufVxuXG5leHBvcnQgZGVmYXVsdCBHcmVlbkJsb2NUZXh0O1xuXG5jb25zdCBCbG9jID0gc3R5bGVkLmRpdmBcbndpZHRoOiAxMDAlO1xuYmFja2dyb3VuZC1jb2xvcjogdmFyKC0tZGFyay1ibHVlLWdyZXkpO1xuYFxuY29uc3QgV3JhcHBlciA9IHN0eWxlZC5kaXZgXG5kaXNwbGF5OiBmbGV4O1xuanVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG5hbGlnbi1pdGVtczogY2VudGVyO1xuQG1lZGlhIChtYXgtd2lkdGg6IDc2OHB4KXtcbiAgICB3aWR0aDogMTAwJTtcbiAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xufVxuYFxuY29uc3QgQmxvY0xlZnQgPSBzdHlsZWQuZGl2YFxud2lkdGg6IDQwJTtcbkBtZWRpYSAobWF4LXdpZHRoOiA3NjhweCl7XG4gICAgd2lkdGg6IDEwMCU7XG59XG5gXG5jb25zdCBCbG9jUmlnaHQgPSBzdHlsZWQuZGl2YFxud2lkdGg6IDYwJTtcbnBvc2l0aW9uOiByZWxhdGl2ZTtcbnBhZGRpbmctbGVmdDogMjAlO1xuZGlzcGxheTogZmxleDtcbmZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG5AbWVkaWEgKG1heC13aWR0aDogNzY4cHgpe1xuICAgIHdpZHRoOiAxMDAlO1xuICAgIGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICAgIHBhZGRpbmctbGVmdDogMDtcbiAgICBwYWRkaW5nLWJvdHRvbTogMTAlO1xufVxuYFxuXG5jb25zdCBUaXRsZSA9IHN0eWxlZC5oMmBcbndpZHRoOiA2MCU7XG5tYXJnaW4tdG9wOiAwO1xudGV4dC1hbGlnbjogJHtwcm9wcyA9PiBwcm9wcy5hbGlnbiA9PSAnY2VudGVyJyA/ICdjZW50ZXInIDogJ2xlZnQnfTtcbmNvbG9yOiAjZmZmZmZmO1xuQG1lZGlhIChtYXgtd2lkdGg6IDc2OHB4KXtcbmZvbnQtc2l6ZTogNDBweDtcbndpZHRoOiA5MCU7IFxubWFyZ2luOiAxMCUgNSU7XG5saW5lLWhlaWdodDogMS4yO1xufVxuYFxuY29uc3QgUGFyYWdyYXBoID0gc3R5bGVkLnBgXG53aWR0aDogNjAlO1xudGV4dC1hbGlnbjogJHtwcm9wcyA9PiBwcm9wcy5hbGlnbiA9PSAnY2VudGVyJyA/ICdjZW50ZXInIDogJ2xlZnQnfTtcbmNvbG9yOiB2YXIoLS1kYXJrLWdyZXkpO1xuQG1lZGlhIChtYXgtd2lkdGg6IDc2OHB4KXtcblxufVxuYFxuXG5jb25zdCBMaW5rQnV0dG9uID0gc3R5bGVkLmRpdmBcbkBtZWRpYSAobWF4LXdpZHRoOiA3NjhweCl7XG53aWR0aDogOTAlO1xuIG1hcmdpbjogMCA1JSAxMCU7XG59XG5gXG5cbmNvbnN0IExpbmtCdXR0b25BID0gc3R5bGVkLmFgXG4gICAgdGV4dC1kZWNvcmF0aW9uOiBub25lO1xuICAgIHBhZGRpbmc6IDE1cHggMjBweDtcbiAgICBmb250LXNpemU6IDE3cHg7XG4gICAgZm9udC13ZWlnaHQ6IG5vcm1hbDtcbiAgICBmb250LXN0eWxlOiBub3JtYWw7XG4gICAgZm9udC1zdHJldGNoOiBub3JtYWw7XG4gICAgbGluZS1oZWlnaHQ6IDEuMDY7XG4gICAgbGV0dGVyLXNwYWNpbmc6IG5vcm1hbDtcbiAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gICAgYm9yZGVyOiBzb2xpZCAxcHggI2ZmZmZmZjtcbiAgICBib3JkZXItcmFkaXVzOiAxNXB4O1xuICAgIGNvbG9yOiAjZmZmZmZmO1xuICAgIHRyYW5zaXRpb246IGFsbCAwLjVzIGVhc2U7XG4gICAgY3Vyc29yOiBwb2ludGVyO1xuICAgICY6aG92ZXIge1xuICAgIGJhY2tncm91bmQtY29sb3I6IHdoaXRlO1xuICAgIGNvbG9yOiB2YXIoLS1kYXJrLWJsdWUtZ3JleSk7XG4gICAgfVxuYFxuXG5jb25zdCBJbWFnZSA9IHN0eWxlZC5pbWdgXG5kaXNwbGF5OiBibG9jaztcbnotaW5kZXg6ICR7cHJvcHMgPT4gcHJvcHMuemluZGV4ID8gcHJvcHMuemluZGV4IDogMH07XG53aWR0aDogMTAwJTtcbmhlaWdodDogMTAwJTtcbmBcbmNvbnN0IFllbGxvd0ltYWdlID0gc3R5bGVkLmltZ2BcbndpZHRoOiAxNTBweDtcbmAiXX0= */\n/*@ sourceURL=/home/zamama/code/01-Projects/01-NextJsWebsites/la-rochelle-optique/components/GreenParagraphLunettes/index.js */"));
};

/* harmony default export */ __webpack_exports__["default"] = (GreenBlocText);
var Bloc = styled_components__WEBPACK_IMPORTED_MODULE_3___default.a.div(_templateObject());
var Wrapper = styled_components__WEBPACK_IMPORTED_MODULE_3___default.a.div(_templateObject2());
var BlocLeft = styled_components__WEBPACK_IMPORTED_MODULE_3___default.a.div(_templateObject3());
var BlocRight = styled_components__WEBPACK_IMPORTED_MODULE_3___default.a.div(_templateObject4());
var Title = styled_components__WEBPACK_IMPORTED_MODULE_3___default.a.h2(_templateObject5(), function (props) {
  return props.align == 'center' ? 'center' : 'left';
});
var Paragraph = styled_components__WEBPACK_IMPORTED_MODULE_3___default.a.p(_templateObject6(), function (props) {
  return props.align == 'center' ? 'center' : 'left';
});
var LinkButton = styled_components__WEBPACK_IMPORTED_MODULE_3___default.a.div(_templateObject7());
var LinkButtonA = styled_components__WEBPACK_IMPORTED_MODULE_3___default.a.a(_templateObject8());
var Image = styled_components__WEBPACK_IMPORTED_MODULE_3___default.a.img(_templateObject9(), function (props) {
  return props.zindex ? props.zindex : 0;
});
var YellowImage = styled_components__WEBPACK_IMPORTED_MODULE_3___default.a.img(_templateObject10());

/***/ }),

/***/ "./components/Layout/index.js":
/*!************************************!*\
  !*** ./components/Layout/index.js ***!
  \************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral */ "./node_modules/@babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/classCallCheck */ "./node_modules/@babel/runtime-corejs2/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/createClass */ "./node_modules/@babel/runtime-corejs2/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/possibleConstructorReturn */ "./node_modules/@babel/runtime-corejs2/helpers/esm/possibleConstructorReturn.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/getPrototypeOf */ "./node_modules/@babel/runtime-corejs2/helpers/esm/getPrototypeOf.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/assertThisInitialized */ "./node_modules/@babel/runtime-corejs2/helpers/esm/assertThisInitialized.js");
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










function _templateObject12() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\nmargin-left: 20%;\n@media (max-width: 768px){\n  margin-left: 0;\n  margin-right: 55px;\n  margin-top: -5px;\n}\n"]);

  _templateObject12 = function _templateObject12() {
    return data;
  };

  return data;
}

function _templateObject11() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\ndisplay: none;\n@media (max-width: 768px){\ndisplay: block;\nwidth: 70px;\nposition: absolute;\ntop: 20px;\nleft: 20px;\n}\n"]);

  _templateObject11 = function _templateObject11() {
    return data;
  };

  return data;
}

function _templateObject10() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\ndisplay: flex;\njustify-content: space-between;\nwidth: 20%;\n@media (max-width: 768px){\nwidth: 60%;\n}\n"]);

  _templateObject10 = function _templateObject10() {
    return data;
  };

  return data;
}

function _templateObject9() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\n  font-family: Averta;\n  font-size: 13px;\n  font-weight: normal;\n  font-style: normal;\n  font-stretch: normal;\n  line-height: 2.23;\n  letter-spacing: normal;\n  color: var(--dark-grey);\n"]);

  _templateObject9 = function _templateObject9() {
    return data;
  };

  return data;
}

function _templateObject8() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\nheight: 100px;\nwidth: 70%;\ndisplay: flex;\njustify-content: space-between;\nalign-items: center;\n@media (max-width: 768px){\nflex-direction: column;\nheight: 167px;\njustify-content: space-evenly;\nwidth: 80%;\n}\n\n"]);

  _templateObject8 = function _templateObject8() {
    return data;
  };

  return data;
}

function _templateObject7() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\ntext-decoration: none;\n  font-family: Averta;\n  font-size: 17px;\n  font-weight: normal;\n  font-style: normal;\n  font-stretch: normal;\n  line-height: 1.71;\n  letter-spacing: normal;\n  color: var(--dark-grey);\n  list-style-type: none;\n  cursor: pointer;\n  "]);

  _templateObject7 = function _templateObject7() {
    return data;
  };

  return data;
}

function _templateObject6() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\nmargin-top: 0;\nfont-family: Averta;\n  font-size: 17px;\n  font-weight: bold;\n  font-style: normal;\n  font-stretch: normal;\n  line-height: 1.24;\n  letter-spacing: normal;\n  color: var(--dark-grey);\n"]);

  _templateObject6 = function _templateObject6() {
    return data;
  };

  return data;
}

function _templateObject5() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\ndisplay: flex;\nflex-direction: column;\n@media (max-width: 768px){\n  width: 45%;\n  padding: 0;\n  margin-left: 5%;\n}\n"]);

  _templateObject5 = function _templateObject5() {
    return data;
  };

  return data;
}

function _templateObject4() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\nwidth: 60%;\ndisplay: flex;\njustify-content: space-between;\n@media (max-width: 768px){\nwidth: auto;\njustify-content: flex-start;\n  flex-wrap: wrap;\n}\n"]);

  _templateObject4 = function _templateObject4() {
    return data;
  };

  return data;
}

function _templateObject3() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\nwidth: 40%;\n@media (max-width: 768px){\n  width: auto;\n  flex-wrap: wrap;\n}\n"]);

  _templateObject3 = function _templateObject3() {
    return data;
  };

  return data;
}

function _templateObject2() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\nwidth: 70%;\npadding: 0 15%;\nheight: 350px;\nbackground-image: url('/static/images/Beige_background-min.png');\nbackground-position: cover;\ndisplay: flex;\njustify-content: space-between;\nalign-items: center;\n@media (max-width: 768px){\n  height: 640px;\n  flex-direction: column;\n  width: 100%;\njustify-content: space-evenly;\n}\n"]);

  _templateObject2 = function _templateObject2() {
    return data;
  };

  return data;
}

function _templateObject() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\nheight: 450px;\nwidth: 100vw;\ndisplay: flex;\nflex-direction:column;\nalign-items: center;\njustify-content: flex-end;\n@media (max-width: 768px){\n height: auto;\n}\n\n"]);

  _templateObject = function _templateObject() {
    return data;
  };

  return data;
}












 // 
// GTM-ND5LH2S

var Layout =
/*#__PURE__*/
function (_Component) {
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__["default"])(Layout, _Component);

  function Layout(props) {
    var _this;

    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_1__["default"])(this, Layout);

    _this = Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_3__["default"])(this, Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_4__["default"])(Layout).call(this, props));

    Object(_babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_7__["default"])(Object(_babel_runtime_corejs2_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_5__["default"])(_this), "drawerToggleClickHandler", function () {
      _this.setState(function (prevState) {
        return {
          slideDrawerOpen: !prevState.slideDrawerOpen
        };
      });
    });

    Object(_babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_7__["default"])(Object(_babel_runtime_corejs2_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_5__["default"])(_this), "backdropClickHandler", function () {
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

  Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_2__["default"])(Layout, [{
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
        backdrop = react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(_myNavBar_Backdrop_Backdrop__WEBPACK_IMPORTED_MODULE_15__["default"], {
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
      return react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_9___default.a.Fragment, null, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_head__WEBPACK_IMPORTED_MODULE_11___default.a, null, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(_Abstract_TagManager_ScrollLocator__WEBPACK_IMPORTED_MODULE_18__["default"], null), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(_Abstract_TagManager__WEBPACK_IMPORTED_MODULE_17__["default"], {
        gtmId: "GTM-ND5LH2S"
      }), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("title", {
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      }, title), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("meta", {
        name: "description",
        content: description,
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      }), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("meta", {
        property: "og:title",
        content: ogTitle,
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      }), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("meta", {
        property: "og:description",
        content: ogDescription,
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      }), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("meta", {
        property: "og:image",
        content: ogImage && ogImage.url,
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      }), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("meta", {
        property: "og:image:alt",
        content: ogImage && ogImage.alt,
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      }), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("meta", {
        property: "og:url",
        content: ogUrl,
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      })), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("header", {
        id: "header",
        ref: this.layoutRef,
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]]) + " " + "fixed-header"
      }, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("div", {
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]]) + " " + "header-wrapper"
      }, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(_Desktop_navigation__WEBPACK_IMPORTED_MODULE_12__["default"], null), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(LinkContainer, null, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_10___default.a, {
        href: "tel:0546415880"
      }, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("a", {
        style: {
          padding: "10px 15px",
          fontSize: "13px"
        },
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]]) + " " + "btn"
      }, "05 46 41 58 80"))), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_10___default.a, {
        prefetch: true,
        href: "/"
      }, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(ImageLogo, {
        src: "/static/images/Navbar_icon_logo.svg",
        alt: "menu-icon"
      })), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(_myNavBar_Toolbar_Toolbar__WEBPACK_IMPORTED_MODULE_13__["default"], {
        drawerClickHandler: this.drawerToggleClickHandler
      }), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(_myNavBar_SlideDrawer_SlideDrawer__WEBPACK_IMPORTED_MODULE_14__["default"], {
        show: this.state.slideDrawerOpen,
        click: this.backdropClickHandler
      }), backdrop)), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("div", {
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]]) + " " + "header-banner-container"
      }, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("img", {
        src: bannerImage ? this.state.displayMobile && bannerImage.mobile ? bannerImage.mobile.url : bannerImage.url : "",
        alt: bannerImage ? bannerImage.alt : "banner image",
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]]) + " " + "banner-img-right"
      }), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("img", {
        src: bannerImageLeft ? this.state.displayMobile && bannerImageLeft.mobile ? bannerImageLeft.mobile.url : bannerImageLeft.url : "/static/images/HomePage/Section1/Homepage_herosection_img_leftplant.png",
        alt: bannerImageLeft ? bannerImageLeft.alt : "banner image",
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]]) + " " + "banner-img-left"
      }), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("div", {
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]]) + " " + "header-title-container"
      }, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("h4", {
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      }, bannerSub), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("h1", {
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      }, bannerTitle))), children, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(Footer, null, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(FooterMain, null, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(LogoConatiner, null, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("img", {
        src: "/static/images/Navbar_icon_logo.svg",
        alt: "logo La rochelle optique",
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      })), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(ListConatiner, null, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(List, null, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(ListTitle, null, "Services"), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_10___default.a, {
        href: "/maison"
      }, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(ListeElement, null, "La maison")), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_10___default.a, {
        href: "/equipe"
      }, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(ListeElement, null, "L'\xE9quipe")), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_10___default.a, {
        href: "services"
      }, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(ListeElement, null, "Services")), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_10___default.a, {
        href: "/blog"
      }, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(ListeElement, null, "Blog")), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_10___default.a, {
        href: "/nous-rejoindre"
      }, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(ListeElement, null, "Recrutement")), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_10___default.a, {
        href: "/contact"
      }, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(ListeElement, null, "Nous contacter"))), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(List, null, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(ListTitle, null, "Produits"), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_10___default.a, {
        href: this.state.displayMobile ? "lunettes-genre-mobile?type=".concat("Homme") : "lunettes-genre?type=".concat("Homme")
      }, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(ListeElement, null, "Hommes")), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_10___default.a, {
        href: this.state.displayMobile ? "lunettes-genre-mobile?type=".concat("Femme") : "lunettes-genre?type=".concat("Femme")
      }, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(ListeElement, null, "Femmes")), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_10___default.a, {
        href: this.state.displayMobile ? "lunettes-genre-mobile?type=".concat("Enfant") : "lunettes-genre?type=".concat("Enfant")
      }, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(ListeElement, null, "Enfants")), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_10___default.a, {
        href: "/marques"
      }, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(ListeElement, null, "Marques")), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_10___default.a, {
        href: "/verres"
      }, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(ListeElement, null, "Verres"))), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(List, null, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(ListTitle, null, "L\xE9gal"), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_10___default.a, {
        href: "/politique-de-confidentialite"
      }, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(ListeElement, null, "Confidentialit\xE9")), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_10___default.a, {
        href: "/cookies"
      }, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(ListeElement, null, "Cookies"))))), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(FooterBottom, null, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(BottomText, null, "\xA9 2020 La Rochelle Optique \u2022 Tous droits r\xE9serv\xE9s"), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(BottomLogos, null, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("a", {
        target: "_blank",
        href: "https://www.facebook.com/Larochelleoptique/",
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      }, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("img", {
        src: "/static/images/Footer/Homepage_footersection_icon_facebook.png",
        alt: "facebook logo",
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      })), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("a", {
        target: "_blank",
        href: "https://instagram.com/larochelleoptique?igshid=1pb9rz4jrduwg",
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      }, react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement("img", {
        src: "/static/images/Footer/Homepage_footersection_icon_instagram.png",
        alt: "instagram logo",
        className: styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a.dynamic([["95390794", [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']]])
      }))))), react__WEBPACK_IMPORTED_MODULE_9___default.a.createElement(styled_jsx_style__WEBPACK_IMPORTED_MODULE_8___default.a, {
        id: "95390794",
        dynamic: [home ? 'none' : 'block', white ? 'white' : '#f2f2ed', titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg']
      }, "body{background-color:transparent;margin:0;}header{display:block;width:100vw;z-index:2;-webkit-transition:all 0.5s;transition:all 0.5s;background-color:#f2f2ed;}.header-wrapper{width:100%;margin:0;background-color:#f2f2ed;}.header-banner-container{display:".concat(home ? 'none' : 'block', ";height:430px;background-color:").concat(white ? 'white' : '#f2f2ed', ";background-image:url('/static/images/Beige_background-min.png');background-position:cover;background-size:cover;width:100vw;position:relative;}.header-banner-container .banner-img-right{position:absolute;right:0;top:0;width:484px;}.header-banner-container .banner-img-left{position:absolute;left:0;top:0;width:264px;height:430px;}.header-title-container{display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-box-pack:center;-webkit-justify-content:center;-ms-flex-pack:center;justify-content:center;-webkit-align-items:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-flex-direction:column;-ms-flex-direction:column;flex-direction:column;width:100%;height:100%;}.header-title-container h1{margin:0;font-family:Averta;font-size:66px;font-weight:900;font-style:normal;font-stretch:normal;line-height:1.03;-webkit-letter-spacing:normal;-moz-letter-spacing:normal;-ms-letter-spacing:normal;letter-spacing:normal;text-align:center;color:var(--dark-blue-grey);border-bottom:40px solid;border-image:url(").concat(titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg', ") 40;}.header-title-container h4{margin-top:0;font-family:GTSectraDisplayTrial;font-size:20px;font-weight:bold;font-style:normal;font-stretch:normal;line-height:normal;-webkit-letter-spacing:6.3px;-moz-letter-spacing:6.3px;-ms-letter-spacing:6.3px;letter-spacing:6.3px;text-align:center;color:var(--pastel-red);}.header-wrapper .btn{display:none;}@media (max-width:768px){header .logo-home{padding-left:0;}header .logo-home img{width:150px;}.header-wrapper{height:90px;background-color:white;position:fixed;top:0;left:0;z-index:1000;display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-box-pack:end;-webkit-justify-content:flex-end;-ms-flex-pack:end;justify-content:flex-end;-webkit-align-items:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;}.header-title-container{-webkit-box-pack:start;-webkit-justify-content:flex-start;-ms-flex-pack:start;justify-content:flex-start;}.header-title-container h4{margin-top:60px;}.header-banner-container{margin-top:90px;height:475px;background-image:url('/static/images/background_mobile.png');background-size:cover;}.header-banner-container .banner-img-right{position:absolute;right:0;top:142px;width:375px;}.header-banner-container .banner-img-left{display:none;position:absolute;left:0;top:auto;bottom:10%;width:90px;height:auto;}.header-title-container h1{font-size:45px;}.header-title-container h4{font-size:15px;}.header-wrapper .btn{display:block;border:solid 1px var(--dark-blue-grey);color:var(--dark-blue-grey);}.header-wrapper .btn:hover{color:white;}}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9ob21lL3phbWFtYS9jb2RlLzAxLVByb2plY3RzLzAxLU5leHRKc1dlYnNpdGVzL2xhLXJvY2hlbGxlLW9wdGlxdWUvY29tcG9uZW50cy9MYXlvdXQvaW5kZXguanMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBeUwyQixBQUc0QyxBQUtmLEFBUUgsQUFNMEIsQUFXbkIsQUFPQSxBQVFMLEFBU0osQUFlSSxBQWFBLEFBUUksQUFHSCxBQUlFLEFBWWEsQUFJWCxBQUlGLEFBUUUsQUFPTCxBQVdJLEFBSUEsQUFLRCxBQU1GLFNBdkdLLEVBekNWLENBZ0ZULEFBSTJCLEFBNkQzQixDQXpGaUMsQUFhbkMsQUFrRG9CLENBL0hOLEFBbUo2QixDQTlEekMsQUFxREEsQUFJQSxDQWxDQSxBQUlhLEVBdkZMLEFBT0QsQUF3RkMsRUEvR2lCLEtBd0JuQixDQWhDSSxBQXlCSixBQStGSSxFQXZFSyxDQXZETixBQXNIb0QsRUEvRWpELEFBOEZMLENBckdLLEdBa0VPLENBM0ZDLEFBd0hSLENBNUdDLENBbEJmLEFBcUlXLEtBOUZJLEFBZ0JHLENBdkJsQixDQWxCQSxDQXVEaUIsQ0FpRUosQ0FQYixFQTVHZ0QsQUErRXBDLEdBc0RvQixHQWhIaEMsQUEyRGEsRUFvQ0EsQ0EvRU8sRUFjRCxFQThCQSxNQW9DTCxLQTVGVyxFQXlETixDQTVDRyxDQWNGLEdBa0VwQixBQWdCRSxHQWxKeUIsTUErR0gsTUFsRzBDLEFBb0Q1QyxDQWRILFFBa0RqQixJQXBHRixHQStHRSxFQTVEc0IsRUFjSCxtQkFDRSxlQTRCUSxVQWpGSCxhQXdCUCxhQXZCRyxzQkFDVixXQXFDTSxDQXBDQSxnQkFtREEsQ0FkVSxDQXBDOUIsU0E4RXlCLE9BM0JDLFdBZEMsQ0FoQkgsWUErQnhCLFlBZG9ELGtEQUNwRCxBQXdDSSxJQXpEUyxXQUNDLFlBQ2QiLCJmaWxlIjoiL2hvbWUvemFtYW1hL2NvZGUvMDEtUHJvamVjdHMvMDEtTmV4dEpzV2Vic2l0ZXMvbGEtcm9jaGVsbGUtb3B0aXF1ZS9jb21wb25lbnRzL0xheW91dC9pbmRleC5qcyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBSZWFjdCwgeyBDb21wb25lbnQgfSBmcm9tICdyZWFjdCc7XG5pbXBvcnQgTGluayBmcm9tIFwibmV4dC9saW5rXCI7XG5pbXBvcnQgSGVhZCBmcm9tIFwibmV4dC9oZWFkXCI7XG5pbXBvcnQgTmF2aWdhdGlvbiBmcm9tIFwiQ29tcG9uZW50cy9EZXNrdG9wLW5hdmlnYXRpb25cIjtcbmltcG9ydCBUb29sYmFyIGZyb20gJ0NvbXBvbmVudHMvbXlOYXZCYXIvVG9vbGJhci9Ub29sYmFyJztcbmltcG9ydCBTbGlkZURyYXdlciBmcm9tICdDb21wb25lbnRzL215TmF2QmFyL1NsaWRlRHJhd2VyL1NsaWRlRHJhd2VyJztcbmltcG9ydCBCYWNrZHJvcCBmcm9tICdDb21wb25lbnRzL215TmF2QmFyL0JhY2tkcm9wL0JhY2tkcm9wJztcbmltcG9ydCBzdHlsZWQgZnJvbSBcInN0eWxlZC1jb21wb25lbnRzXCJcbmltcG9ydCBHb29nbGVUYWdNYW5hZ2VyIGZyb20gJ0NvbXBvbmVudHMvX0Fic3RyYWN0L1RhZ01hbmFnZXInXG5pbXBvcnQgU2Nyb2xsTG9jYXRvciBmcm9tICdDb21wb25lbnRzL19BYnN0cmFjdC9UYWdNYW5hZ2VyLVNjcm9sbExvY2F0b3InXG5cbmltcG9ydCBSb3V0ZXIgZnJvbSAnbmV4dC9yb3V0ZXInO1xuaW1wb3J0IHsgdHJhY2tQYWdlVmlldyB9IGZyb20gJ0NvbXBvbmVudHMvX0Fic3RyYWN0L2hlbHBlcnMnO1xuLy8gXG4vLyBHVE0tTkQ1TEgyU1xuXG5jbGFzcyBMYXlvdXQgZXh0ZW5kcyBDb21wb25lbnQge1xuICBjb25zdHJ1Y3Rvcihwcm9wcykge1xuICAgIHN1cGVyKHByb3BzKTtcbiAgICB0aGlzLnN0YXRlID0ge1xuICAgICAgc2xpZGVEcmF3ZXJPcGVuOiBmYWxzZSxcbiAgICAgIGRpc3BsYXlNb2JpbGU6IGZhbHNlLFxuICAgIH0sXG4gICAgICB0aGlzLmxheW91dFJlZiA9IFJlYWN0LmNyZWF0ZVJlZigpXG5cbiAgfVxuXG4gIGRyYXdlclRvZ2dsZUNsaWNrSGFuZGxlciA9ICgpID0+IHtcbiAgICB0aGlzLnNldFN0YXRlKChwcmV2U3RhdGUpID0+IHtcbiAgICAgIHJldHVybiB7IHNsaWRlRHJhd2VyT3BlbjogIXByZXZTdGF0ZS5zbGlkZURyYXdlck9wZW4gfTtcbiAgICB9KTtcbiAgfTtcblxuICBiYWNrZHJvcENsaWNrSGFuZGxlciA9ICgpID0+IHtcbiAgICB0aGlzLnNldFN0YXRlKHsgc2xpZGVEcmF3ZXJPcGVuOiBmYWxzZSB9KTtcbiAgfTtcblxuICBjb21wb25lbnREaWRNb3VudCgpIHtcbiAgICBpZiAodGhpcy5sYXlvdXRSZWYuY3VycmVudC5jbGllbnRXaWR0aCA8PSA3NjgpIHtcbiAgICAgIHRoaXMuc2V0U3RhdGUoeyBkaXNwbGF5TW9iaWxlOiB0cnVlIH0pXG4gICAgfVxuICAgIFJvdXRlci5vblJvdXRlQ2hhbmdlU3RhcnQgPSB1cmwgPT4ge1xuICAgICAgdHJhY2tQYWdlVmlldyh1cmwpO1xuICAgIH07XG4gIH1cblxuICByZW5kZXIoKSB7XG4gICAgbGV0IGJhY2tkcm9wO1xuICAgIGxldCBzbGlkZURyYXdlcjtcbiAgICBpZiAodGhpcy5zdGF0ZS5zbGlkZURyYXdlck9wZW4pIHtcbiAgICAgIGJhY2tkcm9wID0gPEJhY2tkcm9wIGNsaWNrPXt0aGlzLmJhY2tkcm9wQ2xpY2tIYW5kbGVyfSAvPlxuICAgIH1cbiAgICBjb25zdCB7IGNoaWxkcmVuLCB0aXRsZSwgZGVzY3JpcHRpb24sIGJhbm5lckltYWdlLFxuICAgICAgdGl0bGVCb3JkZXIsIGJhbm5lckltYWdlTGVmdCwgYmFubmVyVGl0bGUsXG4gICAgICBiYW5uZXJTdWIsIHdoaXRlLCBob21lLCBvZ1RpdGxlLFxuICAgICAgb2dEZXNjcmlwdGlvbiwgb2dVcmwsIG9nSW1hZ2UgfSA9IHRoaXMucHJvcHM7XG4gICAgcmV0dXJuIChcbiAgICAgIDxSZWFjdC5GcmFnbWVudD5cblxuICAgICAgICA8SGVhZD5cbiAgICAgICAgICA8U2Nyb2xsTG9jYXRvciAvPlxuICAgICAgICAgIDxHb29nbGVUYWdNYW5hZ2VyIGd0bUlkPVwiR1RNLU5ENUxIMlNcIiAvPlxuXG4gICAgICAgICAgPHRpdGxlPnt0aXRsZX08L3RpdGxlPlxuICAgICAgICAgIDxtZXRhIG5hbWU9XCJkZXNjcmlwdGlvblwiIGNvbnRlbnQ9e2Rlc2NyaXB0aW9ufSAvPlxuICAgICAgICAgIHsvKiBGYWNlYm9vayBjYXJkcyAqL31cbiAgICAgICAgICA8bWV0YSBwcm9wZXJ0eT1cIm9nOnRpdGxlXCIgY29udGVudD17b2dUaXRsZX0gLz5cbiAgICAgICAgICA8bWV0YSBwcm9wZXJ0eT1cIm9nOmRlc2NyaXB0aW9uXCIgY29udGVudD17b2dEZXNjcmlwdGlvbn0gLz5cbiAgICAgICAgICA8bWV0YSBwcm9wZXJ0eT1cIm9nOmltYWdlXCIgY29udGVudD17b2dJbWFnZSAmJiBvZ0ltYWdlLnVybH0gLz5cbiAgICAgICAgICA8bWV0YSBwcm9wZXJ0eT1cIm9nOmltYWdlOmFsdFwiIGNvbnRlbnQ9e29nSW1hZ2UgJiYgb2dJbWFnZS5hbHR9IC8+XG4gICAgICAgICAgPG1ldGEgcHJvcGVydHk9XCJvZzp1cmxcIiBjb250ZW50PXtvZ1VybH0gLz5cbiAgICAgICAgPC9IZWFkPlxuXG5cblxuICAgICAgICA8aGVhZGVyIGlkPVwiaGVhZGVyXCIgY2xhc3NOYW1lPVwiZml4ZWQtaGVhZGVyXCIgcmVmPXt0aGlzLmxheW91dFJlZn0+XG4gICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJoZWFkZXItd3JhcHBlclwiID5cbiAgICAgICAgICAgIDxOYXZpZ2F0aW9uIC8+XG4gICAgICAgICAgICA8TGlua0NvbnRhaW5lcj5cbiAgICAgICAgICAgICAgPExpbmsgaHJlZj1cInRlbDowNTQ2NDE1ODgwXCI+PGEgc3R5bGU9e3sgcGFkZGluZzogXCIxMHB4IDE1cHhcIiwgZm9udFNpemU6IFwiMTNweFwiIH19IGNsYXNzTmFtZT1cImJ0blwiPjA1IDQ2IDQxIDU4IDgwPC9hPjwvTGluaz5cbiAgICAgICAgICAgIDwvTGlua0NvbnRhaW5lcj5cbiAgICAgICAgICAgIDxMaW5rIHByZWZldGNoIGhyZWY9XCIvXCI+XG4gICAgICAgICAgICAgIDxJbWFnZUxvZ28gc3JjPVwiL3N0YXRpYy9pbWFnZXMvTmF2YmFyX2ljb25fbG9nby5zdmdcIiBhbHQ9XCJtZW51LWljb25cIiAvPlxuICAgICAgICAgICAgPC9MaW5rPlxuICAgICAgICAgICAgPFRvb2xiYXIgZHJhd2VyQ2xpY2tIYW5kbGVyPXt0aGlzLmRyYXdlclRvZ2dsZUNsaWNrSGFuZGxlcn0gLz5cbiAgICAgICAgICAgIDxTbGlkZURyYXdlciBzaG93PXt0aGlzLnN0YXRlLnNsaWRlRHJhd2VyT3Blbn0gY2xpY2s9e3RoaXMuYmFja2Ryb3BDbGlja0hhbmRsZXJ9IC8+XG4gICAgICAgICAgICB7YmFja2Ryb3B9XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvaGVhZGVyPlxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImhlYWRlci1iYW5uZXItY29udGFpbmVyXCIgPlxuICAgICAgICAgIDxpbWcgY2xhc3NOYW1lPVwiYmFubmVyLWltZy1yaWdodFwiXG4gICAgICAgICAgICBzcmM9e2Jhbm5lckltYWdlID9cbiAgICAgICAgICAgICAgdGhpcy5zdGF0ZS5kaXNwbGF5TW9iaWxlICYmIGJhbm5lckltYWdlLm1vYmlsZSA/XG4gICAgICAgICAgICAgICAgYmFubmVySW1hZ2UubW9iaWxlLnVybCA6XG4gICAgICAgICAgICAgICAgYmFubmVySW1hZ2UudXJsXG4gICAgICAgICAgICAgIDogXCJcIn1cbiAgICAgICAgICAgIGFsdD17YmFubmVySW1hZ2UgPyBiYW5uZXJJbWFnZS5hbHQgOiBcImJhbm5lciBpbWFnZVwifSAvPlxuICAgICAgICAgIDxpbWcgY2xhc3NOYW1lPVwiYmFubmVyLWltZy1sZWZ0XCIgc3JjPXtiYW5uZXJJbWFnZUxlZnQgP1xuICAgICAgICAgICAgdGhpcy5zdGF0ZS5kaXNwbGF5TW9iaWxlICYmIGJhbm5lckltYWdlTGVmdC5tb2JpbGUgP1xuICAgICAgICAgICAgICBiYW5uZXJJbWFnZUxlZnQubW9iaWxlLnVybCA6XG4gICAgICAgICAgICAgIGJhbm5lckltYWdlTGVmdC51cmwgOlxuICAgICAgICAgICAgXCIvc3RhdGljL2ltYWdlcy9Ib21lUGFnZS9TZWN0aW9uMS9Ib21lcGFnZV9oZXJvc2VjdGlvbl9pbWdfbGVmdHBsYW50LnBuZ1wifVxuICAgICAgICAgICAgYWx0PXtiYW5uZXJJbWFnZUxlZnQgPyBiYW5uZXJJbWFnZUxlZnQuYWx0IDogXCJiYW5uZXIgaW1hZ2VcIn0gLz5cbiAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImhlYWRlci10aXRsZS1jb250YWluZXJcIj5cbiAgICAgICAgICAgIDxoND57YmFubmVyU3VifTwvaDQ+XG4gICAgICAgICAgICA8aDE+e2Jhbm5lclRpdGxlfTwvaDE+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuXG4gICAgICAgIHtjaGlsZHJlbn1cblxuICAgICAgICA8Rm9vdGVyPlxuICAgICAgICAgIDxGb290ZXJNYWluPlxuICAgICAgICAgICAgPExvZ29Db25hdGluZXI+XG4gICAgICAgICAgICAgIDxpbWcgc3JjPVwiL3N0YXRpYy9pbWFnZXMvTmF2YmFyX2ljb25fbG9nby5zdmdcIiBhbHQ9XCJsb2dvIExhIHJvY2hlbGxlIG9wdGlxdWVcIiAvPlxuICAgICAgICAgICAgPC9Mb2dvQ29uYXRpbmVyPlxuICAgICAgICAgICAgPExpc3RDb25hdGluZXI+XG4gICAgICAgICAgICAgIDxMaXN0PlxuICAgICAgICAgICAgICAgIDxMaXN0VGl0bGU+U2VydmljZXM8L0xpc3RUaXRsZT5cbiAgICAgICAgICAgICAgICA8TGluayBocmVmPScvbWFpc29uJz5cbiAgICAgICAgICAgICAgICAgIDxMaXN0ZUVsZW1lbnQ+TGEgbWFpc29uPC9MaXN0ZUVsZW1lbnQ+XG4gICAgICAgICAgICAgICAgPC9MaW5rPlxuICAgICAgICAgICAgICAgIDxMaW5rIGhyZWY9Jy9lcXVpcGUnPlxuICAgICAgICAgICAgICAgICAgPExpc3RlRWxlbWVudD5MJ8OpcXVpcGU8L0xpc3RlRWxlbWVudD5cbiAgICAgICAgICAgICAgICA8L0xpbms+XG4gICAgICAgICAgICAgICAgPExpbmsgaHJlZj0nc2VydmljZXMnPlxuICAgICAgICAgICAgICAgICAgPExpc3RlRWxlbWVudD5TZXJ2aWNlczwvTGlzdGVFbGVtZW50PlxuICAgICAgICAgICAgICAgIDwvTGluaz5cbiAgICAgICAgICAgICAgICA8TGluayBocmVmPScvYmxvZyc+XG4gICAgICAgICAgICAgICAgICA8TGlzdGVFbGVtZW50PkJsb2c8L0xpc3RlRWxlbWVudD5cbiAgICAgICAgICAgICAgICA8L0xpbms+XG4gICAgICAgICAgICAgICAgPExpbmsgaHJlZj0nL25vdXMtcmVqb2luZHJlJz5cbiAgICAgICAgICAgICAgICAgIDxMaXN0ZUVsZW1lbnQ+UmVjcnV0ZW1lbnQ8L0xpc3RlRWxlbWVudD5cbiAgICAgICAgICAgICAgICA8L0xpbms+XG4gICAgICAgICAgICAgICAgPExpbmsgaHJlZj0nL2NvbnRhY3QnPlxuICAgICAgICAgICAgICAgICAgPExpc3RlRWxlbWVudD5Ob3VzIGNvbnRhY3RlcjwvTGlzdGVFbGVtZW50PlxuICAgICAgICAgICAgICAgIDwvTGluaz5cbiAgICAgICAgICAgICAgPC9MaXN0PlxuICAgICAgICAgICAgICA8TGlzdD5cbiAgICAgICAgICAgICAgICA8TGlzdFRpdGxlPlByb2R1aXRzPC9MaXN0VGl0bGU+XG4gICAgICAgICAgICAgICAgPExpbmsgaHJlZj17dGhpcy5zdGF0ZS5kaXNwbGF5TW9iaWxlID8gYGx1bmV0dGVzLWdlbnJlLW1vYmlsZT90eXBlPSR7XCJIb21tZVwifWAgOiBgbHVuZXR0ZXMtZ2VucmU/dHlwZT0ke1wiSG9tbWVcIn1gfT5cbiAgICAgICAgICAgICAgICAgIDxMaXN0ZUVsZW1lbnQ+SG9tbWVzPC9MaXN0ZUVsZW1lbnQ+XG4gICAgICAgICAgICAgICAgPC9MaW5rPlxuICAgICAgICAgICAgICAgIDxMaW5rIGhyZWY9e3RoaXMuc3RhdGUuZGlzcGxheU1vYmlsZSA/IGBsdW5ldHRlcy1nZW5yZS1tb2JpbGU/dHlwZT0ke1wiRmVtbWVcIn1gIDogYGx1bmV0dGVzLWdlbnJlP3R5cGU9JHtcIkZlbW1lXCJ9YH0+XG4gICAgICAgICAgICAgICAgICA8TGlzdGVFbGVtZW50PkZlbW1lczwvTGlzdGVFbGVtZW50PlxuICAgICAgICAgICAgICAgIDwvTGluaz5cbiAgICAgICAgICAgICAgICA8TGluayBocmVmPXt0aGlzLnN0YXRlLmRpc3BsYXlNb2JpbGUgPyBgbHVuZXR0ZXMtZ2VucmUtbW9iaWxlP3R5cGU9JHtcIkVuZmFudFwifWAgOiBgbHVuZXR0ZXMtZ2VucmU/dHlwZT0ke1wiRW5mYW50XCJ9YH0+XG4gICAgICAgICAgICAgICAgICA8TGlzdGVFbGVtZW50PkVuZmFudHM8L0xpc3RlRWxlbWVudD5cbiAgICAgICAgICAgICAgICA8L0xpbms+XG4gICAgICAgICAgICAgICAgPExpbmsgaHJlZj0nL21hcnF1ZXMnPlxuICAgICAgICAgICAgICAgICAgPExpc3RlRWxlbWVudD5NYXJxdWVzPC9MaXN0ZUVsZW1lbnQ+XG4gICAgICAgICAgICAgICAgPC9MaW5rPlxuICAgICAgICAgICAgICAgIDxMaW5rIGhyZWY9Jy92ZXJyZXMnPlxuICAgICAgICAgICAgICAgICAgPExpc3RlRWxlbWVudD5WZXJyZXM8L0xpc3RlRWxlbWVudD5cbiAgICAgICAgICAgICAgICA8L0xpbms+XG4gICAgICAgICAgICAgIDwvTGlzdD5cbiAgICAgICAgICAgICAgPExpc3Q+XG4gICAgICAgICAgICAgICAgPExpc3RUaXRsZT5Mw6lnYWw8L0xpc3RUaXRsZT5cbiAgICAgICAgICAgICAgICB7LyogPExpbmsgaHJlZj1cIi9jZ3VcIj5cbiAgICAgICAgICAgICAgICAgIDxMaXN0ZUVsZW1lbnQ+Q0dVPC9MaXN0ZUVsZW1lbnQ+XG4gICAgICAgICAgICAgICAgPC9MaW5rPiAqL31cbiAgICAgICAgICAgICAgICA8TGluayBocmVmPVwiL3BvbGl0aXF1ZS1kZS1jb25maWRlbnRpYWxpdGVcIj5cbiAgICAgICAgICAgICAgICAgIDxMaXN0ZUVsZW1lbnQ+Q29uZmlkZW50aWFsaXTDqTwvTGlzdGVFbGVtZW50PlxuICAgICAgICAgICAgICAgIDwvTGluaz5cbiAgICAgICAgICAgICAgICA8TGluayBocmVmPVwiL2Nvb2tpZXNcIj5cbiAgICAgICAgICAgICAgICAgIDxMaXN0ZUVsZW1lbnQ+Q29va2llczwvTGlzdGVFbGVtZW50PlxuICAgICAgICAgICAgICAgIDwvTGluaz5cbiAgICAgICAgICAgICAgPC9MaXN0PlxuICAgICAgICAgICAgPC9MaXN0Q29uYXRpbmVyPlxuICAgICAgICAgIDwvRm9vdGVyTWFpbj5cbiAgICAgICAgICA8Rm9vdGVyQm90dG9tPlxuICAgICAgICAgICAgPEJvdHRvbVRleHQ+wqkgMjAyMCBMYSBSb2NoZWxsZSBPcHRpcXVlIOKAoiBUb3VzIGRyb2l0cyByw6lzZXJ2w6lzPC9Cb3R0b21UZXh0PlxuICAgICAgICAgICAgPEJvdHRvbUxvZ29zPlxuICAgICAgICAgICAgICA8YSB0YXJnZXQ9J19ibGFuaycgaHJlZj1cImh0dHBzOi8vd3d3LmZhY2Vib29rLmNvbS9MYXJvY2hlbGxlb3B0aXF1ZS9cIj5cbiAgICAgICAgICAgICAgICA8aW1nIHNyYz1cIi9zdGF0aWMvaW1hZ2VzL0Zvb3Rlci9Ib21lcGFnZV9mb290ZXJzZWN0aW9uX2ljb25fZmFjZWJvb2sucG5nXCIgYWx0PVwiZmFjZWJvb2sgbG9nb1wiIC8+XG4gICAgICAgICAgICAgIDwvYT5cbiAgICAgICAgICAgICAgPGEgdGFyZ2V0PSdfYmxhbmsnIGhyZWY9XCJodHRwczovL2luc3RhZ3JhbS5jb20vbGFyb2NoZWxsZW9wdGlxdWU/aWdzaGlkPTFwYjlyejRqcmR1d2dcIj5cbiAgICAgICAgICAgICAgICA8aW1nIHNyYz1cIi9zdGF0aWMvaW1hZ2VzL0Zvb3Rlci9Ib21lcGFnZV9mb290ZXJzZWN0aW9uX2ljb25faW5zdGFncmFtLnBuZ1wiIGFsdD1cImluc3RhZ3JhbSBsb2dvXCIgLz5cbiAgICAgICAgICAgICAgPC9hPlxuICAgICAgICAgICAgICB7LyogPGltZyBzcmM9XCIvc3RhdGljL2ltYWdlcy9Gb290ZXIvSG9tZXBhZ2VfZm9vdGVyc2VjdGlvbl9pY29uX3R3aXR0ZXIucG5nXCIgYWx0PVwidHdpdHRlciBsb2dvXCIgLz4gKi99XG4gICAgICAgICAgICA8L0JvdHRvbUxvZ29zPlxuICAgICAgICAgIDwvRm9vdGVyQm90dG9tPlxuICAgICAgICA8L0Zvb3Rlcj5cblxuXG4gICAgICAgIDxzdHlsZSBnbG9iYWwganN4PntgICAgICAgICAgIFxuICAgICAgICAgICAgYm9keSB7XG4gICAgICAgICAgICAgIGJhY2tncm91bmQtY29sb3I6IHRyYW5zcGFyZW50O1xuICAgICAgICAgICAgICBtYXJnaW46IDA7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgXG4gICAgICAgICAgICBoZWFkZXIge1xuICAgICAgICAgICAgICBkaXNwbGF5OiBibG9jaztcbiAgICAgICAgICAgICAgd2lkdGg6IDEwMHZ3O1xuICAgICAgICAgICAgICB6LWluZGV4OiAyO1xuICAgICAgICAgICAgICB0cmFuc2l0aW9uOiBhbGwgMC41cztcbiAgICAgICAgICAgICAgYmFja2dyb3VuZC1jb2xvcjogI2YyZjJlZDtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgLmhlYWRlci13cmFwcGVye1xuICAgICAgICAgICAgICB3aWR0aDogMTAwJTtcbiAgICAgICAgICAgICAgbWFyZ2luOiAwO1xuICAgICAgICAgICAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjZjJmMmVkO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICBcbiAgICAgICAgICAgIC5oZWFkZXItYmFubmVyLWNvbnRhaW5lcntcbiAgICAgICAgICAgICAgZGlzcGxheTogJHsgaG9tZSA/ICdub25lJyA6ICdibG9jayd9O1xuICAgICAgICAgICAgICBoZWlnaHQ6IDQzMHB4O1xuICAgICAgICAgICAgICBiYWNrZ3JvdW5kLWNvbG9yOiAkeyB3aGl0ZSA/ICd3aGl0ZScgOiAnI2YyZjJlZCd9O1xuICAgICAgICAgICAgICBiYWNrZ3JvdW5kLWltYWdlOiB1cmwoJy9zdGF0aWMvaW1hZ2VzL0JlaWdlX2JhY2tncm91bmQtbWluLnBuZycpO1xuICAgICAgICAgICAgICBiYWNrZ3JvdW5kLXBvc2l0aW9uOiBjb3ZlcjtcbiAgICAgICAgICAgICAgYmFja2dyb3VuZC1zaXplOiBjb3ZlcjtcbiAgICAgICAgICAgICAgd2lkdGg6IDEwMHZ3O1xuICAgICAgICAgICAgICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIC5oZWFkZXItYmFubmVyLWNvbnRhaW5lciAuYmFubmVyLWltZy1yaWdodHtcbiAgICAgICAgICAgICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgICAgICAgICAgICByaWdodDogMDtcbiAgICAgICAgICAgICAgdG9wOiAwO1xuICAgICAgICAgICAgICB3aWR0aDogNDg0cHg7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIC5oZWFkZXItYmFubmVyLWNvbnRhaW5lciAuYmFubmVyLWltZy1sZWZ0e1xuICAgICAgICAgICAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgICAgICAgICAgIGxlZnQ6IDA7XG4gICAgICAgICAgICAgIHRvcDogMDtcbiAgICAgICAgICAgICAgd2lkdGg6IDI2NHB4O1xuICAgICAgICAgICAgICBoZWlnaHQ6IDQzMHB4O1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgXG4gICAgICAgICAgICAuaGVhZGVyLXRpdGxlLWNvbnRhaW5lcntcbiAgICAgICAgICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgICAgICAgICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gICAgICAgICAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgICAgICAgICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgICAgICAgICAgIHdpZHRoOiAxMDAlO1xuICAgICAgICAgICAgICBoZWlnaHQ6IDEwMCU7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIC5oZWFkZXItdGl0bGUtY29udGFpbmVyIGgxe1xuICAgICAgICAgICAgICBtYXJnaW46IDA7XG4gICAgICAgICAgICAgIGZvbnQtZmFtaWx5OiBBdmVydGE7XG4gICAgICAgICAgICAgIGZvbnQtc2l6ZTogNjZweDtcbiAgICAgICAgICAgICAgZm9udC13ZWlnaHQ6IDkwMDtcbiAgICAgICAgICAgICAgZm9udC1zdHlsZTogbm9ybWFsO1xuICAgICAgICAgICAgICBmb250LXN0cmV0Y2g6IG5vcm1hbDtcbiAgICAgICAgICAgICAgbGluZS1oZWlnaHQ6IDEuMDM7XG4gICAgICAgICAgICAgIGxldHRlci1zcGFjaW5nOiBub3JtYWw7XG4gICAgICAgICAgICAgIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgICAgICAgICAgICAgY29sb3I6IHZhcigtLWRhcmstYmx1ZS1ncmV5KTtcbiAgICAgICAgICAgICAgYm9yZGVyLWJvdHRvbTogNDBweCBzb2xpZDtcbiAgICAgICAgICAgICAgYm9yZGVyLWltYWdlOiB1cmwoJHt0aXRsZUJvcmRlciA/IHRpdGxlQm9yZGVyIDogJy9zdGF0aWMvaW1hZ2VzL0hvbWVQYWdlL1NlY3Rpb24xL0hvbWVwYWdlX2hlcm9zZWN0aW9uX2ljb25fd29yZGxpbmUuc3ZnJ30pIDQwO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAuaGVhZGVyLXRpdGxlLWNvbnRhaW5lciBoNHtcbiAgICAgICAgICAgICAgbWFyZ2luLXRvcDogMDtcbiAgICAgICAgICAgICAgZm9udC1mYW1pbHk6IEdUU2VjdHJhRGlzcGxheVRyaWFsO1xuICAgICAgICAgICAgICBmb250LXNpemU6IDIwcHg7XG4gICAgICAgICAgICAgIGZvbnQtd2VpZ2h0OiBib2xkO1xuICAgICAgICAgICAgICBmb250LXN0eWxlOiBub3JtYWw7XG4gICAgICAgICAgICAgIGZvbnQtc3RyZXRjaDogbm9ybWFsO1xuICAgICAgICAgICAgICBsaW5lLWhlaWdodDogbm9ybWFsO1xuICAgICAgICAgICAgICBsZXR0ZXItc3BhY2luZzogNi4zcHg7XG4gICAgICAgICAgICAgIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgICAgICAgICAgICAgY29sb3I6IHZhcigtLXBhc3RlbC1yZWQpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICBcbiAgICAgICAgICAgIC5oZWFkZXItd3JhcHBlciAuYnRue1xuICAgICAgICAgICAgICBkaXNwbGF5OiBub25lO1xuICAgICAgICAgICAgfVxuXG5cblxuICAgICAgICAgICAgQG1lZGlhIChtYXgtd2lkdGg6IDc2OHB4KXtcbiAgICAgICAgICAgICAgIFxuICAgICAgICAgICAgICBoZWFkZXIgLmxvZ28taG9tZSB7XG4gICAgICAgICAgICAgICAgcGFkZGluZy1sZWZ0OiAwO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIGhlYWRlciAubG9nby1ob21lIGltZyB7XG4gICAgICAgICAgICAgICAgd2lkdGg6IDE1MHB4O1xuICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICAuaGVhZGVyLXdyYXBwZXJ7XG4gICAgICAgICAgICAgICAgICBoZWlnaHQ6IDkwcHg7XG4gICAgICAgICAgICAgICAgICBiYWNrZ3JvdW5kLWNvbG9yOiB3aGl0ZTtcbiAgICAgICAgICAgICAgICAgIHBvc2l0aW9uOiBmaXhlZDtcbiAgICAgICAgICAgICAgICAgIHRvcDogMDtcbiAgICAgICAgICAgICAgICAgIGxlZnQ6IDA7XG4gICAgICAgICAgICAgICAgICB6LWluZGV4OiAxMDAwO1xuICAgICAgICAgICAgICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgICAgICAgICAgICAgIGp1c3RpZnktY29udGVudDogZmxleC1lbmQ7XG4gICAgICAgICAgICAgICAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAuaGVhZGVyLXRpdGxlLWNvbnRhaW5lcntcbiAgICAgICAgICAgICAgICBqdXN0aWZ5LWNvbnRlbnQ6IGZsZXgtc3RhcnQ7XG4gICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAuaGVhZGVyLXRpdGxlLWNvbnRhaW5lciBoNHtcbiAgICAgICAgICAgICAgICBtYXJnaW4tdG9wOiA2MHB4O1xuICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgLmhlYWRlci1iYW5uZXItY29udGFpbmVye1xuICAgICAgICAgICAgICBtYXJnaW4tdG9wOiA5MHB4O1xuICAgICAgICAgICAgICBoZWlnaHQ6IDQ3NXB4O1xuICAgICAgICAgICAgICBiYWNrZ3JvdW5kLWltYWdlOiB1cmwoJy9zdGF0aWMvaW1hZ2VzL2JhY2tncm91bmRfbW9iaWxlLnBuZycpO1xuICAgICAgICAgICAgICBiYWNrZ3JvdW5kLXNpemU6IGNvdmVyO1xuICAgICAgICAgICAgICB9XG5cblxuICAgICAgICAgICAgLmhlYWRlci1iYW5uZXItY29udGFpbmVyIC5iYW5uZXItaW1nLXJpZ2h0e1xuICAgICAgICAgICAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgICAgICAgICAgIHJpZ2h0OiAwO1xuICAgICAgICAgICAgICB0b3A6IDE0MnB4O1xuICAgICAgICAgICAgICB3aWR0aDogMzc1cHg7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIC5oZWFkZXItYmFubmVyLWNvbnRhaW5lciAuYmFubmVyLWltZy1sZWZ0e1xuICAgICAgICAgICAgICBkaXNwbGF5OiBub25lO1xuICAgICAgICAgICAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgICAgICAgICAgIGxlZnQ6IDA7XG4gICAgICAgICAgICAgIHRvcDogYXV0bztcbiAgICAgICAgICAgICAgYm90dG9tOiAxMCU7XG4gICAgICAgICAgICAgIHdpZHRoOiA5MHB4O1xuICAgICAgICAgICAgICBoZWlnaHQ6IGF1dG87XG4gICAgICAgICAgICB9XG5cblxuICAgICAgICAgICAgICAuaGVhZGVyLXRpdGxlLWNvbnRhaW5lciBoMXtcbiAgICAgICAgICAgICAgICBmb250LXNpemU6IDQ1cHg7ICAgICAgICAgICAgICAgIFxuICAgICAgICAgICAgICB9XG4gIFxuICAgICAgICAgICAgICAuaGVhZGVyLXRpdGxlLWNvbnRhaW5lciBoNHtcbiAgICAgICAgICAgICAgICBmb250LXNpemU6IDE1cHg7ICAgICAgICAgICAgICAgIFxuICAgICAgICAgICAgICB9XG5cblxuICAgICAgICAgICAgICAuaGVhZGVyLXdyYXBwZXIgLmJ0bntcbiAgICAgICAgICAgICAgICBkaXNwbGF5OiBibG9jaztcbiAgICAgICAgICAgICAgICBib3JkZXI6IHNvbGlkIDFweCB2YXIoLS1kYXJrLWJsdWUtZ3JleSk7XG4gICAgICAgICAgICAgICAgY29sb3I6IHZhcigtLWRhcmstYmx1ZS1ncmV5KTtcbiAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgIC5oZWFkZXItd3JhcHBlciAuYnRuOmhvdmVyeyAgICAgICAgICAgIFxuICAgICAgICAgICAgICAgIGNvbG9yOiB3aGl0ZTtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICB9XG5cbiAgICAgICAgYH1cbiAgICAgICAgPC9zdHlsZT5cblxuICAgICAgPC9SZWFjdC5GcmFnbWVudD5cblxuICAgIClcbiAgfVxuXG59XG5cbmV4cG9ydCBkZWZhdWx0IExheW91dDtcblxuY29uc3QgRm9vdGVyID0gc3R5bGVkLmZvb3RlcmBcbmhlaWdodDogNDUwcHg7XG53aWR0aDogMTAwdnc7XG5kaXNwbGF5OiBmbGV4O1xuZmxleC1kaXJlY3Rpb246Y29sdW1uO1xuYWxpZ24taXRlbXM6IGNlbnRlcjtcbmp1c3RpZnktY29udGVudDogZmxleC1lbmQ7XG5AbWVkaWEgKG1heC13aWR0aDogNzY4cHgpe1xuIGhlaWdodDogYXV0bztcbn1cblxuYFxuY29uc3QgRm9vdGVyTWFpbiA9IHN0eWxlZC5kaXZgXG53aWR0aDogNzAlO1xucGFkZGluZzogMCAxNSU7XG5oZWlnaHQ6IDM1MHB4O1xuYmFja2dyb3VuZC1pbWFnZTogdXJsKCcvc3RhdGljL2ltYWdlcy9CZWlnZV9iYWNrZ3JvdW5kLW1pbi5wbmcnKTtcbmJhY2tncm91bmQtcG9zaXRpb246IGNvdmVyO1xuZGlzcGxheTogZmxleDtcbmp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcbmFsaWduLWl0ZW1zOiBjZW50ZXI7XG5AbWVkaWEgKG1heC13aWR0aDogNzY4cHgpe1xuICBoZWlnaHQ6IDY0MHB4O1xuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICB3aWR0aDogMTAwJTtcbmp1c3RpZnktY29udGVudDogc3BhY2UtZXZlbmx5O1xufVxuYFxuXG5jb25zdCBMb2dvQ29uYXRpbmVyID0gc3R5bGVkLmRpdmBcbndpZHRoOiA0MCU7XG5AbWVkaWEgKG1heC13aWR0aDogNzY4cHgpe1xuICB3aWR0aDogYXV0bztcbiAgZmxleC13cmFwOiB3cmFwO1xufVxuYFxuXG5jb25zdCBMaXN0Q29uYXRpbmVyID0gc3R5bGVkLmRpdmBcbndpZHRoOiA2MCU7XG5kaXNwbGF5OiBmbGV4O1xuanVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xuQG1lZGlhIChtYXgtd2lkdGg6IDc2OHB4KXtcbndpZHRoOiBhdXRvO1xuanVzdGlmeS1jb250ZW50OiBmbGV4LXN0YXJ0O1xuICBmbGV4LXdyYXA6IHdyYXA7XG59XG5gXG5jb25zdCBMaXN0ID0gc3R5bGVkLnVsYFxuZGlzcGxheTogZmxleDtcbmZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG5AbWVkaWEgKG1heC13aWR0aDogNzY4cHgpe1xuICB3aWR0aDogNDUlO1xuICBwYWRkaW5nOiAwO1xuICBtYXJnaW4tbGVmdDogNSU7XG59XG5gXG5cbmNvbnN0IExpc3RUaXRsZSA9IHN0eWxlZC5wYFxubWFyZ2luLXRvcDogMDtcbmZvbnQtZmFtaWx5OiBBdmVydGE7XG4gIGZvbnQtc2l6ZTogMTdweDtcbiAgZm9udC13ZWlnaHQ6IGJvbGQ7XG4gIGZvbnQtc3R5bGU6IG5vcm1hbDtcbiAgZm9udC1zdHJldGNoOiBub3JtYWw7XG4gIGxpbmUtaGVpZ2h0OiAxLjI0O1xuICBsZXR0ZXItc3BhY2luZzogbm9ybWFsO1xuICBjb2xvcjogdmFyKC0tZGFyay1ncmV5KTtcbmBcbmNvbnN0IExpc3RlRWxlbWVudCA9IHN0eWxlZC5hYFxudGV4dC1kZWNvcmF0aW9uOiBub25lO1xuICBmb250LWZhbWlseTogQXZlcnRhO1xuICBmb250LXNpemU6IDE3cHg7XG4gIGZvbnQtd2VpZ2h0OiBub3JtYWw7XG4gIGZvbnQtc3R5bGU6IG5vcm1hbDtcbiAgZm9udC1zdHJldGNoOiBub3JtYWw7XG4gIGxpbmUtaGVpZ2h0OiAxLjcxO1xuICBsZXR0ZXItc3BhY2luZzogbm9ybWFsO1xuICBjb2xvcjogdmFyKC0tZGFyay1ncmV5KTtcbiAgbGlzdC1zdHlsZS10eXBlOiBub25lO1xuICBjdXJzb3I6IHBvaW50ZXI7XG4gIGBcblxuY29uc3QgRm9vdGVyQm90dG9tID0gc3R5bGVkLmRpdmBcbmhlaWdodDogMTAwcHg7XG53aWR0aDogNzAlO1xuZGlzcGxheTogZmxleDtcbmp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcbmFsaWduLWl0ZW1zOiBjZW50ZXI7XG5AbWVkaWEgKG1heC13aWR0aDogNzY4cHgpe1xuZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbmhlaWdodDogMTY3cHg7XG5qdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWV2ZW5seTtcbndpZHRoOiA4MCU7XG59XG5cbmBcbmNvbnN0IEJvdHRvbVRleHQgPSBzdHlsZWQucGBcbiAgZm9udC1mYW1pbHk6IEF2ZXJ0YTtcbiAgZm9udC1zaXplOiAxM3B4O1xuICBmb250LXdlaWdodDogbm9ybWFsO1xuICBmb250LXN0eWxlOiBub3JtYWw7XG4gIGZvbnQtc3RyZXRjaDogbm9ybWFsO1xuICBsaW5lLWhlaWdodDogMi4yMztcbiAgbGV0dGVyLXNwYWNpbmc6IG5vcm1hbDtcbiAgY29sb3I6IHZhcigtLWRhcmstZ3JleSk7XG5gXG5jb25zdCBCb3R0b21Mb2dvcyA9IHN0eWxlZC5kaXZgXG5kaXNwbGF5OiBmbGV4O1xuanVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xud2lkdGg6IDIwJTtcbkBtZWRpYSAobWF4LXdpZHRoOiA3NjhweCl7XG53aWR0aDogNjAlO1xufVxuYFxuXG5jb25zdCBJbWFnZUxvZ28gPSBzdHlsZWQuaW1nYFxuZGlzcGxheTogbm9uZTtcbkBtZWRpYSAobWF4LXdpZHRoOiA3NjhweCl7XG5kaXNwbGF5OiBibG9jaztcbndpZHRoOiA3MHB4O1xucG9zaXRpb246IGFic29sdXRlO1xudG9wOiAyMHB4O1xubGVmdDogMjBweDtcbn1cbmBcblxuY29uc3QgTGlua0NvbnRhaW5lciA9IHN0eWxlZC5kaXZgXG5tYXJnaW4tbGVmdDogMjAlO1xuQG1lZGlhIChtYXgtd2lkdGg6IDc2OHB4KXtcbiAgbWFyZ2luLWxlZnQ6IDA7XG4gIG1hcmdpbi1yaWdodDogNTVweDtcbiAgbWFyZ2luLXRvcDogLTVweDtcbn1cbmAiXX0= */\n/*@ sourceURL=/home/zamama/code/01-Projects/01-NextJsWebsites/la-rochelle-optique/components/Layout/index.js */")));
    }
  }]);

  return Layout;
}(react__WEBPACK_IMPORTED_MODULE_9__["Component"]);

/* harmony default export */ __webpack_exports__["default"] = (Layout);
var Footer = styled_components__WEBPACK_IMPORTED_MODULE_16___default.a.footer(_templateObject());
var FooterMain = styled_components__WEBPACK_IMPORTED_MODULE_16___default.a.div(_templateObject2());
var LogoConatiner = styled_components__WEBPACK_IMPORTED_MODULE_16___default.a.div(_templateObject3());
var ListConatiner = styled_components__WEBPACK_IMPORTED_MODULE_16___default.a.div(_templateObject4());
var List = styled_components__WEBPACK_IMPORTED_MODULE_16___default.a.ul(_templateObject5());
var ListTitle = styled_components__WEBPACK_IMPORTED_MODULE_16___default.a.p(_templateObject6());
var ListeElement = styled_components__WEBPACK_IMPORTED_MODULE_16___default.a.a(_templateObject7());
var FooterBottom = styled_components__WEBPACK_IMPORTED_MODULE_16___default.a.div(_templateObject8());
var BottomText = styled_components__WEBPACK_IMPORTED_MODULE_16___default.a.p(_templateObject9());
var BottomLogos = styled_components__WEBPACK_IMPORTED_MODULE_16___default.a.div(_templateObject10());
var ImageLogo = styled_components__WEBPACK_IMPORTED_MODULE_16___default.a.img(_templateObject11());
var LinkContainer = styled_components__WEBPACK_IMPORTED_MODULE_16___default.a.div(_templateObject12());

/***/ }),

/***/ "./components/MarquesWall/index.js":
/*!*****************************************!*\
  !*** ./components/MarquesWall/index.js ***!
  \*****************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral */ "./node_modules/@babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/defineProperty */ "./node_modules/@babel/runtime-corejs2/helpers/esm/defineProperty.js");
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
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! next/link */ "./node_modules/next/link.js");
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_10___default = /*#__PURE__*/__webpack_require__.n(next_link__WEBPACK_IMPORTED_MODULE_10__);
/* harmony import */ var react_intersection_observer__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! react-intersection-observer */ "react-intersection-observer");
/* harmony import */ var react_intersection_observer__WEBPACK_IMPORTED_MODULE_11___default = /*#__PURE__*/__webpack_require__.n(react_intersection_observer__WEBPACK_IMPORTED_MODULE_11__);
/* harmony import */ var react_plx__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! react-plx */ "react-plx");
/* harmony import */ var react_plx__WEBPACK_IMPORTED_MODULE_12___default = /*#__PURE__*/__webpack_require__.n(react_plx__WEBPACK_IMPORTED_MODULE_12__);









function _templateObject10() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\nwidth: 280px;\nheight: 373px;\ntransform: ", ";\n"]);

  _templateObject10 = function _templateObject10() {
    return data;
  };

  return data;
}

function _templateObject9() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\nposition: relative;\nmargin: 15px;\n\n"]);

  _templateObject9 = function _templateObject9() {
    return data;
  };

  return data;
}

function _templateObject8() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\ndisplay: flex;\nflex-direction: column;\njustify-content: center;\n"]);

  _templateObject8 = function _templateObject8() {
    return data;
  };

  return data;
}

function _templateObject7() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\ndisplay: flex;\nflex-direction: column;\njustify-content: center;\nmargin-top: -30%;\n"]);

  _templateObject7 = function _templateObject7() {
    return data;
  };

  return data;
}

function _templateObject6() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\ndisplay: flex;\nflex-direction: column;\njustify-content: center;\n"]);

  _templateObject6 = function _templateObject6() {
    return data;
  };

  return data;
}

function _templateObject5() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\ndisplay: flex;\nflex-direction: column;\njustify-content: center;\n"]);

  _templateObject5 = function _templateObject5() {
    return data;
  };

  return data;
}

function _templateObject4() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\ndisplay: flex;\njustify-content: space-evenly;\n"]);

  _templateObject4 = function _templateObject4() {
    return data;
  };

  return data;
}

function _templateObject3() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\nmargin-bottom: 20%;\nwidth: 45%;\nfont-family: GTSectraDisplayTrial-Super;\nfont-size: 43px;\nfont-weight: normal;\nfont-style: normal;\nfont-stretch: normal;\nline-height: 1.33;\nletter-spacing: normal;\ncolor: var(--dark-grey);\ntransform: ", ";\n"]);

  _templateObject3 = function _templateObject3() {
    return data;
  };

  return data;
}

function _templateObject2() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\nwidth: 90%;\nheight: 100%;\nmargin-left: 10%;\ndisplay: flex;\nflex-direction: column;\njustify-content: center;\n"]);

  _templateObject2 = function _templateObject2() {
    return data;
  };

  return data;
}

function _templateObject() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\nwidth: 100vw;\nheight: 1400px;\nbackground-image: url('/static/images/Beige_background-min.png');\nbackground-position: cover;\nposition: relative;\noverflow: visible;\nz-index: 0;\ntransform: ", ";\n@media (max-width: 768px){\n  height: 570px;\n}\n"]);

  _templateObject = function _templateObject() {
    return data;
  };

  return data;
}

__webpack_require__(/*! intersection-observer */ "intersection-observer");






var parallaxBlueCadreAsset = [{
  start: 'self',
  duration: 600,
  properties: [{
    startValue: 0,
    endValue: 150,
    property: 'translateY'
  }]
}];

var Section4 =
/*#__PURE__*/
function (_Component) {
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__["default"])(Section4, _Component);

  function Section4(props) {
    var _this;

    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__["default"])(this, Section4);

    _this = Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__["default"])(this, Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(Section4).call(this, props));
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

  Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__["default"])(Section4, [{
    key: "handleCadre",
    value: function handleCadre(inView, entry) {
      this.setState(Object(_babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_1__["default"])({}, entry.target.id, inView));
    }
  }, {
    key: "render",
    value: function render() {
      var _this2 = this;

      var _this$props = this.props,
          items = _this$props.items,
          description = _this$props.description;
      return react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(Section, {
        rotate: this.props.rotate
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(Wrapper, null, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(Paragraph, {
        rotate: this.props.rotate
      }, description), react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(react_plx__WEBPACK_IMPORTED_MODULE_12___default.a, {
        className: "BlueCadreAsset",
        parallaxData: parallaxBlueCadreAsset
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement("img", {
        src: "/static/images/HomePage/Section4/Homepage_section4_icon_parallaxtriangle.svg",
        className: "jsx-3779201099"
      })), react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(WallContainer, null, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(WallColumn1, null), react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(WallColumn2, null, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(react_intersection_observer__WEBPACK_IMPORTED_MODULE_11__["InView"], {
        id: "Cadre2",
        threshold: "0.5",
        onChange: function onChange(inView, entry) {
          return _this2.handleCadre(inView, entry);
        }
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(CadreItem, {
        style: {
          opacity: this.state.Cadre2 ? "1" : "0",
          transform: this.state.Cadre2 ? 'translateY(-50px)' : 'translateY(0px)',
          transition: "all 1s ease"
        }
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(CadreImage, {
        rotate: this.props.rotate,
        src: items[8].ImageMarqueThumbnail[0].url,
        alt: items[8].ImageMarqueThumbnail[0].alt
      }))), react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(react_intersection_observer__WEBPACK_IMPORTED_MODULE_11__["InView"], {
        id: "Cadre3",
        threshold: "0.5",
        onChange: function onChange(inView, entry) {
          return _this2.handleCadre(inView, entry);
        }
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(CadreItem, {
        style: {
          opacity: this.state.Cadre3 ? "1" : "0",
          transform: this.state.Cadre3 ? 'translateY(-50px)' : 'translateY(0px)',
          transition: "all 1s ease"
        }
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(CadreImage, {
        rotate: this.props.rotate,
        src: items[9].ImageMarqueThumbnail[0].url,
        alt: items[9].ImageMarqueThumbnail[0].alt
      })))), react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(WallColumn3, null, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(react_intersection_observer__WEBPACK_IMPORTED_MODULE_11__["InView"], {
        id: "Cadre4",
        threshold: "0.5",
        onChange: function onChange(inView, entry) {
          return _this2.handleCadre(inView, entry);
        }
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(CadreItem, {
        style: {
          opacity: this.state.Cadre4 ? "1" : "0",
          transform: this.state.Cadre4 ? 'translateY(-50px)' : 'translateY(0px)',
          transition: "all 1s ease"
        }
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(CadreImage, {
        rotate: this.props.rotate,
        src: items[10].ImageMarqueThumbnail[0].url,
        alt: items[10].ImageMarqueThumbnail[0].alt
      }))), react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(react_intersection_observer__WEBPACK_IMPORTED_MODULE_11__["InView"], {
        id: "Cadre5",
        threshold: "0.5",
        onChange: function onChange(inView, entry) {
          return _this2.handleCadre(inView, entry);
        }
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(CadreItem, {
        style: {
          opacity: this.state.Cadre5 ? "1" : "0",
          transform: this.state.Cadre5 ? 'translateY(-50px)' : 'translateY(0px)',
          transition: "all 1s ease"
        }
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(CadreImage, {
        rotate: this.props.rotate,
        src: items[11].ImageMarqueThumbnail[0].url,
        alt: items[11].ImageMarqueThumbnail[0].alt
      })))), react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(WallColumn4, null, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(react_intersection_observer__WEBPACK_IMPORTED_MODULE_11__["InView"], {
        id: "Cadre6",
        threshold: "0.5",
        onChange: function onChange(inView, entry) {
          return _this2.handleCadre(inView, entry);
        }
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(CadreItem, {
        style: {
          opacity: this.state.Cadre6 ? "1" : "0",
          transform: this.state.Cadre6 ? 'translateY(-50px)' : 'translateY(0px)',
          transition: "all 1s ease"
        }
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(CadreImage, {
        rotate: this.props.rotate,
        src: items[12].ImageMarqueThumbnail[0].url,
        alt: items[12].ImageMarqueThumbnail[0].alt
      }))), react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(react_intersection_observer__WEBPACK_IMPORTED_MODULE_11__["InView"], {
        id: "Cadre7",
        threshold: "0.5",
        onChange: function onChange(inView, entry) {
          return _this2.handleCadre(inView, entry);
        }
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(CadreItem, {
        style: {
          opacity: this.state.Cadre7 ? "1" : "0",
          transform: this.state.Cadre7 ? 'translateY(-50px)' : 'translateY(0px)',
          transition: "all 1s ease"
        }
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(CadreImage, {
        rotate: this.props.rotate,
        src: items[7].ImageMarqueThumbnail[0].url,
        alt: items[7].ImageMarqueThumbnail[0].alt
      })))))), react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(styled_jsx_style__WEBPACK_IMPORTED_MODULE_7___default.a, {
        id: "3779201099"
      }, ".BlueCadreAsset{position:absolute;top:0;left:0;}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9ob21lL3phbWFtYS9jb2RlLzAxLVByb2plY3RzLzAxLU5leHRKc1dlYnNpdGVzL2xhLXJvY2hlbGxlLW9wdGlxdWUvY29tcG9uZW50cy9NYXJxdWVzV2FsbC9pbmRleC5qcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUE2SnFCLEFBRzJDLGtCQUNaLE1BQ0MsT0FDWCIsImZpbGUiOiIvaG9tZS96YW1hbWEvY29kZS8wMS1Qcm9qZWN0cy8wMS1OZXh0SnNXZWJzaXRlcy9sYS1yb2NoZWxsZS1vcHRpcXVlL2NvbXBvbmVudHMvTWFycXVlc1dhbGwvaW5kZXguanMiLCJzb3VyY2VzQ29udGVudCI6WyJyZXF1aXJlKCdpbnRlcnNlY3Rpb24tb2JzZXJ2ZXInKTtcbmltcG9ydCBSZWFjdCwgeyBDb21wb25lbnQgfSBmcm9tICdyZWFjdCc7XG5pbXBvcnQgc3R5bGVkIGZyb20gXCJzdHlsZWQtY29tcG9uZW50c1wiXG5pbXBvcnQgTGluayBmcm9tIFwibmV4dC9saW5rXCJcbmltcG9ydCB7IEluVmlldyB9IGZyb20gJ3JlYWN0LWludGVyc2VjdGlvbi1vYnNlcnZlcidcbmltcG9ydCBQbHggZnJvbSAncmVhY3QtcGx4JztcblxuY29uc3QgcGFyYWxsYXhCbHVlQ2FkcmVBc3NldCA9IFtcbiAgICB7XG4gICAgICAgIHN0YXJ0OiAnc2VsZicsXG4gICAgICAgIGR1cmF0aW9uOiA2MDAsXG4gICAgICAgIHByb3BlcnRpZXM6IFtcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICBzdGFydFZhbHVlOiAwLFxuICAgICAgICAgICAgICAgIGVuZFZhbHVlOiAxNTAsXG4gICAgICAgICAgICAgICAgcHJvcGVydHk6ICd0cmFuc2xhdGVZJyxcbiAgICAgICAgICAgIH0sXG4gICAgICAgIF0sXG4gICAgfSxcbl07XG5cbmNsYXNzIFNlY3Rpb240IGV4dGVuZHMgQ29tcG9uZW50IHtcbiAgICBjb25zdHJ1Y3Rvcihwcm9wcykge1xuICAgICAgICBzdXBlcihwcm9wcyk7XG4gICAgICAgIHRoaXMuc3RhdGUgPSB7XG4gICAgICAgICAgICBDYWRyZTE6IGZhbHNlLFxuICAgICAgICAgICAgQ2FkcmUyOiBmYWxzZSxcbiAgICAgICAgICAgIENhZHJlMzogZmFsc2UsXG4gICAgICAgICAgICBDYWRyZTQ6IGZhbHNlLFxuICAgICAgICAgICAgQ2FkcmU1OiBmYWxzZSxcbiAgICAgICAgICAgIENhZHJlNjogZmFsc2UsXG4gICAgICAgICAgICBDYWRyZTc6IGZhbHNlLFxuICAgICAgICB9O1xuICAgIH1cblxuICAgIGhhbmRsZUNhZHJlKGluVmlldywgZW50cnkpIHtcbiAgICAgICAgdGhpcy5zZXRTdGF0ZSh7IFtlbnRyeS50YXJnZXQuaWRdOiBpblZpZXcgfSlcbiAgICB9XG5cbiAgICByZW5kZXIoKSB7XG4gICAgICAgIGNvbnN0IHsgaXRlbXMsIGRlc2NyaXB0aW9uIH0gPSB0aGlzLnByb3BzO1xuICAgICAgICByZXR1cm4gKFxuICAgICAgICAgICAgPFNlY3Rpb24gcm90YXRlPXt0aGlzLnByb3BzLnJvdGF0ZX0gPlxuICAgICAgICAgICAgICAgIDxXcmFwcGVyPlxuICAgICAgICAgICAgICAgICAgICA8UGFyYWdyYXBoIHJvdGF0ZT17dGhpcy5wcm9wcy5yb3RhdGV9PlxuICAgICAgICAgICAgICAgICAgICAgICAge2Rlc2NyaXB0aW9ufVxuICAgICAgICAgICAgICAgICAgICA8L1BhcmFncmFwaD5cbiAgICAgICAgICAgICAgICAgICAgPFBseCBjbGFzc05hbWU9J0JsdWVDYWRyZUFzc2V0JyBwYXJhbGxheERhdGE9e3BhcmFsbGF4Qmx1ZUNhZHJlQXNzZXR9PlxuICAgICAgICAgICAgICAgICAgICAgICAgPGltZyBzcmM9Jy9zdGF0aWMvaW1hZ2VzL0hvbWVQYWdlL1NlY3Rpb240L0hvbWVwYWdlX3NlY3Rpb240X2ljb25fcGFyYWxsYXh0cmlhbmdsZS5zdmcnIC8+XG4gICAgICAgICAgICAgICAgICAgIDwvUGx4PlxuICAgICAgICAgICAgICAgICAgICA8V2FsbENvbnRhaW5lcj5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxXYWxsQ29sdW1uMT5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB7LyogPEluVmlldyBpZD1cIkNhZHJlMVwiIHRocmVzaG9sZD1cIjAuNVwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoaW5WaWV3LCBlbnRyeSkgPT4gdGhpcy5oYW5kbGVDYWRyZShpblZpZXcsIGVudHJ5KX1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxDYWRyZUl0ZW0gc3R5bGU9e3tcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG9wYWNpdHk6IHRoaXMuc3RhdGUuQ2FkcmUxID8gXCIxXCIgOiBcIjBcIixcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRyYW5zZm9ybTogdGhpcy5zdGF0ZS5DYWRyZTEgPyAndHJhbnNsYXRlWSgtNTBweCknIDogJ3RyYW5zbGF0ZVkoMHB4KScsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0cmFuc2l0aW9uOiBcImFsbCAxcyBlYXNlXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfX0gPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPENhZHJlSW1hZ2Ugcm90YXRlPXt0aGlzLnByb3BzLnJvdGF0ZX0gc3JjPXtpdGVtc1s3XS5JbWFnZU1hcnF1ZVRodW1ibmFpbFswXS51cmx9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYWx0PXtpdGVtc1s3XS5JbWFnZU1hcnF1ZVRodW1ibmFpbFswXS5hbHR9IC8+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvQ2FkcmVJdGVtPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvSW5WaWV3PiAqL31cbiAgICAgICAgICAgICAgICAgICAgICAgIDwvV2FsbENvbHVtbjE+XG4gICAgICAgICAgICAgICAgICAgICAgICA8V2FsbENvbHVtbjI+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPEluVmlldyBpZD1cIkNhZHJlMlwiIHRocmVzaG9sZD1cIjAuNVwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoaW5WaWV3LCBlbnRyeSkgPT4gdGhpcy5oYW5kbGVDYWRyZShpblZpZXcsIGVudHJ5KX1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxDYWRyZUl0ZW0gc3R5bGU9e3tcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG9wYWNpdHk6IHRoaXMuc3RhdGUuQ2FkcmUyID8gXCIxXCIgOiBcIjBcIixcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRyYW5zZm9ybTogdGhpcy5zdGF0ZS5DYWRyZTIgPyAndHJhbnNsYXRlWSgtNTBweCknIDogJ3RyYW5zbGF0ZVkoMHB4KScsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0cmFuc2l0aW9uOiBcImFsbCAxcyBlYXNlXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfX0gPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPENhZHJlSW1hZ2Ugcm90YXRlPXt0aGlzLnByb3BzLnJvdGF0ZX0gc3JjPXtpdGVtc1s4XS5JbWFnZU1hcnF1ZVRodW1ibmFpbFswXS51cmx9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYWx0PXtpdGVtc1s4XS5JbWFnZU1hcnF1ZVRodW1ibmFpbFswXS5hbHR9IC8+XG5cblxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L0NhZHJlSXRlbT5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L0luVmlldz5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8SW5WaWV3IGlkPVwiQ2FkcmUzXCIgdGhyZXNob2xkPVwiMC41XCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9eyhpblZpZXcsIGVudHJ5KSA9PiB0aGlzLmhhbmRsZUNhZHJlKGluVmlldywgZW50cnkpfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPENhZHJlSXRlbSBzdHlsZT17e1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgb3BhY2l0eTogdGhpcy5zdGF0ZS5DYWRyZTMgPyBcIjFcIiA6IFwiMFwiLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdHJhbnNmb3JtOiB0aGlzLnN0YXRlLkNhZHJlMyA/ICd0cmFuc2xhdGVZKC01MHB4KScgOiAndHJhbnNsYXRlWSgwcHgpJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRyYW5zaXRpb246IFwiYWxsIDFzIGVhc2VcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9fSA+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8Q2FkcmVJbWFnZSByb3RhdGU9e3RoaXMucHJvcHMucm90YXRlfSBzcmM9e2l0ZW1zWzldLkltYWdlTWFycXVlVGh1bWJuYWlsWzBdLnVybH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBhbHQ9e2l0ZW1zWzldLkltYWdlTWFycXVlVGh1bWJuYWlsWzBdLmFsdH0gLz5cblxuXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvQ2FkcmVJdGVtPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvSW5WaWV3PlxuICAgICAgICAgICAgICAgICAgICAgICAgPC9XYWxsQ29sdW1uMj5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxXYWxsQ29sdW1uMz5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8SW5WaWV3IGlkPVwiQ2FkcmU0XCIgdGhyZXNob2xkPVwiMC41XCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9eyhpblZpZXcsIGVudHJ5KSA9PiB0aGlzLmhhbmRsZUNhZHJlKGluVmlldywgZW50cnkpfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPENhZHJlSXRlbSBzdHlsZT17e1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgb3BhY2l0eTogdGhpcy5zdGF0ZS5DYWRyZTQgPyBcIjFcIiA6IFwiMFwiLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdHJhbnNmb3JtOiB0aGlzLnN0YXRlLkNhZHJlNCA/ICd0cmFuc2xhdGVZKC01MHB4KScgOiAndHJhbnNsYXRlWSgwcHgpJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRyYW5zaXRpb246IFwiYWxsIDFzIGVhc2VcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9fSA+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8Q2FkcmVJbWFnZSByb3RhdGU9e3RoaXMucHJvcHMucm90YXRlfSBzcmM9e2l0ZW1zWzEwXS5JbWFnZU1hcnF1ZVRodW1ibmFpbFswXS51cmx9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYWx0PXtpdGVtc1sxMF0uSW1hZ2VNYXJxdWVUaHVtYm5haWxbMF0uYWx0fSAvPlxuXG5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9DYWRyZUl0ZW0+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9JblZpZXc+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPEluVmlldyBpZD1cIkNhZHJlNVwiIHRocmVzaG9sZD1cIjAuNVwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoaW5WaWV3LCBlbnRyeSkgPT4gdGhpcy5oYW5kbGVDYWRyZShpblZpZXcsIGVudHJ5KX1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxDYWRyZUl0ZW0gc3R5bGU9e3tcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG9wYWNpdHk6IHRoaXMuc3RhdGUuQ2FkcmU1ID8gXCIxXCIgOiBcIjBcIixcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRyYW5zZm9ybTogdGhpcy5zdGF0ZS5DYWRyZTUgPyAndHJhbnNsYXRlWSgtNTBweCknIDogJ3RyYW5zbGF0ZVkoMHB4KScsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0cmFuc2l0aW9uOiBcImFsbCAxcyBlYXNlXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfX0gPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPENhZHJlSW1hZ2Ugcm90YXRlPXt0aGlzLnByb3BzLnJvdGF0ZX0gc3JjPXtpdGVtc1sxMV0uSW1hZ2VNYXJxdWVUaHVtYm5haWxbMF0udXJsfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGFsdD17aXRlbXNbMTFdLkltYWdlTWFycXVlVGh1bWJuYWlsWzBdLmFsdH0gLz5cblxuXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvQ2FkcmVJdGVtPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvSW5WaWV3PlxuICAgICAgICAgICAgICAgICAgICAgICAgPC9XYWxsQ29sdW1uMz5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxXYWxsQ29sdW1uND5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8SW5WaWV3IGlkPVwiQ2FkcmU2XCIgdGhyZXNob2xkPVwiMC41XCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9eyhpblZpZXcsIGVudHJ5KSA9PiB0aGlzLmhhbmRsZUNhZHJlKGluVmlldywgZW50cnkpfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPENhZHJlSXRlbSBzdHlsZT17e1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgb3BhY2l0eTogdGhpcy5zdGF0ZS5DYWRyZTYgPyBcIjFcIiA6IFwiMFwiLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdHJhbnNmb3JtOiB0aGlzLnN0YXRlLkNhZHJlNiA/ICd0cmFuc2xhdGVZKC01MHB4KScgOiAndHJhbnNsYXRlWSgwcHgpJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRyYW5zaXRpb246IFwiYWxsIDFzIGVhc2VcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9fSA+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8Q2FkcmVJbWFnZSByb3RhdGU9e3RoaXMucHJvcHMucm90YXRlfSBzcmM9e2l0ZW1zWzEyXS5JbWFnZU1hcnF1ZVRodW1ibmFpbFswXS51cmx9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYWx0PXtpdGVtc1sxMl0uSW1hZ2VNYXJxdWVUaHVtYm5haWxbMF0uYWx0fSAvPlxuXG5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9DYWRyZUl0ZW0+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9JblZpZXc+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPEluVmlldyBpZD1cIkNhZHJlN1wiIHRocmVzaG9sZD1cIjAuNVwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoaW5WaWV3LCBlbnRyeSkgPT4gdGhpcy5oYW5kbGVDYWRyZShpblZpZXcsIGVudHJ5KX1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxDYWRyZUl0ZW0gc3R5bGU9e3tcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG9wYWNpdHk6IHRoaXMuc3RhdGUuQ2FkcmU3ID8gXCIxXCIgOiBcIjBcIixcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRyYW5zZm9ybTogdGhpcy5zdGF0ZS5DYWRyZTcgPyAndHJhbnNsYXRlWSgtNTBweCknIDogJ3RyYW5zbGF0ZVkoMHB4KScsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0cmFuc2l0aW9uOiBcImFsbCAxcyBlYXNlXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfX0gPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPENhZHJlSW1hZ2Ugcm90YXRlPXt0aGlzLnByb3BzLnJvdGF0ZX0gc3JjPXtpdGVtc1s3XS5JbWFnZU1hcnF1ZVRodW1ibmFpbFswXS51cmx9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYWx0PXtpdGVtc1s3XS5JbWFnZU1hcnF1ZVRodW1ibmFpbFswXS5hbHR9IC8+XG5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9DYWRyZUl0ZW0+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9JblZpZXc+XG4gICAgICAgICAgICAgICAgICAgICAgICA8L1dhbGxDb2x1bW40PlxuICAgICAgICAgICAgICAgICAgICA8L1dhbGxDb250YWluZXI+XG4gICAgICAgICAgICAgICAgPC9XcmFwcGVyPlxuICAgICAgICAgICAgICAgIDxzdHlsZSBqc3ggZ2xvYmFsPlxuICAgICAgICAgICAgICAgICAgICB7YFxuICAgICAgICAgICAgICAgICAgICAuQmx1ZUNhZHJlQXNzZXR7XG4gICAgICAgICAgICAgICAgICAgICAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgICAgICAgICAgICAgICAgICAgICB0b3A6IDA7XG4gICAgICAgICAgICAgICAgICAgICAgICBsZWZ0OiAwO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICBcbiAgICAgICAgICAgICAgICAgICAgYH1cbiAgICAgICAgICAgICAgICA8L3N0eWxlPlxuICAgICAgICAgICAgPC9TZWN0aW9uPlxuICAgICAgICApO1xuICAgIH1cbn1cblxuZXhwb3J0IGRlZmF1bHQgU2VjdGlvbjQ7XG5cbmNvbnN0IFNlY3Rpb24gPSBzdHlsZWQuZGl2YFxud2lkdGg6IDEwMHZ3O1xuaGVpZ2h0OiAxNDAwcHg7XG5iYWNrZ3JvdW5kLWltYWdlOiB1cmwoJy9zdGF0aWMvaW1hZ2VzL0JlaWdlX2JhY2tncm91bmQtbWluLnBuZycpO1xuYmFja2dyb3VuZC1wb3NpdGlvbjogY292ZXI7XG5wb3NpdGlvbjogcmVsYXRpdmU7XG5vdmVyZmxvdzogdmlzaWJsZTtcbnotaW5kZXg6IDA7XG50cmFuc2Zvcm06ICR7cHJvcHMgPT4gcHJvcHMucm90YXRlID8gJ3JvdGF0ZVkoMTgwZGVnKScgOiBcIlwifTtcbkBtZWRpYSAobWF4LXdpZHRoOiA3NjhweCl7XG4gIGhlaWdodDogNTcwcHg7XG59XG5gXG5jb25zdCBXcmFwcGVyID0gc3R5bGVkLmRpdmBcbndpZHRoOiA5MCU7XG5oZWlnaHQ6IDEwMCU7XG5tYXJnaW4tbGVmdDogMTAlO1xuZGlzcGxheTogZmxleDtcbmZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG5qdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbmBcbmNvbnN0IFBhcmFncmFwaCA9IHN0eWxlZC5wYFxubWFyZ2luLWJvdHRvbTogMjAlO1xud2lkdGg6IDQ1JTtcbmZvbnQtZmFtaWx5OiBHVFNlY3RyYURpc3BsYXlUcmlhbC1TdXBlcjtcbmZvbnQtc2l6ZTogNDNweDtcbmZvbnQtd2VpZ2h0OiBub3JtYWw7XG5mb250LXN0eWxlOiBub3JtYWw7XG5mb250LXN0cmV0Y2g6IG5vcm1hbDtcbmxpbmUtaGVpZ2h0OiAxLjMzO1xubGV0dGVyLXNwYWNpbmc6IG5vcm1hbDtcbmNvbG9yOiB2YXIoLS1kYXJrLWdyZXkpO1xudHJhbnNmb3JtOiAke3Byb3BzID0+IHByb3BzLnJvdGF0ZSA/ICdyb3RhdGVZKDE4MGRlZyknIDogXCJcIn07XG5gXG5cblxuY29uc3QgV2FsbENvbnRhaW5lciA9IHN0eWxlZC5kaXZgXG5kaXNwbGF5OiBmbGV4O1xuanVzdGlmeS1jb250ZW50OiBzcGFjZS1ldmVubHk7XG5gXG5jb25zdCBXYWxsQ29sdW1uMSA9IHN0eWxlZC5kaXZgXG5kaXNwbGF5OiBmbGV4O1xuZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbmp1c3RpZnktY29udGVudDogY2VudGVyO1xuYFxuY29uc3QgV2FsbENvbHVtbjIgPSBzdHlsZWQuZGl2YFxuZGlzcGxheTogZmxleDtcbmZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG5qdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbmBcbmNvbnN0IFdhbGxDb2x1bW4zID0gc3R5bGVkLmRpdmBcbmRpc3BsYXk6IGZsZXg7XG5mbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuanVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG5tYXJnaW4tdG9wOiAtMzAlO1xuYFxuY29uc3QgV2FsbENvbHVtbjQgPSBzdHlsZWQuZGl2YFxuZGlzcGxheTogZmxleDtcbmZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG5qdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbmBcbmNvbnN0IENhZHJlSXRlbSA9IHN0eWxlZC5kaXZgXG5wb3NpdGlvbjogcmVsYXRpdmU7XG5tYXJnaW46IDE1cHg7XG5cbmBcbmNvbnN0IENhZHJlSW1hZ2UgPSBzdHlsZWQuaW1nYFxud2lkdGg6IDI4MHB4O1xuaGVpZ2h0OiAzNzNweDtcbnRyYW5zZm9ybTogJHtwcm9wcyA9PiBwcm9wcy5yb3RhdGUgPyAncm90YXRlWSgxODBkZWcpJyA6IFwiXCJ9O1xuYFxuIl19 */\n/*@ sourceURL=/home/zamama/code/01-Projects/01-NextJsWebsites/la-rochelle-optique/components/MarquesWall/index.js */"));
    }
  }]);

  return Section4;
}(react__WEBPACK_IMPORTED_MODULE_8__["Component"]);

/* harmony default export */ __webpack_exports__["default"] = (Section4);
var Section = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject(), function (props) {
  return props.rotate ? 'rotateY(180deg)' : "";
});
var Wrapper = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject2());
var Paragraph = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.p(_templateObject3(), function (props) {
  return props.rotate ? 'rotateY(180deg)' : "";
});
var WallContainer = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject4());
var WallColumn1 = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject5());
var WallColumn2 = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject6());
var WallColumn3 = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject7());
var WallColumn4 = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject8());
var CadreItem = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject9());
var CadreImage = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.img(_templateObject10(), function (props) {
  return props.rotate ? 'rotateY(180deg)' : "";
});

/***/ }),

/***/ "./components/MarquesWallRotated/index.js":
/*!************************************************!*\
  !*** ./components/MarquesWallRotated/index.js ***!
  \************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral */ "./node_modules/@babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/defineProperty */ "./node_modules/@babel/runtime-corejs2/helpers/esm/defineProperty.js");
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
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! next/link */ "./node_modules/next/link.js");
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_10___default = /*#__PURE__*/__webpack_require__.n(next_link__WEBPACK_IMPORTED_MODULE_10__);
/* harmony import */ var react_intersection_observer__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! react-intersection-observer */ "react-intersection-observer");
/* harmony import */ var react_intersection_observer__WEBPACK_IMPORTED_MODULE_11___default = /*#__PURE__*/__webpack_require__.n(react_intersection_observer__WEBPACK_IMPORTED_MODULE_11__);
/* harmony import */ var react_plx__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! react-plx */ "react-plx");
/* harmony import */ var react_plx__WEBPACK_IMPORTED_MODULE_12___default = /*#__PURE__*/__webpack_require__.n(react_plx__WEBPACK_IMPORTED_MODULE_12__);









function _templateObject10() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\nwidth: 280px;\nheight: 373px;\ntransform: ", ";\n"]);

  _templateObject10 = function _templateObject10() {
    return data;
  };

  return data;
}

function _templateObject9() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\nposition: relative;\nmargin: 15px;\n\n"]);

  _templateObject9 = function _templateObject9() {
    return data;
  };

  return data;
}

function _templateObject8() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\ndisplay: flex;\nflex-direction: column;\njustify-content: center;\n"]);

  _templateObject8 = function _templateObject8() {
    return data;
  };

  return data;
}

function _templateObject7() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\ndisplay: flex;\nflex-direction: column;\njustify-content: center;\nmargin-top: -30%;\n"]);

  _templateObject7 = function _templateObject7() {
    return data;
  };

  return data;
}

function _templateObject6() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\ndisplay: flex;\nflex-direction: column;\njustify-content: center;\n"]);

  _templateObject6 = function _templateObject6() {
    return data;
  };

  return data;
}

function _templateObject5() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\ndisplay: flex;\nflex-direction: column;\njustify-content: center;\n"]);

  _templateObject5 = function _templateObject5() {
    return data;
  };

  return data;
}

function _templateObject4() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\ndisplay: flex;\njustify-content: space-evenly;\n"]);

  _templateObject4 = function _templateObject4() {
    return data;
  };

  return data;
}

function _templateObject3() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\nmargin-bottom: 20%;\nwidth: 45%;\nfont-family: GTSectraDisplayTrial-Super;\nfont-size: 43px;\nfont-weight: normal;\nfont-style: normal;\nfont-stretch: normal;\nline-height: 1.33;\nletter-spacing: normal;\ncolor: var(--dark-grey);\ntransform: ", ";\n"]);

  _templateObject3 = function _templateObject3() {
    return data;
  };

  return data;
}

function _templateObject2() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\nwidth: 90%;\nheight: 100%;\nmargin-left: 10%;\ndisplay: flex;\nflex-direction: column;\njustify-content: center;\n"]);

  _templateObject2 = function _templateObject2() {
    return data;
  };

  return data;
}

function _templateObject() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\nwidth: 100vw;\nheight: 1400px;\nposition: relative;\noverflow: visible;\nz-index: 0;\ntransform: ", ";\n@media (max-width: 768px){\n  height: 570px;\n}\n"]);

  _templateObject = function _templateObject() {
    return data;
  };

  return data;
}

__webpack_require__(/*! intersection-observer */ "intersection-observer");






var parallaxBlueCadreAsset = [{
  start: 'self',
  duration: 600,
  properties: [{
    startValue: 0,
    endValue: 150,
    property: 'translateY'
  }]
}];

var Section4 =
/*#__PURE__*/
function (_Component) {
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__["default"])(Section4, _Component);

  function Section4(props) {
    var _this;

    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__["default"])(this, Section4);

    _this = Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__["default"])(this, Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(Section4).call(this, props));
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

  Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__["default"])(Section4, [{
    key: "handleCadre",
    value: function handleCadre(inView, entry) {
      this.setState(Object(_babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_1__["default"])({}, entry.target.id, inView));
    }
  }, {
    key: "render",
    value: function render() {
      var _this2 = this;

      var _this$props = this.props,
          items = _this$props.items,
          description = _this$props.description;
      return react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(Section, {
        rotate: this.props.rotate
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(Wrapper, null, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(Paragraph, {
        rotate: this.props.rotate
      }, description), react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(react_plx__WEBPACK_IMPORTED_MODULE_12___default.a, {
        className: "BlueCadreAsset",
        parallaxData: parallaxBlueCadreAsset
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement("img", {
        src: "/static/images/HomePage/Section2/Homepage_section2_icon_parallaxcircle.svg",
        className: "jsx-3779201099"
      })), react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(WallContainer, null, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(WallColumn1, null, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(react_intersection_observer__WEBPACK_IMPORTED_MODULE_11__["InView"], {
        id: "Cadre1",
        threshold: "0.5",
        onChange: function onChange(inView, entry) {
          return _this2.handleCadre(inView, entry);
        }
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(CadreItem, {
        style: {
          opacity: this.state.Cadre1 ? "1" : "0",
          transform: this.state.Cadre1 ? 'translateY(-50px)' : 'translateY(0px)',
          transition: "all 1s ease"
        }
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(CadreImage, {
        rotate: this.props.rotate,
        src: items[0].ImageMarqueThumbnail[0].url,
        alt: items[0].ImageMarqueThumbnail[0].alt
      })))), react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(WallColumn2, null, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(react_intersection_observer__WEBPACK_IMPORTED_MODULE_11__["InView"], {
        id: "Cadre2",
        threshold: "0.5",
        onChange: function onChange(inView, entry) {
          return _this2.handleCadre(inView, entry);
        }
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(CadreItem, {
        style: {
          opacity: this.state.Cadre2 ? "1" : "0",
          transform: this.state.Cadre2 ? 'translateY(-50px)' : 'translateY(0px)',
          transition: "all 1s ease"
        }
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(CadreImage, {
        rotate: this.props.rotate,
        src: items[1].ImageMarqueThumbnail[0].url,
        alt: items[1].ImageMarqueThumbnail[0].alt
      }))), react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(react_intersection_observer__WEBPACK_IMPORTED_MODULE_11__["InView"], {
        id: "Cadre3",
        threshold: "0.5",
        onChange: function onChange(inView, entry) {
          return _this2.handleCadre(inView, entry);
        }
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(CadreItem, {
        style: {
          opacity: this.state.Cadre3 ? "1" : "0",
          transform: this.state.Cadre3 ? 'translateY(-50px)' : 'translateY(0px)',
          transition: "all 1s ease"
        }
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(CadreImage, {
        rotate: this.props.rotate,
        src: items[2].ImageMarqueThumbnail[0].url,
        alt: items[2].ImageMarqueThumbnail[0].alt
      })))), react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(WallColumn3, null, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(react_intersection_observer__WEBPACK_IMPORTED_MODULE_11__["InView"], {
        id: "Cadre4",
        threshold: "0.5",
        onChange: function onChange(inView, entry) {
          return _this2.handleCadre(inView, entry);
        }
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(CadreItem, {
        style: {
          opacity: this.state.Cadre4 ? "1" : "0",
          transform: this.state.Cadre4 ? 'translateY(-50px)' : 'translateY(0px)',
          transition: "all 1s ease"
        }
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(CadreImage, {
        rotate: this.props.rotate,
        src: items[3].ImageMarqueThumbnail[0].url,
        alt: items[3].ImageMarqueThumbnail[0].alt
      }))), react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(react_intersection_observer__WEBPACK_IMPORTED_MODULE_11__["InView"], {
        id: "Cadre5",
        threshold: "0.5",
        onChange: function onChange(inView, entry) {
          return _this2.handleCadre(inView, entry);
        }
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(CadreItem, {
        style: {
          opacity: this.state.Cadre5 ? "1" : "0",
          transform: this.state.Cadre5 ? 'translateY(-50px)' : 'translateY(0px)',
          transition: "all 1s ease"
        }
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(CadreImage, {
        rotate: this.props.rotate,
        src: items[4].ImageMarqueThumbnail[0].url,
        alt: items[4].ImageMarqueThumbnail[0].alt
      })))), react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(WallColumn4, null, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(react_intersection_observer__WEBPACK_IMPORTED_MODULE_11__["InView"], {
        id: "Cadre6",
        threshold: "0.5",
        onChange: function onChange(inView, entry) {
          return _this2.handleCadre(inView, entry);
        }
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(CadreItem, {
        style: {
          opacity: this.state.Cadre6 ? "1" : "0",
          transform: this.state.Cadre6 ? 'translateY(-50px)' : 'translateY(0px)',
          transition: "all 1s ease"
        }
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(CadreImage, {
        rotate: this.props.rotate,
        src: items[5].ImageMarqueThumbnail[0].url,
        alt: items[5].ImageMarqueThumbnail[0].alt
      }))), react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(react_intersection_observer__WEBPACK_IMPORTED_MODULE_11__["InView"], {
        id: "Cadre7",
        threshold: "0.5",
        onChange: function onChange(inView, entry) {
          return _this2.handleCadre(inView, entry);
        }
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(CadreItem, {
        style: {
          opacity: this.state.Cadre7 ? "1" : "0",
          transform: this.state.Cadre7 ? 'translateY(-50px)' : 'translateY(0px)',
          transition: "all 1s ease"
        }
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(CadreImage, {
        rotate: this.props.rotate,
        src: items[6].ImageMarqueThumbnail[0].url,
        alt: items[6].ImageMarqueThumbnail[0].alt
      })))))), react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(styled_jsx_style__WEBPACK_IMPORTED_MODULE_7___default.a, {
        id: "3779201099"
      }, ".BlueCadreAsset{position:absolute;top:0;left:0;}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9ob21lL3phbWFtYS9jb2RlLzAxLVByb2plY3RzLzAxLU5leHRKc1dlYnNpdGVzL2xhLXJvY2hlbGxlLW9wdGlxdWUvY29tcG9uZW50cy9NYXJxdWVzV2FsbFJvdGF0ZWQvaW5kZXguanMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBNkpxQixBQUcyQyxrQkFDWixNQUNDLE9BQ1giLCJmaWxlIjoiL2hvbWUvemFtYW1hL2NvZGUvMDEtUHJvamVjdHMvMDEtTmV4dEpzV2Vic2l0ZXMvbGEtcm9jaGVsbGUtb3B0aXF1ZS9jb21wb25lbnRzL01hcnF1ZXNXYWxsUm90YXRlZC9pbmRleC5qcyIsInNvdXJjZXNDb250ZW50IjpbInJlcXVpcmUoJ2ludGVyc2VjdGlvbi1vYnNlcnZlcicpO1xuaW1wb3J0IFJlYWN0LCB7IENvbXBvbmVudCB9IGZyb20gJ3JlYWN0JztcbmltcG9ydCBzdHlsZWQgZnJvbSBcInN0eWxlZC1jb21wb25lbnRzXCJcbmltcG9ydCBMaW5rIGZyb20gXCJuZXh0L2xpbmtcIlxuaW1wb3J0IHsgSW5WaWV3IH0gZnJvbSAncmVhY3QtaW50ZXJzZWN0aW9uLW9ic2VydmVyJ1xuaW1wb3J0IFBseCBmcm9tICdyZWFjdC1wbHgnO1xuXG5jb25zdCBwYXJhbGxheEJsdWVDYWRyZUFzc2V0ID0gW1xuICAgIHtcbiAgICAgICAgc3RhcnQ6ICdzZWxmJyxcbiAgICAgICAgZHVyYXRpb246IDYwMCxcbiAgICAgICAgcHJvcGVydGllczogW1xuICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgIHN0YXJ0VmFsdWU6IDAsXG4gICAgICAgICAgICAgICAgZW5kVmFsdWU6IDE1MCxcbiAgICAgICAgICAgICAgICBwcm9wZXJ0eTogJ3RyYW5zbGF0ZVknLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgXSxcbiAgICB9LFxuXTtcblxuY2xhc3MgU2VjdGlvbjQgZXh0ZW5kcyBDb21wb25lbnQge1xuICAgIGNvbnN0cnVjdG9yKHByb3BzKSB7XG4gICAgICAgIHN1cGVyKHByb3BzKTtcbiAgICAgICAgdGhpcy5zdGF0ZSA9IHtcbiAgICAgICAgICAgIENhZHJlMTogZmFsc2UsXG4gICAgICAgICAgICBDYWRyZTI6IGZhbHNlLFxuICAgICAgICAgICAgQ2FkcmUzOiBmYWxzZSxcbiAgICAgICAgICAgIENhZHJlNDogZmFsc2UsXG4gICAgICAgICAgICBDYWRyZTU6IGZhbHNlLFxuICAgICAgICAgICAgQ2FkcmU2OiBmYWxzZSxcbiAgICAgICAgICAgIENhZHJlNzogZmFsc2UsXG4gICAgICAgIH07XG4gICAgfVxuXG4gICAgaGFuZGxlQ2FkcmUoaW5WaWV3LCBlbnRyeSkge1xuICAgICAgICB0aGlzLnNldFN0YXRlKHsgW2VudHJ5LnRhcmdldC5pZF06IGluVmlldyB9KVxuICAgIH1cblxuICAgIHJlbmRlcigpIHtcbiAgICAgICAgY29uc3QgeyBpdGVtcywgZGVzY3JpcHRpb24gfSA9IHRoaXMucHJvcHM7XG4gICAgICAgIHJldHVybiAoXG4gICAgICAgICAgICA8U2VjdGlvbiByb3RhdGU9e3RoaXMucHJvcHMucm90YXRlfSA+XG4gICAgICAgICAgICAgICAgPFdyYXBwZXI+XG4gICAgICAgICAgICAgICAgICAgIDxQYXJhZ3JhcGggcm90YXRlPXt0aGlzLnByb3BzLnJvdGF0ZX0+XG4gICAgICAgICAgICAgICAgICAgICAgICB7ZGVzY3JpcHRpb259XG4gICAgICAgICAgICAgICAgICAgIDwvUGFyYWdyYXBoPlxuICAgICAgICAgICAgICAgICAgICA8UGx4IGNsYXNzTmFtZT0nQmx1ZUNhZHJlQXNzZXQnIHBhcmFsbGF4RGF0YT17cGFyYWxsYXhCbHVlQ2FkcmVBc3NldH0+XG4gICAgICAgICAgICAgICAgICAgICAgICA8aW1nIHNyYz0nL3N0YXRpYy9pbWFnZXMvSG9tZVBhZ2UvU2VjdGlvbjIvSG9tZXBhZ2Vfc2VjdGlvbjJfaWNvbl9wYXJhbGxheGNpcmNsZS5zdmcnIC8+XG4gICAgICAgICAgICAgICAgICAgIDwvUGx4PlxuICAgICAgICAgICAgICAgICAgICA8V2FsbENvbnRhaW5lcj5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxXYWxsQ29sdW1uMT5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8SW5WaWV3IGlkPVwiQ2FkcmUxXCIgdGhyZXNob2xkPVwiMC41XCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9eyhpblZpZXcsIGVudHJ5KSA9PiB0aGlzLmhhbmRsZUNhZHJlKGluVmlldywgZW50cnkpfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPENhZHJlSXRlbSBzdHlsZT17e1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgb3BhY2l0eTogdGhpcy5zdGF0ZS5DYWRyZTEgPyBcIjFcIiA6IFwiMFwiLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdHJhbnNmb3JtOiB0aGlzLnN0YXRlLkNhZHJlMSA/ICd0cmFuc2xhdGVZKC01MHB4KScgOiAndHJhbnNsYXRlWSgwcHgpJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRyYW5zaXRpb246IFwiYWxsIDFzIGVhc2VcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9fSA+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8Q2FkcmVJbWFnZSByb3RhdGU9e3RoaXMucHJvcHMucm90YXRlfSBzcmM9e2l0ZW1zWzBdLkltYWdlTWFycXVlVGh1bWJuYWlsWzBdLnVybH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBhbHQ9e2l0ZW1zWzBdLkltYWdlTWFycXVlVGh1bWJuYWlsWzBdLmFsdH0gLz5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9DYWRyZUl0ZW0+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9JblZpZXc+XG4gICAgICAgICAgICAgICAgICAgICAgICA8L1dhbGxDb2x1bW4xPlxuICAgICAgICAgICAgICAgICAgICAgICAgPFdhbGxDb2x1bW4yPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxJblZpZXcgaWQ9XCJDYWRyZTJcIiB0aHJlc2hvbGQ9XCIwLjVcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBvbkNoYW5nZT17KGluVmlldywgZW50cnkpID0+IHRoaXMuaGFuZGxlQ2FkcmUoaW5WaWV3LCBlbnRyeSl9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8Q2FkcmVJdGVtIHN0eWxlPXt7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBvcGFjaXR5OiB0aGlzLnN0YXRlLkNhZHJlMiA/IFwiMVwiIDogXCIwXCIsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0cmFuc2Zvcm06IHRoaXMuc3RhdGUuQ2FkcmUyID8gJ3RyYW5zbGF0ZVkoLTUwcHgpJyA6ICd0cmFuc2xhdGVZKDBweCknLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdHJhbnNpdGlvbjogXCJhbGwgMXMgZWFzZVwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH19ID5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxDYWRyZUltYWdlIHJvdGF0ZT17dGhpcy5wcm9wcy5yb3RhdGV9IHNyYz17aXRlbXNbMV0uSW1hZ2VNYXJxdWVUaHVtYm5haWxbMF0udXJsfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGFsdD17aXRlbXNbMV0uSW1hZ2VNYXJxdWVUaHVtYm5haWxbMF0uYWx0fSAvPlxuXG5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9DYWRyZUl0ZW0+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9JblZpZXc+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPEluVmlldyBpZD1cIkNhZHJlM1wiIHRocmVzaG9sZD1cIjAuNVwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoaW5WaWV3LCBlbnRyeSkgPT4gdGhpcy5oYW5kbGVDYWRyZShpblZpZXcsIGVudHJ5KX1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxDYWRyZUl0ZW0gc3R5bGU9e3tcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG9wYWNpdHk6IHRoaXMuc3RhdGUuQ2FkcmUzID8gXCIxXCIgOiBcIjBcIixcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRyYW5zZm9ybTogdGhpcy5zdGF0ZS5DYWRyZTMgPyAndHJhbnNsYXRlWSgtNTBweCknIDogJ3RyYW5zbGF0ZVkoMHB4KScsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0cmFuc2l0aW9uOiBcImFsbCAxcyBlYXNlXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfX0gPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPENhZHJlSW1hZ2Ugcm90YXRlPXt0aGlzLnByb3BzLnJvdGF0ZX0gc3JjPXtpdGVtc1syXS5JbWFnZU1hcnF1ZVRodW1ibmFpbFswXS51cmx9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYWx0PXtpdGVtc1syXS5JbWFnZU1hcnF1ZVRodW1ibmFpbFswXS5hbHR9IC8+XG5cblxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L0NhZHJlSXRlbT5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L0luVmlldz5cbiAgICAgICAgICAgICAgICAgICAgICAgIDwvV2FsbENvbHVtbjI+XG4gICAgICAgICAgICAgICAgICAgICAgICA8V2FsbENvbHVtbjM+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPEluVmlldyBpZD1cIkNhZHJlNFwiIHRocmVzaG9sZD1cIjAuNVwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoaW5WaWV3LCBlbnRyeSkgPT4gdGhpcy5oYW5kbGVDYWRyZShpblZpZXcsIGVudHJ5KX1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxDYWRyZUl0ZW0gc3R5bGU9e3tcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG9wYWNpdHk6IHRoaXMuc3RhdGUuQ2FkcmU0ID8gXCIxXCIgOiBcIjBcIixcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRyYW5zZm9ybTogdGhpcy5zdGF0ZS5DYWRyZTQgPyAndHJhbnNsYXRlWSgtNTBweCknIDogJ3RyYW5zbGF0ZVkoMHB4KScsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0cmFuc2l0aW9uOiBcImFsbCAxcyBlYXNlXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfX0gPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPENhZHJlSW1hZ2Ugcm90YXRlPXt0aGlzLnByb3BzLnJvdGF0ZX0gc3JjPXtpdGVtc1szXS5JbWFnZU1hcnF1ZVRodW1ibmFpbFswXS51cmx9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYWx0PXtpdGVtc1szXS5JbWFnZU1hcnF1ZVRodW1ibmFpbFswXS5hbHR9IC8+XG5cblxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L0NhZHJlSXRlbT5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L0luVmlldz5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8SW5WaWV3IGlkPVwiQ2FkcmU1XCIgdGhyZXNob2xkPVwiMC41XCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9eyhpblZpZXcsIGVudHJ5KSA9PiB0aGlzLmhhbmRsZUNhZHJlKGluVmlldywgZW50cnkpfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPENhZHJlSXRlbSBzdHlsZT17e1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgb3BhY2l0eTogdGhpcy5zdGF0ZS5DYWRyZTUgPyBcIjFcIiA6IFwiMFwiLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdHJhbnNmb3JtOiB0aGlzLnN0YXRlLkNhZHJlNSA/ICd0cmFuc2xhdGVZKC01MHB4KScgOiAndHJhbnNsYXRlWSgwcHgpJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRyYW5zaXRpb246IFwiYWxsIDFzIGVhc2VcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9fSA+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8Q2FkcmVJbWFnZSByb3RhdGU9e3RoaXMucHJvcHMucm90YXRlfSBzcmM9e2l0ZW1zWzRdLkltYWdlTWFycXVlVGh1bWJuYWlsWzBdLnVybH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBhbHQ9e2l0ZW1zWzRdLkltYWdlTWFycXVlVGh1bWJuYWlsWzBdLmFsdH0gLz5cblxuXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvQ2FkcmVJdGVtPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvSW5WaWV3PlxuICAgICAgICAgICAgICAgICAgICAgICAgPC9XYWxsQ29sdW1uMz5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxXYWxsQ29sdW1uND5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8SW5WaWV3IGlkPVwiQ2FkcmU2XCIgdGhyZXNob2xkPVwiMC41XCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9eyhpblZpZXcsIGVudHJ5KSA9PiB0aGlzLmhhbmRsZUNhZHJlKGluVmlldywgZW50cnkpfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPENhZHJlSXRlbSBzdHlsZT17e1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgb3BhY2l0eTogdGhpcy5zdGF0ZS5DYWRyZTYgPyBcIjFcIiA6IFwiMFwiLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdHJhbnNmb3JtOiB0aGlzLnN0YXRlLkNhZHJlNiA/ICd0cmFuc2xhdGVZKC01MHB4KScgOiAndHJhbnNsYXRlWSgwcHgpJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRyYW5zaXRpb246IFwiYWxsIDFzIGVhc2VcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9fSA+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8Q2FkcmVJbWFnZSByb3RhdGU9e3RoaXMucHJvcHMucm90YXRlfSBzcmM9e2l0ZW1zWzVdLkltYWdlTWFycXVlVGh1bWJuYWlsWzBdLnVybH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBhbHQ9e2l0ZW1zWzVdLkltYWdlTWFycXVlVGh1bWJuYWlsWzBdLmFsdH0gLz5cblxuXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvQ2FkcmVJdGVtPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvSW5WaWV3PlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxJblZpZXcgaWQ9XCJDYWRyZTdcIiB0aHJlc2hvbGQ9XCIwLjVcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBvbkNoYW5nZT17KGluVmlldywgZW50cnkpID0+IHRoaXMuaGFuZGxlQ2FkcmUoaW5WaWV3LCBlbnRyeSl9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8Q2FkcmVJdGVtIHN0eWxlPXt7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBvcGFjaXR5OiB0aGlzLnN0YXRlLkNhZHJlNyA/IFwiMVwiIDogXCIwXCIsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0cmFuc2Zvcm06IHRoaXMuc3RhdGUuQ2FkcmU3ID8gJ3RyYW5zbGF0ZVkoLTUwcHgpJyA6ICd0cmFuc2xhdGVZKDBweCknLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdHJhbnNpdGlvbjogXCJhbGwgMXMgZWFzZVwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH19ID5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxDYWRyZUltYWdlIHJvdGF0ZT17dGhpcy5wcm9wcy5yb3RhdGV9IHNyYz17aXRlbXNbNl0uSW1hZ2VNYXJxdWVUaHVtYm5haWxbMF0udXJsfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGFsdD17aXRlbXNbNl0uSW1hZ2VNYXJxdWVUaHVtYm5haWxbMF0uYWx0fSAvPlxuXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvQ2FkcmVJdGVtPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvSW5WaWV3PlxuICAgICAgICAgICAgICAgICAgICAgICAgPC9XYWxsQ29sdW1uND5cbiAgICAgICAgICAgICAgICAgICAgPC9XYWxsQ29udGFpbmVyPlxuICAgICAgICAgICAgICAgIDwvV3JhcHBlcj5cbiAgICAgICAgICAgICAgICA8c3R5bGUganN4IGdsb2JhbD5cbiAgICAgICAgICAgICAgICAgICAge2BcbiAgICAgICAgICAgICAgICAgICAgLkJsdWVDYWRyZUFzc2V0e1xuICAgICAgICAgICAgICAgICAgICAgICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgICAgICAgICAgICAgICAgICAgICAgdG9wOiAwO1xuICAgICAgICAgICAgICAgICAgICAgICAgbGVmdDogMDtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgXG4gICAgICAgICAgICAgICAgICAgIGB9XG4gICAgICAgICAgICAgICAgPC9zdHlsZT5cbiAgICAgICAgICAgIDwvU2VjdGlvbj5cbiAgICAgICAgKTtcbiAgICB9XG59XG5cbmV4cG9ydCBkZWZhdWx0IFNlY3Rpb240O1xuXG5jb25zdCBTZWN0aW9uID0gc3R5bGVkLmRpdmBcbndpZHRoOiAxMDB2dztcbmhlaWdodDogMTQwMHB4O1xucG9zaXRpb246IHJlbGF0aXZlO1xub3ZlcmZsb3c6IHZpc2libGU7XG56LWluZGV4OiAwO1xudHJhbnNmb3JtOiAke3Byb3BzID0+IHByb3BzLnJvdGF0ZSA/ICdyb3RhdGVZKDE4MGRlZyknIDogXCJcIn07XG5AbWVkaWEgKG1heC13aWR0aDogNzY4cHgpe1xuICBoZWlnaHQ6IDU3MHB4O1xufVxuYFxuY29uc3QgV3JhcHBlciA9IHN0eWxlZC5kaXZgXG53aWR0aDogOTAlO1xuaGVpZ2h0OiAxMDAlO1xubWFyZ2luLWxlZnQ6IDEwJTtcbmRpc3BsYXk6IGZsZXg7XG5mbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuanVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG5gXG5jb25zdCBQYXJhZ3JhcGggPSBzdHlsZWQucGBcbm1hcmdpbi1ib3R0b206IDIwJTtcbndpZHRoOiA0NSU7XG5mb250LWZhbWlseTogR1RTZWN0cmFEaXNwbGF5VHJpYWwtU3VwZXI7XG5mb250LXNpemU6IDQzcHg7XG5mb250LXdlaWdodDogbm9ybWFsO1xuZm9udC1zdHlsZTogbm9ybWFsO1xuZm9udC1zdHJldGNoOiBub3JtYWw7XG5saW5lLWhlaWdodDogMS4zMztcbmxldHRlci1zcGFjaW5nOiBub3JtYWw7XG5jb2xvcjogdmFyKC0tZGFyay1ncmV5KTtcbnRyYW5zZm9ybTogJHtwcm9wcyA9PiBwcm9wcy5yb3RhdGUgPyAncm90YXRlWSgxODBkZWcpJyA6IFwiXCJ9O1xuYFxuXG5cbmNvbnN0IFdhbGxDb250YWluZXIgPSBzdHlsZWQuZGl2YFxuZGlzcGxheTogZmxleDtcbmp1c3RpZnktY29udGVudDogc3BhY2UtZXZlbmx5O1xuYFxuY29uc3QgV2FsbENvbHVtbjEgPSBzdHlsZWQuZGl2YFxuZGlzcGxheTogZmxleDtcbmZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG5qdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbmBcbmNvbnN0IFdhbGxDb2x1bW4yID0gc3R5bGVkLmRpdmBcbmRpc3BsYXk6IGZsZXg7XG5mbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuanVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG5gXG5jb25zdCBXYWxsQ29sdW1uMyA9IHN0eWxlZC5kaXZgXG5kaXNwbGF5OiBmbGV4O1xuZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbmp1c3RpZnktY29udGVudDogY2VudGVyO1xubWFyZ2luLXRvcDogLTMwJTtcbmBcbmNvbnN0IFdhbGxDb2x1bW40ID0gc3R5bGVkLmRpdmBcbmRpc3BsYXk6IGZsZXg7XG5mbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuanVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG5gXG5jb25zdCBDYWRyZUl0ZW0gPSBzdHlsZWQuZGl2YFxucG9zaXRpb246IHJlbGF0aXZlO1xubWFyZ2luOiAxNXB4O1xuXG5gXG5jb25zdCBDYWRyZUltYWdlID0gc3R5bGVkLmltZ2BcbndpZHRoOiAyODBweDtcbmhlaWdodDogMzczcHg7XG50cmFuc2Zvcm06ICR7cHJvcHMgPT4gcHJvcHMucm90YXRlID8gJ3JvdGF0ZVkoMTgwZGVnKScgOiBcIlwifTtcbmBcbiJdfQ== */\n/*@ sourceURL=/home/zamama/code/01-Projects/01-NextJsWebsites/la-rochelle-optique/components/MarquesWallRotated/index.js */"));
    }
  }]);

  return Section4;
}(react__WEBPACK_IMPORTED_MODULE_8__["Component"]);

/* harmony default export */ __webpack_exports__["default"] = (Section4);
var Section = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject(), function (props) {
  return props.rotate ? 'rotateY(180deg)' : "";
});
var Wrapper = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject2());
var Paragraph = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.p(_templateObject3(), function (props) {
  return props.rotate ? 'rotateY(180deg)' : "";
});
var WallContainer = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject4());
var WallColumn1 = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject5());
var WallColumn2 = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject6());
var WallColumn3 = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject7());
var WallColumn4 = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject8());
var CadreItem = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject9());
var CadreImage = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.img(_templateObject10(), function (props) {
  return props.rotate ? 'rotateY(180deg)' : "";
});

/***/ }),

/***/ "./components/MarquesWallThree/index.js":
/*!**********************************************!*\
  !*** ./components/MarquesWallThree/index.js ***!
  \**********************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral */ "./node_modules/@babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/defineProperty */ "./node_modules/@babel/runtime-corejs2/helpers/esm/defineProperty.js");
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
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! next/link */ "./node_modules/next/link.js");
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_10___default = /*#__PURE__*/__webpack_require__.n(next_link__WEBPACK_IMPORTED_MODULE_10__);
/* harmony import */ var react_intersection_observer__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! react-intersection-observer */ "react-intersection-observer");
/* harmony import */ var react_intersection_observer__WEBPACK_IMPORTED_MODULE_11___default = /*#__PURE__*/__webpack_require__.n(react_intersection_observer__WEBPACK_IMPORTED_MODULE_11__);
/* harmony import */ var react_plx__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! react-plx */ "react-plx");
/* harmony import */ var react_plx__WEBPACK_IMPORTED_MODULE_12___default = /*#__PURE__*/__webpack_require__.n(react_plx__WEBPACK_IMPORTED_MODULE_12__);









function _templateObject10() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\nwidth: 280px;\nheight: 373px;\ntransform: ", ";\n"]);

  _templateObject10 = function _templateObject10() {
    return data;
  };

  return data;
}

function _templateObject9() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\nposition: relative;\nmargin: 15px;\n\n"]);

  _templateObject9 = function _templateObject9() {
    return data;
  };

  return data;
}

function _templateObject8() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\ndisplay: flex;\nflex-direction: column;\njustify-content: center;\n"]);

  _templateObject8 = function _templateObject8() {
    return data;
  };

  return data;
}

function _templateObject7() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\ndisplay: flex;\nflex-direction: column;\njustify-content: center;\nmargin-top: 0;\n"]);

  _templateObject7 = function _templateObject7() {
    return data;
  };

  return data;
}

function _templateObject6() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\ndisplay: flex;\nflex-direction: column;\njustify-content: center;\n"]);

  _templateObject6 = function _templateObject6() {
    return data;
  };

  return data;
}

function _templateObject5() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\ndisplay: flex;\nflex-direction: column;\njustify-content: center;\nmargin-top: -10%;\n"]);

  _templateObject5 = function _templateObject5() {
    return data;
  };

  return data;
}

function _templateObject4() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\ndisplay: flex;\njustify-content: space-evenly;\n"]);

  _templateObject4 = function _templateObject4() {
    return data;
  };

  return data;
}

function _templateObject3() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\nmargin-bottom: 20%;\nwidth: 45%;\nfont-family: GTSectraDisplayTrial-Super;\nfont-size: 43px;\nfont-weight: normal;\nfont-style: normal;\nfont-stretch: normal;\nline-height: 1.33;\nletter-spacing: normal;\ncolor: var(--dark-grey);\ntransform: ", ";\n"]);

  _templateObject3 = function _templateObject3() {
    return data;
  };

  return data;
}

function _templateObject2() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\nwidth: 90%;\nheight: 100%;\nmargin-left: 10%;\ndisplay: flex;\nflex-direction: column;\njustify-content: center;\n"]);

  _templateObject2 = function _templateObject2() {
    return data;
  };

  return data;
}

function _templateObject() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\nwidth: 100vw;\nheight: 1800px;\nposition: relative;\noverflow: visible;\nz-index: 0;\ntransform: ", ";\n@media (max-width: 768px){\n  height: 570px;\n}\n"]);

  _templateObject = function _templateObject() {
    return data;
  };

  return data;
}

__webpack_require__(/*! intersection-observer */ "intersection-observer");






var parallaxBlueCadreAsset = [{
  start: 'self',
  duration: 600,
  properties: [{
    startValue: 0,
    endValue: 150,
    property: 'translateY'
  }]
}];

var Section4 =
/*#__PURE__*/
function (_Component) {
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__["default"])(Section4, _Component);

  function Section4(props) {
    var _this;

    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__["default"])(this, Section4);

    _this = Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__["default"])(this, Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(Section4).call(this, props));
    _this.state = {
      Cadre1: false,
      Cadre2: false,
      Cadre3: false,
      Cadre4: false,
      Cadre5: false,
      Cadre6: false,
      Cadre7: false,
      Cadre8: false,
      Cadre9: false
    };
    return _this;
  }

  Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__["default"])(Section4, [{
    key: "handleCadre",
    value: function handleCadre(inView, entry) {
      this.setState(Object(_babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_1__["default"])({}, entry.target.id, inView));
    }
  }, {
    key: "render",
    value: function render() {
      var _this2 = this;

      var _this$props = this.props,
          items = _this$props.items,
          description = _this$props.description;
      return react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(Section, {
        rotate: this.props.rotate
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(Wrapper, null, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(Paragraph, {
        rotate: this.props.rotate
      }, description), react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(react_plx__WEBPACK_IMPORTED_MODULE_12___default.a, {
        className: "BlueCadreAsset",
        parallaxData: parallaxBlueCadreAsset
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement("img", {
        src: "/static/images/HomePage/Section2/Homepage_section2_icon_parallaxcircle.svg",
        className: "jsx-3779201099"
      })), react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(WallContainer, null, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(WallColumn1, null, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(react_intersection_observer__WEBPACK_IMPORTED_MODULE_11__["InView"], {
        id: "Cadre1",
        threshold: "0.5",
        onChange: function onChange(inView, entry) {
          return _this2.handleCadre(inView, entry);
        }
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(CadreItem, {
        style: {
          opacity: this.state.Cadre1 ? "1" : "0",
          transform: this.state.Cadre1 ? 'translateY(-50px)' : 'translateY(0px)',
          transition: "all 1s ease"
        }
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(CadreImage, {
        rotate: this.props.rotate,
        src: items[13].ImageMarqueThumbnail[0].url,
        alt: items[13].ImageMarqueThumbnail[0].alt
      }))), react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(react_intersection_observer__WEBPACK_IMPORTED_MODULE_11__["InView"], {
        id: "Cadre8",
        threshold: "0.5",
        onChange: function onChange(inView, entry) {
          return _this2.handleCadre(inView, entry);
        }
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(CadreItem, {
        style: {
          opacity: this.state.Cadre8 ? "1" : "0",
          transform: this.state.Cadre8 ? 'translateY(-50px)' : 'translateY(0px)',
          transition: "all 1s ease"
        }
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(CadreImage, {
        rotate: this.props.rotate,
        src: items[20].ImageMarqueThumbnail[0].url,
        alt: items[20].ImageMarqueThumbnail[0].alt
      })))), react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(WallColumn2, null, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(react_intersection_observer__WEBPACK_IMPORTED_MODULE_11__["InView"], {
        id: "Cadre2",
        threshold: "0.5",
        onChange: function onChange(inView, entry) {
          return _this2.handleCadre(inView, entry);
        }
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(CadreItem, {
        style: {
          opacity: this.state.Cadre2 ? "1" : "0",
          transform: this.state.Cadre2 ? 'translateY(-50px)' : 'translateY(0px)',
          transition: "all 1s ease"
        }
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(CadreImage, {
        rotate: this.props.rotate,
        src: items[14].ImageMarqueThumbnail[0].url,
        alt: items[14].ImageMarqueThumbnail[0].alt
      }))), react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(react_intersection_observer__WEBPACK_IMPORTED_MODULE_11__["InView"], {
        id: "Cadre3",
        threshold: "0.5",
        onChange: function onChange(inView, entry) {
          return _this2.handleCadre(inView, entry);
        }
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(CadreItem, {
        style: {
          opacity: this.state.Cadre3 ? "1" : "0",
          transform: this.state.Cadre3 ? 'translateY(-50px)' : 'translateY(0px)',
          transition: "all 1s ease"
        }
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(CadreImage, {
        rotate: this.props.rotate,
        src: items[15].ImageMarqueThumbnail[0].url,
        alt: items[15].ImageMarqueThumbnail[0].alt
      })))), react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(WallColumn3, null, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(react_intersection_observer__WEBPACK_IMPORTED_MODULE_11__["InView"], {
        id: "Cadre4",
        threshold: "0.5",
        onChange: function onChange(inView, entry) {
          return _this2.handleCadre(inView, entry);
        }
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(CadreItem, {
        style: {
          opacity: this.state.Cadre4 ? "1" : "0",
          transform: this.state.Cadre4 ? 'translateY(-50px)' : 'translateY(0px)',
          transition: "all 1s ease"
        }
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(CadreImage, {
        rotate: this.props.rotate,
        src: items[16].ImageMarqueThumbnail[0].url,
        alt: items[16].ImageMarqueThumbnail[0].alt
      }))), react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(react_intersection_observer__WEBPACK_IMPORTED_MODULE_11__["InView"], {
        id: "Cadre5",
        threshold: "0.5",
        onChange: function onChange(inView, entry) {
          return _this2.handleCadre(inView, entry);
        }
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(CadreItem, {
        style: {
          opacity: this.state.Cadre5 ? "1" : "0",
          transform: this.state.Cadre5 ? 'translateY(-50px)' : 'translateY(0px)',
          transition: "all 1s ease"
        }
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(CadreImage, {
        rotate: this.props.rotate,
        src: items[17].ImageMarqueThumbnail[0].url,
        alt: items[17].ImageMarqueThumbnail[0].alt
      }))), react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(react_intersection_observer__WEBPACK_IMPORTED_MODULE_11__["InView"], {
        id: "Cadre9",
        threshold: "0.5",
        onChange: function onChange(inView, entry) {
          return _this2.handleCadre(inView, entry);
        }
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(CadreItem, {
        style: {
          opacity: this.state.Cadre9 ? "1" : "0",
          transform: this.state.Cadre9 ? 'translateY(-50px)' : 'translateY(0px)',
          transition: "all 1s ease"
        }
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(CadreImage, {
        rotate: this.props.rotate,
        src: items[21].ImageMarqueThumbnail[0].url,
        alt: items[21].ImageMarqueThumbnail[0].alt
      })))), react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(WallColumn4, null, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(react_intersection_observer__WEBPACK_IMPORTED_MODULE_11__["InView"], {
        id: "Cadre6",
        threshold: "0.5",
        onChange: function onChange(inView, entry) {
          return _this2.handleCadre(inView, entry);
        }
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(CadreItem, {
        style: {
          opacity: this.state.Cadre6 ? "1" : "0",
          transform: this.state.Cadre6 ? 'translateY(-50px)' : 'translateY(0px)',
          transition: "all 1s ease"
        }
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(CadreImage, {
        rotate: this.props.rotate,
        src: items[18].ImageMarqueThumbnail[0].url,
        alt: items[18].ImageMarqueThumbnail[0].alt
      }))), react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(react_intersection_observer__WEBPACK_IMPORTED_MODULE_11__["InView"], {
        id: "Cadre7",
        threshold: "0.5",
        onChange: function onChange(inView, entry) {
          return _this2.handleCadre(inView, entry);
        }
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(CadreItem, {
        style: {
          opacity: this.state.Cadre7 ? "1" : "0",
          transform: this.state.Cadre7 ? 'translateY(-50px)' : 'translateY(0px)',
          transition: "all 1s ease"
        }
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(CadreImage, {
        rotate: this.props.rotate,
        src: items[19].ImageMarqueThumbnail[0].url,
        alt: items[19].ImageMarqueThumbnail[0].alt
      })))))), react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(styled_jsx_style__WEBPACK_IMPORTED_MODULE_7___default.a, {
        id: "3779201099"
      }, ".BlueCadreAsset{position:absolute;top:0;left:0;}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9ob21lL3phbWFtYS9jb2RlLzAxLVByb2plY3RzLzAxLU5leHRKc1dlYnNpdGVzL2xhLXJvY2hlbGxlLW9wdGlxdWUvY29tcG9uZW50cy9NYXJxdWVzV2FsbFRocmVlL2luZGV4LmpzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQXVMcUIsQUFHMkMsa0JBQ1osTUFDQyxPQUNYIiwiZmlsZSI6Ii9ob21lL3phbWFtYS9jb2RlLzAxLVByb2plY3RzLzAxLU5leHRKc1dlYnNpdGVzL2xhLXJvY2hlbGxlLW9wdGlxdWUvY29tcG9uZW50cy9NYXJxdWVzV2FsbFRocmVlL2luZGV4LmpzIiwic291cmNlc0NvbnRlbnQiOlsicmVxdWlyZSgnaW50ZXJzZWN0aW9uLW9ic2VydmVyJyk7XG5pbXBvcnQgUmVhY3QsIHsgQ29tcG9uZW50IH0gZnJvbSAncmVhY3QnO1xuaW1wb3J0IHN0eWxlZCBmcm9tIFwic3R5bGVkLWNvbXBvbmVudHNcIlxuaW1wb3J0IExpbmsgZnJvbSBcIm5leHQvbGlua1wiXG5pbXBvcnQgeyBJblZpZXcgfSBmcm9tICdyZWFjdC1pbnRlcnNlY3Rpb24tb2JzZXJ2ZXInXG5pbXBvcnQgUGx4IGZyb20gJ3JlYWN0LXBseCc7XG5cbmNvbnN0IHBhcmFsbGF4Qmx1ZUNhZHJlQXNzZXQgPSBbXG4gICAge1xuICAgICAgICBzdGFydDogJ3NlbGYnLFxuICAgICAgICBkdXJhdGlvbjogNjAwLFxuICAgICAgICBwcm9wZXJ0aWVzOiBbXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgc3RhcnRWYWx1ZTogMCxcbiAgICAgICAgICAgICAgICBlbmRWYWx1ZTogMTUwLFxuICAgICAgICAgICAgICAgIHByb3BlcnR5OiAndHJhbnNsYXRlWScsXG4gICAgICAgICAgICB9LFxuICAgICAgICBdLFxuICAgIH0sXG5dO1xuXG5jbGFzcyBTZWN0aW9uNCBleHRlbmRzIENvbXBvbmVudCB7XG4gICAgY29uc3RydWN0b3IocHJvcHMpIHtcbiAgICAgICAgc3VwZXIocHJvcHMpO1xuICAgICAgICB0aGlzLnN0YXRlID0ge1xuICAgICAgICAgICAgQ2FkcmUxOiBmYWxzZSxcbiAgICAgICAgICAgIENhZHJlMjogZmFsc2UsXG4gICAgICAgICAgICBDYWRyZTM6IGZhbHNlLFxuICAgICAgICAgICAgQ2FkcmU0OiBmYWxzZSxcbiAgICAgICAgICAgIENhZHJlNTogZmFsc2UsXG4gICAgICAgICAgICBDYWRyZTY6IGZhbHNlLFxuICAgICAgICAgICAgQ2FkcmU3OiBmYWxzZSxcbiAgICAgICAgICAgIENhZHJlODogZmFsc2UsXG4gICAgICAgICAgICBDYWRyZTk6IGZhbHNlLFxuICAgICAgICB9O1xuICAgIH1cblxuICAgIGhhbmRsZUNhZHJlKGluVmlldywgZW50cnkpIHtcbiAgICAgICAgdGhpcy5zZXRTdGF0ZSh7IFtlbnRyeS50YXJnZXQuaWRdOiBpblZpZXcgfSlcbiAgICB9XG5cbiAgICByZW5kZXIoKSB7XG4gICAgICAgIGNvbnN0IHsgaXRlbXMsIGRlc2NyaXB0aW9uIH0gPSB0aGlzLnByb3BzO1xuICAgICAgICByZXR1cm4gKFxuICAgICAgICAgICAgPFNlY3Rpb24gcm90YXRlPXt0aGlzLnByb3BzLnJvdGF0ZX0gPlxuICAgICAgICAgICAgICAgIDxXcmFwcGVyPlxuICAgICAgICAgICAgICAgICAgICA8UGFyYWdyYXBoIHJvdGF0ZT17dGhpcy5wcm9wcy5yb3RhdGV9PlxuICAgICAgICAgICAgICAgICAgICAgICAge2Rlc2NyaXB0aW9ufVxuICAgICAgICAgICAgICAgICAgICA8L1BhcmFncmFwaD5cbiAgICAgICAgICAgICAgICAgICAgPFBseCBjbGFzc05hbWU9J0JsdWVDYWRyZUFzc2V0JyBwYXJhbGxheERhdGE9e3BhcmFsbGF4Qmx1ZUNhZHJlQXNzZXR9PlxuICAgICAgICAgICAgICAgICAgICAgICAgPGltZyBzcmM9Jy9zdGF0aWMvaW1hZ2VzL0hvbWVQYWdlL1NlY3Rpb24yL0hvbWVwYWdlX3NlY3Rpb24yX2ljb25fcGFyYWxsYXhjaXJjbGUuc3ZnJyAvPlxuICAgICAgICAgICAgICAgICAgICA8L1BseD5cbiAgICAgICAgICAgICAgICAgICAgPFdhbGxDb250YWluZXI+XG4gICAgICAgICAgICAgICAgICAgICAgICA8V2FsbENvbHVtbjE+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPEluVmlldyBpZD1cIkNhZHJlMVwiIHRocmVzaG9sZD1cIjAuNVwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoaW5WaWV3LCBlbnRyeSkgPT4gdGhpcy5oYW5kbGVDYWRyZShpblZpZXcsIGVudHJ5KX1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxDYWRyZUl0ZW0gc3R5bGU9e3tcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG9wYWNpdHk6IHRoaXMuc3RhdGUuQ2FkcmUxID8gXCIxXCIgOiBcIjBcIixcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRyYW5zZm9ybTogdGhpcy5zdGF0ZS5DYWRyZTEgPyAndHJhbnNsYXRlWSgtNTBweCknIDogJ3RyYW5zbGF0ZVkoMHB4KScsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0cmFuc2l0aW9uOiBcImFsbCAxcyBlYXNlXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfX0gPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPENhZHJlSW1hZ2Ugcm90YXRlPXt0aGlzLnByb3BzLnJvdGF0ZX0gc3JjPXtpdGVtc1sxM10uSW1hZ2VNYXJxdWVUaHVtYm5haWxbMF0udXJsfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGFsdD17aXRlbXNbMTNdLkltYWdlTWFycXVlVGh1bWJuYWlsWzBdLmFsdH0gLz5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9DYWRyZUl0ZW0+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9JblZpZXc+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPEluVmlldyBpZD1cIkNhZHJlOFwiIHRocmVzaG9sZD1cIjAuNVwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoaW5WaWV3LCBlbnRyeSkgPT4gdGhpcy5oYW5kbGVDYWRyZShpblZpZXcsIGVudHJ5KX1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxDYWRyZUl0ZW0gc3R5bGU9e3tcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG9wYWNpdHk6IHRoaXMuc3RhdGUuQ2FkcmU4ID8gXCIxXCIgOiBcIjBcIixcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRyYW5zZm9ybTogdGhpcy5zdGF0ZS5DYWRyZTggPyAndHJhbnNsYXRlWSgtNTBweCknIDogJ3RyYW5zbGF0ZVkoMHB4KScsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0cmFuc2l0aW9uOiBcImFsbCAxcyBlYXNlXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfX0gPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPENhZHJlSW1hZ2Ugcm90YXRlPXt0aGlzLnByb3BzLnJvdGF0ZX0gc3JjPXtpdGVtc1syMF0uSW1hZ2VNYXJxdWVUaHVtYm5haWxbMF0udXJsfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGFsdD17aXRlbXNbMjBdLkltYWdlTWFycXVlVGh1bWJuYWlsWzBdLmFsdH0gLz5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9DYWRyZUl0ZW0+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9JblZpZXc+XG4gICAgICAgICAgICAgICAgICAgICAgICA8L1dhbGxDb2x1bW4xPlxuICAgICAgICAgICAgICAgICAgICAgICAgPFdhbGxDb2x1bW4yPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxJblZpZXcgaWQ9XCJDYWRyZTJcIiB0aHJlc2hvbGQ9XCIwLjVcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBvbkNoYW5nZT17KGluVmlldywgZW50cnkpID0+IHRoaXMuaGFuZGxlQ2FkcmUoaW5WaWV3LCBlbnRyeSl9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8Q2FkcmVJdGVtIHN0eWxlPXt7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBvcGFjaXR5OiB0aGlzLnN0YXRlLkNhZHJlMiA/IFwiMVwiIDogXCIwXCIsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0cmFuc2Zvcm06IHRoaXMuc3RhdGUuQ2FkcmUyID8gJ3RyYW5zbGF0ZVkoLTUwcHgpJyA6ICd0cmFuc2xhdGVZKDBweCknLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdHJhbnNpdGlvbjogXCJhbGwgMXMgZWFzZVwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH19ID5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxDYWRyZUltYWdlIHJvdGF0ZT17dGhpcy5wcm9wcy5yb3RhdGV9IHNyYz17aXRlbXNbMTRdLkltYWdlTWFycXVlVGh1bWJuYWlsWzBdLnVybH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBhbHQ9e2l0ZW1zWzE0XS5JbWFnZU1hcnF1ZVRodW1ibmFpbFswXS5hbHR9IC8+XG5cblxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L0NhZHJlSXRlbT5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L0luVmlldz5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8SW5WaWV3IGlkPVwiQ2FkcmUzXCIgdGhyZXNob2xkPVwiMC41XCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9eyhpblZpZXcsIGVudHJ5KSA9PiB0aGlzLmhhbmRsZUNhZHJlKGluVmlldywgZW50cnkpfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPENhZHJlSXRlbSBzdHlsZT17e1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgb3BhY2l0eTogdGhpcy5zdGF0ZS5DYWRyZTMgPyBcIjFcIiA6IFwiMFwiLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdHJhbnNmb3JtOiB0aGlzLnN0YXRlLkNhZHJlMyA/ICd0cmFuc2xhdGVZKC01MHB4KScgOiAndHJhbnNsYXRlWSgwcHgpJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRyYW5zaXRpb246IFwiYWxsIDFzIGVhc2VcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9fSA+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8Q2FkcmVJbWFnZSByb3RhdGU9e3RoaXMucHJvcHMucm90YXRlfSBzcmM9e2l0ZW1zWzE1XS5JbWFnZU1hcnF1ZVRodW1ibmFpbFswXS51cmx9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYWx0PXtpdGVtc1sxNV0uSW1hZ2VNYXJxdWVUaHVtYm5haWxbMF0uYWx0fSAvPlxuXG5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9DYWRyZUl0ZW0+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9JblZpZXc+XG4gICAgICAgICAgICAgICAgICAgICAgICA8L1dhbGxDb2x1bW4yPlxuICAgICAgICAgICAgICAgICAgICAgICAgPFdhbGxDb2x1bW4zPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxJblZpZXcgaWQ9XCJDYWRyZTRcIiB0aHJlc2hvbGQ9XCIwLjVcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBvbkNoYW5nZT17KGluVmlldywgZW50cnkpID0+IHRoaXMuaGFuZGxlQ2FkcmUoaW5WaWV3LCBlbnRyeSl9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8Q2FkcmVJdGVtIHN0eWxlPXt7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBvcGFjaXR5OiB0aGlzLnN0YXRlLkNhZHJlNCA/IFwiMVwiIDogXCIwXCIsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0cmFuc2Zvcm06IHRoaXMuc3RhdGUuQ2FkcmU0ID8gJ3RyYW5zbGF0ZVkoLTUwcHgpJyA6ICd0cmFuc2xhdGVZKDBweCknLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdHJhbnNpdGlvbjogXCJhbGwgMXMgZWFzZVwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH19ID5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxDYWRyZUltYWdlIHJvdGF0ZT17dGhpcy5wcm9wcy5yb3RhdGV9IHNyYz17aXRlbXNbMTZdLkltYWdlTWFycXVlVGh1bWJuYWlsWzBdLnVybH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBhbHQ9e2l0ZW1zWzE2XS5JbWFnZU1hcnF1ZVRodW1ibmFpbFswXS5hbHR9IC8+XG5cblxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L0NhZHJlSXRlbT5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L0luVmlldz5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8SW5WaWV3IGlkPVwiQ2FkcmU1XCIgdGhyZXNob2xkPVwiMC41XCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9eyhpblZpZXcsIGVudHJ5KSA9PiB0aGlzLmhhbmRsZUNhZHJlKGluVmlldywgZW50cnkpfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPENhZHJlSXRlbSBzdHlsZT17e1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgb3BhY2l0eTogdGhpcy5zdGF0ZS5DYWRyZTUgPyBcIjFcIiA6IFwiMFwiLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdHJhbnNmb3JtOiB0aGlzLnN0YXRlLkNhZHJlNSA/ICd0cmFuc2xhdGVZKC01MHB4KScgOiAndHJhbnNsYXRlWSgwcHgpJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRyYW5zaXRpb246IFwiYWxsIDFzIGVhc2VcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9fSA+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8Q2FkcmVJbWFnZSByb3RhdGU9e3RoaXMucHJvcHMucm90YXRlfSBzcmM9e2l0ZW1zWzE3XS5JbWFnZU1hcnF1ZVRodW1ibmFpbFswXS51cmx9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYWx0PXtpdGVtc1sxN10uSW1hZ2VNYXJxdWVUaHVtYm5haWxbMF0uYWx0fSAvPlxuXG5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9DYWRyZUl0ZW0+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9JblZpZXc+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPEluVmlldyBpZD1cIkNhZHJlOVwiIHRocmVzaG9sZD1cIjAuNVwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoaW5WaWV3LCBlbnRyeSkgPT4gdGhpcy5oYW5kbGVDYWRyZShpblZpZXcsIGVudHJ5KX1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxDYWRyZUl0ZW0gc3R5bGU9e3tcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG9wYWNpdHk6IHRoaXMuc3RhdGUuQ2FkcmU5ID8gXCIxXCIgOiBcIjBcIixcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRyYW5zZm9ybTogdGhpcy5zdGF0ZS5DYWRyZTkgPyAndHJhbnNsYXRlWSgtNTBweCknIDogJ3RyYW5zbGF0ZVkoMHB4KScsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0cmFuc2l0aW9uOiBcImFsbCAxcyBlYXNlXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfX0gPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPENhZHJlSW1hZ2Ugcm90YXRlPXt0aGlzLnByb3BzLnJvdGF0ZX0gc3JjPXtpdGVtc1syMV0uSW1hZ2VNYXJxdWVUaHVtYm5haWxbMF0udXJsfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGFsdD17aXRlbXNbMjFdLkltYWdlTWFycXVlVGh1bWJuYWlsWzBdLmFsdH0gLz5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9DYWRyZUl0ZW0+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9JblZpZXc+XG4gICAgICAgICAgICAgICAgICAgICAgICA8L1dhbGxDb2x1bW4zPlxuICAgICAgICAgICAgICAgICAgICAgICAgPFdhbGxDb2x1bW40PlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxJblZpZXcgaWQ9XCJDYWRyZTZcIiB0aHJlc2hvbGQ9XCIwLjVcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBvbkNoYW5nZT17KGluVmlldywgZW50cnkpID0+IHRoaXMuaGFuZGxlQ2FkcmUoaW5WaWV3LCBlbnRyeSl9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8Q2FkcmVJdGVtIHN0eWxlPXt7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBvcGFjaXR5OiB0aGlzLnN0YXRlLkNhZHJlNiA/IFwiMVwiIDogXCIwXCIsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0cmFuc2Zvcm06IHRoaXMuc3RhdGUuQ2FkcmU2ID8gJ3RyYW5zbGF0ZVkoLTUwcHgpJyA6ICd0cmFuc2xhdGVZKDBweCknLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdHJhbnNpdGlvbjogXCJhbGwgMXMgZWFzZVwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH19ID5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxDYWRyZUltYWdlIHJvdGF0ZT17dGhpcy5wcm9wcy5yb3RhdGV9IHNyYz17aXRlbXNbMThdLkltYWdlTWFycXVlVGh1bWJuYWlsWzBdLnVybH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBhbHQ9e2l0ZW1zWzE4XS5JbWFnZU1hcnF1ZVRodW1ibmFpbFswXS5hbHR9IC8+XG5cblxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L0NhZHJlSXRlbT5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L0luVmlldz5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8SW5WaWV3IGlkPVwiQ2FkcmU3XCIgdGhyZXNob2xkPVwiMC41XCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9eyhpblZpZXcsIGVudHJ5KSA9PiB0aGlzLmhhbmRsZUNhZHJlKGluVmlldywgZW50cnkpfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPENhZHJlSXRlbSBzdHlsZT17e1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgb3BhY2l0eTogdGhpcy5zdGF0ZS5DYWRyZTcgPyBcIjFcIiA6IFwiMFwiLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdHJhbnNmb3JtOiB0aGlzLnN0YXRlLkNhZHJlNyA/ICd0cmFuc2xhdGVZKC01MHB4KScgOiAndHJhbnNsYXRlWSgwcHgpJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRyYW5zaXRpb246IFwiYWxsIDFzIGVhc2VcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9fSA+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8Q2FkcmVJbWFnZSByb3RhdGU9e3RoaXMucHJvcHMucm90YXRlfSBzcmM9e2l0ZW1zWzE5XS5JbWFnZU1hcnF1ZVRodW1ibmFpbFswXS51cmx9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYWx0PXtpdGVtc1sxOV0uSW1hZ2VNYXJxdWVUaHVtYm5haWxbMF0uYWx0fSAvPlxuXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvQ2FkcmVJdGVtPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvSW5WaWV3PlxuICAgICAgICAgICAgICAgICAgICAgICAgPC9XYWxsQ29sdW1uND5cbiAgICAgICAgICAgICAgICAgICAgPC9XYWxsQ29udGFpbmVyPlxuICAgICAgICAgICAgICAgIDwvV3JhcHBlcj5cbiAgICAgICAgICAgICAgICA8c3R5bGUganN4IGdsb2JhbD5cbiAgICAgICAgICAgICAgICAgICAge2BcbiAgICAgICAgICAgICAgICAgICAgLkJsdWVDYWRyZUFzc2V0e1xuICAgICAgICAgICAgICAgICAgICAgICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgICAgICAgICAgICAgICAgICAgICAgdG9wOiAwO1xuICAgICAgICAgICAgICAgICAgICAgICAgbGVmdDogMDtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgXG4gICAgICAgICAgICAgICAgICAgIGB9XG4gICAgICAgICAgICAgICAgPC9zdHlsZT5cbiAgICAgICAgICAgIDwvU2VjdGlvbj5cbiAgICAgICAgKTtcbiAgICB9XG59XG5cbmV4cG9ydCBkZWZhdWx0IFNlY3Rpb240O1xuXG5jb25zdCBTZWN0aW9uID0gc3R5bGVkLmRpdmBcbndpZHRoOiAxMDB2dztcbmhlaWdodDogMTgwMHB4O1xucG9zaXRpb246IHJlbGF0aXZlO1xub3ZlcmZsb3c6IHZpc2libGU7XG56LWluZGV4OiAwO1xudHJhbnNmb3JtOiAke3Byb3BzID0+IHByb3BzLnJvdGF0ZSA/ICdyb3RhdGVZKDE4MGRlZyknIDogXCJcIn07XG5AbWVkaWEgKG1heC13aWR0aDogNzY4cHgpe1xuICBoZWlnaHQ6IDU3MHB4O1xufVxuYFxuY29uc3QgV3JhcHBlciA9IHN0eWxlZC5kaXZgXG53aWR0aDogOTAlO1xuaGVpZ2h0OiAxMDAlO1xubWFyZ2luLWxlZnQ6IDEwJTtcbmRpc3BsYXk6IGZsZXg7XG5mbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuanVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG5gXG5jb25zdCBQYXJhZ3JhcGggPSBzdHlsZWQucGBcbm1hcmdpbi1ib3R0b206IDIwJTtcbndpZHRoOiA0NSU7XG5mb250LWZhbWlseTogR1RTZWN0cmFEaXNwbGF5VHJpYWwtU3VwZXI7XG5mb250LXNpemU6IDQzcHg7XG5mb250LXdlaWdodDogbm9ybWFsO1xuZm9udC1zdHlsZTogbm9ybWFsO1xuZm9udC1zdHJldGNoOiBub3JtYWw7XG5saW5lLWhlaWdodDogMS4zMztcbmxldHRlci1zcGFjaW5nOiBub3JtYWw7XG5jb2xvcjogdmFyKC0tZGFyay1ncmV5KTtcbnRyYW5zZm9ybTogJHtwcm9wcyA9PiBwcm9wcy5yb3RhdGUgPyAncm90YXRlWSgxODBkZWcpJyA6IFwiXCJ9O1xuYFxuXG5jb25zdCBXYWxsQ29udGFpbmVyID0gc3R5bGVkLmRpdmBcbmRpc3BsYXk6IGZsZXg7XG5qdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWV2ZW5seTtcbmBcbmNvbnN0IFdhbGxDb2x1bW4xID0gc3R5bGVkLmRpdmBcbmRpc3BsYXk6IGZsZXg7XG5mbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuanVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG5tYXJnaW4tdG9wOiAtMTAlO1xuYFxuY29uc3QgV2FsbENvbHVtbjIgPSBzdHlsZWQuZGl2YFxuZGlzcGxheTogZmxleDtcbmZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG5qdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbmBcbmNvbnN0IFdhbGxDb2x1bW4zID0gc3R5bGVkLmRpdmBcbmRpc3BsYXk6IGZsZXg7XG5mbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuanVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG5tYXJnaW4tdG9wOiAwO1xuYFxuY29uc3QgV2FsbENvbHVtbjQgPSBzdHlsZWQuZGl2YFxuZGlzcGxheTogZmxleDtcbmZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG5qdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbmBcbmNvbnN0IENhZHJlSXRlbSA9IHN0eWxlZC5kaXZgXG5wb3NpdGlvbjogcmVsYXRpdmU7XG5tYXJnaW46IDE1cHg7XG5cbmBcbmNvbnN0IENhZHJlSW1hZ2UgPSBzdHlsZWQuaW1nYFxud2lkdGg6IDI4MHB4O1xuaGVpZ2h0OiAzNzNweDtcbnRyYW5zZm9ybTogJHtwcm9wcyA9PiBwcm9wcy5yb3RhdGUgPyAncm90YXRlWSgxODBkZWcpJyA6IFwiXCJ9O1xuYFxuIl19 */\n/*@ sourceURL=/home/zamama/code/01-Projects/01-NextJsWebsites/la-rochelle-optique/components/MarquesWallThree/index.js */"));
    }
  }]);

  return Section4;
}(react__WEBPACK_IMPORTED_MODULE_8__["Component"]);

/* harmony default export */ __webpack_exports__["default"] = (Section4);
var Section = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject(), function (props) {
  return props.rotate ? 'rotateY(180deg)' : "";
});
var Wrapper = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject2());
var Paragraph = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.p(_templateObject3(), function (props) {
  return props.rotate ? 'rotateY(180deg)' : "";
});
var WallContainer = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject4());
var WallColumn1 = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject5());
var WallColumn2 = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject6());
var WallColumn3 = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject7());
var WallColumn4 = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject8());
var CadreItem = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject9());
var CadreImage = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.img(_templateObject10(), function (props) {
  return props.rotate ? 'rotateY(180deg)' : "";
});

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
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral */ "./node_modules/@babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/classCallCheck */ "./node_modules/@babel/runtime-corejs2/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/createClass */ "./node_modules/@babel/runtime-corejs2/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/possibleConstructorReturn */ "./node_modules/@babel/runtime-corejs2/helpers/esm/possibleConstructorReturn.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/getPrototypeOf */ "./node_modules/@babel/runtime-corejs2/helpers/esm/getPrototypeOf.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/assertThisInitialized */ "./node_modules/@babel/runtime-corejs2/helpers/esm/assertThisInitialized.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/inherits */ "./node_modules/@babel/runtime-corejs2/helpers/esm/inherits.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/defineProperty */ "./node_modules/@babel/runtime-corejs2/helpers/esm/defineProperty.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! styled-components */ "styled-components");
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(styled_components__WEBPACK_IMPORTED_MODULE_9__);









function _templateObject() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\n  position: absolute;\n  top: ", ";\n  height: 50px;\n  width: 50px;\n"]);

  _templateObject = function _templateObject() {
    return data;
  };

  return data;
}




var ScrollLocator =
/*#__PURE__*/
function (_React$Component) {
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__["default"])(ScrollLocator, _React$Component);

  function ScrollLocator() {
    var _getPrototypeOf2;

    var _this;

    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_1__["default"])(this, ScrollLocator);

    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }

    _this = Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_3__["default"])(this, (_getPrototypeOf2 = Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_4__["default"])(ScrollLocator)).call.apply(_getPrototypeOf2, [this].concat(args)));

    Object(_babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_7__["default"])(Object(_babel_runtime_corejs2_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_5__["default"])(_this), "mainDiv", null);

    return _this;
  }

  Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_2__["default"])(ScrollLocator, [{
    key: "componentDidMount",
    value: function componentDidMount() {
      //Retrieves main div when component is mounted
      this.mainDiv = window.document.getElementById("header");
    }
  }, {
    key: "render",
    value: function render() {
      return react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement("span", null, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(ScrollLoc, {
        id: "id-scroll-25",
        div: this.mainDiv,
        perCent: 0.25
      }), react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(ScrollLoc, {
        id: "id-scroll-50",
        div: this.mainDiv,
        perCent: 0.50
      }), react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(ScrollLoc, {
        id: "id-scroll-75",
        div: this.mainDiv,
        perCent: 0.75
      }));
    }
  }]);

  return ScrollLocator;
}(react__WEBPACK_IMPORTED_MODULE_8___default.a.Component);


var ScrollLoc = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject(), function (props) {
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
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/classCallCheck */ "./node_modules/@babel/runtime-corejs2/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/createClass */ "./node_modules/@babel/runtime-corejs2/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/possibleConstructorReturn */ "./node_modules/@babel/runtime-corejs2/helpers/esm/possibleConstructorReturn.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/getPrototypeOf */ "./node_modules/@babel/runtime-corejs2/helpers/esm/getPrototypeOf.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/inherits */ "./node_modules/@babel/runtime-corejs2/helpers/esm/inherits.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var react_google_tag_manager__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! react-google-tag-manager */ "react-google-tag-manager");
/* harmony import */ var react_google_tag_manager__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(react_google_tag_manager__WEBPACK_IMPORTED_MODULE_6__);








var GoogleTagManager =
/*#__PURE__*/
function (_React$Component) {
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_4__["default"])(GoogleTagManager, _React$Component);

  function GoogleTagManager() {
    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_0__["default"])(this, GoogleTagManager);

    return Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_2__["default"])(this, Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_3__["default"])(GoogleTagManager).apply(this, arguments));
  }

  Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_1__["default"])(GoogleTagManager, [{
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
      var gtm = react_google_tag_manager__WEBPACK_IMPORTED_MODULE_6___default()({
        id: this.props.gtmId,
        dataLayerName: this.props.dataLayerName || 'dataLayer',
        additionalEvents: this.props.additionalEvents || {},
        previewVariables: this.props.previewVariables || false
      });
      return react__WEBPACK_IMPORTED_MODULE_5___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_5___default.a.Fragment, null, react__WEBPACK_IMPORTED_MODULE_5___default.a.createElement("div", null, gtm.noScriptAsReact()), gtm.scriptAsReact());
    }
  }]);

  return GoogleTagManager;
}(react__WEBPACK_IMPORTED_MODULE_5___default.a.Component); // GoogleTagManager.propTypes = {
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
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral */ "./node_modules/@babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/classCallCheck */ "./node_modules/@babel/runtime-corejs2/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/createClass */ "./node_modules/@babel/runtime-corejs2/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/possibleConstructorReturn */ "./node_modules/@babel/runtime-corejs2/helpers/esm/possibleConstructorReturn.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/getPrototypeOf */ "./node_modules/@babel/runtime-corejs2/helpers/esm/getPrototypeOf.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/assertThisInitialized */ "./node_modules/@babel/runtime-corejs2/helpers/esm/assertThisInitialized.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/inherits */ "./node_modules/@babel/runtime-corejs2/helpers/esm/inherits.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/defineProperty */ "./node_modules/@babel/runtime-corejs2/helpers/esm/defineProperty.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! styled-components */ "styled-components");
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(styled_components__WEBPACK_IMPORTED_MODULE_9__);









function _templateObject() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\n    position: fixed;\n    width: 100vw;\n    height: 100%;\n    background: rgba(0, 0, 0, 0.8);\n    left: 0;\n    top: 0;\n    z-index: 100;\n"]);

  _templateObject = function _templateObject() {
    return data;
  };

  return data;
}




var Backdrop =
/*#__PURE__*/
function (_Component) {
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__["default"])(Backdrop, _Component);

  function Backdrop() {
    var _getPrototypeOf2;

    var _this;

    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_1__["default"])(this, Backdrop);

    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }

    _this = Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_3__["default"])(this, (_getPrototypeOf2 = Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_4__["default"])(Backdrop)).call.apply(_getPrototypeOf2, [this].concat(args)));

    Object(_babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_7__["default"])(Object(_babel_runtime_corejs2_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_5__["default"])(_this), "state", {});

    return _this;
  }

  Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_2__["default"])(Backdrop, [{
    key: "render",
    value: function render() {
      return react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(Drop, {
        onClick: this.props.click
      });
    }
  }]);

  return Backdrop;
}(react__WEBPACK_IMPORTED_MODULE_8__["Component"]);

/* harmony default export */ __webpack_exports__["default"] = (Backdrop);
var Drop = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject());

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


function _templateObject2() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\n@media (max-wdth: 768px){\n    margin-right: 8%;\n}\n"]);

  _templateObject2 = function _templateObject2() {
    return data;
  };

  return data;
}

function _templateObject() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\nbackground: transparent;\nborder: none;\ncursor: pointer;\npadding: 0;\nbox-sizing: border-box;\n:focus {\n    outline: none;\n}\n"]);

  _templateObject = function _templateObject() {
    return data;
  };

  return data;
}




var DrawerToggleButton = function DrawerToggleButton(props) {
  return react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(ToggleButton, {
    onClick: props.click
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(Image, {
    src: "static/images/menu-icon.svg",
    alt: "menu-icon"
  }));
};

/* harmony default export */ __webpack_exports__["default"] = (DrawerToggleButton);
var ToggleButton = styled_components__WEBPACK_IMPORTED_MODULE_2___default.a.button(_templateObject());
var Image = styled_components__WEBPACK_IMPORTED_MODULE_2___default.a.img(_templateObject2());

/***/ }),

/***/ "./components/myNavBar/SlideDrawer/SlideDrawer.js":
/*!********************************************************!*\
  !*** ./components/myNavBar/SlideDrawer/SlideDrawer.js ***!
  \********************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/classCallCheck */ "./node_modules/@babel/runtime-corejs2/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/createClass */ "./node_modules/@babel/runtime-corejs2/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/possibleConstructorReturn */ "./node_modules/@babel/runtime-corejs2/helpers/esm/possibleConstructorReturn.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/getPrototypeOf */ "./node_modules/@babel/runtime-corejs2/helpers/esm/getPrototypeOf.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/assertThisInitialized */ "./node_modules/@babel/runtime-corejs2/helpers/esm/assertThisInitialized.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/inherits */ "./node_modules/@babel/runtime-corejs2/helpers/esm/inherits.js");
/* harmony import */ var styled_jsx_style__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! styled-jsx/style */ "./node_modules/styled-jsx/style.js");
/* harmony import */ var styled_jsx_style__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(styled_jsx_style__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! next/link */ "./node_modules/next/link.js");
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(next_link__WEBPACK_IMPORTED_MODULE_8__);










var SlideDrawer =
/*#__PURE__*/
function (_React$Component) {
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_5__["default"])(SlideDrawer, _React$Component);

  function SlideDrawer(props) {
    var _this;

    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_0__["default"])(this, SlideDrawer);

    _this = Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_2__["default"])(this, Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_3__["default"])(SlideDrawer).call(this, props));
    _this.state = {
      openDropdown: "" // this.openSelectedDropdown = this.openSelectedDropdown.bind(this);
      // this.closeSelectedDropdown = this.closeSelectedDropdown.bind(this);

    };
    _this.toggleDropdown = _this.toggleDropdown.bind(Object(_babel_runtime_corejs2_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_4__["default"])(_this));
    return _this;
  }

  Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_1__["default"])(SlideDrawer, [{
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

      return react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("nav", {
        className: "jsx-2145072426" + " " + (drawerClasses || "")
      }, react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("img", {
        onClick: this.props.click,
        src: "static/images/close.svg",
        alt: "close logo",
        className: "jsx-2145072426"
      }), react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("img", {
        src: "/static/images/HomePage/Mobile/Homepage_herosection_img_leftplant_mobile.png",
        alt: "tache background",
        className: "jsx-2145072426" + " " + "sidedrawer-tache-background"
      }), react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("ul", {
        className: "jsx-2145072426"
      }, react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("div", {
        style: {
          height: "90px",
          width: "100%",
          backgroundColor: 'white',
          marginBottom: "10%"
        },
        className: "jsx-2145072426"
      }, react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_8___default.a, {
        prefetch: true,
        href: "/"
      }, react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("img", {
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
      }))), react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("li", {
        className: "jsx-2145072426"
      }, " ", react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_8___default.a, {
        prefetch: true,
        href: "/marques"
      }, react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("a", {
        onClick: this.props.click,
        className: "jsx-2145072426"
      }, "Marques"))), react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("li", {
        id: "openLunettes",
        onClick: this.toggleDropdown,
        className: "jsx-2145072426" + " " + "principal-link"
      }, "Lunettes"), react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("div", {
        className: "jsx-2145072426" + " " + ((this.state.openDropdown === "openLunettes" ? "mobile-active-dropdown-link-container" : "mobile-dropdown-link-container") || "")
      }, react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("li", {
        className: "jsx-2145072426"
      }, react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_8___default.a, null, react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("a", {
        href: "lunettes-genre-mobile?type=".concat("Femme"),
        className: "jsx-2145072426" + " " + "secondary-link"
      }, "Femme"))), react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("li", {
        className: "jsx-2145072426"
      }, react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_8___default.a, null, react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("a", {
        href: "lunettes-genre-mobile?type=".concat("Homme"),
        className: "jsx-2145072426" + " " + "secondary-link"
      }, "Homme"))), react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("li", {
        className: "jsx-2145072426"
      }, react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_8___default.a, null, react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("a", {
        href: "lunettes-genre-mobile?type=".concat("Enfant"),
        className: "jsx-2145072426" + " " + "secondary-link"
      }, "Enfant")))), react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("li", {
        className: "jsx-2145072426"
      }, " ", react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_8___default.a, {
        href: "/verres"
      }, react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("a", {
        onClick: this.props.click,
        className: "jsx-2145072426"
      }, "Verres")), " "), react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("li", {
        className: "jsx-2145072426"
      }, " ", react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_8___default.a, {
        href: "/maison"
      }, react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("a", {
        onClick: this.props.click,
        className: "jsx-2145072426"
      }, "La maison"))), react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("li", {
        className: "jsx-2145072426"
      }, " ", react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_8___default.a, {
        href: "/equipe"
      }, react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("a", {
        onClick: this.props.click,
        className: "jsx-2145072426"
      }, "L'\xE9quipe"))), react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("li", {
        className: "jsx-2145072426"
      }, " ", react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_8___default.a, {
        href: "/services"
      }, react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("a", {
        onClick: this.props.click,
        className: "jsx-2145072426"
      }, "Services")), " "), react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("li", {
        id: "openContact",
        onClick: this.toggleDropdown,
        className: "jsx-2145072426" + " " + "principal-link"
      }, "\xC0 propos"), react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("div", {
        className: "jsx-2145072426" + " " + ((this.state.openDropdown === "openContact" ? "mobile-active-dropdown-link-container" : "mobile-dropdown-link-container") || "")
      }, react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("li", {
        className: "jsx-2145072426"
      }, react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_8___default.a, null, react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("a", {
        href: "/nous-rejoindre",
        className: "jsx-2145072426" + " " + "secondary-link"
      }, "Recrutement"))), react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("li", {
        className: "jsx-2145072426"
      }, react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_8___default.a, null, react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("a", {
        href: "/contact",
        className: "jsx-2145072426" + " " + "secondary-link"
      }, "Contact")))), react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("li", {
        className: "jsx-2145072426"
      }, " ", react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_8___default.a, {
        href: "/blog"
      }, react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement("a", {
        onClick: this.props.click,
        className: "jsx-2145072426"
      }, "Blog")))), react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement(styled_jsx_style__WEBPACK_IMPORTED_MODULE_6___default.a, {
        id: "2145072426"
      }, ".mobile-active-dropdown-link-container{display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-flex-direction:column;-ms-flex-direction:column;flex-direction:column;-webkit-align-items:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;}.mobile-dropdown-link-container{display:none;}.side-drawer{height:100%;background:#f2f2ed;position:fixed;top:0;right:0;width:100vw;height:100vh;z-index:1003;-webkit-transform:translateX(100%);-ms-transform:translateX(100%);transform:translateX(100%);-webkit-transition:all 1s ease;transition:all 1s ease;}.side-drawer.open{-webkit-transform:translateX(0);-ms-transform:translateX(0);transform:translateX(0);}.side-drawer ul,.side-drawer.open ul{display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;padding:0;margin:0;-webkit-flex-direction:column;-ms-flex-direction:column;flex-direction:column;-webkit-align-items:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;}.side-drawer img{display:none;}.side-drawer.open img{display:block;position:absolute;top:30px;right:20px;}.side-drawer.open .cart-mobile{display:block;position:relative;top:auto;right:auto;}.cart-checkout-mobile{display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-align-items:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;}.side-drawer ul li{list-style-type:none;}.side-drawer ul a,.side-drawer.open ul a,.principal-link{-webkit-text-decoration:none;text-decoration:none;text-align:center;font-size:25px;font-weight:900;font-style:normal;font-stretch:normal;line-height:2.2;-webkit-letter-spacing:normal;-moz-letter-spacing:normal;-ms-letter-spacing:normal;letter-spacing:normal;text-align:center;color:var(--dark-blue-grey);}.side-drawer ul li,.side-drawer.open ul li{-webkit-text-decoration:none;text-decoration:none;text-align:center;font-size:25px;font-weight:900;font-style:normal;font-stretch:normal;line-height:2.2;-webkit-letter-spacing:normal;-moz-letter-spacing:normal;-ms-letter-spacing:normal;letter-spacing:normal;text-align:center;color:var(--dark-blue-grey);margin-left:10px;}.side-drawer ul .secondary-link,.side-drawer.open ul .secondary-link{-webkit-text-decoration:none;text-decoration:none;text-align:center;font-size:17px;font-weight:900;font-style:normal;font-stretch:normal;line-height:2.2;-webkit-letter-spacing:normal;-moz-letter-spacing:normal;-ms-letter-spacing:normal;letter-spacing:normal;text-align:center;color:var(--dark-blue-grey);}.side-drawer.open ul .last-one:hover{color:white;border-bottom:2px solid white;}.side-drawer.open .sidedrawer-tache-background{position:absolute;left:0;bottom:1O%;width:148px;}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9ob21lL3phbWFtYS9jb2RlLzAxLVByb2plY3RzLzAxLU5leHRKc1dlYnNpdGVzL2xhLXJvY2hlbGxlLW9wdGlxdWUvY29tcG9uZW50cy9teU5hdkJhci9TbGlkZURyYXdlci9TbGlkZURyYXdlci5qcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUEwRVcsQUFJMEIsQUFNQSxBQUtILEFBYVksQUFJWCxBQVFBLEFBR0MsQUFPQSxBQU9ELEFBS1EsQUFJQSxBQWFBLEFBY0EsQUFlVCxBQUtNLFlBakdDLEFBNkZXLENBbEc5QixBQThCRixDQUdvQixBQU9BLElBK0RYLEdBbkRULElBb0RhLE1BbEdJLENBNEJOLEFBT0EsSUFnRUcsS0F0RUQsQUFPQSxDQXlEYixJQTVGUSxFQW1HUixFQWxEb0IsQUFhQSxBQWNBLEVBM0VWLEFBNEJWLEFBT0EsUUFsQ2MsUUFnREcsQUFhQSxBQWNBLElBMUVGLEVBaEJXLEFBNEJkLEFBeUJTLFNBV0gsQUFhQSxBQWNBLENBbkVsQixBQUtXLENBWkksUUFhUyxLQVpLLENBK0NULEFBYUEsQUFjQSxrQkExQkUsQUFhQSxBQWNBLG9CQTFCSixBQWFBLEFBY0EsZUE3RkssQ0FtRUMsQUFhQSxBQWNBLGNBekN4QixJQXZCcUIsb0JBWkksc0RBakJ2QixBQWtCRixhQWlEb0IsQUFhQSxBQWNBLE1BaEVwQixZQXNDOEIsQUFhQSxBQWNBLDRCQTFCOUIsQUFhbUIsQUFjbkIsaUJBYkEiLCJmaWxlIjoiL2hvbWUvemFtYW1hL2NvZGUvMDEtUHJvamVjdHMvMDEtTmV4dEpzV2Vic2l0ZXMvbGEtcm9jaGVsbGUtb3B0aXF1ZS9jb21wb25lbnRzL215TmF2QmFyL1NsaWRlRHJhd2VyL1NsaWRlRHJhd2VyLmpzIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IFJlYWN0IGZyb20gJ3JlYWN0JztcblxuaW1wb3J0IExpbmsgZnJvbSBcIm5leHQvbGlua1wiXG5cblxuY2xhc3MgU2xpZGVEcmF3ZXIgZXh0ZW5kcyBSZWFjdC5Db21wb25lbnQge1xuICBjb25zdHJ1Y3Rvcihwcm9wcykge1xuICAgIHN1cGVyKHByb3BzKTtcbiAgICB0aGlzLnN0YXRlID0ge1xuICAgICAgb3BlbkRyb3Bkb3duOiBcIlwiLFxuICAgIH1cbiAgICAvLyB0aGlzLm9wZW5TZWxlY3RlZERyb3Bkb3duID0gdGhpcy5vcGVuU2VsZWN0ZWREcm9wZG93bi5iaW5kKHRoaXMpO1xuICAgIC8vIHRoaXMuY2xvc2VTZWxlY3RlZERyb3Bkb3duID0gdGhpcy5jbG9zZVNlbGVjdGVkRHJvcGRvd24uYmluZCh0aGlzKTtcbiAgICB0aGlzLnRvZ2dsZURyb3Bkb3duID0gdGhpcy50b2dnbGVEcm9wZG93bi5iaW5kKHRoaXMpO1xuICB9XG5cbiAgdG9nZ2xlRHJvcGRvd24oZSkge1xuICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICBjb25zdCBvcGVuRHJvcGRvd24gPSBlLnRhcmdldC5pZDtcbiAgICBpZiAodGhpcy5zdGF0ZS5vcGVuRHJvcGRvd24gIT09IG9wZW5Ecm9wZG93bikge1xuICAgICAgdGhpcy5zZXRTdGF0ZSh7IG9wZW5Ecm9wZG93biB9KTtcbiAgICB9XG4gICAgZWxzZSB7XG4gICAgICB0aGlzLnNldFN0YXRlKHsgb3BlbkRyb3Bkb3duOiBcIlwiIH0pO1xuXG4gICAgfVxuICB9XG5cbiAgcmVuZGVyKCkge1xuXG4gICAgbGV0IGRyYXdlckNsYXNzZXMgPSAnc2lkZS1kcmF3ZXInO1xuICAgIGlmICh0aGlzLnByb3BzLnNob3cpIHtcbiAgICAgIGRyYXdlckNsYXNzZXMgPSAnc2lkZS1kcmF3ZXIgb3Blbic7XG4gICAgfVxuICAgIHJldHVybiAoXG4gICAgICA8bmF2IGNsYXNzTmFtZT17ZHJhd2VyQ2xhc3Nlc30+XG4gICAgICAgIDxpbWcgb25DbGljaz17dGhpcy5wcm9wcy5jbGlja30gc3JjPVwic3RhdGljL2ltYWdlcy9jbG9zZS5zdmdcIiBhbHQ9XCJjbG9zZSBsb2dvXCIgLz5cbiAgICAgICAgPGltZyBjbGFzc05hbWU9XCJzaWRlZHJhd2VyLXRhY2hlLWJhY2tncm91bmRcIiBzcmM9XCIvc3RhdGljL2ltYWdlcy9Ib21lUGFnZS9Nb2JpbGUvSG9tZXBhZ2VfaGVyb3NlY3Rpb25faW1nX2xlZnRwbGFudF9tb2JpbGUucG5nXCIgYWx0PVwidGFjaGUgYmFja2dyb3VuZFwiIC8+XG4gICAgICAgIDx1bD5cbiAgICAgICAgICA8ZGl2IHN0eWxlPXt7IGhlaWdodDogXCI5MHB4XCIsIHdpZHRoOiBcIjEwMCVcIiwgYmFja2dyb3VuZENvbG9yOiAnd2hpdGUnLCBtYXJnaW5Cb3R0b206IFwiMTAlXCIgfX0+XG4gICAgICAgICAgICA8TGluayBwcmVmZXRjaCBocmVmPVwiL1wiID5cbiAgICAgICAgICAgICAgPGltZyBzdHlsZT17eyBwb3NpdGlvbjogJ2Fic29sdXRlJywgbGVmdDogJzIwcHgnLCB0b3A6ICcyMHB4Jywgd2lkdGg6IFwiNzBweFwiIH19IG9uQ2xpY2s9e3RoaXMucHJvcHMuY2xpY2t9IHNyYz1cIi9zdGF0aWMvaW1hZ2VzL05hdmJhcl9pY29uX2xvZ28uc3ZnXCIgYWx0PVwiY2xvc2UgbG9nb1wiIC8+XG4gICAgICAgICAgICA8L0xpbms+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGxpPiA8TGluayBwcmVmZXRjaCBocmVmPVwiL21hcnF1ZXNcIj48YSBvbkNsaWNrPXt0aGlzLnByb3BzLmNsaWNrfT5NYXJxdWVzPC9hPjwvTGluaz48L2xpPlxuICAgICAgICAgIDxsaSBpZD1cIm9wZW5MdW5ldHRlc1wiIGNsYXNzTmFtZT1cInByaW5jaXBhbC1saW5rXCIgb25DbGljaz17dGhpcy50b2dnbGVEcm9wZG93bn0gPkx1bmV0dGVzPC9saT5cbiAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT17dGhpcy5zdGF0ZS5vcGVuRHJvcGRvd24gPT09IFwib3Blbkx1bmV0dGVzXCIgPyBcIm1vYmlsZS1hY3RpdmUtZHJvcGRvd24tbGluay1jb250YWluZXJcIiA6IFwibW9iaWxlLWRyb3Bkb3duLWxpbmstY29udGFpbmVyXCJ9PlxuICAgICAgICAgICAgPGxpPjxMaW5rPjxhIGNsYXNzTmFtZT1cInNlY29uZGFyeS1saW5rXCIgaHJlZj17YGx1bmV0dGVzLWdlbnJlLW1vYmlsZT90eXBlPSR7XCJGZW1tZVwifWB9PkZlbW1lPC9hPjwvTGluaz48L2xpPlxuICAgICAgICAgICAgPGxpPjxMaW5rPjxhIGNsYXNzTmFtZT1cInNlY29uZGFyeS1saW5rXCIgaHJlZj17YGx1bmV0dGVzLWdlbnJlLW1vYmlsZT90eXBlPSR7XCJIb21tZVwifWB9PkhvbW1lPC9hPjwvTGluaz48L2xpPlxuICAgICAgICAgICAgPGxpPjxMaW5rPjxhIGNsYXNzTmFtZT1cInNlY29uZGFyeS1saW5rXCIgaHJlZj17YGx1bmV0dGVzLWdlbnJlLW1vYmlsZT90eXBlPSR7XCJFbmZhbnRcIn1gfT5FbmZhbnQ8L2E+PC9MaW5rPjwvbGk+XG4gICAgICAgICAgICB7LyogPGxpPjxMaW5rPjxhIGNsYXNzTmFtZT1cInNlY29uZGFyeS1saW5rXCIgaHJlZj17YGx1bmV0dGVzLW91dGxldC1tb2JpbGVgfT5WZW50ZXMgUHJpdsOpZXM8L2E+PC9MaW5rPjwvbGk+ICovfVxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxsaT4gPExpbmsgaHJlZj1cIi92ZXJyZXNcIj48YSBvbkNsaWNrPXt0aGlzLnByb3BzLmNsaWNrfSA+VmVycmVzPC9hPjwvTGluaz4gPC9saT5cbiAgICAgICAgICA8bGk+IDxMaW5rIGhyZWY9XCIvbWFpc29uXCI+PGEgb25DbGljaz17dGhpcy5wcm9wcy5jbGlja30gPkxhIG1haXNvbjwvYT48L0xpbms+PC9saT5cbiAgICAgICAgICA8bGk+IDxMaW5rIGhyZWY9XCIvZXF1aXBlXCI+PGEgb25DbGljaz17dGhpcy5wcm9wcy5jbGlja30gPkwnw6lxdWlwZTwvYT48L0xpbms+PC9saT5cbiAgICAgICAgICA8bGk+IDxMaW5rIGhyZWY9XCIvc2VydmljZXNcIj48YSBvbkNsaWNrPXt0aGlzLnByb3BzLmNsaWNrfSA+U2VydmljZXM8L2E+PC9MaW5rPiA8L2xpPlxuXG4gICAgICAgICAgPGxpIGlkPVwib3BlbkNvbnRhY3RcIiBjbGFzc05hbWU9XCJwcmluY2lwYWwtbGlua1wiIG9uQ2xpY2s9e3RoaXMudG9nZ2xlRHJvcGRvd259ID7DgCBwcm9wb3M8L2xpPlxuICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPXt0aGlzLnN0YXRlLm9wZW5Ecm9wZG93biA9PT0gXCJvcGVuQ29udGFjdFwiID8gXCJtb2JpbGUtYWN0aXZlLWRyb3Bkb3duLWxpbmstY29udGFpbmVyXCIgOiBcIm1vYmlsZS1kcm9wZG93bi1saW5rLWNvbnRhaW5lclwifT5cbiAgICAgICAgICAgIDxsaT48TGluaz48YSBjbGFzc05hbWU9XCJzZWNvbmRhcnktbGlua1wiIGhyZWY9XCIvbm91cy1yZWpvaW5kcmVcIj5SZWNydXRlbWVudDwvYT48L0xpbms+PC9saT5cbiAgICAgICAgICAgIDxsaT48TGluaz48YSBjbGFzc05hbWU9XCJzZWNvbmRhcnktbGlua1wiIGhyZWY9XCIvY29udGFjdFwiPkNvbnRhY3Q8L2E+PC9MaW5rPjwvbGk+XG4gICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICA8bGk+IDxMaW5rIGhyZWY9XCIvYmxvZ1wiPjxhIG9uQ2xpY2s9e3RoaXMucHJvcHMuY2xpY2t9ID5CbG9nPC9hPjwvTGluaz48L2xpPlxuXG5cbiAgICAgICAgICB7LyogPGxpIHN0eWxlPXt7IGRpc3BsYXk6ICdmbGV4JywgYWxpZ25JdGVtczogJ2NlbnRlcicgfX0+XG4gICAgICAgICAgICBQYW5pZXJcbiAgICAgICAgICAgIDxhIG9uQ2xpY2s9e3RoaXMucHJvcHMuY2xpY2t9IGhyZWY9XCIjXCIgY2xhc3NOYW1lPVwic25pcGNhcnQtY2hlY2tvdXQgY2FydC1jaGVja291dC1tb2JpbGVcIj5cbiAgICAgICAgICAgICAgPGltZyBjbGFzc05hbWU9J2NhcnQtbW9iaWxlJyBzcmM9XCIvc3RhdGljL2ltYWdlcy9jYXJ0X2ljb24uc3ZnXCIgYWx0PVwiY2FydCBtb2JpbGVcIiBzdHlsZT17eyBtYXJnaW5MZWZ0OiAnMTBweCcgfX0gLz5cbiAgICAgICAgICAgIDwvYT5cbiAgICAgICAgICA8L2xpPiAqL31cbiAgICAgICAgPC91bCA+XG4gICAgICAgIDxzdHlsZSBnbG9iYWwganN4PlxuICAgICAgICAgIHtgXG5cbiAgICAgICAgICAubW9iaWxlLWFjdGl2ZS1kcm9wZG93bi1saW5rLWNvbnRhaW5lciB7XG4gICAgICAgICAgICBkaXNwbGF5OiBmbGV4O1xuICAgICAgICAgICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICAgICAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgLm1vYmlsZS1kcm9wZG93bi1saW5rLWNvbnRhaW5lciB7XG4gICAgICAgICAgICBkaXNwbGF5OiBub25lO1xuICAgICAgICAgIH1cblxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgICAgICAgIC5zaWRlLWRyYXdlciB7XG4gICAgICAgICAgaGVpZ2h0OiAxMDAlO1xuICAgICAgICAgIGJhY2tncm91bmQ6ICNmMmYyZWQ7XG4gICAgICAgICAgcG9zaXRpb246IGZpeGVkO1xuICAgICAgICAgIHRvcDogMDtcbiAgICAgICAgICByaWdodDogMDtcbiAgICAgICAgICB3aWR0aDogMTAwdnc7XG4gICAgICAgICAgaGVpZ2h0OiAxMDB2aDtcbiAgICAgICAgICB6LWluZGV4OiAxMDAzO1xuICAgICAgICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWCgxMDAlKTtcbiAgICAgICAgICB0cmFuc2l0aW9uOiBhbGwgMXMgZWFzZTtcbiAgICAgICAgfVxuICAgICAgICBcbiAgICAgICAgLnNpZGUtZHJhd2VyLm9wZW4ge1xuICAgICAgICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWCgwKTtcbiAgICAgICAgfVxuICAgICAgICBcbiAgICAgICAgLnNpZGUtZHJhd2VyIHVsLCAuc2lkZS1kcmF3ZXIub3BlbiB1bCB7XG4gICAgICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgICAgICBwYWRkaW5nOiAwO1xuICAgICAgICAgIG1hcmdpbjogMDtcbiAgICAgICAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICAgICAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgICAgIH1cbiAgICAgICAgXG4gICAgICAgIC5zaWRlLWRyYXdlciBpbWcge1xuICAgICAgICAgIGRpc3BsYXk6IG5vbmU7XG4gICAgICAgIH1cbiAgICAgICAgLnNpZGUtZHJhd2VyLm9wZW4gaW1nIHtcbiAgICAgICAgICBkaXNwbGF5OiBibG9jaztcbiAgICAgICAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgICAgICAgdG9wOiAzMHB4O1xuICAgICAgICAgIHJpZ2h0OiAyMHB4O1xuICAgICAgICB9XG5cbiAgICAgICAgLnNpZGUtZHJhd2VyLm9wZW4gLmNhcnQtbW9iaWxlIHtcbiAgICAgICAgICBkaXNwbGF5OiBibG9jaztcbiAgICAgICAgICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gICAgICAgICAgdG9wOiBhdXRvO1xuICAgICAgICAgIHJpZ2h0OiBhdXRvO1xuICAgICAgICB9XG5cbiAgICAgICAgLmNhcnQtY2hlY2tvdXQtbW9iaWxle1xuICAgICAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICAgICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICAgICAgfVxuICAgICAgICBcbiAgICAgICAgLnNpZGUtZHJhd2VyIHVsIGxpIHtcbiAgICAgICAgICBsaXN0LXN0eWxlLXR5cGU6IG5vbmU7XG4gICAgICAgIH1cbiAgICAgICAgXG4gICAgICAgIC5zaWRlLWRyYXdlciB1bCBhLCAuc2lkZS1kcmF3ZXIub3BlbiB1bCBhLCAucHJpbmNpcGFsLWxpbmsge1xuICAgICAgICAgIHRleHQtZGVjb3JhdGlvbjogbm9uZTtcbiAgICAgICAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gICAgICAgICAgZm9udC1zaXplOiAyNXB4O1xuICAgICAgICAgIGZvbnQtd2VpZ2h0OiA5MDA7XG4gICAgICAgICAgZm9udC1zdHlsZTogbm9ybWFsO1xuICAgICAgICAgIGZvbnQtc3RyZXRjaDogbm9ybWFsO1xuICAgICAgICAgIGxpbmUtaGVpZ2h0OiAyLjI7XG4gICAgICAgICAgbGV0dGVyLXNwYWNpbmc6IG5vcm1hbDtcbiAgICAgICAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gICAgICAgICAgY29sb3I6IHZhcigtLWRhcmstYmx1ZS1ncmV5KTtcbiAgICAgICAgfVxuXG4gICAgICAgIC5zaWRlLWRyYXdlciB1bCBsaSAsIC5zaWRlLWRyYXdlci5vcGVuIHVsIGxpIHtcbiAgICAgICAgICB0ZXh0LWRlY29yYXRpb246IG5vbmU7XG4gICAgICAgICAgdGV4dC1hbGlnbjogY2VudGVyO1xuICAgICAgICAgIGZvbnQtc2l6ZTogMjVweDtcbiAgICAgICAgICBmb250LXdlaWdodDogOTAwO1xuICAgICAgICAgIGZvbnQtc3R5bGU6IG5vcm1hbDtcbiAgICAgICAgICBmb250LXN0cmV0Y2g6IG5vcm1hbDtcbiAgICAgICAgICBsaW5lLWhlaWdodDogMi4yO1xuICAgICAgICAgIGxldHRlci1zcGFjaW5nOiBub3JtYWw7XG4gICAgICAgICAgdGV4dC1hbGlnbjogY2VudGVyO1xuICAgICAgICAgIGNvbG9yOiB2YXIoLS1kYXJrLWJsdWUtZ3JleSk7XG4gICAgICAgICAgbWFyZ2luLWxlZnQ6IDEwcHg7XG4gICAgICAgIH1cblxuICAgICAgICAuc2lkZS1kcmF3ZXIgdWwgLnNlY29uZGFyeS1saW5rLCAuc2lkZS1kcmF3ZXIub3BlbiB1bCAuc2Vjb25kYXJ5LWxpbmsge1xuICAgICAgICAgIHRleHQtZGVjb3JhdGlvbjogbm9uZTtcbiAgICAgICAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gICAgICAgICAgZm9udC1zaXplOiAxN3B4O1xuICAgICAgICAgIGZvbnQtd2VpZ2h0OiA5MDA7XG4gICAgICAgICAgZm9udC1zdHlsZTogbm9ybWFsO1xuICAgICAgICAgIGZvbnQtc3RyZXRjaDogbm9ybWFsO1xuICAgICAgICAgIGxpbmUtaGVpZ2h0OiAyLjI7XG4gICAgICAgICAgbGV0dGVyLXNwYWNpbmc6IG5vcm1hbDtcbiAgICAgICAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gICAgICAgICAgY29sb3I6IHZhcigtLWRhcmstYmx1ZS1ncmV5KTtcbiAgICAgICAgfVxuXG4gICAgICAgIFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIFxuICAgICAgICAuc2lkZS1kcmF3ZXIub3BlbiB1bCAubGFzdC1vbmU6aG92ZXIge1xuICAgICAgICAgIGNvbG9yOiB3aGl0ZTtcbiAgICAgICAgICBib3JkZXItYm90dG9tOiAycHggc29saWQgd2hpdGU7XG4gICAgICAgIH1cbiAgICAgICAgXG4gICAgICAgIC5zaWRlLWRyYXdlci5vcGVuIC5zaWRlZHJhd2VyLXRhY2hlLWJhY2tncm91bmR7XG4gICAgICAgICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgICAgICAgIGxlZnQ6IDA7XG4gICAgICAgICAgYm90dG9tOiAxTyU7XG4gICAgICAgICAgd2lkdGg6IDE0OHB4O1xuICAgICAgICB9ICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIFxuICAgICAgICAgYH1cbiAgICAgICAgPC9zdHlsZT5cbiAgICAgIDwvbmF2PlxuICAgICk7XG4gIH1cbn1cbjtcblxuZXhwb3J0IGRlZmF1bHQgU2xpZGVEcmF3ZXI7Il19 */\n/*@ sourceURL=/home/zamama/code/01-Projects/01-NextJsWebsites/la-rochelle-optique/components/myNavBar/SlideDrawer/SlideDrawer.js */"));
    }
  }]);

  return SlideDrawer;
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


function _templateObject() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\ndisplay: none;\nposition: absolute;\ntop: 30px;\nright: 20px;\n@media (max-width: 1158px) {\ndisplay: flex;\nright: 15px;\n}\n"]);

  _templateObject = function _templateObject() {
    return data;
  };

  return data;
}







var toolbar = function toolbar(props) {
  return react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(Toolbar, null, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_SlideDrawer_DrawerToggleButton__WEBPACK_IMPORTED_MODULE_4__["default"], {
    click: props.drawerClickHandler
  }));
};

/* harmony default export */ __webpack_exports__["default"] = (toolbar);
var Toolbar = styled_components__WEBPACK_IMPORTED_MODULE_2___default.a.div(_templateObject());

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

/***/ "./node_modules/@babel/runtime-corejs2/regenerator/index.js":
/*!******************************************************************!*\
  !*** ./node_modules/@babel/runtime-corejs2/regenerator/index.js ***!
  \******************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! regenerator-runtime */ "regenerator-runtime");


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

/***/ "./pages/marques.js":
/*!**************************!*\
  !*** ./pages/marques.js ***!
  \**************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral */ "./node_modules/@babel/runtime-corejs2/helpers/esm/taggedTemplateLiteral.js");
/* harmony import */ var _babel_runtime_corejs2_regenerator__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime-corejs2/regenerator */ "./node_modules/@babel/runtime-corejs2/regenerator/index.js");
/* harmony import */ var _babel_runtime_corejs2_regenerator__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_regenerator__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_asyncToGenerator__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/asyncToGenerator */ "./node_modules/@babel/runtime-corejs2/helpers/esm/asyncToGenerator.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/classCallCheck */ "./node_modules/@babel/runtime-corejs2/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/createClass */ "./node_modules/@babel/runtime-corejs2/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/possibleConstructorReturn */ "./node_modules/@babel/runtime-corejs2/helpers/esm/possibleConstructorReturn.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/getPrototypeOf */ "./node_modules/@babel/runtime-corejs2/helpers/esm/getPrototypeOf.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/inherits */ "./node_modules/@babel/runtime-corejs2/helpers/esm/inherits.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! styled-components */ "styled-components");
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(styled_components__WEBPACK_IMPORTED_MODULE_9__);
/* harmony import */ var prismic_javascript__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! prismic-javascript */ "prismic-javascript");
/* harmony import */ var prismic_javascript__WEBPACK_IMPORTED_MODULE_10___default = /*#__PURE__*/__webpack_require__.n(prismic_javascript__WEBPACK_IMPORTED_MODULE_10__);
/* harmony import */ var isomorphic_fetch__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! isomorphic-fetch */ "isomorphic-fetch");
/* harmony import */ var isomorphic_fetch__WEBPACK_IMPORTED_MODULE_11___default = /*#__PURE__*/__webpack_require__.n(isomorphic_fetch__WEBPACK_IMPORTED_MODULE_11__);
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! next/link */ "./node_modules/next/link.js");
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_12___default = /*#__PURE__*/__webpack_require__.n(next_link__WEBPACK_IMPORTED_MODULE_12__);
/* harmony import */ var _components_Layout__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../components/Layout */ "./components/Layout/index.js");
/* harmony import */ var _components_MarquesWallRotated__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../components/MarquesWallRotated */ "./components/MarquesWallRotated/index.js");
/* harmony import */ var _components_MarquesWall__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../components/MarquesWall */ "./components/MarquesWall/index.js");
/* harmony import */ var _components_MarquesWallThree__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../components/MarquesWallThree */ "./components/MarquesWallThree/index.js");
/* harmony import */ var _components_GreenParagraphLunettes__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../components/GreenParagraphLunettes */ "./components/GreenParagraphLunettes/index.js");









function _templateObject16() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\nbackground-color: #f2f2ed;\npadding: 10% 0;\n"]);

  _templateObject16 = function _templateObject16() {
    return data;
  };

  return data;
}

function _templateObject15() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\npadding: 10% 0;\n"]);

  _templateObject15 = function _templateObject15() {
    return data;
  };

  return data;
}

function _templateObject14() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\nwidth: 90%;\nmargin-left: 5%;\nfont-family: GTSectraDisplayTrial-Super;\nfont-size: 30px;\nfont-weight: normal;\nfont-style: normal;\nfont-stretch: normal;\nline-height: 1.5;\nletter-spacing: normal;\ncolor: var(--dark-grey);\n"]);

  _templateObject14 = function _templateObject14() {
    return data;
  };

  return data;
}

function _templateObject13() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\n@media (max-width: 768px){\n    width: 65%;\n    padding-right: 7%;\n}\n"]);

  _templateObject13 = function _templateObject13() {
    return data;
  };

  return data;
}

function _templateObject12() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\n@media (max-width: 768px){\n    width: 95%;\n    margin-left: 5%;\n    overflow-x: scroll;\n    -webkit-overflow-scrolling: touch;\n    scroll-behavior: smooth;\n    white-space: nowrap;\n    justify-content: flex-start;\n    padding-bottom: 10%;\n}\n    ::-webkit-scrollbar{\n        width: 3px;\n        height: 3px;\n      }\n    ::-webkit-scrollbar-thumb {\n        background: var(--dark-grey);\n    }\n"]);

  _templateObject12 = function _templateObject12() {
    return data;
  };

  return data;
}

function _templateObject11() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\nwidth: 100%;\n"]);

  _templateObject11 = function _templateObject11() {
    return data;
  };

  return data;
}

function _templateObject10() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\nwidth: 100%;\n"]);

  _templateObject10 = function _templateObject10() {
    return data;
  };

  return data;
}

function _templateObject9() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\nwidth: 100%;\n"]);

  _templateObject9 = function _templateObject9() {
    return data;
  };

  return data;
}

function _templateObject8() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\n  font-family: Averta;\n  font-size: 17px;\n  font-weight: normal;\n  font-style: normal;\n  font-stretch: normal;\n  line-height: 1.06;\n  letter-spacing: normal;\n  color: #ffffff;\n  border: 1px solid #ffffff;\n  padding: 15px 10px;\n  border-radius: 15px;\n  cursor: pointer;\n  &:hover {\n    color: var(--dark-blue-grey);\n    background-color: white; \n  }\n"]);

  _templateObject8 = function _templateObject8() {
    return data;
  };

  return data;
}

function _templateObject7() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\n"]);

  _templateObject7 = function _templateObject7() {
    return data;
  };

  return data;
}

function _templateObject6() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\nwidth: 100%;\ndisplay: flex;\njustify-content: space-evenly;\nalign-items: center;\n"]);

  _templateObject6 = function _templateObject6() {
    return data;
  };

  return data;
}

function _templateObject5() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\nfont-size: 25px;\nfont-weight: bold;\nfont-style: normal;\nfont-stretch: normal;\nline-height: 1.13;\nletter-spacing: normal;\ntext-align: center;\ncolor: #ffffff;\n"]);

  _templateObject5 = function _templateObject5() {
    return data;
  };

  return data;
}

function _templateObject4() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\nwidth: 100%;\nheight: 700px;\ndisplay: flex;\nflex-direction: column;\njustify-content: space-evenly;\nalign-items:center;\nbackground-color: var(--dark-blue-grey);\n"]);

  _templateObject4 = function _templateObject4() {
    return data;
  };

  return data;
}

function _templateObject3() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\nwidth: 100%;\ndisplay: flex;\nflex-direction: column;\njustify-content: center;\nalign-items: center;\n"]);

  _templateObject3 = function _templateObject3() {
    return data;
  };

  return data;
}

function _templateObject2() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\nwidth: 100vw;\n"]);

  _templateObject2 = function _templateObject2() {
    return data;
  };

  return data;
}

function _templateObject() {
  var data = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__["default"])(["\nwidth: 223px;\nheight: 298px;\ncursor: pointer;\n"]);

  _templateObject = function _templateObject() {
    return data;
  };

  return data;
}

__webpack_require__(/*! intersection-observer */ "intersection-observer");












var Marques =
/*#__PURE__*/
function (_Component) {
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_7__["default"])(Marques, _Component);

  function Marques(props) {
    var _this;

    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_3__["default"])(this, Marques);

    _this = Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_5__["default"])(this, Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_6__["default"])(Marques).call(this, props));
    _this.state = {
      marques: [],
      displayMobile: false,
      displayAll: false
    };
    return _this;
  }

  Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_4__["default"])(Marques, [{
    key: "displayAll",
    value: function displayAll() {
      this.setState(function (prevState) {
        return {
          displayAll: !prevState.displayAll
        };
      });
    }
  }, {
    key: "componentDidMount",
    value: function componentDidMount() {
      window.addEventListener("resize", this.resize.bind(this));
      this.resize();
    }
  }, {
    key: "resize",
    value: function resize() {
      this.setState({
        displayMobile: window.innerWidth <= 768
      });
    }
  }, {
    key: "render",
    value: function render() {
      var _this$props = this.props,
          TitleBorder = _this$props.TitleBorder,
          LayoutImageLeft = _this$props.LayoutImageLeft,
          LayoutImage = _this$props.LayoutImage,
          LayoutTitle = _this$props.LayoutTitle,
          LayoutSubtitle = _this$props.LayoutSubtitle,
          MetaTitle = _this$props.MetaTitle,
          MetaDescription = _this$props.MetaDescription,
          SocialCardData = _this$props.SocialCardData;
      var _this$props2 = this.props,
          Section1Data = _this$props2.Section1Data,
          Section2Data = _this$props2.Section2Data,
          Section3Data = _this$props2.Section3Data;
      var _this$props3 = this.props,
          SelectionMarques = _this$props3.SelectionMarques,
          AllMarques = _this$props3.AllMarques;
      var marqueArray = SelectionMarques.map(function (oneMarque) {
        return react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_12___default.a, {
          prefetch: true,
          href: "marques-details?product_id=".concat(oneMarque.Numero)
        }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(ImageSelection, {
          src: oneMarque.ImageSelection[0].url,
          alt: "slide"
        }));
      });
      var MobileMarquesArray = SelectionMarques.map(function (oneMarque) {
        return react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_12___default.a, {
          prefetch: true,
          href: "marques-details?product_id=".concat(oneMarque.Numero)
        }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(MobileMarquesImage, {
          src: oneMarque.ImageSelection[0].url,
          alt: "slide"
        }));
      });
      var MobileAllMarquesArray = AllMarques.map(function (oneMarque) {
        return (// <Link prefetch href={`marques-details?product_id=${oneMarque.Numero}`}>
          react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(MobileMarquesImage, {
            src: oneMarque.ImageMarqueThumbnailMobile[0].url,
            alt: "slide"
          }) // </Link>

        );
      });
      return react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_8___default.a.Fragment, null, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(_components_Layout__WEBPACK_IMPORTED_MODULE_13__["default"], {
        bannerSub: LayoutSubtitle,
        bannerTitle: LayoutTitle,
        bannerImage: LayoutImage,
        bannerImageLeft: LayoutImageLeft,
        titleBorder: TitleBorder.url,
        title: MetaTitle,
        description: MetaDescription,
        ogTitle: SocialCardData.og_title && SocialCardData.og_title[0].text,
        ogDescription: SocialCardData.og_description && SocialCardData.og_description[0].text,
        ogImage: SocialCardData.og_image,
        ogUrl: SocialCardData.og_url && SocialCardData.og_url[0].text
      }, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(PageContainer, null, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(PageWrapper, null, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(Section1, null, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(Section1Title, null, Section1Data.primary.section1_title[0].text), this.state.displayMobile ? react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(MobileMarquesSlider, null, MobileMarquesArray) : react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(Section1CadreContainer, null, marqueArray)), react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(Section2, null, this.state.displayMobile ? react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(MobileWrapper, null, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(MobileParagraph, null, Section2Data.primary.section2_description1[0].text), react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(MobileMarquesSlider, null, MobileAllMarquesArray.slice(0, 7))) : react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(_components_MarquesWallRotated__WEBPACK_IMPORTED_MODULE_14__["default"], {
        rotate: true,
        description: Section2Data.primary.section2_description1[0].text,
        items: AllMarques
      })), react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(Section3, null, this.state.displayMobile ? react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(MobileWrapper2, null, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(MobileParagraph, null, Section2Data.primary.section2_description2[0].text), react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(MobileMarquesSlider, null, MobileAllMarquesArray.slice(7, 13))) : react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(_components_MarquesWall__WEBPACK_IMPORTED_MODULE_15__["default"], {
        description: Section2Data.primary.section2_description2[0].text,
        items: AllMarques
      })), react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(Section2, null, this.state.displayMobile ? react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(MobileWrapper, null, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(MobileParagraph, null, Section2Data.primary.section2_description1[0].text), react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(MobileMarquesSlider, null, MobileAllMarquesArray.slice(13))) : react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(_components_MarquesWallThree__WEBPACK_IMPORTED_MODULE_16__["default"], {
        rotate: true,
        description: Section2Data.primary.section2_description1[0].text,
        items: AllMarques
      })), react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(Section4, null, react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(_components_GreenParagraphLunettes__WEBPACK_IMPORTED_MODULE_17__["default"], {
        zindex: "0",
        image: Section3Data.primary.section3_image.url,
        title: Section3Data.primary.section3_title[0].text,
        button: Section3Data.primary.section3_button[0].text,
        href: Section3Data.primary.section3_button_href[0].text
      }))))));
    }
  }], [{
    key: "getInitialProps",
    value: function () {
      var _getInitialProps = Object(_babel_runtime_corejs2_helpers_esm_asyncToGenerator__WEBPACK_IMPORTED_MODULE_2__["default"])(
      /*#__PURE__*/
      _babel_runtime_corejs2_regenerator__WEBPACK_IMPORTED_MODULE_1___default.a.mark(function _callee(_ref) {
        var req, res, query, result, AllMarques, selection, SelectionMarques, apiEndpoint, API, response, Section1Data, Section2Data, Section3Data, TitleBorder, LayoutImageLeft, LayoutImage, LayoutTitle, LayoutSubtitle, MetaTitle, MetaDescription, SocialCardData;
        return _babel_runtime_corejs2_regenerator__WEBPACK_IMPORTED_MODULE_1___default.a.wrap(function _callee$(_context) {
          while (1) {
            switch (_context.prev = _context.next) {
              case 0:
                req = _ref.req, res = _ref.res, query = _ref.query;
                _context.next = 3;
                return fetch("".concat("http://localhost:3000/api", "/all-marques"));

              case 3:
                result = _context.sent;
                _context.next = 6;
                return result.json();

              case 6:
                AllMarques = _context.sent;
                _context.next = 9;
                return fetch("".concat("http://localhost:3000/api", "/marques"));

              case 9:
                selection = _context.sent;
                _context.next = 12;
                return selection.json();

              case 12:
                SelectionMarques = _context.sent;
                apiEndpoint = 'https://la-rochelle-optique.prismic.io/api/v2';
                _context.next = 16;
                return prismic_javascript__WEBPACK_IMPORTED_MODULE_10___default.a.api(apiEndpoint);

              case 16:
                API = _context.sent;
                _context.next = 19;
                return API.query(prismic_javascript__WEBPACK_IMPORTED_MODULE_10___default.a.Predicates.at('document.type', 'page_marques'));

              case 19:
                response = _context.sent;
                _context.next = 22;
                return response.results[0];

              case 22:
                _context.t0 = _context.sent;

                if (!_context.t0) {
                  _context.next = 25;
                  break;
                }

                _context.t0 = response.results[0].data.body[0];

              case 25:
                Section1Data = _context.t0;
                _context.next = 28;
                return response.results[0];

              case 28:
                _context.t1 = _context.sent;

                if (!_context.t1) {
                  _context.next = 31;
                  break;
                }

                _context.t1 = response.results[0].data.body[1];

              case 31:
                Section2Data = _context.t1;
                _context.next = 34;
                return response.results[0];

              case 34:
                _context.t2 = _context.sent;

                if (!_context.t2) {
                  _context.next = 37;
                  break;
                }

                _context.t2 = response.results[0].data.body[2];

              case 37:
                Section3Data = _context.t2;
                TitleBorder = response.results[0].data.title_border && response.results[0].data.title_border;
                LayoutImageLeft = response.results[0].data.layout_image_left && response.results[0].data.layout_image_left;
                _context.next = 42;
                return response.results[0].data.layout_image;

              case 42:
                _context.t3 = _context.sent;

                if (!_context.t3) {
                  _context.next = 45;
                  break;
                }

                _context.t3 = response.results[0].data.layout_image;

              case 45:
                LayoutImage = _context.t3;
                _context.next = 48;
                return response.results[0].data.layout_title;

              case 48:
                _context.t4 = _context.sent;

                if (!_context.t4) {
                  _context.next = 51;
                  break;
                }

                _context.t4 = response.results[0].data.layout_title[0].text;

              case 51:
                LayoutTitle = _context.t4;
                _context.next = 54;
                return response.results[0].data.layout_subtitle;

              case 54:
                _context.t5 = _context.sent;

                if (!_context.t5) {
                  _context.next = 57;
                  break;
                }

                _context.t5 = response.results[0].data.layout_subtitle[0].text;

              case 57:
                LayoutSubtitle = _context.t5;
                _context.next = 60;
                return response.results[0].data.title;

              case 60:
                _context.t6 = _context.sent;

                if (!_context.t6) {
                  _context.next = 63;
                  break;
                }

                _context.t6 = response.results[0].data.title[0].text;

              case 63:
                MetaTitle = _context.t6;
                _context.next = 66;
                return response.results[0].data.meta_description;

              case 66:
                _context.t7 = _context.sent;

                if (!_context.t7) {
                  _context.next = 69;
                  break;
                }

                _context.t7 = response.results[0].data.meta_description[0].text;

              case 69:
                MetaDescription = _context.t7;
                _context.next = 72;
                return response.results[0].data.body1;

              case 72:
                _context.t8 = _context.sent;

                if (!_context.t8) {
                  _context.next = 75;
                  break;
                }

                _context.t8 = response.results[0].data.body1[0].primary;

              case 75:
                SocialCardData = _context.t8;
                return _context.abrupt("return", {
                  Section1Data: Section1Data,
                  Section2Data: Section2Data,
                  Section3Data: Section3Data,
                  AllMarques: AllMarques,
                  SelectionMarques: SelectionMarques,
                  TitleBorder: TitleBorder,
                  LayoutImageLeft: LayoutImageLeft,
                  LayoutImage: LayoutImage,
                  LayoutTitle: LayoutTitle,
                  LayoutSubtitle: LayoutSubtitle,
                  MetaTitle: MetaTitle,
                  MetaDescription: MetaDescription,
                  SocialCardData: SocialCardData
                });

              case 77:
              case "end":
                return _context.stop();
            }
          }
        }, _callee);
      }));

      function getInitialProps(_x) {
        return _getInitialProps.apply(this, arguments);
      }

      return getInitialProps;
    }()
  }]);

  return Marques;
}(react__WEBPACK_IMPORTED_MODULE_8__["Component"]);

/* harmony default export */ __webpack_exports__["default"] = (Marques);
var ImageSelection = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.img(_templateObject());
var PageContainer = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject2());
var PageWrapper = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject3());
var Section1 = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject4());
var Section1Title = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.h3(_templateObject5());
var Section1CadreContainer = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject6());
var Section1Button = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject7());
var Section1AllMArquesTitle = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.p(_templateObject8());
var Section2 = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject9());
var Section3 = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject10());
var Section4 = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject11());
var MobileMarquesSlider = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.section(_templateObject12());
var MobileMarquesImage = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.img(_templateObject13());
var MobileParagraph = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.p(_templateObject14());
var MobileWrapper = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject15());
var MobileWrapper2 = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject16());

/***/ }),

/***/ 4:
/*!********************************!*\
  !*** multi ./pages/marques.js ***!
  \********************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! /home/zamama/code/01-Projects/01-NextJsWebsites/la-rochelle-optique/pages/marques.js */"./pages/marques.js");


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

/***/ "regenerator-runtime":
/*!**************************************!*\
  !*** external "regenerator-runtime" ***!
  \**************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("regenerator-runtime");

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
//# sourceMappingURL=marques.js.map