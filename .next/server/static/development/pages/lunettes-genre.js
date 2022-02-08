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
/******/ 	return __webpack_require__(__webpack_require__.s = 3);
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

/***/ "./pages/lunettes-genre.js":
/*!*********************************!*\
  !*** ./pages/lunettes-genre.js ***!
  \*********************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_corejs2_regenerator__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/regenerator */ "./node_modules/@babel/runtime-corejs2/regenerator/index.js");
/* harmony import */ var _babel_runtime_corejs2_regenerator__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_regenerator__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_asyncToGenerator__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/asyncToGenerator */ "./node_modules/@babel/runtime-corejs2/helpers/esm/asyncToGenerator.js");
/* harmony import */ var _babel_runtime_corejs2_core_js_promise__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime-corejs2/core-js/promise */ "./node_modules/@babel/runtime-corejs2/core-js/promise.js");
/* harmony import */ var _babel_runtime_corejs2_core_js_promise__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_promise__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/classCallCheck */ "./node_modules/@babel/runtime-corejs2/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/createClass */ "./node_modules/@babel/runtime-corejs2/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/possibleConstructorReturn */ "./node_modules/@babel/runtime-corejs2/helpers/esm/possibleConstructorReturn.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/getPrototypeOf */ "./node_modules/@babel/runtime-corejs2/helpers/esm/getPrototypeOf.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/assertThisInitialized */ "./node_modules/@babel/runtime-corejs2/helpers/esm/assertThisInitialized.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/inherits */ "./node_modules/@babel/runtime-corejs2/helpers/esm/inherits.js");
/* harmony import */ var styled_jsx_style__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! styled-jsx/style */ "./node_modules/styled-jsx/style.js");
/* harmony import */ var styled_jsx_style__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(styled_jsx_style__WEBPACK_IMPORTED_MODULE_9__);
/* harmony import */ var isomorphic_fetch__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! isomorphic-fetch */ "isomorphic-fetch");
/* harmony import */ var isomorphic_fetch__WEBPACK_IMPORTED_MODULE_10___default = /*#__PURE__*/__webpack_require__.n(isomorphic_fetch__WEBPACK_IMPORTED_MODULE_10__);
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! next/link */ "./node_modules/next/link.js");
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_11___default = /*#__PURE__*/__webpack_require__.n(next_link__WEBPACK_IMPORTED_MODULE_11__);
/* harmony import */ var prismic_javascript__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! prismic-javascript */ "prismic-javascript");
/* harmony import */ var prismic_javascript__WEBPACK_IMPORTED_MODULE_12___default = /*#__PURE__*/__webpack_require__.n(prismic_javascript__WEBPACK_IMPORTED_MODULE_12__);
/* harmony import */ var _components_Layout__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../components/Layout */ "./components/Layout/index.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_14___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_14__);
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! react-redux */ "react-redux");
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_15___default = /*#__PURE__*/__webpack_require__.n(react_redux__WEBPACK_IMPORTED_MODULE_15__);
/* harmony import */ var _store_actions_lunettes__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../store/actions/lunettes */ "./store/actions/lunettes.js");



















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

var PageLunettes =
/*#__PURE__*/
function (_React$Component) {
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_8__["default"])(PageLunettes, _React$Component);

  function PageLunettes(props) {
    var _this;

    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_3__["default"])(this, PageLunettes);

    _this = Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_5__["default"])(this, Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_6__["default"])(PageLunettes).call(this, props));
    _this.state = {
      openFilter: [],
      products: props.initialProducts,
      playEye: false,
      currentEye: ""
    };
    _this.openType = _this.openType.bind(Object(_babel_runtime_corejs2_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_7__["default"])(_this));
    _this.handleFliter = _this.handleFliter.bind(Object(_babel_runtime_corejs2_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_7__["default"])(_this));
    return _this;
  }

  Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_4__["default"])(PageLunettes, [{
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

      this.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_16__["fetchProducts"])(this.props.type)).then(function () {
        _this2.handleFliter();
      });
    }
  }, {
    key: "resetItems",
    value: function resetItems() {
      var _this3 = this;

      this.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_16__["fetchProducts"])(this.props.type)).then(function () {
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
    } // -------------------------------------------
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
          selectedTailleOptions = _this$props9.selectedTailleOptions; //Filter the products if a categorie category is selected with the array retrieved above

      if (Classique || Glamour || Ludique || Minimaliste || Mode || Retro || Sport) {
        products = products.filter(function (oneProduct) {
          return selectedStyleOptions.some(function (oneCat) {
            return oneProduct.Style.includes(oneCat);
          });
        });
      } //Filter the products if a categorie category is selected with the array retrieved above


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

      this.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_16__["filteredProductArray"])(products));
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
      this.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_16__["filtertag"])(name, checked));
      var p = new _babel_runtime_corejs2_core_js_promise__WEBPACK_IMPORTED_MODULE_2___default.a(function (resolve, reject) {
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

          _this4.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_16__["filterProduct"])("Style", selectedStyleOptions));
        } else if (dataset.filter === "Style" && !checked) {
          selectedStyleOptions = selectedStyleOptions.filter(function (oneValue) {
            return oneValue !== value;
          });

          _this4.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_16__["filterProduct"])("Style", selectedStyleOptions));
        } //Categories array retrieval for type categorie of the selected product


        if (dataset.filter === "Categorie" && checked) {
          selectedCategorieOptions.push(value);

          _this4.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_16__["filterProduct"])("Categorie", selectedCategorieOptions));
        } else if (dataset.filter === "Categorie" && !checked) {
          selectedCategorieOptions = selectedCategorieOptions.filter(function (oneValue) {
            return oneValue !== value;
          });

          _this4.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_16__["filterProduct"])("Categorie", selectedCategorieOptions));
        } //Material array retrieval for type categorie of the selected product


        if (dataset.filter === "Materiau" && checked) {
          selectedMaterialOptions.push(value);

          _this4.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_16__["filterProduct"])("Materiau", selectedMaterialOptions));
        } else if (dataset.filter === "Materiau" && !checked) {
          selectedMaterialOptions = selectedMaterialOptions.filter(function (oneValue) {
            return oneValue !== value;
          });

          _this4.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_16__["filterProduct"])("Materiau", selectedMaterialOptions));
        } //Couleur array retrieval for type categorie of the selected product


        if (dataset.filter === "Couleur" && checked) {
          selectedCouleurOptions.push(value);

          _this4.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_16__["filterProduct"])("Couleur", selectedCouleurOptions));
        } else if (dataset.filter === "Couleur" && !checked) {
          selectedCouleurOptions = selectedCouleurOptions.filter(function (oneValue) {
            return oneValue !== value;
          });

          _this4.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_16__["filterProduct"])("Couleur", selectedCouleurOptions));
        } //Forme array retrieval for type categorie of the selected product


        if (dataset.filter === "Forme" && checked) {
          selectedFormeOptions.push(value);

          _this4.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_16__["filterProduct"])("Forme", selectedFormeOptions));
        } else if (dataset.filter === "Forme" && !checked) {
          selectedFormeOptions = selectedFormeOptions.filter(function (oneValue) {
            return oneValue !== value;
          });

          _this4.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_16__["filterProduct"])("Forme", selectedFormeOptions));
        } //Taille array retrieval for type categorie of the selected product


        if (dataset.filter === "Taille" && checked) {
          selectedTailleOptions.push(value);

          _this4.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_16__["filterProduct"])("Taille", selectedTailleOptions));
        } else if (dataset.filter === "Taille" && !checked) {
          selectedTailleOptions = selectedTailleOptions.filter(function (oneValue) {
            return oneValue !== value;
          });

          _this4.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_16__["filterProduct"])("Taille", selectedTailleOptions));
        } //Marque array retrieval for type categorie of the selected product


        if (dataset.filter === "Marque" && checked) {
          selectedMarqueOptions.push(value);

          _this4.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_16__["filterProduct"])("Marque", selectedMarqueOptions));
        } else if (dataset.filter === "Marque" && !checked) {
          selectedMarqueOptions = selectedMarqueOptions.filter(function (oneValue) {
            return oneValue !== value;
          });

          _this4.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_16__["filterProduct"])("Marque", selectedMarqueOptions));
        }

        _this4.handleFliter();
      });
    } // ------------------------------------------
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
        return react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("li", {
          ref: _this5.setRef,
          id: oneProduct._id
        }, react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_11___default.a, {
          prefetch: true,
          href: "/lunettes-details?product_id=".concat(oneProduct._id),
          key: oneProduct._id
        }, react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("div", {
          className: "product-list-item",
          id: oneProduct._id
        }, react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("div", {
          className: "product-list-item-image"
        }, react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("img", {
          src: oneProduct.Photo ? oneProduct.Photo[0].url : "",
          alt: oneProduct.Reference
        })), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("p", {
          className: "ref-marque"
        }, oneProduct.Reference, " ", oneProduct.Marque, " "), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("p", {
          className: "couleur-tag"
        }, "Couleurs disponibles en magasin :"), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("div", {
          className: "couleur-container"
        }, oneProduct.AutreCouleur.map(function (oneColor) {
          return react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("img", {
            src: "./static/images/AssetsFiltre/Couleur/".concat(oneColor, ".svg"),
            alt: oneColor
          });
        })))));
      }); // ------------------------------------------------------------------------------------------------------------------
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
        return react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("label", {
          key: oneItem.label,
          className: "dropdown-item ".concat(_this5.filterClass(oneItem.name))
        }, react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("img", {
          className: "drop-down-item-img",
          src: "./static/images/AssetsFiltre/Categorie/".concat(oneItem.label, ".svg"),
          alt: oneItem.shownlabel
        }), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("input", {
          className: "filter-input",
          type: "checkbox",
          value: oneItem.label,
          onChange: function onChange(event) {
            return _this5.handleEvent(event);
          },
          checked: oneItem.name,
          name: oneItem.label,
          "data-filter": "Categorie"
        }), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("p", null, oneItem.shownlabel));
      });
      var CategorieItemsBottom = Categorie.map(function (oneItem) {
        return react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("label", {
          key: oneItem.label,
          style: {
            display: oneItem.name ? "flex" : "none"
          },
          className: "dropdown-item-bottom ".concat(_this5.filterClass(oneItem.name))
        }, react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("img", {
          className: "drop-down-item-img",
          src: "./static/images/AssetsFiltre/Categorie/".concat(oneItem.label, ".svg"),
          alt: oneItem.shownlabel
        }), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("input", {
          className: "filter-input",
          type: "checkbox",
          value: oneItem.label,
          onChange: function onChange(event) {
            return _this5.handleEvent(event);
          },
          checked: oneItem.name,
          name: oneItem.label,
          "data-filter": "Categorie"
        }), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("p", null, oneItem.shownlabel), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("img", {
          className: "filter-close-logo",
          src: "./static/images/close-logo.svg",
          alt: "close"
        }));
      }); // ------------------------------------------------------------------------------------------------------------------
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
        return react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("label", {
          key: oneItem.label,
          className: "dropdown-item ".concat(_this5.filterClass(oneItem.name))
        }, react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("img", {
          className: "drop-down-item-img",
          src: "./static/images/AssetsFiltre/Style/".concat(oneItem.label, ".svg"),
          alt: oneItem.shownlabel
        }), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("input", {
          className: "filter-input",
          type: "checkbox",
          value: oneItem.shownlabel,
          onChange: function onChange(event) {
            return _this5.handleEvent(event);
          },
          checked: oneItem.name,
          name: oneItem.label,
          "data-filter": "Style"
        }), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("p", null, oneItem.shownlabel));
      });
      var StylesItemsBottom = Styles.map(function (oneItem) {
        return react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("label", {
          key: oneItem.label,
          style: {
            display: oneItem.name ? "flex" : "none"
          },
          className: "dropdown-item-bottom ".concat(_this5.filterClass(oneItem.name))
        }, react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("img", {
          className: "drop-down-item-img",
          src: "./static/images/AssetsFiltre/Style/".concat(oneItem.label, ".svg"),
          alt: oneItem.shownlabel
        }), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("input", {
          className: "filter-input",
          type: "checkbox",
          value: oneItem.shownlabel,
          onChange: function onChange(event) {
            return _this5.handleEvent(event);
          },
          checked: oneItem.name,
          name: oneItem.label,
          "data-filter": "Style"
        }), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("p", null, oneItem.shownlabel), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("img", {
          className: "filter-close-logo",
          src: "./static/images/close-logo.svg",
          alt: "close"
        }));
      }); // ------------------------------------------------------------------------------------------------------------------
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
        return react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("label", {
          key: oneItem.label,
          className: "dropdown-item ".concat(_this5.filterClass(oneItem.name))
        }, react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("img", {
          className: "drop-down-item-img",
          src: "./static/images/AssetsFiltre/Marque/".concat(oneItem.label, ".png"),
          alt: oneItem.shownlabel
        }), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("input", {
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
        return react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("label", {
          key: oneItem.label,
          style: {
            display: oneItem.name ? "flex" : "none"
          },
          className: "dropdown-item-bottom ".concat(_this5.filterClass(oneItem.name))
        }, react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("img", {
          className: "drop-down-item-img drop-down-item-img-marques",
          src: "./static/images/AssetsFiltre/Marque/".concat(oneItem.label, ".png"),
          alt: oneItem.shownlabel
        }), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("input", {
          className: "filter-input",
          type: "checkbox",
          value: oneItem.shownlabel,
          onChange: function onChange(event) {
            return _this5.handleEvent(event);
          },
          checked: oneItem.name,
          name: oneItem.label,
          "data-filter": "Marque"
        }), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("img", {
          className: "filter-close-logo",
          src: "./static/images/close-logo.svg",
          alt: "close"
        }));
      }); // ------------------------------------------------------------------------------------------------------------------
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
        return react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("label", {
          key: oneItem.label,
          className: "dropdown-item ".concat(_this5.filterClass(oneItem.name))
        }, react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("img", {
          className: "drop-down-item-img",
          src: "./static/images/AssetsFiltre/Forme/".concat(oneItem.label, ".svg"),
          alt: oneItem.shownlabel
        }), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("input", {
          className: "filter-input",
          type: "checkbox",
          value: oneItem.shownlabel,
          onChange: function onChange(event) {
            return _this5.handleEvent(event);
          },
          checked: oneItem.name,
          name: oneItem.label,
          "data-filter": "Forme"
        }), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("p", null, oneItem.shownlabel));
      });
      var FormeItemsBottom = Forme.map(function (oneItem) {
        return react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("label", {
          key: oneItem.label,
          style: {
            display: oneItem.name ? "flex" : "none"
          },
          className: "dropdown-item-bottom ".concat(_this5.filterClass(oneItem.name))
        }, react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("img", {
          className: "drop-down-item-img",
          src: "./static/images/AssetsFiltre/Forme/".concat(oneItem.label, ".svg"),
          alt: oneItem.shownlabel
        }), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("input", {
          className: "filter-input",
          type: "checkbox",
          value: oneItem.shownlabel,
          onChange: function onChange(event) {
            return _this5.handleEvent(event);
          },
          checked: oneItem.name,
          name: oneItem.label,
          "data-filter": "Forme"
        }), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("p", null, oneItem.shownlabel), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("img", {
          className: "filter-close-logo",
          src: "./static/images/close-logo.svg",
          alt: "close"
        }));
      }); // ------------------------------------------------------------------------------------------------------------------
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
        return react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("label", {
          key: oneItem.label,
          className: "dropdown-item ".concat(_this5.filterClass(oneItem.name))
        }, react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("img", {
          className: "drop-down-item-img color-filter-image",
          src: "./static/images/AssetsFiltre/Couleur/".concat(oneItem.shownlabel, ".svg"),
          alt: oneItem.shownlabel
        }), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("input", {
          className: "filter-input",
          type: "checkbox",
          value: oneItem.shownlabel,
          onChange: function onChange(event) {
            return _this5.handleEvent(event);
          },
          checked: oneItem.name,
          name: oneItem.label,
          "data-filter": "Couleur"
        }), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("p", null, oneItem.shownlabel));
      });
      var ColorsItemsBottom = Colors.map(function (oneItem) {
        return react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("label", {
          key: oneItem.label,
          style: {
            display: oneItem.name ? "flex" : "none"
          },
          className: "dropdown-item-bottom ".concat(_this5.filterClass(oneItem.name))
        }, react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("img", {
          className: "drop-down-item-img",
          src: "./static/images/AssetsFiltre/Couleur/".concat(oneItem.shownlabel, ".svg"),
          alt: oneItem.shownlabel
        }), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("input", {
          className: "filter-input",
          type: "checkbox",
          value: oneItem.shownlabel,
          onChange: function onChange(event) {
            return _this5.handleEvent(event);
          },
          checked: oneItem.name,
          name: oneItem.label,
          "data-filter": "Couleur"
        }), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("p", null, oneItem.shownlabel), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("img", {
          className: "filter-close-logo",
          src: "./static/images/close-logo.svg",
          alt: "close"
        }));
      }); // ------------------------------------------------------------------------------------------------------------------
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
        return react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("label", {
          key: oneItem.label,
          className: "dropdown-item ".concat(_this5.filterClass(oneItem.name))
        }, react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("img", {
          className: "drop-down-item-img",
          src: "./static/images/AssetsFiltre/Materiau/".concat(oneItem.label, ".svg"),
          alt: oneItem.shownlabel
        }), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("input", {
          className: "filter-input",
          type: "checkbox",
          value: oneItem.shownlabel,
          onChange: function onChange(event) {
            return _this5.handleEvent(event);
          },
          checked: oneItem.name,
          name: oneItem.label,
          "data-filter": "Materiau"
        }), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("p", null, oneItem.shownlabel));
      });
      var MaterialItemsBottom = Materials.map(function (oneItem) {
        return react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("label", {
          key: oneItem.label,
          style: {
            display: oneItem.name ? "flex" : "none"
          },
          className: "dropdown-item-bottom ".concat(_this5.filterClass(oneItem.name))
        }, react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("img", {
          className: "drop-down-item-img",
          src: "./static/images/AssetsFiltre/Materiau/".concat(oneItem.label, ".svg"),
          alt: oneItem.shownlabel
        }), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("input", {
          className: "filter-input",
          type: "checkbox",
          value: oneItem.shownlabel,
          onChange: function onChange(event) {
            return _this5.handleEvent(event);
          },
          checked: oneItem.name,
          name: oneItem.label,
          "data-filter": "Materiau"
        }), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("p", null, oneItem.shownlabel), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("img", {
          className: "filter-close-logo",
          src: "./static/images/close-logo.svg",
          alt: "close"
        }));
      }); // ------------------------------------------------------------------------------------------------------------------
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
        return react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("label", {
          key: oneItem.label,
          className: "dropdown-item ".concat(_this5.filterClass(oneItem.name))
        }, react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("img", {
          className: "drop-down-item-img drop-down-item-img-tailles",
          src: "./static/images/AssetsFiltre/Taille/".concat(oneItem.label, ".svg"),
          alt: oneItem.shownlabel
        }), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("input", {
          className: "filter-input",
          type: "checkbox",
          value: oneItem.shownlabel,
          onChange: function onChange(event) {
            return _this5.handleEvent(event);
          },
          checked: oneItem.name,
          name: oneItem.label,
          "data-filter": "Taille"
        }), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("p", null, oneItem.shownlabel));
      });
      var TailleItemsBottom = Tailles.map(function (oneItem) {
        return react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("label", {
          key: oneItem.label,
          style: {
            display: oneItem.name ? "flex" : "none"
          },
          className: "dropdown-item-bottom ".concat(_this5.filterClass(oneItem.name))
        }, react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("img", {
          className: "drop-down-item-img",
          src: "./static/images/AssetsFiltre/Taille/".concat(oneItem.label, ".svg"),
          alt: oneItem.shownlabel
        }), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("input", {
          className: "filter-input",
          type: "checkbox",
          value: oneItem.shownlabel,
          onChange: function onChange(event) {
            return _this5.handleEvent(event);
          },
          checked: oneItem.name,
          name: oneItem.label,
          "data-filter": "Taille"
        }), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("p", null, oneItem.shownlabel), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("img", {
          className: "filter-close-logo",
          src: "./static/images/close-logo.svg",
          alt: "close"
        }));
      }); // ------------------------------------------------------------------------------------------------------------------
      // ------------------------------------------------------------------------------------------------------------------
      // ------------------------------------------------------------------------------------------------------------------
      // ------------------------------------------------------------------------------------------------------------------

      return react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_14___default.a.Fragment, null, react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_components_Layout__WEBPACK_IMPORTED_MODULE_13__["default"], {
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
      }, react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("div", {
        className: "jsx-2549797287"
      }, react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("div", {
        className: "jsx-2549797287" + " " + "filter-list"
      }, react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("div", {
        className: "jsx-2549797287" + " " + "dropdown"
      }, react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("div", {
        className: "jsx-2549797287" + " " + ((this.state.openFilter === "openCategorie" ? "active-filter-item" : "filter-item") || "")
      }, react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("p", {
        id: "openCategorie",
        onClick: this.openType,
        className: "jsx-2549797287"
      }, "Cat\xE9gorie"), this.state.openFilter === "openCategorie" ? react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("img", {
        src: "/static/images/triangle.svg",
        alt: "filter jaune arrow",
        id: "openCategorie",
        onClick: this.openType,
        className: "jsx-2549797287"
      }) : react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("img", {
        src: "/static/images/filter-arrow.svg",
        alt: "filter arrow",
        id: "openCategorie",
        onClick: this.openType,
        className: "jsx-2549797287"
      }))), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("div", {
        className: "jsx-2549797287" + " " + "dropdown"
      }, react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("div", {
        className: "jsx-2549797287" + " " + ((this.state.openFilter === "openStyle" ? "active-filter-item" : "filter-item") || "")
      }, react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("p", {
        id: "openStyle",
        onClick: this.openType,
        className: "jsx-2549797287"
      }, "Style"), this.state.openFilter === "openStyle" ? react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("img", {
        src: "/static/images/triangle.svg",
        alt: "filter jaune arrow",
        id: "openStyle",
        onClick: this.openType,
        className: "jsx-2549797287"
      }) : react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("img", {
        src: "/static/images/filter-arrow.svg",
        alt: "filter arrow",
        id: "openStyle",
        onClick: this.openType,
        className: "jsx-2549797287"
      }))), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("div", {
        className: "jsx-2549797287" + " " + "dropdown"
      }, react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("div", {
        className: "jsx-2549797287" + " " + ((this.state.openFilter === "openMarque" ? "active-filter-item" : "filter-item") || "")
      }, react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("p", {
        id: "openMarque",
        onClick: this.openType,
        className: "jsx-2549797287"
      }, "Marque"), this.state.openFilter === "openMarque" ? react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("img", {
        src: "/static/images/triangle.svg",
        alt: "filter jaune arrow",
        id: "openMarque",
        onClick: this.openType,
        className: "jsx-2549797287"
      }) : react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("img", {
        src: "/static/images/filter-arrow.svg",
        alt: "filter arrow",
        id: "openMarque",
        onClick: this.openType,
        className: "jsx-2549797287"
      }))), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("div", {
        className: "jsx-2549797287" + " " + "dropdown"
      }, react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("div", {
        className: "jsx-2549797287" + " " + ((this.state.openFilter === "openForme" ? "active-filter-item" : "filter-item") || "")
      }, react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("p", {
        id: "openForme",
        onClick: this.openType,
        className: "jsx-2549797287"
      }, "Forme"), this.state.openFilter === "openForme" ? react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("img", {
        src: "/static/images/triangle.svg",
        alt: "filter jaune arrow",
        id: "openForme",
        onClick: this.openType,
        className: "jsx-2549797287"
      }) : react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("img", {
        src: "/static/images/filter-arrow.svg",
        alt: "filter arrow",
        id: "openForme",
        onClick: this.openType,
        className: "jsx-2549797287"
      }))), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("div", {
        className: "jsx-2549797287" + " " + "dropdown"
      }, react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("div", {
        className: "jsx-2549797287" + " " + ((this.state.openFilter === "openCouleur" ? "active-filter-item" : "filter-item") || "")
      }, react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("p", {
        id: "openCouleur",
        onClick: this.openType,
        className: "jsx-2549797287"
      }, "Couleur"), this.state.openFilter === "openCouleur" ? react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("img", {
        src: "/static/images/triangle.svg",
        alt: "filter jaune arrow",
        id: "openCouleur",
        onClick: this.openType,
        className: "jsx-2549797287"
      }) : react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("img", {
        src: "/static/images/filter-arrow.svg",
        alt: "filter arrow",
        id: "openCouleur",
        onClick: this.openType,
        className: "jsx-2549797287"
      }))), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("div", {
        className: "jsx-2549797287" + " " + "dropdown"
      }, react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("div", {
        className: "jsx-2549797287" + " " + ((this.state.openFilter === "openMaterial" ? "active-filter-item active-filter-last-item" : "filter-item filter-last-item") || "")
      }, react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("p", {
        id: "openMaterial",
        onClick: this.openType,
        className: "jsx-2549797287"
      }, "Mat\xE9riau"), this.state.openFilter === "openMaterial" ? react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("img", {
        src: "/static/images/triangle.svg",
        alt: "filter jaune arrow",
        id: "openMaterial",
        onClick: this.openType,
        className: "jsx-2549797287"
      }) : react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("img", {
        src: "/static/images/filter-arrow.svg",
        alt: "filter arrow",
        id: "openMaterial",
        onClick: this.openType,
        className: "jsx-2549797287"
      })))), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("div", {
        className: "jsx-2549797287" + " " + "open-filter-container"
      }, react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("div", {
        className: "jsx-2549797287" + " " + ((this.state.openFilter === "openCategorie" ? "open-dropdown-menu" : "dropdown-menu") || "")
      }, CategorieItems), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("div", {
        className: "jsx-2549797287" + " " + ((this.state.openFilter === "openStyle" ? "open-dropdown-menu" : "dropdown-menu") || "")
      }, StylesItems), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("div", {
        className: "jsx-2549797287" + " " + ((this.state.openFilter === "openMarque" ? "open-dropdown-menu open-dropdown-menu-marques" : "dropdown-menu") || "")
      }, MarquesItems), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("div", {
        className: "jsx-2549797287" + " " + ((this.state.openFilter === "openForme" ? "open-dropdown-menu" : "dropdown-menu") || "")
      }, FormeItems), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("div", {
        className: "jsx-2549797287" + " " + ((this.state.openFilter === "openCouleur" ? "open-dropdown-menu open-dropdown-menu-colors" : "dropdown-menu") || "")
      }, ColorsItems), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("div", {
        className: "jsx-2549797287" + " " + ((this.state.openFilter === "openMaterial" ? "open-dropdown-menu" : "dropdown-menu") || "")
      }, MaterialItems), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("div", {
        className: "jsx-2549797287" + " " + ((this.state.openFilter === "openTaille" ? "open-dropdown-menu" : "dropdown-menu") || "")
      }, TailleItems)), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("div", {
        className: "jsx-2549797287" + " " + "open-filter-container"
      }, react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("div", {
        className: "jsx-2549797287" + " " + "open-dropdown-menu open-dropdown-menu-bottom"
      }, CategorieItemsBottom, StylesItemsBottom, MarquesItemsBottom, FormeItemsBottom, ColorsItemsBottom, MaterialItemsBottom, TailleItemsBottom, react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("p", {
        style: {
          display: this.props.filteredProductArray.length === this.props.products.length ? 'none' : 'block',
          marginBottom: "3.5%",
          cursor: "pointer",
          color: "var(--dark-grey)"
        },
        onClick: function onClick() {
          _this5.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_16__["reset"])());

          _this5.resetItems();
        },
        className: "jsx-2549797287"
      }, "R\xE9initialiser tous les filtres"))), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("ul", {
        className: "jsx-2549797287" + " " + "product-list"
      }, productList)), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(styled_jsx_style__WEBPACK_IMPORTED_MODULE_9___default.a, {
        id: "2549797287"
      }, ".product-list{width:80vw;margin:5% 10vw;display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-flex-wrap:wrap;-ms-flex-wrap:wrap;flex-wrap:wrap;-webkit-box-pack:space-around;-webkit-justify-content:space-around;-ms-flex-pack:space-around;justify-content:space-around;padding:0;list-style-type:none;}.product-list li{width:45%;position:relative;}.product-list-item{background-color:#f2f2ed;box-sizing:border-box;margin-bottom:15%;display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-flex-direction:column;-ms-flex-direction:column;flex-direction:column;-webkit-align-items:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;border:2px solid transparent;cursor:pointer;position:relative;overflow:hidden;}.product-list-item-image{width:100%;position:relative;border:2px solid transparent;}.product-list-item:hover{border:2px solid #143931;}.product-list-item-image img{width:100%;margin-top:-7%;}.ref-marque{margin-top:-15%;font-family:Averta;font-size:18px;font-weight:bold;font-stretch:normal;font-style:normal;line-height:2.5;-webkit-letter-spacing:normal;-moz-letter-spacing:normal;-ms-letter-spacing:normal;letter-spacing:normal;color:#000000;z-index:1;}.product-list-item .couleur-container{width:80%;display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-box-pack:center;-webkit-justify-content:center;-ms-flex-pack:center;justify-content:center;margin:20px 0;}.couleur-tag{margin-top:-3%;font-size:17px;font-weight:normal;font-stretch:normal;font-style:normal;line-height:1.06;-webkit-letter-spacing:normal;-moz-letter-spacing:normal;-ms-letter-spacing:normal;letter-spacing:normal;color:var(--dark-grey);margin-bottom:0%;z-index:1;}.product-list-item .couleur-container img{width:18px;height:18px;margin:0 12.5px;z-index:1;}.no-result{margin:100px 0;display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-box-pack:center;-webkit-justify-content:center;-ms-flex-pack:center;justify-content:center;font-size:25px;}.filter-list{margin:5% 0 2% 0;display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-box-pack:center;-webkit-justify-content:center;-ms-flex-pack:center;justify-content:center;position:relative;}.filter-item{height:20px;padding-right:40px;margin-left:40px;border-right:solid 2px var(--mango);display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-align-items:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;cursor:pointer;}.filter-item p{font-family:Averta;font-size:16px;font-weight:normal;font-style:normal;font-stretch:normal;line-height:2.5;-webkit-letter-spacing:normal;-moz-letter-spacing:normal;-ms-letter-spacing:normal;letter-spacing:normal;text-align:center;color:var(--dark-grey);}.filter-last-item{border:none;}.filter-item img,.filter-last-item img{margin-left:5px;width:10px;}.active-filter-item{height:20px;padding-right:40px;margin-left:40px;border-right:solid 2px var(--mango);display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-align-items:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;cursor:pointer;}.active-filter-item p{font-family:Averta;font-size:16px;font-weight:normal;font-style:normal;font-stretch:normal;line-height:2.5;-webkit-letter-spacing:normal;-moz-letter-spacing:normal;-ms-letter-spacing:normal;letter-spacing:normal;text-align:center;color:var(--mango);}.active-filter-item img{fill:white;margin-left:5px;width:10px;}.active-filter-last-item{border:none;}.dropdown-menu{display:none;}.open-dropdown-menu{display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;}.open-dropdown-menu-bottom{display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;margin-top:3%;}.dropdown-item-bottom{padding:0% 2%;margin-right:35px;-webkit-flex-direction:row;-ms-flex-direction:row;flex-direction:row;-webkit-align-items:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:space-evenly;-webkit-justify-content:space-evenly;-ms-flex-pack:space-evenly;justify-content:space-evenly;border:1px solid #ffbf0000;cursor:pointer;width:-webkit-fit-content;width:-moz-fit-content;width:fit-content;white-space:nowrap;margin-bottom:2%;}.dropdown-item-bottom p{font-family:Averta;font-size:16px;font-weight:normal;font-style:normal;font-stretch:normal;line-height:2.5;-webkit-letter-spacing:normal;-moz-letter-spacing:normal;-ms-letter-spacing:normal;letter-spacing:normal;text-align:center;color:var(--dark-grey);}.open-dropdown-menu-bottom .drop-down-item-img-marques{width:80px;height:72px;}.open-dropdown-menu-bottom img{padding:0 5%;}.open-dropdown-menu-bottom .filter-selected{width:-webkit-fit-content;width:-moz-fit-content;width:fit-content;white-space:nowrap;background-color:transparent;border:1px solid black;}.open-dropdown-menu-bottom .filter-selected:hover{border:1px solid black;}.open-filter-container{width:80vw;margin:0 10%;}.open-dropdown-menu{display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-box-pack:center;-webkit-justify-content:center;-ms-flex-pack:center;justify-content:center;-webkit-align-items:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-flex-flow:wrap;-ms-flex-flow:wrap;flex-flow:wrap;}.open-dropdown-menu-style{-webkit-flex-flow:nowrap;-ms-flex-flow:nowrap;flex-flow:nowrap;}.dropdown-item{padding:1%;margin-bottom:1%;margin-right:35px;display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-flex-direction:column;-ms-flex-direction:column;flex-direction:column;-webkit-align-items:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:start;-webkit-justify-content:flex-start;-ms-flex-pack:start;justify-content:flex-start;border:1px solid #ffbf0000;}.dropdown-item .filter-input{font-size:20px;font-weight:normal;font-style:normal;font-stretch:normal;line-height:normal;-webkit-letter-spacing:0.4px;-moz-letter-spacing:0.4px;-ms-letter-spacing:0.4px;letter-spacing:0.4px;text-align:center;color:#333333;}.dropdown-item p{margin:0;font-family:Averta;font-size:16px;font-weight:normal;font-style:normal;font-stretch:normal;line-height:2.5;-webkit-letter-spacing:normal;-moz-letter-spacing:normal;-ms-letter-spacing:normal;letter-spacing:normal;text-align:center;color:var(--dark-grey);}.dropdown-item:hover{cursor:pointer;border:1px solid var(--mango);}.dropdown-item img{margin-bottom:5%;}.dropdown-item .drop-down-item-img{width:60px;height:30px;margin-bottom:15px;}.dropdown-item .drop-down-item-img-tailles{width:auto;height:auto;}.open-dropdown-menu-marques .drop-down-item-img{width:88px;height:auto;}.dropdown-item .drop-down-forme-img{width:60px;height:20px;}.dropdown-item .color-filter-image{width:20px;height:20px;}.filter-input{display:none;}.filter-selected{background-color:#f2f2ed;}.filter-selected:hover{border:1px solid transparent;}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9ob21lL3phbWFtYS9jb2RlLzAxLVByb2plY3RzLzAxLU5leHRKc1dlYnNpdGVzL2xhLXJvY2hlbGxlLW9wdGlxdWUvcGFnZXMvbHVuZXR0ZXMtZ2VucmUuanMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBNDhCNEIsQUFRMEMsQUFVSCxBQUtlLEFBYVYsQUFPYyxBQUlkLEFBTUssQUFhTixBQU9LLEFBZUosQUFTRSxBQWNOLEFBT0wsQUFVSyxBQVlMLEFBSUksQUFLSixBQVVTLEFBWVYsQUFNQyxBQU1DLEFBSUEsQUFPRSxBQUtDLEFBWUssQUFZUixBQUtFLEFBSUssQUFPSyxBQU9kLEFBTUUsQUFPSSxBQUlOLEFBWUksQUFXSixBQWFJLEFBS0UsQUFJTixBQU1FLEFBS0EsQUFLRixBQUtBLEFBT0UsQUFJWSxBQUlNLFNBekRWLENBNVFHLEFBZ0RELENBMURBLEFBNEJLLEFBV0gsQUF5Q0gsQUFtRk4sQUFvREYsQUF1QkQsQUFpQkksQUE2Q0wsQUFNRSxBQUtBLEFBS0YsQUFLQSxDQW5OTyxBQXNCckIsQUFTcUIsQUE0QnJCLENBTUEsQUE2Q0EsQUE0R0EsQ0F6SXNCLENBOUhLLEFBd0JKLEFBa0xGLEFBd0JXLENBdFBELEFBMkZsQixDQWpDRSxBQWlNZixFQWhMZSxBQStCSSxBQW9EQSxJQTFIUyxBQXVJNUIsQUFlQSxBQXNFcUIsQUFNbkIsQUFLRixBQUtBLEFBS0EsQ0FuRkEsQ0FoT2dDLEFBb0J4QixBQXlTUixDQTNVdUIsQUF3Q2YsQ0FnR1IsQUEyQmEsQ0F6SkwsQUFxUFksQUF1QkQsQ0ExUHNCLEFBbVR6QyxDQTlRK0IsQ0E2Q1osQUErQkEsQ0FrREksRUF2RUosQUErQkksQUFvREEsQUFnRUgsQ0E5Tk8sR0F1SDNCLENBbkZvQixHQTROcEIsQ0F0QnVCLEVBWXZCLENBbkNlLENBalBhLENBZ0dVLEFBK0JBLENBNUVOLEFBaUJ4QixDQXJDcUIsRUE4TlAsQ0FuSkosQUErQkksQUFvREEsS0E5S2QsSUEwUGMsQ0E5QnRCLEVBMU91QixFQStCUyxBQWdMVCxFQTVKTyxFQXVEVixBQStCSSxBQW9EQSxDQWdFSCxFQTNGckIsQUFPa0IsQUEwRE8sTUFzQ0QsSUEvTlcsQUFzRHBCLEFBK0JBLEVBaUZrQixDQWhMSCxBQW9CRCxDQXNIM0IsQ0FqRytCLEVBY1IsQUFvQlQsQUErQkksQUFvREEsQUFnRUcsU0E3UUUsQUF5UkwsQ0ExRkcsR0EzSFcsQ0FwQk4sRUEyRU4sQUErQkksQUFvREEsUUFrQkMsQ0EwREQsSUExQkYsQ0EvTVUsaUJBZ0xsQyxDQWpOZ0Msa0JBZk8sQ0ErR2xCLEFBK0JBLGVBb0dBLFVBekxLLEtBK0JELEVBY0wsRUF1S0EsRUE5RWEsR0FySXpCLENBc01hLEtBdktiLEtBY1IsQ0FuQ21DLENBME1uQixFQW5KRSxBQStCSSxBQW9EQSxLQTlMTyxJQTBRUCxHQVh0QixFQTlOMEIsSUEyRUgsQUErQkEsQUFvREksRUExSUEsT0FzTkEsQ0F6T0wsU0FvQkYsQUFzRnBCLENBekdPLENBNkRVLEFBK0JBLEVBbEJqQixBQW1GQSxNQXpJUSxHQXFOUixJQTNLQSxBQStCQSxBQW1HaUIsY0FsUEcsVUFDVyxDQStQRixtQkFoUFUsQ0FkL0IsTUE2THVCLE1Bb0QvQixnQkFsT3lCLEtBK0tOLFVBOUtTLEtBK0tOLGFBOUtJLGdCQUNsQixRQTZPcUIsMkJBQzdCLEdBaEV1QixtQkFDRixpQkFDckIiLCJmaWxlIjoiL2hvbWUvemFtYW1hL2NvZGUvMDEtUHJvamVjdHMvMDEtTmV4dEpzV2Vic2l0ZXMvbGEtcm9jaGVsbGUtb3B0aXF1ZS9wYWdlcy9sdW5ldHRlcy1nZW5yZS5qcyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCAnaXNvbW9ycGhpYy1mZXRjaCdcbmltcG9ydCBMaW5rIGZyb20gXCJuZXh0L2xpbmtcIlxuaW1wb3J0IFByaXNtaWMgZnJvbSAncHJpc21pYy1qYXZhc2NyaXB0JztcbmltcG9ydCBMYXlvdXQgZnJvbSBcIkNvbXBvbmVudHMvTGF5b3V0XCJcbmltcG9ydCBSZWFjdCBmcm9tIFwicmVhY3RcIjtcbmltcG9ydCB7IGNvbm5lY3QgfSBmcm9tIFwicmVhY3QtcmVkdXhcIjtcbmltcG9ydCB7IGZldGNoUHJvZHVjdHMsIGZpbHRlclByb2R1Y3QsIGZpbHRlcnRhZywgZmlsdGVyZWRQcm9kdWN0QXJyYXksIHJlc2V0IH0gZnJvbSBcIi4uL3N0b3JlL2FjdGlvbnMvbHVuZXR0ZXNcIjtcbmltcG9ydCAnaXNvbW9ycGhpYy1mZXRjaCdcblxuXG5mdW5jdGlvbiBtYXBTdGF0ZVRvUHJvcHMoc3RhdGUpIHtcbiAgICByZXR1cm4ge1xuICAgICAgICBPcHRpcXVlOiBzdGF0ZS5wcm9kdWN0cy5PcHRpcXVlLFxuICAgICAgICBTb2xhaXJlOiBzdGF0ZS5wcm9kdWN0cy5Tb2xhaXJlLFxuXG4gICAgICAgIEFubmVFdFZhbGVudGluOiBzdGF0ZS5wcm9kdWN0cy5Bbm5lRXRWYWxlbnRpbixcbiAgICAgICAgVGhlbzogc3RhdGUucHJvZHVjdHMuVGhlbyxcbiAgICAgICAgTXlraXRhOiBzdGF0ZS5wcm9kdWN0cy5NeWtpdGEsXG4gICAgICAgIE9saXZlclBlb3BsZXM6IHN0YXRlLnByb2R1Y3RzLk9saXZlclBlb3BsZXMsXG4gICAgICAgIEN1dGxlckdyb3NzOiBzdGF0ZS5wcm9kdWN0cy5DdXRsZXJHcm9zcyxcbiAgICAgICAgQ2Fyb2xpbmVBYnJhbTogc3RhdGUucHJvZHVjdHMuQ2Fyb2xpbmVBYnJhbSxcblxuICAgICAgICBDbGFzc2lxdWU6IHN0YXRlLnByb2R1Y3RzLkNsYXNzaXF1ZSxcbiAgICAgICAgR2xhbW91cjogc3RhdGUucHJvZHVjdHMuR2xhbW91cixcbiAgICAgICAgTHVkaXF1ZTogc3RhdGUucHJvZHVjdHMuTHVkaXF1ZSxcbiAgICAgICAgTWluaW1hbGlzdGU6IHN0YXRlLnByb2R1Y3RzLk1pbmltYWxpc3RlLFxuICAgICAgICBNb2RlOiBzdGF0ZS5wcm9kdWN0cy5Nb2RlLFxuICAgICAgICBSZXRybzogc3RhdGUucHJvZHVjdHMuUmV0cm8sXG4gICAgICAgIFNwb3J0OiBzdGF0ZS5wcm9kdWN0cy5TcG9ydCxcblxuICAgICAgICBDYXJyZWU6IHN0YXRlLnByb2R1Y3RzLkNhcnJlZSxcbiAgICAgICAgSGV4YWdvbmFsZTogc3RhdGUucHJvZHVjdHMuSGV4YWdvbmFsZSxcbiAgICAgICAgT3ZhbGU6IHN0YXRlLnByb2R1Y3RzLk92YWxlLFxuICAgICAgICBQYW50b3M6IHN0YXRlLnByb2R1Y3RzLlBhbnRvcyxcbiAgICAgICAgUGFwaWxsb246IHN0YXRlLnByb2R1Y3RzLlBhcGlsbG9uLFxuICAgICAgICBQaWxvdGU6IHN0YXRlLnByb2R1Y3RzLlBpbG90ZSxcbiAgICAgICAgUmVjdGFuZ2xlOiBzdGF0ZS5wcm9kdWN0cy5SZWN0YW5nbGUsXG4gICAgICAgIFJvbmRlOiBzdGF0ZS5wcm9kdWN0cy5Sb25kZSxcblxuICAgICAgICBBY2V0YXRlOiBzdGF0ZS5wcm9kdWN0cy5BY2V0YXRlLFxuICAgICAgICBCb2lzOiBzdGF0ZS5wcm9kdWN0cy5Cb2lzLFxuICAgICAgICBDb21iaW5lOiBzdGF0ZS5wcm9kdWN0cy5Db21iaW5lLFxuICAgICAgICBNZXRhbDogc3RhdGUucHJvZHVjdHMuTWV0YWwsXG4gICAgICAgIFRpdGFuZTogc3RhdGUucHJvZHVjdHMuVGl0YW5lLFxuXG4gICAgICAgIEJsZXU6IHN0YXRlLnByb2R1Y3RzLkJsZXUsXG4gICAgICAgIFZlcnQ6IHN0YXRlLnByb2R1Y3RzLlZlcnQsXG4gICAgICAgIEphdW5lOiBzdGF0ZS5wcm9kdWN0cy5KYXVuZSxcbiAgICAgICAgTm9pcjogc3RhdGUucHJvZHVjdHMuTm9pcixcbiAgICAgICAgT3JhbmdlOiBzdGF0ZS5wcm9kdWN0cy5PcmFuZ2UsXG4gICAgICAgIEFyZ2VudGVlOiBzdGF0ZS5wcm9kdWN0cy5BcmdlbnRlZSxcbiAgICAgICAgRWNhaWxsZUZvbmNlZTogc3RhdGUucHJvZHVjdHMuRWNhaWxsZUZvbmNlZSxcbiAgICAgICAgQ3JlbWU6IHN0YXRlLnByb2R1Y3RzLkNyZW1lLFxuICAgICAgICBUcmFuc3BhcmVudDogc3RhdGUucHJvZHVjdHMuVHJhbnNwYXJlbnQsXG4gICAgICAgIE1hcnJvbjogc3RhdGUucHJvZHVjdHMuTWFycm9uLFxuICAgICAgICBSb3NlOiBzdGF0ZS5wcm9kdWN0cy5Sb3NlLFxuICAgICAgICBSb3VnZTogc3RhdGUucHJvZHVjdHMuUm91Z2UsXG4gICAgICAgIERvcmVlOiBzdGF0ZS5wcm9kdWN0cy5Eb3JlZSxcbiAgICAgICAgRWNhaWxsZUNsYWlyZTogc3RhdGUucHJvZHVjdHMuRWNhaWxsZUNsYWlyZSxcbiAgICAgICAgQ2hyb21lOiBzdGF0ZS5wcm9kdWN0cy5DaHJvbWUsXG4gICAgICAgIEN1aXZyZTogc3RhdGUucHJvZHVjdHMuQ3VpdnJlLFxuICAgICAgICBHdW46IHN0YXRlLnByb2R1Y3RzLkd1bixcbiAgICAgICAgTWF0ZTogc3RhdGUucHJvZHVjdHMuTWF0ZSxcbiAgICAgICAgTWllbDogc3RhdGUucHJvZHVjdHMuTWllbCxcbiAgICAgICAgTnVkZTogc3RhdGUucHJvZHVjdHMuTnVkZSxcblxuXG5cbiAgICAgICAgWHNtYWxsOiBzdGF0ZS5wcm9kdWN0cy5Yc21hbGwsXG4gICAgICAgIFNtYWxsOiBzdGF0ZS5wcm9kdWN0cy5TbWFsbCxcbiAgICAgICAgTWVkaXVtOiBzdGF0ZS5wcm9kdWN0cy5NZWRpdW0sXG4gICAgICAgIExhcmdlOiBzdGF0ZS5wcm9kdWN0cy5MYXJnZSxcblxuICAgICAgICBwcm9kdWN0czogc3RhdGUucHJvZHVjdHMuaXRlbXMsXG5cbiAgICAgICAgZmlsdGVyZWRQcm9kdWN0QXJyYXk6IHN0YXRlLnByb2R1Y3RzLmZpbHRlcmVkUHJvZHVjdEFycmF5LFxuICAgICAgICBsb2FkaW5nOiBzdGF0ZS5wcm9kdWN0cy5sb2FkaW5nLFxuICAgICAgICBlcnJvcjogc3RhdGUucHJvZHVjdHMuZXJyb3IsXG4gICAgICAgIHNlbGVjdGVkU3R5bGVPcHRpb25zOiBzdGF0ZS5wcm9kdWN0cy5zZWxlY3RlZFN0eWxlT3B0aW9ucyxcbiAgICAgICAgc2VsZWN0ZWRDYXRlZ29yaWVPcHRpb25zOiBzdGF0ZS5wcm9kdWN0cy5zZWxlY3RlZENhdGVnb3JpZU9wdGlvbnMsXG4gICAgICAgIHNlbGVjdGVkTWF0ZXJpYWxPcHRpb25zOiBzdGF0ZS5wcm9kdWN0cy5zZWxlY3RlZE1hdGVyaWFsT3B0aW9ucyxcbiAgICAgICAgc2VsZWN0ZWRDb3VsZXVyT3B0aW9uczogc3RhdGUucHJvZHVjdHMuc2VsZWN0ZWRDb3VsZXVyT3B0aW9ucyxcbiAgICAgICAgc2VsZWN0ZWRGb3JtZU9wdGlvbnM6IHN0YXRlLnByb2R1Y3RzLnNlbGVjdGVkRm9ybWVPcHRpb25zLFxuICAgICAgICBzZWxlY3RlZFRhaWxsZU9wdGlvbnM6IHN0YXRlLnByb2R1Y3RzLnNlbGVjdGVkVGFpbGxlT3B0aW9ucyxcbiAgICAgICAgc2VsZWN0ZWRNYXJxdWVPcHRpb25zOiBzdGF0ZS5wcm9kdWN0cy5zZWxlY3RlZE1hcnF1ZU9wdGlvbnMsXG5cbiAgICB9XG59O1xuXG5cbmNsYXNzIFBhZ2VMdW5ldHRlcyBleHRlbmRzIFJlYWN0LkNvbXBvbmVudCB7XG5cbiAgICBjb25zdHJ1Y3Rvcihwcm9wcykge1xuICAgICAgICBzdXBlcihwcm9wcylcblxuICAgICAgICB0aGlzLnN0YXRlID0ge1xuICAgICAgICAgICAgb3BlbkZpbHRlcjogW10sXG4gICAgICAgICAgICBwcm9kdWN0czogcHJvcHMuaW5pdGlhbFByb2R1Y3RzLFxuICAgICAgICAgICAgcGxheUV5ZTogZmFsc2UsXG4gICAgICAgICAgICBjdXJyZW50RXllOiBcIlwiXG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5vcGVuVHlwZSA9IHRoaXMub3BlblR5cGUuYmluZCh0aGlzKTtcbiAgICAgICAgdGhpcy5oYW5kbGVGbGl0ZXIgPSB0aGlzLmhhbmRsZUZsaXRlci5iaW5kKHRoaXMpO1xuICAgIH1cblxuICAgIHBsYXlFeWUoZSkge1xuICAgICAgICB0aGlzLnNldFN0YXRlKHsgcGxheUV5ZTogdHJ1ZSB9KVxuICAgICAgICB0aGlzLnNldFN0YXRlKHsgY3VycmVudEV5ZTogZS50YXJnZXQuaWQgfSlcbiAgICB9XG4gICAgc3RvcEV5ZSgpIHtcbiAgICAgICAgdGhpcy5zZXRTdGF0ZSh7IHBsYXlFeWU6IGZhbHNlIH0pXG4gICAgICAgIHRoaXMuc2V0U3RhdGUoeyBjdXJyZW50RXllOiBcIlwiIH0pXG5cbiAgICB9XG5cbiAgICBjb21wb25lbnREaWRNb3VudCgpIHtcbiAgICAgICAgdGhpcy5wcm9wcy5kaXNwYXRjaChmZXRjaFByb2R1Y3RzKHRoaXMucHJvcHMudHlwZSkpXG4gICAgICAgICAgICAudGhlbigoKSA9PiB7XG4gICAgICAgICAgICAgICAgdGhpcy5oYW5kbGVGbGl0ZXIoKVxuICAgICAgICAgICAgfSlcbiAgICB9XG5cbiAgICBzdGF0aWMgYXN5bmMgZ2V0SW5pdGlhbFByb3BzKHsgcmVxLCByZXMsIHF1ZXJ5IH0pIHtcbiAgICAgICAgY29uc3QgdHlwZSA9IHF1ZXJ5LnR5cGU7XG5cbiAgICAgICAgY29uc3QgcmVxdWVzdCA9IGF3YWl0IGZldGNoKGAke3Byb2Nlc3MuZW52LkFQSV9VUkx9L2x1bmV0dGVzYClcbiAgICAgICAgY29uc3QganJlcXVlc3QgPSBhd2FpdCByZXF1ZXN0Lmpzb24oKVxuICAgICAgICBjb25zdCBpbml0aWFsUHJvZHVjdHMgPSBhd2FpdCBqcmVxdWVzdC5maWx0ZXIob25lUHJvZHVjdCA9PiB7XG4gICAgICAgICAgICByZXR1cm4gb25lUHJvZHVjdC5HZW5yZVswXSA9PSBcIk1peHRlXCIgfHwgb25lUHJvZHVjdC5HZW5yZVswXSA9PSB0eXBlO1xuICAgICAgICB9KVxuICAgICAgICBjb25zdCBhcGlFbmRwb2ludCA9ICdodHRwczovL2xhLXJvY2hlbGxlLW9wdGlxdWUucHJpc21pYy5pby9hcGkvdjInO1xuICAgICAgICBjb25zdCBBUEkgPSBhd2FpdCBQcmlzbWljLmFwaShhcGlFbmRwb2ludCk7XG5cbiAgICAgICAgY29uc3QgcmVzcG9uc2UgPSBhd2FpdCBBUEkucXVlcnkoUHJpc21pYy5QcmVkaWNhdGVzLmF0KCdkb2N1bWVudC50eXBlJywgJ3BhZ2VfbHVuZXR0ZXMnKSk7XG5cbiAgICAgICAgY29uc3QgTWV0YVRpdGxlID0gYXdhaXQgcmVzcG9uc2UucmVzdWx0c1swXS5kYXRhLnRpdGxlICYmIHJlc3BvbnNlLnJlc3VsdHNbMF0uZGF0YS50aXRsZVswXS50ZXh0O1xuICAgICAgICBjb25zdCBNZXRhRGVzY3JpcHRpb24gPSBhd2FpdCByZXNwb25zZS5yZXN1bHRzWzBdLmRhdGEubWV0YV9kZXNjcmlwdGlvbiAmJiByZXNwb25zZS5yZXN1bHRzWzBdLmRhdGEubWV0YV9kZXNjcmlwdGlvblswXS50ZXh0O1xuICAgICAgICBjb25zdCBTb2NpYWxDYXJkRGF0YSA9IGF3YWl0IHJlc3BvbnNlLnJlc3VsdHNbMF0uZGF0YS5ib2R5MSAmJiByZXNwb25zZS5yZXN1bHRzWzBdLmRhdGEuYm9keTFbMF0ucHJpbWFyeTtcblxuICAgICAgICBjb25zdCBTZWN0aW9uMURhdGEgPSBhd2FpdCByZXNwb25zZS5yZXN1bHRzWzBdLmRhdGEuYm9keVswXS5pdGVtcztcbiAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgIE1ldGFUaXRsZSxcbiAgICAgICAgICAgIE1ldGFEZXNjcmlwdGlvbixcbiAgICAgICAgICAgIFNvY2lhbENhcmREYXRhLFxuICAgICAgICAgICAgdHlwZSxcblxuICAgICAgICAgICAgU2VjdGlvbjFEYXRhLFxuICAgICAgICAgICAgaW5pdGlhbFByb2R1Y3RzXG4gICAgICAgIH1cbiAgICB9XG5cbiAgICByZXNldEl0ZW1zKCkge1xuICAgICAgICB0aGlzLnByb3BzLmRpc3BhdGNoKGZldGNoUHJvZHVjdHModGhpcy5wcm9wcy50eXBlKSlcbiAgICAgICAgICAgIC50aGVuKCgpID0+IHtcbiAgICAgICAgICAgICAgICB0aGlzLmhhbmRsZUZsaXRlcigpXG4gICAgICAgICAgICB9KVxuICAgIH1cblxuICAgIGZpbHRlckNsYXNzKGlzQ2hlY2tlZCkge1xuICAgICAgICBpZiAoaXNDaGVja2VkKSB7XG4gICAgICAgICAgICByZXR1cm4gXCJmaWx0ZXItc2VsZWN0ZWRcIjtcbiAgICAgICAgfVxuXG4gICAgICAgIHJldHVybiBcIlwiO1xuICAgIH1cbiAgICBvcGVuVHlwZShlKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgY29uc3Qgb3BlbkZpbHRlciA9IGUudGFyZ2V0LmlkO1xuICAgICAgICBpZiAodGhpcy5zdGF0ZS5vcGVuRmlsdGVyICE9PSBvcGVuRmlsdGVyKSB7XG4gICAgICAgICAgICB0aGlzLnNldFN0YXRlKHsgb3BlbkZpbHRlciB9KTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRoaXMuc2V0U3RhdGUoeyBvcGVuRmlsdGVyOiBcIlwiIH0pO1xuICAgICAgICB9XG4gICAgfVxuXG5cbiAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG4gICAgaGFuZGxlRmxpdGVyKCkge1xuICAgICAgICBsZXQgeyBDbGFzc2lxdWUsIEdsYW1vdXIsIEx1ZGlxdWUsIE1pbmltYWxpc3RlLCBNb2RlLCBSZXRybywgU3BvcnQgfSA9IHRoaXMucHJvcHM7XG4gICAgICAgIGxldCB7IE9wdGlxdWUsIFNvbGFpcmUgfSA9IHRoaXMucHJvcHM7XG4gICAgICAgIGxldCB7IEFjZXRhdGUsIEJvaXMsIENvbWJpbmUsIE1ldGFsLCBUaXRhbmUgfSA9IHRoaXMucHJvcHM7XG4gICAgICAgIGxldCB7IEJsZXUsIFZlcnQsIEphdW5lLCBOb2lyLCBPcmFuZ2UsIEFyZ2VudGVlLCBFY2FpbGxlRm9uY2VlLCBDcmVtZSwgVHJhbnNwYXJlbnQsIE1hcnJvbiwgUm9zZSwgUm91Z2UsIERvcmVlLCBFY2FpbGxlQ2xhaXJlIH0gPSB0aGlzLnByb3BzO1xuICAgICAgICBsZXQgeyBDaHJvbWUsIEN1aXZyZSwgR3VuLCBNYXRlLCBNaWVsLCBOdWRlIH0gPSB0aGlzLnByb3BzO1xuICAgICAgICBsZXQgeyBDYXJyZWUsIEhleGFnb25hbGUsIE92YWxlLCBQYW50b3MsIFBhcGlsbG9uLCBQaWxvdGUsIFJlY3RhbmdsZSwgUm9uZGUgfSA9IHRoaXMucHJvcHM7XG4gICAgICAgIGxldCB7IEFubmVFdFZhbGVudGluLCBUaGVvLCBNeWtpdGEsIE9saXZlclBlb3BsZXMsIEN1dGxlckdyb3NzLCBDYXJvbGluZUFicmFtIH0gPSB0aGlzLnByb3BzO1xuICAgICAgICBsZXQgeyBYc21hbGwsIFNtYWxsLCBNZWRpdW0sIExhcmdlIH0gPSB0aGlzLnByb3BzO1xuXG5cbiAgICAgICAgbGV0IHsgcHJvZHVjdHMgfSA9IHRoaXMucHJvcHM7XG5cbiAgICAgICAgbGV0IHsgc2VsZWN0ZWRDYXRlZ29yaWVPcHRpb25zLCBzZWxlY3RlZFN0eWxlT3B0aW9ucywgc2VsZWN0ZWRNYXRlcmlhbE9wdGlvbnMsIHNlbGVjdGVkQ291bGV1ck9wdGlvbnMsIHNlbGVjdGVkRm9ybWVPcHRpb25zLCBzZWxlY3RlZE1hcnF1ZU9wdGlvbnMsIHNlbGVjdGVkVGFpbGxlT3B0aW9ucyB9ID0gdGhpcy5wcm9wc1xuXG5cbiAgICAgICAgLy9GaWx0ZXIgdGhlIHByb2R1Y3RzIGlmIGEgY2F0ZWdvcmllIGNhdGVnb3J5IGlzIHNlbGVjdGVkIHdpdGggdGhlIGFycmF5IHJldHJpZXZlZCBhYm92ZVxuICAgICAgICBpZiAoQ2xhc3NpcXVlIHx8IEdsYW1vdXIgfHwgTHVkaXF1ZSB8fCBNaW5pbWFsaXN0ZSB8fCBNb2RlIHx8IFJldHJvIHx8IFNwb3J0KSB7XG4gICAgICAgICAgICBwcm9kdWN0cyA9IHByb2R1Y3RzLmZpbHRlcihvbmVQcm9kdWN0ID0+IHtcbiAgICAgICAgICAgICAgICByZXR1cm4gc2VsZWN0ZWRTdHlsZU9wdGlvbnMuc29tZShvbmVDYXQgPT4gb25lUHJvZHVjdC5TdHlsZS5pbmNsdWRlcyhvbmVDYXQpKVxuICAgICAgICAgICAgfSlcbiAgICAgICAgfVxuICAgICAgICAvL0ZpbHRlciB0aGUgcHJvZHVjdHMgaWYgYSBjYXRlZ29yaWUgY2F0ZWdvcnkgaXMgc2VsZWN0ZWQgd2l0aCB0aGUgYXJyYXkgcmV0cmlldmVkIGFib3ZlXG4gICAgICAgIGlmIChPcHRpcXVlIHx8IFNvbGFpcmUpIHtcbiAgICAgICAgICAgIHByb2R1Y3RzID0gcHJvZHVjdHMuZmlsdGVyKG9uZVByb2R1Y3QgPT4ge1xuICAgICAgICAgICAgICAgIHJldHVybiBzZWxlY3RlZENhdGVnb3JpZU9wdGlvbnMuc29tZShvbmVDYXQgPT4gb25lUHJvZHVjdC5DYXRlZ29yaWUuaW5jbHVkZXMob25lQ2F0KSlcbiAgICAgICAgICAgIH0pXG4gICAgICAgIH1cblxuICAgICAgICBpZiAoQWNldGF0ZSB8fCBCb2lzIHx8IENvbWJpbmUgfHwgTWV0YWwgfHwgVGl0YW5lKSB7XG4gICAgICAgICAgICBwcm9kdWN0cyA9IHByb2R1Y3RzLmZpbHRlcihvbmVQcm9kdWN0ID0+IHtcbiAgICAgICAgICAgICAgICByZXR1cm4gc2VsZWN0ZWRNYXRlcmlhbE9wdGlvbnMuc29tZShvbmVDYXQgPT4gb25lUHJvZHVjdC5NYXRlcmlhdS5pbmNsdWRlcyhvbmVDYXQpKVxuICAgICAgICAgICAgfSlcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChDaHJvbWUgfHwgQ3VpdnJlIHx8IEd1biB8fCBNYXRlIHx8IE1pZWwgfHwgTnVkZSB8fCBCbGV1IHx8IFZlcnQgfHwgSmF1bmUgfHwgTm9pciB8fCBPcmFuZ2UgfHwgQXJnZW50ZWUgfHwgRWNhaWxsZUZvbmNlZSB8fCBDcmVtZSB8fCBUcmFuc3BhcmVudCB8fCBNYXJyb24gfHwgUm9zZSB8fCBSb3VnZSB8fCBEb3JlZSB8fCBFY2FpbGxlQ2xhaXJlKSB7XG4gICAgICAgICAgICBwcm9kdWN0cyA9IHByb2R1Y3RzLmZpbHRlcihvbmVQcm9kdWN0ID0+IHtcbiAgICAgICAgICAgICAgICByZXR1cm4gc2VsZWN0ZWRDb3VsZXVyT3B0aW9ucy5zb21lKG9uZUNhdCA9PiBvbmVQcm9kdWN0LkNvdWxldXIuaW5jbHVkZXMob25lQ2F0KSlcbiAgICAgICAgICAgIH0pXG4gICAgICAgIH1cblxuICAgICAgICBpZiAoQ2FycmVlIHx8IEhleGFnb25hbGUgfHwgT3ZhbGUgfHwgUGFudG9zIHx8IFBhcGlsbG9uIHx8IFBpbG90ZSB8fCBSZWN0YW5nbGUgfHwgUm9uZGUpIHtcbiAgICAgICAgICAgIHByb2R1Y3RzID0gcHJvZHVjdHMuZmlsdGVyKG9uZVByb2R1Y3QgPT4ge1xuICAgICAgICAgICAgICAgIHJldHVybiBzZWxlY3RlZEZvcm1lT3B0aW9ucy5zb21lKG9uZUNhdCA9PiBvbmVQcm9kdWN0LkZvcm1lLmluY2x1ZGVzKG9uZUNhdCkpXG4gICAgICAgICAgICB9KVxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKEFubmVFdFZhbGVudGluIHx8IFRoZW8gfHwgTXlraXRhIHx8IE9saXZlclBlb3BsZXMgfHwgQ3V0bGVyR3Jvc3MgfHwgQ2Fyb2xpbmVBYnJhbSkge1xuICAgICAgICAgICAgcHJvZHVjdHMgPSBwcm9kdWN0cy5maWx0ZXIob25lUHJvZHVjdCA9PiB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIHNlbGVjdGVkTWFycXVlT3B0aW9ucy5zb21lKG9uZUNhdCA9PiBvbmVQcm9kdWN0Lk1hcnF1ZS5pbmNsdWRlcyhvbmVDYXQpKVxuICAgICAgICAgICAgfSlcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChYc21hbGwgfHwgU21hbGwgfHwgTWVkaXVtIHx8IExhcmdlKSB7XG4gICAgICAgICAgICBwcm9kdWN0cyA9IHByb2R1Y3RzLmZpbHRlcihvbmVQcm9kdWN0ID0+IHtcbiAgICAgICAgICAgICAgICByZXR1cm4gc2VsZWN0ZWRUYWlsbGVPcHRpb25zLnNvbWUob25lQ2F0ID0+IG9uZVByb2R1Y3QuTWFycXVlLmluY2x1ZGVzKG9uZUNhdCkpXG4gICAgICAgICAgICB9KVxuICAgICAgICB9XG5cblxuXG4gICAgICAgIHRoaXMucHJvcHMuZGlzcGF0Y2goZmlsdGVyZWRQcm9kdWN0QXJyYXkocHJvZHVjdHMpKVxuICAgICAgICB0aGlzLnNldFN0YXRlKHsgcHJvZHVjdHMgfSlcbiAgICB9XG5cblxuXG4gICAgaGFuZGxlRXZlbnQoZXZlbnQpIHtcbiAgICAgICAgY29uc3QgeyBuYW1lLCBjaGVja2VkLCB2YWx1ZSwgZGF0YXNldCB9ID0gZXZlbnQudGFyZ2V0O1xuXG4gICAgICAgIHRoaXMucHJvcHMuZGlzcGF0Y2goZmlsdGVydGFnKG5hbWUsIGNoZWNrZWQpKVxuXG4gICAgICAgIHZhciBwID0gbmV3IFByb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgICAgICAgICAgc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICAgICAgICAgICAgcmVzb2x2ZSgpO1xuICAgICAgICAgICAgfSwgMTAwKTtcbiAgICAgICAgfSk7XG5cbiAgICAgICAgcC50aGVuKCgpID0+IHtcbiAgICAgICAgICAgIGxldCB7IHNlbGVjdGVkQ2F0ZWdvcmllT3B0aW9ucywgc2VsZWN0ZWRTdHlsZU9wdGlvbnMsIHNlbGVjdGVkTWF0ZXJpYWxPcHRpb25zLCBzZWxlY3RlZENvdWxldXJPcHRpb25zLCBzZWxlY3RlZEZvcm1lT3B0aW9ucywgc2VsZWN0ZWRUYWlsbGVPcHRpb25zLCBzZWxlY3RlZE1hcnF1ZU9wdGlvbnMgfSA9IHRoaXMucHJvcHM7XG5cbiAgICAgICAgICAgIGlmIChkYXRhc2V0LmZpbHRlciA9PT0gXCJTdHlsZVwiICYmIGNoZWNrZWQpIHtcbiAgICAgICAgICAgICAgICBzZWxlY3RlZFN0eWxlT3B0aW9ucy5wdXNoKHZhbHVlKTtcbiAgICAgICAgICAgICAgICB0aGlzLnByb3BzLmRpc3BhdGNoKGZpbHRlclByb2R1Y3QoXCJTdHlsZVwiLCBzZWxlY3RlZFN0eWxlT3B0aW9ucykpXG5cbiAgICAgICAgICAgIH0gZWxzZSBpZiAoZGF0YXNldC5maWx0ZXIgPT09IFwiU3R5bGVcIiAmJiAhY2hlY2tlZCkge1xuICAgICAgICAgICAgICAgIHNlbGVjdGVkU3R5bGVPcHRpb25zID0gc2VsZWN0ZWRTdHlsZU9wdGlvbnMuZmlsdGVyKG9uZVZhbHVlID0+IG9uZVZhbHVlICE9PSB2YWx1ZSk7XG4gICAgICAgICAgICAgICAgdGhpcy5wcm9wcy5kaXNwYXRjaChmaWx0ZXJQcm9kdWN0KFwiU3R5bGVcIiwgc2VsZWN0ZWRTdHlsZU9wdGlvbnMpKVxuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAvL0NhdGVnb3JpZXMgYXJyYXkgcmV0cmlldmFsIGZvciB0eXBlIGNhdGVnb3JpZSBvZiB0aGUgc2VsZWN0ZWQgcHJvZHVjdFxuICAgICAgICAgICAgaWYgKGRhdGFzZXQuZmlsdGVyID09PSBcIkNhdGVnb3JpZVwiICYmIGNoZWNrZWQpIHtcbiAgICAgICAgICAgICAgICBzZWxlY3RlZENhdGVnb3JpZU9wdGlvbnMucHVzaCh2YWx1ZSk7XG4gICAgICAgICAgICAgICAgdGhpcy5wcm9wcy5kaXNwYXRjaChmaWx0ZXJQcm9kdWN0KFwiQ2F0ZWdvcmllXCIsIHNlbGVjdGVkQ2F0ZWdvcmllT3B0aW9ucykpXG5cbiAgICAgICAgICAgIH0gZWxzZSBpZiAoZGF0YXNldC5maWx0ZXIgPT09IFwiQ2F0ZWdvcmllXCIgJiYgIWNoZWNrZWQpIHtcbiAgICAgICAgICAgICAgICBzZWxlY3RlZENhdGVnb3JpZU9wdGlvbnMgPSBzZWxlY3RlZENhdGVnb3JpZU9wdGlvbnMuZmlsdGVyKG9uZVZhbHVlID0+IHtcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIG9uZVZhbHVlICE9PSB2YWx1ZTtcbiAgICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgICAgIHRoaXMucHJvcHMuZGlzcGF0Y2goZmlsdGVyUHJvZHVjdChcIkNhdGVnb3JpZVwiLCBzZWxlY3RlZENhdGVnb3JpZU9wdGlvbnMpKVxuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAvL01hdGVyaWFsIGFycmF5IHJldHJpZXZhbCBmb3IgdHlwZSBjYXRlZ29yaWUgb2YgdGhlIHNlbGVjdGVkIHByb2R1Y3RcbiAgICAgICAgICAgIGlmIChkYXRhc2V0LmZpbHRlciA9PT0gXCJNYXRlcmlhdVwiICYmIGNoZWNrZWQpIHtcbiAgICAgICAgICAgICAgICBzZWxlY3RlZE1hdGVyaWFsT3B0aW9ucy5wdXNoKHZhbHVlKTtcbiAgICAgICAgICAgICAgICB0aGlzLnByb3BzLmRpc3BhdGNoKGZpbHRlclByb2R1Y3QoXCJNYXRlcmlhdVwiLCBzZWxlY3RlZE1hdGVyaWFsT3B0aW9ucykpXG5cbiAgICAgICAgICAgIH0gZWxzZSBpZiAoZGF0YXNldC5maWx0ZXIgPT09IFwiTWF0ZXJpYXVcIiAmJiAhY2hlY2tlZCkge1xuICAgICAgICAgICAgICAgIHNlbGVjdGVkTWF0ZXJpYWxPcHRpb25zID0gc2VsZWN0ZWRNYXRlcmlhbE9wdGlvbnMuZmlsdGVyKG9uZVZhbHVlID0+IHtcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIG9uZVZhbHVlICE9PSB2YWx1ZTtcbiAgICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgICAgIHRoaXMucHJvcHMuZGlzcGF0Y2goZmlsdGVyUHJvZHVjdChcIk1hdGVyaWF1XCIsIHNlbGVjdGVkTWF0ZXJpYWxPcHRpb25zKSlcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgLy9Db3VsZXVyIGFycmF5IHJldHJpZXZhbCBmb3IgdHlwZSBjYXRlZ29yaWUgb2YgdGhlIHNlbGVjdGVkIHByb2R1Y3RcbiAgICAgICAgICAgIGlmIChkYXRhc2V0LmZpbHRlciA9PT0gXCJDb3VsZXVyXCIgJiYgY2hlY2tlZCkge1xuICAgICAgICAgICAgICAgIHNlbGVjdGVkQ291bGV1ck9wdGlvbnMucHVzaCh2YWx1ZSk7XG4gICAgICAgICAgICAgICAgdGhpcy5wcm9wcy5kaXNwYXRjaChmaWx0ZXJQcm9kdWN0KFwiQ291bGV1clwiLCBzZWxlY3RlZENvdWxldXJPcHRpb25zKSlcblxuICAgICAgICAgICAgfSBlbHNlIGlmIChkYXRhc2V0LmZpbHRlciA9PT0gXCJDb3VsZXVyXCIgJiYgIWNoZWNrZWQpIHtcbiAgICAgICAgICAgICAgICBzZWxlY3RlZENvdWxldXJPcHRpb25zID0gc2VsZWN0ZWRDb3VsZXVyT3B0aW9ucy5maWx0ZXIob25lVmFsdWUgPT4ge1xuICAgICAgICAgICAgICAgICAgICByZXR1cm4gb25lVmFsdWUgIT09IHZhbHVlO1xuICAgICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAgICAgdGhpcy5wcm9wcy5kaXNwYXRjaChmaWx0ZXJQcm9kdWN0KFwiQ291bGV1clwiLCBzZWxlY3RlZENvdWxldXJPcHRpb25zKSlcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgLy9Gb3JtZSBhcnJheSByZXRyaWV2YWwgZm9yIHR5cGUgY2F0ZWdvcmllIG9mIHRoZSBzZWxlY3RlZCBwcm9kdWN0XG4gICAgICAgICAgICBpZiAoZGF0YXNldC5maWx0ZXIgPT09IFwiRm9ybWVcIiAmJiBjaGVja2VkKSB7XG4gICAgICAgICAgICAgICAgc2VsZWN0ZWRGb3JtZU9wdGlvbnMucHVzaCh2YWx1ZSk7XG4gICAgICAgICAgICAgICAgdGhpcy5wcm9wcy5kaXNwYXRjaChmaWx0ZXJQcm9kdWN0KFwiRm9ybWVcIiwgc2VsZWN0ZWRGb3JtZU9wdGlvbnMpKVxuXG4gICAgICAgICAgICB9IGVsc2UgaWYgKGRhdGFzZXQuZmlsdGVyID09PSBcIkZvcm1lXCIgJiYgIWNoZWNrZWQpIHtcbiAgICAgICAgICAgICAgICBzZWxlY3RlZEZvcm1lT3B0aW9ucyA9IHNlbGVjdGVkRm9ybWVPcHRpb25zLmZpbHRlcihvbmVWYWx1ZSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIHJldHVybiBvbmVWYWx1ZSAhPT0gdmFsdWU7XG4gICAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgICAgICB0aGlzLnByb3BzLmRpc3BhdGNoKGZpbHRlclByb2R1Y3QoXCJGb3JtZVwiLCBzZWxlY3RlZEZvcm1lT3B0aW9ucykpXG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIC8vVGFpbGxlIGFycmF5IHJldHJpZXZhbCBmb3IgdHlwZSBjYXRlZ29yaWUgb2YgdGhlIHNlbGVjdGVkIHByb2R1Y3RcbiAgICAgICAgICAgIGlmIChkYXRhc2V0LmZpbHRlciA9PT0gXCJUYWlsbGVcIiAmJiBjaGVja2VkKSB7XG4gICAgICAgICAgICAgICAgc2VsZWN0ZWRUYWlsbGVPcHRpb25zLnB1c2godmFsdWUpO1xuICAgICAgICAgICAgICAgIHRoaXMucHJvcHMuZGlzcGF0Y2goZmlsdGVyUHJvZHVjdChcIlRhaWxsZVwiLCBzZWxlY3RlZFRhaWxsZU9wdGlvbnMpKVxuXG4gICAgICAgICAgICB9IGVsc2UgaWYgKGRhdGFzZXQuZmlsdGVyID09PSBcIlRhaWxsZVwiICYmICFjaGVja2VkKSB7XG4gICAgICAgICAgICAgICAgc2VsZWN0ZWRUYWlsbGVPcHRpb25zID0gc2VsZWN0ZWRUYWlsbGVPcHRpb25zLmZpbHRlcihvbmVWYWx1ZSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIHJldHVybiBvbmVWYWx1ZSAhPT0gdmFsdWU7XG4gICAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgICAgICB0aGlzLnByb3BzLmRpc3BhdGNoKGZpbHRlclByb2R1Y3QoXCJUYWlsbGVcIiwgc2VsZWN0ZWRUYWlsbGVPcHRpb25zKSlcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgLy9NYXJxdWUgYXJyYXkgcmV0cmlldmFsIGZvciB0eXBlIGNhdGVnb3JpZSBvZiB0aGUgc2VsZWN0ZWQgcHJvZHVjdFxuICAgICAgICAgICAgaWYgKGRhdGFzZXQuZmlsdGVyID09PSBcIk1hcnF1ZVwiICYmIGNoZWNrZWQpIHtcbiAgICAgICAgICAgICAgICBzZWxlY3RlZE1hcnF1ZU9wdGlvbnMucHVzaCh2YWx1ZSk7XG4gICAgICAgICAgICAgICAgdGhpcy5wcm9wcy5kaXNwYXRjaChmaWx0ZXJQcm9kdWN0KFwiTWFycXVlXCIsIHNlbGVjdGVkTWFycXVlT3B0aW9ucykpXG5cbiAgICAgICAgICAgIH0gZWxzZSBpZiAoZGF0YXNldC5maWx0ZXIgPT09IFwiTWFycXVlXCIgJiYgIWNoZWNrZWQpIHtcbiAgICAgICAgICAgICAgICBzZWxlY3RlZE1hcnF1ZU9wdGlvbnMgPSBzZWxlY3RlZE1hcnF1ZU9wdGlvbnMuZmlsdGVyKG9uZVZhbHVlID0+IHtcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIG9uZVZhbHVlICE9PSB2YWx1ZTtcbiAgICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgICAgIHRoaXMucHJvcHMuZGlzcGF0Y2goZmlsdGVyUHJvZHVjdChcIk1hcnF1ZVwiLCBzZWxlY3RlZE1hcnF1ZU9wdGlvbnMpKVxuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICB0aGlzLmhhbmRsZUZsaXRlcigpXG4gICAgICAgIH0pXG5cbiAgICB9XG5cblxuXG5cbiAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgICAvLy0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5cblxuICAgIHJlbmRlcigpIHtcblxuXG4gICAgICAgIGNvbnN0IHsgTWV0YVRpdGxlLCBNZXRhRGVzY3JpcHRpb24sIFNvY2lhbENhcmREYXRhIH0gPSB0aGlzLnByb3BzO1xuXG4gICAgICAgIGNvbnN0IHsgU2VjdGlvbjFEYXRhIH0gPSB0aGlzLnByb3BzO1xuXG4gICAgICAgIGNvbnN0IHsgQ2xhc3NpcXVlLCBHbGFtb3VyLCBMdWRpcXVlLCBNaW5pbWFsaXN0ZSwgTW9kZSwgUmV0cm8sIFNwb3J0IH0gPSB0aGlzLnByb3BzO1xuICAgICAgICBjb25zdCB7IE9wdGlxdWUsIFNvbGFpcmUgfSA9IHRoaXMucHJvcHM7XG4gICAgICAgIGNvbnN0IHsgQWNldGF0ZSwgQm9pcywgQ29tYmluZSwgTWV0YWwsIFRpdGFuZSB9ID0gdGhpcy5wcm9wcztcbiAgICAgICAgY29uc3QgeyBCbGV1LCBWZXJ0LCBKYXVuZSwgTm9pciwgT3JhbmdlLCBBcmdlbnRlZSwgRWNhaWxsZUZvbmNlZSwgQ3JlbWUsIFRyYW5zcGFyZW50LCBNYXJyb24sIFJvc2UsIFJvdWdlLCBEb3JlZSwgRWNhaWxsZUNsYWlyZSB9ID0gdGhpcy5wcm9wcztcbiAgICAgICAgY29uc3QgeyBDaHJvbWUsIEN1aXZyZSwgR3VuLCBNYXRlLCBNaWVsLCBOdWRlIH0gPSB0aGlzLnByb3BzO1xuICAgICAgICBjb25zdCB7IENhcnJlZSwgSGV4YWdvbmFsZSwgT3ZhbGUsIFBhbnRvcywgUGFwaWxsb24sIFBpbG90ZSwgUmVjdGFuZ2xlLCBSb25kZSB9ID0gdGhpcy5wcm9wcztcbiAgICAgICAgY29uc3QgeyBBbm5lRXRWYWxlbnRpbiwgVGhlbywgTXlraXRhLCBPbGl2ZXJQZW9wbGVzLCBDdXRsZXJHcm9zcywgQ2Fyb2xpbmVBYnJhbSB9ID0gdGhpcy5wcm9wcztcbiAgICAgICAgY29uc3QgeyBYc21hbGwsIFNtYWxsLCBNZWRpdW0sIExhcmdlIH0gPSB0aGlzLnByb3BzO1xuXG5cbiAgICAgICAgY29uc3QgeyBwcm9kdWN0cyB9ID0gdGhpcy5zdGF0ZTtcblxuICAgICAgICBjb25zdCBwcm9kdWN0TGlzdCA9IHByb2R1Y3RzLm1hcCgob25lUHJvZHVjdCkgPT4ge1xuICAgICAgICAgICAgcmV0dXJuIChcbiAgICAgICAgICAgICAgICA8bGkgcmVmPXt0aGlzLnNldFJlZn0gaWQ9e29uZVByb2R1Y3QuX2lkfT5cbiAgICAgICAgICAgICAgICAgICAgPExpbmsgcHJlZmV0Y2ggaHJlZj17YC9sdW5ldHRlcy1kZXRhaWxzP3Byb2R1Y3RfaWQ9JHtvbmVQcm9kdWN0Ll9pZH1gfSBrZXk9e29uZVByb2R1Y3QuX2lkfSA+XG4gICAgICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cInByb2R1Y3QtbGlzdC1pdGVtXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZD17b25lUHJvZHVjdC5faWR9XG4gICAgICAgICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJwcm9kdWN0LWxpc3QtaXRlbS1pbWFnZVwiPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8aW1nIHNyYz17b25lUHJvZHVjdC5QaG90byA/IG9uZVByb2R1Y3QuUGhvdG9bMF0udXJsIDogXCJcIn0gYWx0PXtvbmVQcm9kdWN0LlJlZmVyZW5jZX0gLz5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxwIGNsYXNzTmFtZT1cInJlZi1tYXJxdWVcIj57b25lUHJvZHVjdC5SZWZlcmVuY2V9IHtvbmVQcm9kdWN0Lk1hcnF1ZX0gPC9wPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHsvKiA8aDM+e29uZVByb2R1Y3QuTWFycXVlfTwvaDM+ICovfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxwIGNsYXNzTmFtZT1cImNvdWxldXItdGFnXCIgPkNvdWxldXJzIGRpc3BvbmlibGVzIGVuIG1hZ2FzaW4gOjwvcD5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImNvdWxldXItY29udGFpbmVyXCI+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHtvbmVQcm9kdWN0LkF1dHJlQ291bGV1ci5tYXAob25lQ29sb3IgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIChcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8aW1nIHNyYz17YC4vc3RhdGljL2ltYWdlcy9Bc3NldHNGaWx0cmUvQ291bGV1ci8ke29uZUNvbG9yfS5zdmdgfSBhbHQ9e29uZUNvbG9yfSAvPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgKVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9KX1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgICAgICAgICAgIDwvTGluaz5cbiAgICAgICAgICAgICAgICA8L2xpPlxuICAgICAgICAgICAgKVxuXG4gICAgICAgIH0pO1xuXG5cblxuICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuXG4gICAgICAgIGNvbnN0IENhdGVnb3JpZSA9IFtcbiAgICAgICAgICAgIHsgbmFtZTogT3B0aXF1ZSwgbGFiZWw6IFwiT3B0aXF1ZVwiLCBzaG93bmxhYmVsOiBcIkx1bmV0dGVzIGRlIHZ1ZVwiIH0sXG4gICAgICAgICAgICB7IG5hbWU6IFNvbGFpcmUsIGxhYmVsOiBcIlNvbGFpcmVcIiwgc2hvd25sYWJlbDogXCJMdW5ldHRlcyBkZSBzb2xlaWxcIiB9LFxuICAgICAgICBdO1xuICAgICAgICBjb25zdCBDYXRlZ29yaWVJdGVtcyA9IENhdGVnb3JpZS5tYXAoKG9uZUl0ZW0pID0+IHtcbiAgICAgICAgICAgIHJldHVybiAoXG4gICAgICAgICAgICAgICAgPGxhYmVsIGtleT17b25lSXRlbS5sYWJlbH0gY2xhc3NOYW1lPXtgZHJvcGRvd24taXRlbSAke3RoaXMuZmlsdGVyQ2xhc3Mob25lSXRlbS5uYW1lKX1gfT5cbiAgICAgICAgICAgICAgICAgICAgPGltZyBjbGFzc05hbWU9XCJkcm9wLWRvd24taXRlbS1pbWdcIlxuICAgICAgICAgICAgICAgICAgICAgICAgc3JjPXtgLi9zdGF0aWMvaW1hZ2VzL0Fzc2V0c0ZpbHRyZS9DYXRlZ29yaWUvJHtvbmVJdGVtLmxhYmVsfS5zdmdgfVxuICAgICAgICAgICAgICAgICAgICAgICAgYWx0PXtvbmVJdGVtLnNob3dubGFiZWx9IC8+XG4gICAgICAgICAgICAgICAgICAgIDxpbnB1dFxuICAgICAgICAgICAgICAgICAgICAgICAgY2xhc3NOYW1lPVwiZmlsdGVyLWlucHV0XCJcbiAgICAgICAgICAgICAgICAgICAgICAgIHR5cGU9XCJjaGVja2JveFwiXG4gICAgICAgICAgICAgICAgICAgICAgICB2YWx1ZT17b25lSXRlbS5sYWJlbH1cbiAgICAgICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXtldmVudCA9PiB0aGlzLmhhbmRsZUV2ZW50KGV2ZW50KX1cbiAgICAgICAgICAgICAgICAgICAgICAgIGNoZWNrZWQ9e29uZUl0ZW0ubmFtZX1cbiAgICAgICAgICAgICAgICAgICAgICAgIG5hbWU9e29uZUl0ZW0ubGFiZWx9XG4gICAgICAgICAgICAgICAgICAgICAgICBkYXRhLWZpbHRlcj1cIkNhdGVnb3JpZVwiIC8+XG4gICAgICAgICAgICAgICAgICAgIDxwPntvbmVJdGVtLnNob3dubGFiZWx9PC9wPlxuICAgICAgICAgICAgICAgIDwvbGFiZWw+XG4gICAgICAgICAgICApXG4gICAgICAgIH0pO1xuICAgICAgICBjb25zdCBDYXRlZ29yaWVJdGVtc0JvdHRvbSA9IENhdGVnb3JpZS5tYXAoKG9uZUl0ZW0pID0+IHtcbiAgICAgICAgICAgIHJldHVybiAoXG4gICAgICAgICAgICAgICAgPGxhYmVsIGtleT17b25lSXRlbS5sYWJlbH0gc3R5bGU9e3sgZGlzcGxheTogb25lSXRlbS5uYW1lID8gXCJmbGV4XCIgOiBcIm5vbmVcIiB9fVxuICAgICAgICAgICAgICAgICAgICBjbGFzc05hbWU9e2Bkcm9wZG93bi1pdGVtLWJvdHRvbSAke3RoaXMuZmlsdGVyQ2xhc3Mob25lSXRlbS5uYW1lKX1gfT5cbiAgICAgICAgICAgICAgICAgICAgPGltZyBjbGFzc05hbWU9XCJkcm9wLWRvd24taXRlbS1pbWdcIlxuICAgICAgICAgICAgICAgICAgICAgICAgc3JjPXtgLi9zdGF0aWMvaW1hZ2VzL0Fzc2V0c0ZpbHRyZS9DYXRlZ29yaWUvJHtvbmVJdGVtLmxhYmVsfS5zdmdgfVxuICAgICAgICAgICAgICAgICAgICAgICAgYWx0PXtvbmVJdGVtLnNob3dubGFiZWx9IC8+XG4gICAgICAgICAgICAgICAgICAgIDxpbnB1dFxuICAgICAgICAgICAgICAgICAgICAgICAgY2xhc3NOYW1lPVwiZmlsdGVyLWlucHV0XCJcbiAgICAgICAgICAgICAgICAgICAgICAgIHR5cGU9XCJjaGVja2JveFwiXG4gICAgICAgICAgICAgICAgICAgICAgICB2YWx1ZT17b25lSXRlbS5sYWJlbH1cbiAgICAgICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXtldmVudCA9PiB0aGlzLmhhbmRsZUV2ZW50KGV2ZW50KX1cbiAgICAgICAgICAgICAgICAgICAgICAgIGNoZWNrZWQ9e29uZUl0ZW0ubmFtZX1cbiAgICAgICAgICAgICAgICAgICAgICAgIG5hbWU9e29uZUl0ZW0ubGFiZWx9XG4gICAgICAgICAgICAgICAgICAgICAgICBkYXRhLWZpbHRlcj1cIkNhdGVnb3JpZVwiIC8+XG4gICAgICAgICAgICAgICAgICAgIDxwPntvbmVJdGVtLnNob3dubGFiZWx9PC9wPlxuICAgICAgICAgICAgICAgICAgICA8aW1nIGNsYXNzTmFtZT1cImZpbHRlci1jbG9zZS1sb2dvXCIgc3JjPVwiLi9zdGF0aWMvaW1hZ2VzL2Nsb3NlLWxvZ28uc3ZnXCIgYWx0PVwiY2xvc2VcIiAvPlxuICAgICAgICAgICAgICAgIDwvbGFiZWw+XG4gICAgICAgICAgICApXG4gICAgICAgIH0pO1xuXG4gICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG4gICAgICAgIGNvbnN0IFN0eWxlcyA9IFtcbiAgICAgICAgICAgIHsgbmFtZTogQ2xhc3NpcXVlLCBsYWJlbDogXCJDbGFzc2lxdWVcIiwgc2hvd25sYWJlbDogXCJDbGFzc2lxdWVcIiB9LFxuICAgICAgICAgICAgeyBuYW1lOiBHbGFtb3VyLCBsYWJlbDogXCJHbGFtb3VyXCIsIHNob3dubGFiZWw6IFwiR2xhbW91clwiIH0sXG4gICAgICAgICAgICB7IG5hbWU6IEx1ZGlxdWUsIGxhYmVsOiBcIkx1ZGlxdWVcIiwgc2hvd25sYWJlbDogXCJMdWRpcXVlXCIgfSxcbiAgICAgICAgICAgIHsgbmFtZTogTWluaW1hbGlzdGUsIGxhYmVsOiBcIk1pbmltYWxpc3RlXCIsIHNob3dubGFiZWw6IFwiTWluaW1hbGlzdGVcIiB9LFxuICAgICAgICAgICAgeyBuYW1lOiBNb2RlLCBsYWJlbDogXCJNb2RlXCIsIHNob3dubGFiZWw6IFwiTW9kZVwiIH0sXG4gICAgICAgICAgICB7IG5hbWU6IFJldHJvLCBsYWJlbDogXCJSZXRyb1wiLCBzaG93bmxhYmVsOiBcIlJldHJvXCIgfSxcbiAgICAgICAgICAgIHsgbmFtZTogU3BvcnQsIGxhYmVsOiBcIlNwb3J0XCIsIHNob3dubGFiZWw6IFwiU3BvcnRcIiB9LFxuICAgICAgICBdO1xuICAgICAgICBjb25zdCBTdHlsZXNJdGVtcyA9IFN0eWxlcy5tYXAoKG9uZUl0ZW0pID0+IHtcbiAgICAgICAgICAgIHJldHVybiAoXG4gICAgICAgICAgICAgICAgPGxhYmVsIGtleT17b25lSXRlbS5sYWJlbH0gY2xhc3NOYW1lPXtgZHJvcGRvd24taXRlbSAke3RoaXMuZmlsdGVyQ2xhc3Mob25lSXRlbS5uYW1lKX1gfT5cbiAgICAgICAgICAgICAgICAgICAgPGltZyBjbGFzc05hbWU9XCJkcm9wLWRvd24taXRlbS1pbWdcIlxuICAgICAgICAgICAgICAgICAgICAgICAgc3JjPXtgLi9zdGF0aWMvaW1hZ2VzL0Fzc2V0c0ZpbHRyZS9TdHlsZS8ke29uZUl0ZW0ubGFiZWx9LnN2Z2B9XG4gICAgICAgICAgICAgICAgICAgICAgICBhbHQ9e29uZUl0ZW0uc2hvd25sYWJlbH0gLz5cbiAgICAgICAgICAgICAgICAgICAgPGlucHV0XG4gICAgICAgICAgICAgICAgICAgICAgICBjbGFzc05hbWU9XCJmaWx0ZXItaW5wdXRcIlxuICAgICAgICAgICAgICAgICAgICAgICAgdHlwZT1cImNoZWNrYm94XCJcbiAgICAgICAgICAgICAgICAgICAgICAgIHZhbHVlPXtvbmVJdGVtLnNob3dubGFiZWx9XG4gICAgICAgICAgICAgICAgICAgICAgICBvbkNoYW5nZT17ZXZlbnQgPT4gdGhpcy5oYW5kbGVFdmVudChldmVudCl9XG4gICAgICAgICAgICAgICAgICAgICAgICBjaGVja2VkPXtvbmVJdGVtLm5hbWV9XG4gICAgICAgICAgICAgICAgICAgICAgICBuYW1lPXtvbmVJdGVtLmxhYmVsfVxuICAgICAgICAgICAgICAgICAgICAgICAgZGF0YS1maWx0ZXI9XCJTdHlsZVwiIC8+XG4gICAgICAgICAgICAgICAgICAgIDxwPntvbmVJdGVtLnNob3dubGFiZWx9PC9wPlxuICAgICAgICAgICAgICAgIDwvbGFiZWw+XG4gICAgICAgICAgICApXG4gICAgICAgIH0pO1xuICAgICAgICBjb25zdCBTdHlsZXNJdGVtc0JvdHRvbSA9IFN0eWxlcy5tYXAoKG9uZUl0ZW0pID0+IHtcbiAgICAgICAgICAgIHJldHVybiAoXG4gICAgICAgICAgICAgICAgPGxhYmVsIGtleT17b25lSXRlbS5sYWJlbH0gc3R5bGU9e3sgZGlzcGxheTogb25lSXRlbS5uYW1lID8gXCJmbGV4XCIgOiBcIm5vbmVcIiB9fVxuICAgICAgICAgICAgICAgICAgICBjbGFzc05hbWU9e2Bkcm9wZG93bi1pdGVtLWJvdHRvbSAke3RoaXMuZmlsdGVyQ2xhc3Mob25lSXRlbS5uYW1lKX1gfT5cbiAgICAgICAgICAgICAgICAgICAgPGltZyBjbGFzc05hbWU9XCJkcm9wLWRvd24taXRlbS1pbWdcIlxuICAgICAgICAgICAgICAgICAgICAgICAgc3JjPXtgLi9zdGF0aWMvaW1hZ2VzL0Fzc2V0c0ZpbHRyZS9TdHlsZS8ke29uZUl0ZW0ubGFiZWx9LnN2Z2B9XG4gICAgICAgICAgICAgICAgICAgICAgICBhbHQ9e29uZUl0ZW0uc2hvd25sYWJlbH0gLz5cbiAgICAgICAgICAgICAgICAgICAgPGlucHV0XG4gICAgICAgICAgICAgICAgICAgICAgICBjbGFzc05hbWU9XCJmaWx0ZXItaW5wdXRcIlxuICAgICAgICAgICAgICAgICAgICAgICAgdHlwZT1cImNoZWNrYm94XCJcbiAgICAgICAgICAgICAgICAgICAgICAgIHZhbHVlPXtvbmVJdGVtLnNob3dubGFiZWx9XG4gICAgICAgICAgICAgICAgICAgICAgICBvbkNoYW5nZT17ZXZlbnQgPT4gdGhpcy5oYW5kbGVFdmVudChldmVudCl9XG4gICAgICAgICAgICAgICAgICAgICAgICBjaGVja2VkPXtvbmVJdGVtLm5hbWV9XG4gICAgICAgICAgICAgICAgICAgICAgICBuYW1lPXtvbmVJdGVtLmxhYmVsfVxuICAgICAgICAgICAgICAgICAgICAgICAgZGF0YS1maWx0ZXI9XCJTdHlsZVwiIC8+XG4gICAgICAgICAgICAgICAgICAgIDxwPntvbmVJdGVtLnNob3dubGFiZWx9PC9wPlxuICAgICAgICAgICAgICAgICAgICA8aW1nIGNsYXNzTmFtZT1cImZpbHRlci1jbG9zZS1sb2dvXCIgc3JjPVwiLi9zdGF0aWMvaW1hZ2VzL2Nsb3NlLWxvZ28uc3ZnXCIgYWx0PVwiY2xvc2VcIiAvPlxuICAgICAgICAgICAgICAgIDwvbGFiZWw+XG4gICAgICAgICAgICApXG4gICAgICAgIH0pO1xuXG5cblxuICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuICAgICAgICBjb25zdCBNYXJxdWVzID0gW1xuICAgICAgICAgICAgeyBuYW1lOiBBbm5lRXRWYWxlbnRpbiwgbGFiZWw6IFwiQW5uZUV0VmFsZW50aW5cIiwgc2hvd25sYWJlbDogXCJBbm5lICYgVmFsZW50aW5cIiB9LFxuICAgICAgICAgICAgeyBuYW1lOiBUaGVvLCBsYWJlbDogXCJUaGVvXCIsIHNob3dubGFiZWw6IFwiVGhlb1wiIH0sXG4gICAgICAgICAgICB7IG5hbWU6IE15a2l0YSwgbGFiZWw6IFwiTXlraXRhXCIsIHNob3dubGFiZWw6IFwiTXlraXRhXCIgfSxcbiAgICAgICAgICAgIHsgbmFtZTogT2xpdmVyUGVvcGxlcywgbGFiZWw6IFwiT2xpdmVyUGVvcGxlc1wiLCBzaG93bmxhYmVsOiBcIk9saXZlciBQZW9wbGVzXCIgfSxcbiAgICAgICAgICAgIHsgbmFtZTogQ3V0bGVyR3Jvc3MsIGxhYmVsOiBcIkN1dGxlckdyb3NzXCIsIHNob3dubGFiZWw6IFwiQ3V0bGVyIEFuZCBHcm9zc1wiIH0sXG4gICAgICAgICAgICB7IG5hbWU6IENhcm9saW5lQWJyYW0sIGxhYmVsOiBcIkNhcm9saW5lQWJyYW1cIiwgc2hvd25sYWJlbDogXCJDYXJvbGluZSBBYnJhbVwiIH0sXG4gICAgICAgIF07XG5cbiAgICAgICAgY29uc3QgTWFycXVlc0l0ZW1zID0gTWFycXVlcy5tYXAoKG9uZUl0ZW0pID0+IHtcbiAgICAgICAgICAgIHJldHVybiAoXG4gICAgICAgICAgICAgICAgPGxhYmVsIGtleT17b25lSXRlbS5sYWJlbH0gY2xhc3NOYW1lPXtgZHJvcGRvd24taXRlbSAke3RoaXMuZmlsdGVyQ2xhc3Mob25lSXRlbS5uYW1lKX1gfT5cbiAgICAgICAgICAgICAgICAgICAgPGltZyBjbGFzc05hbWU9XCJkcm9wLWRvd24taXRlbS1pbWdcIlxuICAgICAgICAgICAgICAgICAgICAgICAgc3JjPXtgLi9zdGF0aWMvaW1hZ2VzL0Fzc2V0c0ZpbHRyZS9NYXJxdWUvJHtvbmVJdGVtLmxhYmVsfS5wbmdgfVxuICAgICAgICAgICAgICAgICAgICAgICAgYWx0PXtvbmVJdGVtLnNob3dubGFiZWx9IC8+XG4gICAgICAgICAgICAgICAgICAgIDxpbnB1dFxuICAgICAgICAgICAgICAgICAgICAgICAgY2xhc3NOYW1lPVwiZmlsdGVyLWlucHV0XCJcbiAgICAgICAgICAgICAgICAgICAgICAgIHR5cGU9XCJjaGVja2JveFwiXG4gICAgICAgICAgICAgICAgICAgICAgICB2YWx1ZT17b25lSXRlbS5zaG93bmxhYmVsfVxuICAgICAgICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9e2V2ZW50ID0+IHRoaXMuaGFuZGxlRXZlbnQoZXZlbnQpfVxuICAgICAgICAgICAgICAgICAgICAgICAgY2hlY2tlZD17b25lSXRlbS5uYW1lfVxuICAgICAgICAgICAgICAgICAgICAgICAgbmFtZT17b25lSXRlbS5sYWJlbH1cbiAgICAgICAgICAgICAgICAgICAgICAgIGRhdGEtZmlsdGVyPVwiTWFycXVlXCIgLz5cbiAgICAgICAgICAgICAgICAgICAgey8qIDxwPntvbmVJdGVtLnNob3dubGFiZWx9PC9wPiAqL31cbiAgICAgICAgICAgICAgICA8L2xhYmVsPlxuICAgICAgICAgICAgKVxuICAgICAgICB9KTtcbiAgICAgICAgY29uc3QgTWFycXVlc0l0ZW1zQm90dG9tID0gTWFycXVlcy5tYXAoKG9uZUl0ZW0pID0+IHtcbiAgICAgICAgICAgIHJldHVybiAoXG4gICAgICAgICAgICAgICAgPGxhYmVsIGtleT17b25lSXRlbS5sYWJlbH0gc3R5bGU9e3sgZGlzcGxheTogb25lSXRlbS5uYW1lID8gXCJmbGV4XCIgOiBcIm5vbmVcIiB9fVxuICAgICAgICAgICAgICAgICAgICBjbGFzc05hbWU9e2Bkcm9wZG93bi1pdGVtLWJvdHRvbSAke3RoaXMuZmlsdGVyQ2xhc3Mob25lSXRlbS5uYW1lKX1gfT5cbiAgICAgICAgICAgICAgICAgICAgPGltZyBjbGFzc05hbWU9XCJkcm9wLWRvd24taXRlbS1pbWcgZHJvcC1kb3duLWl0ZW0taW1nLW1hcnF1ZXNcIlxuICAgICAgICAgICAgICAgICAgICAgICAgc3JjPXtgLi9zdGF0aWMvaW1hZ2VzL0Fzc2V0c0ZpbHRyZS9NYXJxdWUvJHtvbmVJdGVtLmxhYmVsfS5wbmdgfVxuICAgICAgICAgICAgICAgICAgICAgICAgYWx0PXtvbmVJdGVtLnNob3dubGFiZWx9IC8+XG4gICAgICAgICAgICAgICAgICAgIDxpbnB1dFxuICAgICAgICAgICAgICAgICAgICAgICAgY2xhc3NOYW1lPVwiZmlsdGVyLWlucHV0XCJcbiAgICAgICAgICAgICAgICAgICAgICAgIHR5cGU9XCJjaGVja2JveFwiXG4gICAgICAgICAgICAgICAgICAgICAgICB2YWx1ZT17b25lSXRlbS5zaG93bmxhYmVsfVxuICAgICAgICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9e2V2ZW50ID0+IHRoaXMuaGFuZGxlRXZlbnQoZXZlbnQpfVxuICAgICAgICAgICAgICAgICAgICAgICAgY2hlY2tlZD17b25lSXRlbS5uYW1lfVxuICAgICAgICAgICAgICAgICAgICAgICAgbmFtZT17b25lSXRlbS5sYWJlbH1cbiAgICAgICAgICAgICAgICAgICAgICAgIGRhdGEtZmlsdGVyPVwiTWFycXVlXCIgLz5cbiAgICAgICAgICAgICAgICAgICAgey8qIDxwPntvbmVJdGVtLnNob3dubGFiZWx9PC9wPiAqL31cbiAgICAgICAgICAgICAgICAgICAgPGltZyBjbGFzc05hbWU9XCJmaWx0ZXItY2xvc2UtbG9nb1wiIHNyYz1cIi4vc3RhdGljL2ltYWdlcy9jbG9zZS1sb2dvLnN2Z1wiIGFsdD1cImNsb3NlXCIgLz5cbiAgICAgICAgICAgICAgICA8L2xhYmVsPlxuICAgICAgICAgICAgKVxuICAgICAgICB9KTtcblxuICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuICAgICAgICBjb25zdCBGb3JtZSA9IFtcbiAgICAgICAgICAgIHsgbmFtZTogQ2FycmVlLCBsYWJlbDogXCJDYXJyZWVcIiwgc2hvd25sYWJlbDogXCJDYXJyw6llXCIgfSxcbiAgICAgICAgICAgIHsgbmFtZTogSGV4YWdvbmFsZSwgbGFiZWw6IFwiSGV4YWdvbmFsZVwiLCBzaG93bmxhYmVsOiBcIkhleGFnb25hbGVcIiB9LFxuICAgICAgICAgICAgeyBuYW1lOiBPdmFsZSwgbGFiZWw6IFwiT3ZhbGVcIiwgc2hvd25sYWJlbDogXCJPdmFsZVwiIH0sXG4gICAgICAgICAgICB7IG5hbWU6IFBhbnRvcywgbGFiZWw6IFwiUGFudG9zXCIsIHNob3dubGFiZWw6IFwiUGFudG9zXCIgfSxcbiAgICAgICAgICAgIHsgbmFtZTogUGFwaWxsb24sIGxhYmVsOiBcIlBhcGlsbG9uXCIsIHNob3dubGFiZWw6IFwiUGFwaWxsb25cIiB9LFxuICAgICAgICAgICAgeyBuYW1lOiBQaWxvdGUsIGxhYmVsOiBcIlBpbG90ZVwiLCBzaG93bmxhYmVsOiBcIlBpbG90ZVwiIH0sXG4gICAgICAgICAgICB7IG5hbWU6IFJlY3RhbmdsZSwgbGFiZWw6IFwiUmVjdGFuZ2xlXCIsIHNob3dubGFiZWw6IFwiUmVjdGFuZ2xlXCIgfSxcbiAgICAgICAgICAgIHsgbmFtZTogUm9uZGUsIGxhYmVsOiBcIlJvbmRlXCIsIHNob3dubGFiZWw6IFwiUm9uZGVcIiB9LFxuICAgICAgICBdO1xuICAgICAgICBjb25zdCBGb3JtZUl0ZW1zID0gRm9ybWUubWFwKChvbmVJdGVtKSA9PiB7XG4gICAgICAgICAgICByZXR1cm4gKFxuICAgICAgICAgICAgICAgIDxsYWJlbCBrZXk9e29uZUl0ZW0ubGFiZWx9IGNsYXNzTmFtZT17YGRyb3Bkb3duLWl0ZW0gJHt0aGlzLmZpbHRlckNsYXNzKG9uZUl0ZW0ubmFtZSl9YH0+XG4gICAgICAgICAgICAgICAgICAgIDxpbWcgY2xhc3NOYW1lPVwiZHJvcC1kb3duLWl0ZW0taW1nXCJcbiAgICAgICAgICAgICAgICAgICAgICAgIHNyYz17YC4vc3RhdGljL2ltYWdlcy9Bc3NldHNGaWx0cmUvRm9ybWUvJHtvbmVJdGVtLmxhYmVsfS5zdmdgfVxuICAgICAgICAgICAgICAgICAgICAgICAgYWx0PXtvbmVJdGVtLnNob3dubGFiZWx9IC8+XG4gICAgICAgICAgICAgICAgICAgIDxpbnB1dFxuICAgICAgICAgICAgICAgICAgICAgICAgY2xhc3NOYW1lPVwiZmlsdGVyLWlucHV0XCJcbiAgICAgICAgICAgICAgICAgICAgICAgIHR5cGU9XCJjaGVja2JveFwiXG4gICAgICAgICAgICAgICAgICAgICAgICB2YWx1ZT17b25lSXRlbS5zaG93bmxhYmVsfVxuICAgICAgICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9e2V2ZW50ID0+IHRoaXMuaGFuZGxlRXZlbnQoZXZlbnQpfVxuICAgICAgICAgICAgICAgICAgICAgICAgY2hlY2tlZD17b25lSXRlbS5uYW1lfVxuICAgICAgICAgICAgICAgICAgICAgICAgbmFtZT17b25lSXRlbS5sYWJlbH1cbiAgICAgICAgICAgICAgICAgICAgICAgIGRhdGEtZmlsdGVyPVwiRm9ybWVcIiAvPlxuICAgICAgICAgICAgICAgICAgICA8cD57b25lSXRlbS5zaG93bmxhYmVsfTwvcD5cbiAgICAgICAgICAgICAgICA8L2xhYmVsPlxuICAgICAgICAgICAgKVxuICAgICAgICB9KTtcbiAgICAgICAgY29uc3QgRm9ybWVJdGVtc0JvdHRvbSA9IEZvcm1lLm1hcCgob25lSXRlbSkgPT4ge1xuICAgICAgICAgICAgcmV0dXJuIChcbiAgICAgICAgICAgICAgICA8bGFiZWwga2V5PXtvbmVJdGVtLmxhYmVsfSBzdHlsZT17eyBkaXNwbGF5OiBvbmVJdGVtLm5hbWUgPyBcImZsZXhcIiA6IFwibm9uZVwiIH19XG4gICAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT17YGRyb3Bkb3duLWl0ZW0tYm90dG9tICR7dGhpcy5maWx0ZXJDbGFzcyhvbmVJdGVtLm5hbWUpfWB9PlxuICAgICAgICAgICAgICAgICAgICA8aW1nIGNsYXNzTmFtZT1cImRyb3AtZG93bi1pdGVtLWltZ1wiXG4gICAgICAgICAgICAgICAgICAgICAgICBzcmM9e2AuL3N0YXRpYy9pbWFnZXMvQXNzZXRzRmlsdHJlL0Zvcm1lLyR7b25lSXRlbS5sYWJlbH0uc3ZnYH1cbiAgICAgICAgICAgICAgICAgICAgICAgIGFsdD17b25lSXRlbS5zaG93bmxhYmVsfSAvPlxuICAgICAgICAgICAgICAgICAgICA8aW5wdXRcbiAgICAgICAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT1cImZpbHRlci1pbnB1dFwiXG4gICAgICAgICAgICAgICAgICAgICAgICB0eXBlPVwiY2hlY2tib3hcIlxuICAgICAgICAgICAgICAgICAgICAgICAgdmFsdWU9e29uZUl0ZW0uc2hvd25sYWJlbH1cbiAgICAgICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXtldmVudCA9PiB0aGlzLmhhbmRsZUV2ZW50KGV2ZW50KX1cbiAgICAgICAgICAgICAgICAgICAgICAgIGNoZWNrZWQ9e29uZUl0ZW0ubmFtZX1cbiAgICAgICAgICAgICAgICAgICAgICAgIG5hbWU9e29uZUl0ZW0ubGFiZWx9XG4gICAgICAgICAgICAgICAgICAgICAgICBkYXRhLWZpbHRlcj1cIkZvcm1lXCIgLz5cbiAgICAgICAgICAgICAgICAgICAgPHA+e29uZUl0ZW0uc2hvd25sYWJlbH08L3A+XG4gICAgICAgICAgICAgICAgICAgIDxpbWcgY2xhc3NOYW1lPVwiZmlsdGVyLWNsb3NlLWxvZ29cIiBzcmM9XCIuL3N0YXRpYy9pbWFnZXMvY2xvc2UtbG9nby5zdmdcIiBhbHQ9XCJjbG9zZVwiIC8+XG4gICAgICAgICAgICAgICAgPC9sYWJlbD5cbiAgICAgICAgICAgIClcbiAgICAgICAgfSk7XG5cbiAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbiAgICAgICAgY29uc3QgQ29sb3JzID0gW1xuICAgICAgICAgICAgeyBuYW1lOiBCbGV1LCBsYWJlbDogXCJCbGV1XCIsIHNob3dubGFiZWw6IFwiQmxldVwiIH0sXG4gICAgICAgICAgICB7IG5hbWU6IFZlcnQsIGxhYmVsOiBcIlZlcnRcIiwgc2hvd25sYWJlbDogXCJWZXJ0XCIgfSxcbiAgICAgICAgICAgIHsgbmFtZTogSmF1bmUsIGxhYmVsOiBcIkphdW5lXCIsIHNob3dubGFiZWw6IFwiSmF1bmVcIiB9LFxuICAgICAgICAgICAgeyBuYW1lOiBOb2lyLCBsYWJlbDogXCJOb2lyXCIsIHNob3dubGFiZWw6IFwiTm9pclwiIH0sXG4gICAgICAgICAgICB7IG5hbWU6IE9yYW5nZSwgbGFiZWw6IFwiT3JhbmdlXCIsIHNob3dubGFiZWw6IFwiT3JhbmdlXCIgfSxcbiAgICAgICAgICAgIHsgbmFtZTogQXJnZW50ZWUsIGxhYmVsOiBcIkFyZ2VudGVlXCIsIHNob3dubGFiZWw6IFwiQXJnZW50w6llXCIgfSxcbiAgICAgICAgICAgIHsgbmFtZTogRWNhaWxsZUZvbmNlZSwgbGFiZWw6IFwiRWNhaWxsZUZvbmNlZVwiLCBzaG93bmxhYmVsOiBcIkVjYWlsbGUgZm9uY8OpZVwiIH0sXG4gICAgICAgICAgICB7IG5hbWU6IENyZW1lLCBsYWJlbDogXCJDcmVtZVwiLCBzaG93bmxhYmVsOiBcIkNyw6htZVwiIH0sXG4gICAgICAgICAgICB7IG5hbWU6IFRyYW5zcGFyZW50LCBsYWJlbDogXCJUcmFuc3BhcmVudFwiLCBzaG93bmxhYmVsOiBcIlRyYW5zcGFyZW50XCIgfSxcbiAgICAgICAgICAgIHsgbmFtZTogTWFycm9uLCBsYWJlbDogXCJNYXJyb25cIiwgc2hvd25sYWJlbDogXCJNYXJyb25cIiB9LFxuICAgICAgICAgICAgeyBuYW1lOiBSb3NlLCBsYWJlbDogXCJSb3NlXCIsIHNob3dubGFiZWw6IFwiUm9zZVwiIH0sXG4gICAgICAgICAgICB7IG5hbWU6IFJvdWdlLCBsYWJlbDogXCJSb3VnZVwiLCBzaG93bmxhYmVsOiBcIlJvdWdlXCIgfSxcbiAgICAgICAgICAgIHsgbmFtZTogRG9yZWUsIGxhYmVsOiBcIkRvcmVlXCIsIHNob3dubGFiZWw6IFwiRG9yw6llXCIgfSxcbiAgICAgICAgICAgIHsgbmFtZTogRWNhaWxsZUNsYWlyZSwgbGFiZWw6IFwiRWNhaWxsZUNsYWlyZVwiLCBzaG93bmxhYmVsOiBcIkVjYWlsbGUgY2xhaXJlXCIgfSxcbiAgICAgICAgICAgIHsgbmFtZTogQ2hyb21lLCBsYWJlbDogXCJDaHJvbWVcIiwgc2hvd25sYWJlbDogXCJDaHJvbWVcIiB9LFxuICAgICAgICAgICAgeyBuYW1lOiBDdWl2cmUsIGxhYmVsOiBcIkN1aXZyZVwiLCBzaG93bmxhYmVsOiBcIkN1aXZyZVwiIH0sXG4gICAgICAgICAgICB7IG5hbWU6IEd1biwgbGFiZWw6IFwiR3VuXCIsIHNob3dubGFiZWw6IFwiR3VuXCIgfSxcbiAgICAgICAgICAgIHsgbmFtZTogTWF0ZSwgbGFiZWw6IFwiTWF0ZVwiLCBzaG93bmxhYmVsOiBcIk1hdGVcIiB9LFxuICAgICAgICAgICAgeyBuYW1lOiBNaWVsLCBsYWJlbDogXCJNaWVsXCIsIHNob3dubGFiZWw6IFwiTWllbFwiIH0sXG4gICAgICAgICAgICB7IG5hbWU6IE51ZGUsIGxhYmVsOiBcIk51ZGVcIiwgc2hvd25sYWJlbDogXCJOdWRlXCIgfSxcbiAgICAgICAgXTtcblxuICAgICAgICBjb25zdCBDb2xvcnNJdGVtcyA9IENvbG9ycy5tYXAoKG9uZUl0ZW0pID0+IHtcbiAgICAgICAgICAgIHJldHVybiAoXG4gICAgICAgICAgICAgICAgPGxhYmVsIGtleT17b25lSXRlbS5sYWJlbH0gY2xhc3NOYW1lPXtgZHJvcGRvd24taXRlbSAke3RoaXMuZmlsdGVyQ2xhc3Mob25lSXRlbS5uYW1lKX1gfT5cbiAgICAgICAgICAgICAgICAgICAgPGltZyBjbGFzc05hbWU9XCJkcm9wLWRvd24taXRlbS1pbWcgY29sb3ItZmlsdGVyLWltYWdlXCJcbiAgICAgICAgICAgICAgICAgICAgICAgIHNyYz17YC4vc3RhdGljL2ltYWdlcy9Bc3NldHNGaWx0cmUvQ291bGV1ci8ke29uZUl0ZW0uc2hvd25sYWJlbH0uc3ZnYH1cbiAgICAgICAgICAgICAgICAgICAgICAgIGFsdD17b25lSXRlbS5zaG93bmxhYmVsfSAvPlxuICAgICAgICAgICAgICAgICAgICA8aW5wdXRcbiAgICAgICAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT1cImZpbHRlci1pbnB1dFwiXG4gICAgICAgICAgICAgICAgICAgICAgICB0eXBlPVwiY2hlY2tib3hcIlxuICAgICAgICAgICAgICAgICAgICAgICAgdmFsdWU9e29uZUl0ZW0uc2hvd25sYWJlbH1cbiAgICAgICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXtldmVudCA9PiB0aGlzLmhhbmRsZUV2ZW50KGV2ZW50KX1cbiAgICAgICAgICAgICAgICAgICAgICAgIGNoZWNrZWQ9e29uZUl0ZW0ubmFtZX1cbiAgICAgICAgICAgICAgICAgICAgICAgIG5hbWU9e29uZUl0ZW0ubGFiZWx9XG4gICAgICAgICAgICAgICAgICAgICAgICBkYXRhLWZpbHRlcj1cIkNvdWxldXJcIiAvPlxuICAgICAgICAgICAgICAgICAgICA8cD57b25lSXRlbS5zaG93bmxhYmVsfTwvcD5cbiAgICAgICAgICAgICAgICA8L2xhYmVsPlxuICAgICAgICAgICAgKVxuICAgICAgICB9KTtcbiAgICAgICAgY29uc3QgQ29sb3JzSXRlbXNCb3R0b20gPSBDb2xvcnMubWFwKChvbmVJdGVtKSA9PiB7XG4gICAgICAgICAgICByZXR1cm4gKFxuICAgICAgICAgICAgICAgIDxsYWJlbCBrZXk9e29uZUl0ZW0ubGFiZWx9IHN0eWxlPXt7IGRpc3BsYXk6IG9uZUl0ZW0ubmFtZSA/IFwiZmxleFwiIDogXCJub25lXCIgfX1cbiAgICAgICAgICAgICAgICAgICAgY2xhc3NOYW1lPXtgZHJvcGRvd24taXRlbS1ib3R0b20gJHt0aGlzLmZpbHRlckNsYXNzKG9uZUl0ZW0ubmFtZSl9YH0+XG4gICAgICAgICAgICAgICAgICAgIDxpbWcgY2xhc3NOYW1lPVwiZHJvcC1kb3duLWl0ZW0taW1nXCJcbiAgICAgICAgICAgICAgICAgICAgICAgIHNyYz17YC4vc3RhdGljL2ltYWdlcy9Bc3NldHNGaWx0cmUvQ291bGV1ci8ke29uZUl0ZW0uc2hvd25sYWJlbH0uc3ZnYH1cbiAgICAgICAgICAgICAgICAgICAgICAgIGFsdD17b25lSXRlbS5zaG93bmxhYmVsfSAvPlxuICAgICAgICAgICAgICAgICAgICA8aW5wdXRcbiAgICAgICAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT1cImZpbHRlci1pbnB1dFwiXG4gICAgICAgICAgICAgICAgICAgICAgICB0eXBlPVwiY2hlY2tib3hcIlxuICAgICAgICAgICAgICAgICAgICAgICAgdmFsdWU9e29uZUl0ZW0uc2hvd25sYWJlbH1cbiAgICAgICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXtldmVudCA9PiB0aGlzLmhhbmRsZUV2ZW50KGV2ZW50KX1cbiAgICAgICAgICAgICAgICAgICAgICAgIGNoZWNrZWQ9e29uZUl0ZW0ubmFtZX1cbiAgICAgICAgICAgICAgICAgICAgICAgIG5hbWU9e29uZUl0ZW0ubGFiZWx9XG4gICAgICAgICAgICAgICAgICAgICAgICBkYXRhLWZpbHRlcj1cIkNvdWxldXJcIiAvPlxuICAgICAgICAgICAgICAgICAgICA8cD57b25lSXRlbS5zaG93bmxhYmVsfTwvcD5cbiAgICAgICAgICAgICAgICAgICAgPGltZyBjbGFzc05hbWU9XCJmaWx0ZXItY2xvc2UtbG9nb1wiIHNyYz1cIi4vc3RhdGljL2ltYWdlcy9jbG9zZS1sb2dvLnN2Z1wiIGFsdD1cImNsb3NlXCIgLz5cbiAgICAgICAgICAgICAgICA8L2xhYmVsPlxuICAgICAgICAgICAgKVxuICAgICAgICB9KTtcblxuICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuXG4gICAgICAgIGNvbnN0IE1hdGVyaWFscyA9IFtcbiAgICAgICAgICAgIHsgbmFtZTogQWNldGF0ZSwgbGFiZWw6IFwiQWNldGF0ZVwiLCBzaG93bmxhYmVsOiBcIkFjw6l0YXRlXCIgfSxcbiAgICAgICAgICAgIHsgbmFtZTogQm9pcywgbGFiZWw6IFwiQm9pc1wiLCBzaG93bmxhYmVsOiBcIkJvaXNcIiB9LFxuICAgICAgICAgICAgeyBuYW1lOiBDb21iaW5lLCBsYWJlbDogXCJDb21iaW5lXCIsIHNob3dubGFiZWw6IFwiQ29tYmluw6lcIiB9LFxuICAgICAgICAgICAgeyBuYW1lOiBNZXRhbCwgbGFiZWw6IFwiTWV0YWxcIiwgc2hvd25sYWJlbDogXCJNw6l0YWxcIiB9LFxuICAgICAgICAgICAgeyBuYW1lOiBUaXRhbmUsIGxhYmVsOiBcIlRpdGFuZVwiLCBzaG93bmxhYmVsOiBcIlRpdGFuZVwiIH0sXG4gICAgICAgIF07XG4gICAgICAgIGNvbnN0IE1hdGVyaWFsSXRlbXMgPSBNYXRlcmlhbHMubWFwKChvbmVJdGVtKSA9PiB7XG4gICAgICAgICAgICByZXR1cm4gKFxuICAgICAgICAgICAgICAgIDxsYWJlbCBrZXk9e29uZUl0ZW0ubGFiZWx9IGNsYXNzTmFtZT17YGRyb3Bkb3duLWl0ZW0gJHt0aGlzLmZpbHRlckNsYXNzKG9uZUl0ZW0ubmFtZSl9YH0+XG4gICAgICAgICAgICAgICAgICAgIDxpbWcgY2xhc3NOYW1lPVwiZHJvcC1kb3duLWl0ZW0taW1nXCJcbiAgICAgICAgICAgICAgICAgICAgICAgIHNyYz17YC4vc3RhdGljL2ltYWdlcy9Bc3NldHNGaWx0cmUvTWF0ZXJpYXUvJHtvbmVJdGVtLmxhYmVsfS5zdmdgfVxuICAgICAgICAgICAgICAgICAgICAgICAgYWx0PXtvbmVJdGVtLnNob3dubGFiZWx9IC8+XG4gICAgICAgICAgICAgICAgICAgIDxpbnB1dFxuICAgICAgICAgICAgICAgICAgICAgICAgY2xhc3NOYW1lPVwiZmlsdGVyLWlucHV0XCJcbiAgICAgICAgICAgICAgICAgICAgICAgIHR5cGU9XCJjaGVja2JveFwiXG4gICAgICAgICAgICAgICAgICAgICAgICB2YWx1ZT17b25lSXRlbS5zaG93bmxhYmVsfVxuICAgICAgICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9e2V2ZW50ID0+IHRoaXMuaGFuZGxlRXZlbnQoZXZlbnQpfVxuICAgICAgICAgICAgICAgICAgICAgICAgY2hlY2tlZD17b25lSXRlbS5uYW1lfVxuICAgICAgICAgICAgICAgICAgICAgICAgbmFtZT17b25lSXRlbS5sYWJlbH1cbiAgICAgICAgICAgICAgICAgICAgICAgIGRhdGEtZmlsdGVyPVwiTWF0ZXJpYXVcIiAvPlxuICAgICAgICAgICAgICAgICAgICA8cD57b25lSXRlbS5zaG93bmxhYmVsfTwvcD5cbiAgICAgICAgICAgICAgICA8L2xhYmVsPlxuICAgICAgICAgICAgKVxuICAgICAgICB9KTtcbiAgICAgICAgY29uc3QgTWF0ZXJpYWxJdGVtc0JvdHRvbSA9IE1hdGVyaWFscy5tYXAoKG9uZUl0ZW0pID0+IHtcbiAgICAgICAgICAgIHJldHVybiAoXG4gICAgICAgICAgICAgICAgPGxhYmVsIGtleT17b25lSXRlbS5sYWJlbH0gc3R5bGU9e3sgZGlzcGxheTogb25lSXRlbS5uYW1lID8gXCJmbGV4XCIgOiBcIm5vbmVcIiB9fVxuICAgICAgICAgICAgICAgICAgICBjbGFzc05hbWU9e2Bkcm9wZG93bi1pdGVtLWJvdHRvbSAke3RoaXMuZmlsdGVyQ2xhc3Mob25lSXRlbS5uYW1lKX1gfT5cbiAgICAgICAgICAgICAgICAgICAgPGltZyBjbGFzc05hbWU9XCJkcm9wLWRvd24taXRlbS1pbWdcIlxuICAgICAgICAgICAgICAgICAgICAgICAgc3JjPXtgLi9zdGF0aWMvaW1hZ2VzL0Fzc2V0c0ZpbHRyZS9NYXRlcmlhdS8ke29uZUl0ZW0ubGFiZWx9LnN2Z2B9XG4gICAgICAgICAgICAgICAgICAgICAgICBhbHQ9e29uZUl0ZW0uc2hvd25sYWJlbH0gLz5cbiAgICAgICAgICAgICAgICAgICAgPGlucHV0XG4gICAgICAgICAgICAgICAgICAgICAgICBjbGFzc05hbWU9XCJmaWx0ZXItaW5wdXRcIlxuICAgICAgICAgICAgICAgICAgICAgICAgdHlwZT1cImNoZWNrYm94XCJcbiAgICAgICAgICAgICAgICAgICAgICAgIHZhbHVlPXtvbmVJdGVtLnNob3dubGFiZWx9XG4gICAgICAgICAgICAgICAgICAgICAgICBvbkNoYW5nZT17ZXZlbnQgPT4gdGhpcy5oYW5kbGVFdmVudChldmVudCl9XG4gICAgICAgICAgICAgICAgICAgICAgICBjaGVja2VkPXtvbmVJdGVtLm5hbWV9XG4gICAgICAgICAgICAgICAgICAgICAgICBuYW1lPXtvbmVJdGVtLmxhYmVsfVxuICAgICAgICAgICAgICAgICAgICAgICAgZGF0YS1maWx0ZXI9XCJNYXRlcmlhdVwiIC8+XG4gICAgICAgICAgICAgICAgICAgIDxwPntvbmVJdGVtLnNob3dubGFiZWx9PC9wPlxuICAgICAgICAgICAgICAgICAgICA8aW1nIGNsYXNzTmFtZT1cImZpbHRlci1jbG9zZS1sb2dvXCIgc3JjPVwiLi9zdGF0aWMvaW1hZ2VzL2Nsb3NlLWxvZ28uc3ZnXCIgYWx0PVwiY2xvc2VcIiAvPlxuICAgICAgICAgICAgICAgIDwvbGFiZWw+XG4gICAgICAgICAgICApXG4gICAgICAgIH0pO1xuXG5cbiAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbiAgICAgICAgY29uc3QgVGFpbGxlcyA9IFtcbiAgICAgICAgICAgIHsgbmFtZTogWHNtYWxsLCBsYWJlbDogXCJYc21hbGxcIiwgc2hvd25sYWJlbDogXCJYc21hbGxcIiB9LFxuICAgICAgICAgICAgeyBuYW1lOiBTbWFsbCwgbGFiZWw6IFwiU21hbGxcIiwgc2hvd25sYWJlbDogXCJTbWFsbFwiIH0sXG4gICAgICAgICAgICB7IG5hbWU6IE1lZGl1bSwgbGFiZWw6IFwiTWVkaXVtXCIsIHNob3dubGFiZWw6IFwiTWVkaXVtXCIgfSxcbiAgICAgICAgICAgIHsgbmFtZTogTGFyZ2UsIGxhYmVsOiBcIkxhcmdlXCIsIHNob3dubGFiZWw6IFwiTGFyZ2VcIiB9LFxuICAgICAgICBdO1xuICAgICAgICBjb25zdCBUYWlsbGVJdGVtcyA9IFRhaWxsZXMubWFwKChvbmVJdGVtKSA9PiB7XG4gICAgICAgICAgICByZXR1cm4gKFxuICAgICAgICAgICAgICAgIDxsYWJlbCBrZXk9e29uZUl0ZW0ubGFiZWx9IGNsYXNzTmFtZT17YGRyb3Bkb3duLWl0ZW0gJHt0aGlzLmZpbHRlckNsYXNzKG9uZUl0ZW0ubmFtZSl9YH0+XG4gICAgICAgICAgICAgICAgICAgIDxpbWcgY2xhc3NOYW1lPVwiZHJvcC1kb3duLWl0ZW0taW1nIGRyb3AtZG93bi1pdGVtLWltZy10YWlsbGVzXCJcbiAgICAgICAgICAgICAgICAgICAgICAgIHNyYz17YC4vc3RhdGljL2ltYWdlcy9Bc3NldHNGaWx0cmUvVGFpbGxlLyR7b25lSXRlbS5sYWJlbH0uc3ZnYH1cbiAgICAgICAgICAgICAgICAgICAgICAgIGFsdD17b25lSXRlbS5zaG93bmxhYmVsfSAvPlxuICAgICAgICAgICAgICAgICAgICA8aW5wdXRcbiAgICAgICAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT1cImZpbHRlci1pbnB1dFwiXG4gICAgICAgICAgICAgICAgICAgICAgICB0eXBlPVwiY2hlY2tib3hcIlxuICAgICAgICAgICAgICAgICAgICAgICAgdmFsdWU9e29uZUl0ZW0uc2hvd25sYWJlbH1cbiAgICAgICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXtldmVudCA9PiB0aGlzLmhhbmRsZUV2ZW50KGV2ZW50KX1cbiAgICAgICAgICAgICAgICAgICAgICAgIGNoZWNrZWQ9e29uZUl0ZW0ubmFtZX1cbiAgICAgICAgICAgICAgICAgICAgICAgIG5hbWU9e29uZUl0ZW0ubGFiZWx9XG4gICAgICAgICAgICAgICAgICAgICAgICBkYXRhLWZpbHRlcj1cIlRhaWxsZVwiIC8+XG4gICAgICAgICAgICAgICAgICAgIDxwPntvbmVJdGVtLnNob3dubGFiZWx9PC9wPlxuICAgICAgICAgICAgICAgIDwvbGFiZWw+XG4gICAgICAgICAgICApXG4gICAgICAgIH0pO1xuICAgICAgICBjb25zdCBUYWlsbGVJdGVtc0JvdHRvbSA9IFRhaWxsZXMubWFwKChvbmVJdGVtKSA9PiB7XG4gICAgICAgICAgICByZXR1cm4gKFxuICAgICAgICAgICAgICAgIDxsYWJlbCBrZXk9e29uZUl0ZW0ubGFiZWx9IHN0eWxlPXt7IGRpc3BsYXk6IG9uZUl0ZW0ubmFtZSA/IFwiZmxleFwiIDogXCJub25lXCIgfX1cbiAgICAgICAgICAgICAgICAgICAgY2xhc3NOYW1lPXtgZHJvcGRvd24taXRlbS1ib3R0b20gJHt0aGlzLmZpbHRlckNsYXNzKG9uZUl0ZW0ubmFtZSl9YH0+XG4gICAgICAgICAgICAgICAgICAgIDxpbWcgY2xhc3NOYW1lPVwiZHJvcC1kb3duLWl0ZW0taW1nXCJcbiAgICAgICAgICAgICAgICAgICAgICAgIHNyYz17YC4vc3RhdGljL2ltYWdlcy9Bc3NldHNGaWx0cmUvVGFpbGxlLyR7b25lSXRlbS5sYWJlbH0uc3ZnYH1cbiAgICAgICAgICAgICAgICAgICAgICAgIGFsdD17b25lSXRlbS5zaG93bmxhYmVsfSAvPlxuICAgICAgICAgICAgICAgICAgICA8aW5wdXRcbiAgICAgICAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT1cImZpbHRlci1pbnB1dFwiXG4gICAgICAgICAgICAgICAgICAgICAgICB0eXBlPVwiY2hlY2tib3hcIlxuICAgICAgICAgICAgICAgICAgICAgICAgdmFsdWU9e29uZUl0ZW0uc2hvd25sYWJlbH1cbiAgICAgICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXtldmVudCA9PiB0aGlzLmhhbmRsZUV2ZW50KGV2ZW50KX1cbiAgICAgICAgICAgICAgICAgICAgICAgIGNoZWNrZWQ9e29uZUl0ZW0ubmFtZX1cbiAgICAgICAgICAgICAgICAgICAgICAgIG5hbWU9e29uZUl0ZW0ubGFiZWx9XG4gICAgICAgICAgICAgICAgICAgICAgICBkYXRhLWZpbHRlcj1cIlRhaWxsZVwiIC8+XG4gICAgICAgICAgICAgICAgICAgIDxwPntvbmVJdGVtLnNob3dubGFiZWx9PC9wPlxuICAgICAgICAgICAgICAgICAgICA8aW1nIGNsYXNzTmFtZT1cImZpbHRlci1jbG9zZS1sb2dvXCIgc3JjPVwiLi9zdGF0aWMvaW1hZ2VzL2Nsb3NlLWxvZ28uc3ZnXCIgYWx0PVwiY2xvc2VcIiAvPlxuICAgICAgICAgICAgICAgIDwvbGFiZWw+XG4gICAgICAgICAgICApXG4gICAgICAgIH0pO1xuXG4gICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5cbiAgICAgICAgcmV0dXJuIChcbiAgICAgICAgICAgIDxSZWFjdC5GcmFnbWVudD5cbiAgICAgICAgICAgICAgICA8TGF5b3V0XG4gICAgICAgICAgICAgICAgICAgIGJhbm5lclN1Yj17dGhpcy5wcm9wcy50eXBlID09PSBcIkhvbW1lXCIgPyBTZWN0aW9uMURhdGFbMF0uYmFubmVyX3N1YnRpdGxlWzBdLnRleHQgOiB0aGlzLnByb3BzLnR5cGUgPT09IFwiRmVtbWVcIiA/IFNlY3Rpb24xRGF0YVsxXS5iYW5uZXJfc3VidGl0bGVbMF0udGV4dCA6IFNlY3Rpb24xRGF0YVsyXS5iYW5uZXJfc3VidGl0bGVbMF0udGV4dH1cbiAgICAgICAgICAgICAgICAgICAgYmFubmVyVGl0bGU9e3RoaXMucHJvcHMudHlwZSA9PT0gXCJIb21tZVwiID8gU2VjdGlvbjFEYXRhWzBdLmJhbm5lcl90aXRsZVswXS50ZXh0IDogdGhpcy5wcm9wcy50eXBlID09PSBcIkZlbW1lXCIgPyBTZWN0aW9uMURhdGFbMV0uYmFubmVyX3RpdGxlWzBdLnRleHQgOiBTZWN0aW9uMURhdGFbMl0uYmFubmVyX3RpdGxlWzBdLnRleHR9XG4gICAgICAgICAgICAgICAgICAgIGJhbm5lckltYWdlPXt0aGlzLnByb3BzLnR5cGUgPT09IFwiSG9tbWVcIiA/IFNlY3Rpb24xRGF0YVswXS5sYXlvdXRfYmFubmVyIDogdGhpcy5wcm9wcy50eXBlID09PSBcIkZlbW1lXCIgPyBTZWN0aW9uMURhdGFbMV0ubGF5b3V0X2Jhbm5lciA6IFNlY3Rpb24xRGF0YVsyXS5sYXlvdXRfYmFubmVyfVxuICAgICAgICAgICAgICAgICAgICBiYW5uZXJJbWFnZUxlZnQ9e3RoaXMucHJvcHMudHlwZSA9PT0gXCJIb21tZVwiID8gU2VjdGlvbjFEYXRhWzBdLmxheW91dF9iYW5uZXJfbGVmdCA6IHRoaXMucHJvcHMudHlwZSA9PT0gXCJGZW1tZVwiID8gU2VjdGlvbjFEYXRhWzFdLmxheW91dF9iYW5uZXJfbGVmdCA6IFNlY3Rpb24xRGF0YVsyXS5sYXlvdXRfYmFubmVyX2xlZnR9XG4gICAgICAgICAgICAgICAgICAgIHRpdGxlQm9yZGVyPXt0aGlzLnByb3BzLnR5cGUgPT09IFwiSG9tbWVcIiA/IFNlY3Rpb24xRGF0YVswXS5sYXlvdXRfdGl0bGVfYm9yZGVyLnVybCA6IHRoaXMucHJvcHMudHlwZSA9PT0gXCJGZW1tZVwiID8gU2VjdGlvbjFEYXRhWzFdLmxheW91dF90aXRsZV9ib3JkZXIudXJsIDogU2VjdGlvbjFEYXRhWzJdLmxheW91dF90aXRsZV9ib3JkZXIudXJsfVxuXG4gICAgICAgICAgICAgICAgICAgIHRpdGxlPXtNZXRhVGl0bGV9XG4gICAgICAgICAgICAgICAgICAgIGRlc2NyaXB0aW9uPXtNZXRhRGVzY3JpcHRpb259XG4gICAgICAgICAgICAgICAgICAgIG9nVGl0bGU9e1NvY2lhbENhcmREYXRhLm9nX3RpdGxlICYmIFNvY2lhbENhcmREYXRhLm9nX3RpdGxlWzBdLnRleHR9XG4gICAgICAgICAgICAgICAgICAgIG9nRGVzY3JpcHRpb249e1NvY2lhbENhcmREYXRhLm9nX2Rlc2NyaXB0aW9uICYmIFNvY2lhbENhcmREYXRhLm9nX2Rlc2NyaXB0aW9uWzBdLnRleHR9XG4gICAgICAgICAgICAgICAgICAgIG9nSW1hZ2U9e1NvY2lhbENhcmREYXRhLm9nX2ltYWdlfVxuICAgICAgICAgICAgICAgICAgICBvZ1VybD17U29jaWFsQ2FyZERhdGEub2dfdXJsICYmIFNvY2lhbENhcmREYXRhLm9nX3VybFswXS50ZXh0fSA+XG4gICAgICAgICAgICAgICAgICAgIDxkaXY+XG4gICAgICAgICAgICAgICAgICAgICAgICB7LyogPGJ1dHRvbiBvbkNsaWNrPXsoKSA9PiB7IHRoaXMucHJvcHMuZGlzcGF0Y2goZmlsdGVyUHJvZHVjdChcIkhvbW1lXCIpKSB9fSA+RmlsdGVyPC9idXR0b24+ICovfVxuXG5cbiAgICAgICAgICAgICAgICAgICAgICAgIHsvKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLSAqL31cbiAgICAgICAgICAgICAgICAgICAgICAgIHsvKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLSAqL31cbiAgICAgICAgICAgICAgICAgICAgICAgIHsvKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLSAqL31cbiAgICAgICAgICAgICAgICAgICAgICAgIHsvKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLSAqL31cbiAgICAgICAgICAgICAgICAgICAgICAgIHsvKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLSAqL31cbiAgICAgICAgICAgICAgICAgICAgICAgIHsvKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLSAqL31cblxuXG4gICAgICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImZpbHRlci1saXN0XCI+XG5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImRyb3Bkb3duXCI+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPXt0aGlzLnN0YXRlLm9wZW5GaWx0ZXIgPT09IFwib3BlbkNhdGVnb3JpZVwiID8gXCJhY3RpdmUtZmlsdGVyLWl0ZW1cIiA6IFwiZmlsdGVyLWl0ZW1cIn0gICA+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8cCBpZD1cIm9wZW5DYXRlZ29yaWVcIiBvbkNsaWNrPXt0aGlzLm9wZW5UeXBlfSA+Q2F0w6lnb3JpZTwvcD5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHt0aGlzLnN0YXRlLm9wZW5GaWx0ZXIgPT09IFwib3BlbkNhdGVnb3JpZVwiID9cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8aW1nIHNyYz1cIi9zdGF0aWMvaW1hZ2VzL3RyaWFuZ2xlLnN2Z1wiIGFsdD1cImZpbHRlciBqYXVuZSBhcnJvd1wiIGlkPVwib3BlbkNhdGVnb3JpZVwiIG9uQ2xpY2s9e3RoaXMub3BlblR5cGV9IC8+IDpcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8aW1nIHNyYz1cIi9zdGF0aWMvaW1hZ2VzL2ZpbHRlci1hcnJvdy5zdmdcIiBhbHQ9XCJmaWx0ZXIgYXJyb3dcIiBpZD1cIm9wZW5DYXRlZ29yaWVcIiBvbkNsaWNrPXt0aGlzLm9wZW5UeXBlfSAvPn1cblxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiZHJvcGRvd25cIj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9e3RoaXMuc3RhdGUub3BlbkZpbHRlciA9PT0gXCJvcGVuU3R5bGVcIiA/IFwiYWN0aXZlLWZpbHRlci1pdGVtXCIgOiBcImZpbHRlci1pdGVtXCJ9ICAgPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPHAgaWQ9XCJvcGVuU3R5bGVcIiBvbkNsaWNrPXt0aGlzLm9wZW5UeXBlfSA+U3R5bGU8L3A+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB7dGhpcy5zdGF0ZS5vcGVuRmlsdGVyID09PSBcIm9wZW5TdHlsZVwiID9cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8aW1nIHNyYz1cIi9zdGF0aWMvaW1hZ2VzL3RyaWFuZ2xlLnN2Z1wiIGFsdD1cImZpbHRlciBqYXVuZSBhcnJvd1wiIGlkPVwib3BlblN0eWxlXCIgb25DbGljaz17dGhpcy5vcGVuVHlwZX0gLz4gOlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxpbWcgc3JjPVwiL3N0YXRpYy9pbWFnZXMvZmlsdGVyLWFycm93LnN2Z1wiIGFsdD1cImZpbHRlciBhcnJvd1wiIGlkPVwib3BlblN0eWxlXCIgb25DbGljaz17dGhpcy5vcGVuVHlwZX0gLz59XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJkcm9wZG93blwiPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT17dGhpcy5zdGF0ZS5vcGVuRmlsdGVyID09PSBcIm9wZW5NYXJxdWVcIiA/IFwiYWN0aXZlLWZpbHRlci1pdGVtXCIgOiBcImZpbHRlci1pdGVtXCJ9ICAgPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPHAgaWQ9XCJvcGVuTWFycXVlXCIgb25DbGljaz17dGhpcy5vcGVuVHlwZX0gPk1hcnF1ZTwvcD5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHt0aGlzLnN0YXRlLm9wZW5GaWx0ZXIgPT09IFwib3Blbk1hcnF1ZVwiID9cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8aW1nIHNyYz1cIi9zdGF0aWMvaW1hZ2VzL3RyaWFuZ2xlLnN2Z1wiIGFsdD1cImZpbHRlciBqYXVuZSBhcnJvd1wiIGlkPVwib3Blbk1hcnF1ZVwiIG9uQ2xpY2s9e3RoaXMub3BlblR5cGV9IC8+IDpcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8aW1nIHNyYz1cIi9zdGF0aWMvaW1hZ2VzL2ZpbHRlci1hcnJvdy5zdmdcIiBhbHQ9XCJmaWx0ZXIgYXJyb3dcIiBpZD1cIm9wZW5NYXJxdWVcIiBvbkNsaWNrPXt0aGlzLm9wZW5UeXBlfSAvPn1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImRyb3Bkb3duXCI+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPXt0aGlzLnN0YXRlLm9wZW5GaWx0ZXIgPT09IFwib3BlbkZvcm1lXCIgPyBcImFjdGl2ZS1maWx0ZXItaXRlbVwiIDogXCJmaWx0ZXItaXRlbVwifSAgID5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxwIGlkPVwib3BlbkZvcm1lXCIgb25DbGljaz17dGhpcy5vcGVuVHlwZX0gPkZvcm1lPC9wPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAge3RoaXMuc3RhdGUub3BlbkZpbHRlciA9PT0gXCJvcGVuRm9ybWVcIiA/XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPGltZyBzcmM9XCIvc3RhdGljL2ltYWdlcy90cmlhbmdsZS5zdmdcIiBhbHQ9XCJmaWx0ZXIgamF1bmUgYXJyb3dcIiBpZD1cIm9wZW5Gb3JtZVwiIG9uQ2xpY2s9e3RoaXMub3BlblR5cGV9IC8+IDpcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8aW1nIHNyYz1cIi9zdGF0aWMvaW1hZ2VzL2ZpbHRlci1hcnJvdy5zdmdcIiBhbHQ9XCJmaWx0ZXIgYXJyb3dcIiBpZD1cIm9wZW5Gb3JtZVwiIG9uQ2xpY2s9e3RoaXMub3BlblR5cGV9IC8+fVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiZHJvcGRvd25cIj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9e3RoaXMuc3RhdGUub3BlbkZpbHRlciA9PT0gXCJvcGVuQ291bGV1clwiID8gXCJhY3RpdmUtZmlsdGVyLWl0ZW1cIiA6IFwiZmlsdGVyLWl0ZW1cIn0gICA+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8cCBpZD1cIm9wZW5Db3VsZXVyXCIgb25DbGljaz17dGhpcy5vcGVuVHlwZX0gPkNvdWxldXI8L3A+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB7dGhpcy5zdGF0ZS5vcGVuRmlsdGVyID09PSBcIm9wZW5Db3VsZXVyXCIgP1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxpbWcgc3JjPVwiL3N0YXRpYy9pbWFnZXMvdHJpYW5nbGUuc3ZnXCIgYWx0PVwiZmlsdGVyIGphdW5lIGFycm93XCIgaWQ9XCJvcGVuQ291bGV1clwiIG9uQ2xpY2s9e3RoaXMub3BlblR5cGV9IC8+IDpcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8aW1nIHNyYz1cIi9zdGF0aWMvaW1hZ2VzL2ZpbHRlci1hcnJvdy5zdmdcIiBhbHQ9XCJmaWx0ZXIgYXJyb3dcIiBpZD1cIm9wZW5Db3VsZXVyXCIgb25DbGljaz17dGhpcy5vcGVuVHlwZX0gLz59XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJkcm9wZG93blwiPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT17dGhpcy5zdGF0ZS5vcGVuRmlsdGVyID09PSBcIm9wZW5NYXRlcmlhbFwiID8gXCJhY3RpdmUtZmlsdGVyLWl0ZW0gYWN0aXZlLWZpbHRlci1sYXN0LWl0ZW1cIiA6IFwiZmlsdGVyLWl0ZW0gZmlsdGVyLWxhc3QtaXRlbVwifSAgID5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxwIGlkPVwib3Blbk1hdGVyaWFsXCIgb25DbGljaz17dGhpcy5vcGVuVHlwZX0gPk1hdMOpcmlhdTwvcD5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHt0aGlzLnN0YXRlLm9wZW5GaWx0ZXIgPT09IFwib3Blbk1hdGVyaWFsXCIgP1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxpbWcgc3JjPVwiL3N0YXRpYy9pbWFnZXMvdHJpYW5nbGUuc3ZnXCIgYWx0PVwiZmlsdGVyIGphdW5lIGFycm93XCIgaWQ9XCJvcGVuTWF0ZXJpYWxcIiBvbkNsaWNrPXt0aGlzLm9wZW5UeXBlfSAvPiA6XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPGltZyBzcmM9XCIvc3RhdGljL2ltYWdlcy9maWx0ZXItYXJyb3cuc3ZnXCIgYWx0PVwiZmlsdGVyIGFycm93XCIgaWQ9XCJvcGVuTWF0ZXJpYWxcIiBvbkNsaWNrPXt0aGlzLm9wZW5UeXBlfSAvPn1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9kaXY+XG5cblxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHsvKiA8ZGl2IGNsYXNzTmFtZT1cImRyb3Bkb3duXCI+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPXt0aGlzLnN0YXRlLm9wZW5GaWx0ZXIgPT09IFwib3BlblRhaWxsZVwiID8gXCJhY3RpdmUtZmlsdGVyLWl0ZW0gIGFjdGl2ZS1maWx0ZXItbGFzdC1pdGVtIFwiIDogXCJmaWx0ZXItaXRlbSAgZmlsdGVyLWxhc3QtaXRlbVwifSAgID5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxwIGlkPVwib3BlblRhaWxsZVwiIG9uQ2xpY2s9e3RoaXMub3BlblR5cGV9ID5UYWlsbGU8L3A+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB7dGhpcy5zdGF0ZS5vcGVuRmlsdGVyID09PSBcIm9wZW5UYWlsbGVcIiA/XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPGltZyBzcmM9XCIvc3RhdGljL2ltYWdlcy90cmlhbmdsZS5zdmdcIiBhbHQ9XCJmaWx0ZXIgamF1bmUgYXJyb3dcIiBpZD1cIm9wZW5UYWlsbGVcIiBvbkNsaWNrPXt0aGlzLm9wZW5UeXBlfSAvPiA6XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPGltZyBzcmM9XCIvc3RhdGljL2ltYWdlcy9maWx0ZXItYXJyb3cuc3ZnXCIgYWx0PVwiZmlsdGVyIGFycm93XCIgaWQ9XCJvcGVuVGFpbGxlXCIgb25DbGljaz17dGhpcy5vcGVuVHlwZX0gLz59XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvZGl2PiAqL31cblxuICAgICAgICAgICAgICAgICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICAgICAgICAgICAgICAgIHsvKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLSAqL31cbiAgICAgICAgICAgICAgICAgICAgICAgIHsvKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLSAqL31cbiAgICAgICAgICAgICAgICAgICAgICAgIHsvKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLSAqL31cbiAgICAgICAgICAgICAgICAgICAgICAgIHsvKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLSAqL31cbiAgICAgICAgICAgICAgICAgICAgICAgIHsvKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLSAqL31cbiAgICAgICAgICAgICAgICAgICAgICAgIHsvKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLSAqL31cblxuICAgICAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJvcGVuLWZpbHRlci1jb250YWluZXJcIiA+XG5cblxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPXt0aGlzLnN0YXRlLm9wZW5GaWx0ZXIgPT09IFwib3BlbkNhdGVnb3JpZVwiID8gXCJvcGVuLWRyb3Bkb3duLW1lbnVcIiA6IFwiZHJvcGRvd24tbWVudVwifSA+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHtDYXRlZ29yaWVJdGVtc31cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPXt0aGlzLnN0YXRlLm9wZW5GaWx0ZXIgPT09IFwib3BlblN0eWxlXCIgPyBcIm9wZW4tZHJvcGRvd24tbWVudVwiIDogXCJkcm9wZG93bi1tZW51XCJ9ID5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAge1N0eWxlc0l0ZW1zfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuXG5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT17dGhpcy5zdGF0ZS5vcGVuRmlsdGVyID09PSBcIm9wZW5NYXJxdWVcIiA/IFwib3Blbi1kcm9wZG93bi1tZW51IG9wZW4tZHJvcGRvd24tbWVudS1tYXJxdWVzXCIgOiBcImRyb3Bkb3duLW1lbnVcIn0gPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB7TWFycXVlc0l0ZW1zfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9e3RoaXMuc3RhdGUub3BlbkZpbHRlciA9PT0gXCJvcGVuRm9ybWVcIiA/IFwib3Blbi1kcm9wZG93bi1tZW51XCIgOiBcImRyb3Bkb3duLW1lbnVcIn0gPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB7Rm9ybWVJdGVtc31cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPXt0aGlzLnN0YXRlLm9wZW5GaWx0ZXIgPT09IFwib3BlbkNvdWxldXJcIiA/IFwib3Blbi1kcm9wZG93bi1tZW51IG9wZW4tZHJvcGRvd24tbWVudS1jb2xvcnNcIiA6IFwiZHJvcGRvd24tbWVudVwifSA+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHtDb2xvcnNJdGVtc31cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPXt0aGlzLnN0YXRlLm9wZW5GaWx0ZXIgPT09IFwib3Blbk1hdGVyaWFsXCIgPyBcIm9wZW4tZHJvcGRvd24tbWVudVwiIDogXCJkcm9wZG93bi1tZW51XCJ9ID5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAge01hdGVyaWFsSXRlbXN9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT17dGhpcy5zdGF0ZS5vcGVuRmlsdGVyID09PSBcIm9wZW5UYWlsbGVcIiA/IFwib3Blbi1kcm9wZG93bi1tZW51XCIgOiBcImRyb3Bkb3duLW1lbnVcIn0gPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB7VGFpbGxlSXRlbXN9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9kaXY+XG5cblxuXG4gICAgICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cblxuXG4gICAgICAgICAgICAgICAgICAgICAgICB7LyogLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tb3Blbi1kcm9wZG93bi1tZW51LWJvdHRvbS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0gKi99XG4gICAgICAgICAgICAgICAgICAgICAgICB7LyogLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0gKi99XG4gICAgICAgICAgICAgICAgICAgICAgICB7LyogLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0gKi99XG5cblxuICAgICAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJvcGVuLWZpbHRlci1jb250YWluZXJcIiA+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJvcGVuLWRyb3Bkb3duLW1lbnUgb3Blbi1kcm9wZG93bi1tZW51LWJvdHRvbVwiID5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAge0NhdGVnb3JpZUl0ZW1zQm90dG9tfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB7U3R5bGVzSXRlbXNCb3R0b219XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHtNYXJxdWVzSXRlbXNCb3R0b219XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHtGb3JtZUl0ZW1zQm90dG9tfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB7Q29sb3JzSXRlbXNCb3R0b219XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHtNYXRlcmlhbEl0ZW1zQm90dG9tfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB7VGFpbGxlSXRlbXNCb3R0b219XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxwIHN0eWxlPXt7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBkaXNwbGF5OiB0aGlzLnByb3BzLmZpbHRlcmVkUHJvZHVjdEFycmF5Lmxlbmd0aCA9PT0gdGhpcy5wcm9wcy5wcm9kdWN0cy5sZW5ndGggPyAnbm9uZScgOiAnYmxvY2snLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbWFyZ2luQm90dG9tOiBcIjMuNSVcIixcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGN1cnNvcjogXCJwb2ludGVyXCIsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjb2xvcjogXCJ2YXIoLS1kYXJrLWdyZXkpXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfX0gb25DbGljaz17KCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy5wcm9wcy5kaXNwYXRjaChyZXNldCgpKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMucmVzZXRJdGVtcygpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9fT5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIFLDqWluaXRpYWxpc2VyIHRvdXMgbGVzIGZpbHRyZXM8L3A+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuXG5cbiAgICAgICAgICAgICAgICAgICAgICAgIHsvKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLSAqL31cbiAgICAgICAgICAgICAgICAgICAgICAgIHsvKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLSAqL31cbiAgICAgICAgICAgICAgICAgICAgICAgIHsvKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLSAqL31cblxuXG4gICAgICAgICAgICAgICAgICAgICAgICA8dWwgY2xhc3NOYW1lPVwicHJvZHVjdC1saXN0XCIgPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHtwcm9kdWN0TGlzdH1cbiAgICAgICAgICAgICAgICAgICAgICAgIDwvdWw+XG4gICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgICAgICAgICAgIDxzdHlsZSBnbG9iYWwganN4PlxuICAgICAgICAgICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGBcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAvKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0gKi9cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAvKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0gKi9cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAvKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0gKi9cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAvKiAtLS0tLS0tLS0tLS0tLS1Qcm9kdWN0cy0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0gKi9cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAucHJvZHVjdC1saXN0IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHdpZHRoOiA4MHZ3O1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbWFyZ2luOiA1JSAxMHZ3O1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGZsZXgtd3JhcDogd3JhcDtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGp1c3RpZnktY29udGVudDogc3BhY2UtYXJvdW5kO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcGFkZGluZzogMDtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGxpc3Qtc3R5bGUtdHlwZTogbm9uZTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgLnByb2R1Y3QtbGlzdCBsaXtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB3aWR0aDogNDUlO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgLnByb2R1Y3QtbGlzdC1pdGVtIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjZjJmMmVkO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYm94LXNpemluZzogYm9yZGVyLWJveDtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG1hcmdpbi1ib3R0b206IDE1JTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGJvcmRlcjogMnB4IHNvbGlkIHRyYW5zcGFyZW50O1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY3Vyc29yOiBwb2ludGVyO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcG9zaXRpb246IHJlbGF0aXZlO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgb3ZlcmZsb3c6IGhpZGRlbjtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAucHJvZHVjdC1saXN0LWl0ZW0taW1hZ2Uge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB3aWR0aDogMTAwJTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcG9zaXRpb246IHJlbGF0aXZlO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBib3JkZXI6IDJweCBzb2xpZCB0cmFuc3BhcmVudDtcblxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIC5wcm9kdWN0LWxpc3QtaXRlbTpob3ZlciB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGJvcmRlcjogMnB4IHNvbGlkICMxNDM5MzE7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgLnByb2R1Y3QtbGlzdC1pdGVtLWltYWdlIGltZ3tcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgd2lkdGg6IDEwMCU7ICAgICBcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbWFyZ2luLXRvcDogLTclO1xuXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgLnJlZi1tYXJxdWV7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG1hcmdpbi10b3A6IC0xNSU7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGZvbnQtZmFtaWx5OiBBdmVydGE7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGZvbnQtc2l6ZTogMThweDtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZm9udC13ZWlnaHQ6IGJvbGQ7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGZvbnQtc3RyZXRjaDogbm9ybWFsO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBmb250LXN0eWxlOiBub3JtYWw7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGxpbmUtaGVpZ2h0OiAyLjU7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGxldHRlci1zcGFjaW5nOiBub3JtYWw7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNvbG9yOiAjMDAwMDAwO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB6LWluZGV4OiAxO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIC5wcm9kdWN0LWxpc3QtaXRlbSAuY291bGV1ci1jb250YWluZXJ7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHdpZHRoOiA4MCU7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBtYXJnaW46IDIwcHggMDtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAuY291bGV1ci10YWd7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG1hcmdpbi10b3A6IC0zJTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZm9udC1zaXplOiAxN3B4O1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBmb250LXdlaWdodDogbm9ybWFsO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBmb250LXN0cmV0Y2g6IG5vcm1hbDtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZm9udC1zdHlsZTogbm9ybWFsO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBsaW5lLWhlaWdodDogMS4wNjtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbGV0dGVyLXNwYWNpbmc6IG5vcm1hbDtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY29sb3I6IHZhcigtLWRhcmstZ3JleSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICBtYXJnaW4tYm90dG9tOiAwJTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHotaW5kZXg6IDE7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgICAgICAgICAgICBcblxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIC5wcm9kdWN0LWxpc3QtaXRlbSAuY291bGV1ci1jb250YWluZXIgaW1ne1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB3aWR0aDogMThweDtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaGVpZ2h0OiAxOHB4O1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBtYXJnaW46IDAgMTIuNXB4O1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgei1pbmRleDogMTtcblxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAubm8tcmVzdWx0IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG1hcmdpbjogMTAwcHggMDtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGZvbnQtc2l6ZTogMjVweDtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIFxuICAgICAgICAgICAgICAgICAgICAvKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0gKi9cbiAgICAgICAgICAgICAgICAgICAgLyogLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tICovXG4gICAgICAgICAgICAgICAgICAgIC8qIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLSAqL1xuICAgICAgICAgICAgICAgICAgICAvKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0gKi9cbiAgICAgICAgICAgICAgICAgICAgLyogLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tICovXG4gICAgICAgICAgICAgICAgICAgIC8qIC0tLS0tLS0tLS0tLS0tLS0tLS0tIEZpbHRlciAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0gKi9cblxuICAgICAgICAgICAgICAgICAgICAuZmlsdGVyLWxpc3Qge1xuICAgICAgICAgICAgICAgICAgICAgIG1hcmdpbjogNSUgMCAyJSAwO1xuICAgICAgICAgICAgICAgICAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICAgICAgICAgICAgICAgICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gICAgICAgICAgICAgICAgICAgICAgcG9zaXRpb246IHJlbGF0aXZlO1xuICAgICAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICAgICAgLmZpbHRlci1pdGVtIHtcbiAgICAgICAgICAgICAgICAgICAgICBoZWlnaHQ6IDIwcHg7XG4gICAgICAgICAgICAgICAgICAgICAgcGFkZGluZy1yaWdodDogNDBweDtcbiAgICAgICAgICAgICAgICAgICAgICBtYXJnaW4tbGVmdDogNDBweDtcbiAgICAgICAgICAgICAgICAgICAgICBib3JkZXItcmlnaHQ6IHNvbGlkIDJweCB2YXIoLS1tYW5nbyk7XG4gICAgICAgICAgICAgICAgICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgICAgICAgICAgICAgICAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgICAgICAgICAgICAgICAgICAgIGN1cnNvcjogcG9pbnRlcjtcbiAgICAgICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgICAgIC5maWx0ZXItaXRlbSBwIHsgICAgICAgICAgICBcbiAgICAgICAgICAgICAgICAgICAgZm9udC1mYW1pbHk6IEF2ZXJ0YTtcbiAgICAgICAgICAgICAgICAgICAgZm9udC1zaXplOiAxNnB4O1xuICAgICAgICAgICAgICAgICAgICBmb250LXdlaWdodDogbm9ybWFsO1xuICAgICAgICAgICAgICAgICAgICBmb250LXN0eWxlOiBub3JtYWw7XG4gICAgICAgICAgICAgICAgICAgIGZvbnQtc3RyZXRjaDogbm9ybWFsO1xuICAgICAgICAgICAgICAgICAgICBsaW5lLWhlaWdodDogMi41O1xuICAgICAgICAgICAgICAgICAgICBsZXR0ZXItc3BhY2luZzogbm9ybWFsO1xuICAgICAgICAgICAgICAgICAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gICAgICAgICAgICAgICAgICAgIGNvbG9yOiB2YXIoLS1kYXJrLWdyZXkpO1xuICAgICAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICAgICAgLmZpbHRlci1sYXN0LWl0ZW0ge1xuICAgICAgICAgICAgICAgICAgICAgIGJvcmRlcjogbm9uZTtcbiAgICAgICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgICAgIC5maWx0ZXItaXRlbSBpbWcsIC5maWx0ZXItbGFzdC1pdGVtIGltZyB7XG4gICAgICAgICAgICAgICAgICAgICAgbWFyZ2luLWxlZnQ6IDVweDtcbiAgICAgICAgICAgICAgICAgICAgICB3aWR0aDogMTBweDtcbiAgICAgICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgICAgIC5hY3RpdmUtZmlsdGVyLWl0ZW0ge1xuICAgICAgICAgICAgICAgICAgICAgIGhlaWdodDogMjBweDtcbiAgICAgICAgICAgICAgICAgICAgICBwYWRkaW5nLXJpZ2h0OiA0MHB4O1xuICAgICAgICAgICAgICAgICAgICAgIG1hcmdpbi1sZWZ0OiA0MHB4O1xuICAgICAgICAgICAgICAgICAgICAgIGJvcmRlci1yaWdodDogc29saWQgMnB4IHZhcigtLW1hbmdvKTtcbiAgICAgICAgICAgICAgICAgICAgICBkaXNwbGF5OiBmbGV4O1xuICAgICAgICAgICAgICAgICAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgICAgICAgICAgICAgICAgICAgY3Vyc29yOiBwb2ludGVyO1xuICAgICAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICAgICAgLmFjdGl2ZS1maWx0ZXItaXRlbSBwIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGZvbnQtZmFtaWx5OiBBdmVydGE7XG4gICAgICAgICAgICAgICAgICAgICAgICBmb250LXNpemU6IDE2cHg7XG4gICAgICAgICAgICAgICAgICAgICAgICBmb250LXdlaWdodDogbm9ybWFsO1xuICAgICAgICAgICAgICAgICAgICAgICAgZm9udC1zdHlsZTogbm9ybWFsO1xuICAgICAgICAgICAgICAgICAgICAgICAgZm9udC1zdHJldGNoOiBub3JtYWw7XG4gICAgICAgICAgICAgICAgICAgICAgICBsaW5lLWhlaWdodDogMi41O1xuICAgICAgICAgICAgICAgICAgICAgICAgbGV0dGVyLXNwYWNpbmc6IG5vcm1hbDtcbiAgICAgICAgICAgICAgICAgICAgICAgIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbG9yOiB2YXIoLS1tYW5nbyk7XG4gICAgICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgICAgICAuYWN0aXZlLWZpbHRlci1pdGVtIGltZyB7XG4gICAgICAgICAgICAgICAgICAgICAgZmlsbDogd2hpdGU7XG4gICAgICAgICAgICAgICAgICAgICAgbWFyZ2luLWxlZnQ6IDVweDtcbiAgICAgICAgICAgICAgICAgICAgICB3aWR0aDogMTBweDtcbiAgICAgICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgICAgIC5hY3RpdmUtZmlsdGVyLWxhc3QtaXRlbSB7XG4gICAgICAgICAgICAgICAgICAgICAgYm9yZGVyOiBub25lO1xuICAgICAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICAgICAgLyogLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0gKi9cblxuICAgICAgICAgICAgICAgICAgICAuZHJvcGRvd24tbWVudSB7XG4gICAgICAgICAgICAgICAgICAgICAgZGlzcGxheTogbm9uZTtcbiAgICAgICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgICAgIC5vcGVuLWRyb3Bkb3duLW1lbnUge1xuICAgICAgICAgICAgICAgICAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgICAgICAvKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0gKi9cblxuXG4gICAgICAgICAgICAgICAgICAgIC5vcGVuLWRyb3Bkb3duLW1lbnUtYm90dG9tIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICAgICAgICAgICAgICAgICAgICBtYXJnaW4tdG9wOiAzJTtcbiAgICAgICAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICAgICAgLmRyb3Bkb3duLWl0ZW0tYm90dG9tIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHBhZGRpbmc6IDAlIDIlO1xuICAgICAgICAgICAgICAgICAgICAgICAgbWFyZ2luLXJpZ2h0OiAzNXB4OyBcbiAgICAgICAgICAgICAgICAgICAgICAgIGZsZXgtZGlyZWN0aW9uOiByb3c7XG4gICAgICAgICAgICAgICAgICAgICAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgICAgICAgICAgICAgICAgICAgICAganVzdGlmeS1jb250ZW50OiBzcGFjZS1ldmVubHk7XG4gICAgICAgICAgICAgICAgICAgICAgICBib3JkZXI6IDFweCBzb2xpZCAjZmZiZjAwMDA7XG4gICAgICAgICAgICAgICAgICAgICAgICBjdXJzb3I6IHBvaW50ZXI7XG4gICAgICAgICAgICAgICAgICAgICAgICB3aWR0aDogZml0LWNvbnRlbnQ7XG4gICAgICAgICAgICAgICAgICAgICAgICB3aGl0ZS1zcGFjZTogbm93cmFwO1xuICAgICAgICAgICAgICAgICAgICAgICAgbWFyZ2luLWJvdHRvbTogMiU7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgLmRyb3Bkb3duLWl0ZW0tYm90dG9tIHB7XG4gICAgICAgICAgICAgICAgICAgICAgICBmb250LWZhbWlseTogQXZlcnRhO1xuICAgICAgICAgICAgICAgICAgICAgICAgZm9udC1zaXplOiAxNnB4O1xuICAgICAgICAgICAgICAgICAgICAgICAgZm9udC13ZWlnaHQ6IG5vcm1hbDtcbiAgICAgICAgICAgICAgICAgICAgICAgIGZvbnQtc3R5bGU6IG5vcm1hbDtcbiAgICAgICAgICAgICAgICAgICAgICAgIGZvbnQtc3RyZXRjaDogbm9ybWFsO1xuICAgICAgICAgICAgICAgICAgICAgICAgbGluZS1oZWlnaHQ6IDIuNTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGxldHRlci1zcGFjaW5nOiBub3JtYWw7XG4gICAgICAgICAgICAgICAgICAgICAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gICAgICAgICAgICAgICAgICAgICAgICBjb2xvcjogdmFyKC0tZGFyay1ncmV5KTtcbiAgICAgICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgICAgIC5vcGVuLWRyb3Bkb3duLW1lbnUtYm90dG9tIC5kcm9wLWRvd24taXRlbS1pbWctbWFycXVlc3tcbiAgICAgICAgICAgICAgICAgICAgICAgIHdpZHRoOiA4MHB4O1xuICAgICAgICAgICAgICAgICAgICAgICAgaGVpZ2h0OiA3MnB4O1xuICAgICAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICAgICAgLm9wZW4tZHJvcGRvd24tbWVudS1ib3R0b20gaW1ne1xuICAgICAgICAgICAgICAgICAgICAgICAgcGFkZGluZzogMCA1JTtcbiAgICAgICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgICAgIC5vcGVuLWRyb3Bkb3duLW1lbnUtYm90dG9tIC5maWx0ZXItc2VsZWN0ZWR7XG4gICAgICAgICAgICAgICAgICAgICAgICB3aWR0aDogZml0LWNvbnRlbnQ7XG4gICAgICAgICAgICAgICAgICAgICAgICB3aGl0ZS1zcGFjZTogbm93cmFwO1xuICAgICAgICAgICAgICAgICAgICAgICAgYmFja2dyb3VuZC1jb2xvcjogdHJhbnNwYXJlbnQ7XG4gICAgICAgICAgICAgICAgICAgICAgICBib3JkZXI6IDFweCBzb2xpZCBibGFjaztcbiAgICAgICAgICAgICAgICAgICAgfSAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBcblxuICAgICAgICAgICAgICAgICAgICAub3Blbi1kcm9wZG93bi1tZW51LWJvdHRvbSAuZmlsdGVyLXNlbGVjdGVkOmhvdmVye1xuICAgICAgICAgICAgICAgICAgICAgICAgYm9yZGVyOiAxcHggc29saWQgYmxhY2s7XG4gICAgICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgICAgICAvKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0gKi9cblxuICAgICAgICAgICAgICAgICAgICAgXG4gICAgICAgICAgICAgICAgICAgIC5vcGVuLWZpbHRlci1jb250YWluZXIge1xuICAgICAgICAgICAgICAgICAgICAgIHdpZHRoOiA4MHZ3O1xuICAgICAgICAgICAgICAgICAgICAgIG1hcmdpbjogMCAxMCU7XG4gICAgICAgICAgICAgICAgICAgIH0gXG5cbiAgICAgICAgICAgICAgICAgICAgXG4gICAgICAgICAgICAgICAgICAgIC5vcGVuLWRyb3Bkb3duLW1lbnUge1xuICAgICAgICAgICAgICAgICAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICAgICAgICAgICAgICAgICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gICAgICAgICAgICAgICAgICAgICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICAgICAgICAgICAgICAgICAgICBmbGV4LWZsb3c6IHdyYXA7XG4gICAgICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgICAgICAub3Blbi1kcm9wZG93bi1tZW51LXN0eWxlIHtcbiAgICAgICAgICAgICAgICAgICAgICBmbGV4LWZsb3c6IG5vd3JhcDtcbiAgICAgICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgICAgIC5kcm9wZG93bi1pdGVtIHtcbiAgICAgICAgICAgICAgICAgICAgICBwYWRkaW5nOiAxJTtcbiAgICAgICAgICAgICAgICAgICAgICBtYXJnaW4tYm90dG9tOiAxJTtcbiAgICAgICAgICAgICAgICAgICAgICBtYXJnaW4tcmlnaHQ6IDM1cHg7XG4gICAgICAgICAgICAgICAgICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgICAgICAgICAgICAgICAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICAgICAgICAgICAgICAgICAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgICAgICAgICAgICAgICAgICAganVzdGlmeS1jb250ZW50OiBmbGV4LXN0YXJ0O1xuICAgICAgICAgICAgICAgICAgICAgIGJvcmRlcjogMXB4IHNvbGlkICNmZmJmMDAwMDtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICBcblxuICAgICAgICAgICAgICAgICAgICAuZHJvcGRvd24taXRlbSAuZmlsdGVyLWlucHV0IHtcbiAgICAgICAgICAgICAgICAgICAgICBmb250LXNpemU6IDIwcHg7XG4gICAgICAgICAgICAgICAgICAgICAgZm9udC13ZWlnaHQ6IG5vcm1hbDtcbiAgICAgICAgICAgICAgICAgICAgICBmb250LXN0eWxlOiBub3JtYWw7XG4gICAgICAgICAgICAgICAgICAgICAgZm9udC1zdHJldGNoOiBub3JtYWw7XG4gICAgICAgICAgICAgICAgICAgICAgbGluZS1oZWlnaHQ6IG5vcm1hbDtcbiAgICAgICAgICAgICAgICAgICAgICBsZXR0ZXItc3BhY2luZzogMC40cHg7XG4gICAgICAgICAgICAgICAgICAgICAgdGV4dC1hbGlnbjogY2VudGVyO1xuICAgICAgICAgICAgICAgICAgICAgIGNvbG9yOiAjMzMzMzMzO1xuICAgICAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICAgICAgLmRyb3Bkb3duLWl0ZW0gcHtcbiAgICAgICAgICAgICAgICAgICAgICAgIG1hcmdpbjogMDtcbiAgICAgICAgICAgICAgICAgICAgICAgIGZvbnQtZmFtaWx5OiBBdmVydGE7XG4gICAgICAgICAgICAgICAgICAgICAgICBmb250LXNpemU6IDE2cHg7XG4gICAgICAgICAgICAgICAgICAgICAgICBmb250LXdlaWdodDogbm9ybWFsO1xuICAgICAgICAgICAgICAgICAgICAgICAgZm9udC1zdHlsZTogbm9ybWFsO1xuICAgICAgICAgICAgICAgICAgICAgICAgZm9udC1zdHJldGNoOiBub3JtYWw7XG4gICAgICAgICAgICAgICAgICAgICAgICBsaW5lLWhlaWdodDogMi41O1xuICAgICAgICAgICAgICAgICAgICAgICAgbGV0dGVyLXNwYWNpbmc6IG5vcm1hbDtcbiAgICAgICAgICAgICAgICAgICAgICAgIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbG9yOiB2YXIoLS1kYXJrLWdyZXkpO1xuICAgICAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICAgICAgLmRyb3Bkb3duLWl0ZW06aG92ZXIge1xuICAgICAgICAgICAgICAgICAgICAgIGN1cnNvcjogcG9pbnRlcjtcbiAgICAgICAgICAgICAgICAgICAgICBib3JkZXI6IDFweCBzb2xpZCB2YXIoLS1tYW5nbyk7XG4gICAgICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgICAgICAuZHJvcGRvd24taXRlbSBpbWcge1xuICAgICAgICAgICAgICAgICAgICAgIG1hcmdpbi1ib3R0b206IDUlO1xuICAgICAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICAgICAgLmRyb3Bkb3duLWl0ZW0gLmRyb3AtZG93bi1pdGVtLWltZyB7XG4gICAgICAgICAgICAgICAgICAgICAgd2lkdGg6IDYwcHg7XG4gICAgICAgICAgICAgICAgICAgICAgaGVpZ2h0OiAzMHB4O1xuICAgICAgICAgICAgICAgICAgICAgIG1hcmdpbi1ib3R0b206IDE1cHg7XG4gICAgICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgICAgICAuZHJvcGRvd24taXRlbSAuZHJvcC1kb3duLWl0ZW0taW1nLXRhaWxsZXMge1xuICAgICAgICAgICAgICAgICAgICAgICAgd2lkdGg6IGF1dG87XG4gICAgICAgICAgICAgICAgICAgICAgICBoZWlnaHQ6IGF1dG87XG4gICAgICAgICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgICAgIC5vcGVuLWRyb3Bkb3duLW1lbnUtbWFycXVlcyAuZHJvcC1kb3duLWl0ZW0taW1ne1xuICAgICAgICAgICAgICAgICAgICAgICAgd2lkdGg6IDg4cHg7XG4gICAgICAgICAgICAgICAgICAgICAgICBoZWlnaHQ6IGF1dG87XG4gICAgICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgICAgICAuZHJvcGRvd24taXRlbSAuZHJvcC1kb3duLWZvcm1lLWltZyB7XG4gICAgICAgICAgICAgICAgICAgICAgd2lkdGg6IDYwcHg7XG4gICAgICAgICAgICAgICAgICAgICAgaGVpZ2h0OiAyMHB4O1xuICAgICAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICAgICAgLmRyb3Bkb3duLWl0ZW0gLmNvbG9yLWZpbHRlci1pbWFnZSB7XG4gICAgICAgICAgICAgICAgICAgICAgd2lkdGg6IDIwcHg7XG4gICAgICAgICAgICAgICAgICAgICAgaGVpZ2h0OiAyMHB4O1xuICAgICAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICAgICAgLyogLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0gKi9cblxuICAgICAgICAgICAgICAgICAgICAuZmlsdGVyLWlucHV0IHtcbiAgICAgICAgICAgICAgICAgICAgICBkaXNwbGF5OiBub25lO1xuICAgICAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICAgICAgLmZpbHRlci1zZWxlY3RlZCB7XG4gICAgICAgICAgICAgICAgICAgICAgYmFja2dyb3VuZC1jb2xvcjogI2YyZjJlZDsgICAgICAgICAgICAgICAgICAgICAgXG4gICAgICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgICAgICAuZmlsdGVyLXNlbGVjdGVkOmhvdmVyIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGJvcmRlcjogMXB4IHNvbGlkIHRyYW5zcGFyZW50O1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICBgXG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIDwvc3R5bGU+XG5cbiAgICAgICAgICAgICAgICA8L0xheW91dD5cbiAgICAgICAgICAgIDwvUmVhY3QuRnJhZ21lbnQgPlxuICAgICAgICApO1xuICAgIH1cbn1cblxuXG5leHBvcnQgZGVmYXVsdCBjb25uZWN0KG1hcFN0YXRlVG9Qcm9wcykoUGFnZUx1bmV0dGVzKTsiXX0= */\n/*@ sourceURL=/home/zamama/code/01-Projects/01-NextJsWebsites/la-rochelle-optique/pages/lunettes-genre.js */")));
    }
  }], [{
    key: "getInitialProps",
    value: function () {
      var _getInitialProps = Object(_babel_runtime_corejs2_helpers_esm_asyncToGenerator__WEBPACK_IMPORTED_MODULE_1__["default"])(
      /*#__PURE__*/
      _babel_runtime_corejs2_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.mark(function _callee(_ref) {
        var req, res, query, type, request, jrequest, initialProducts, apiEndpoint, API, response, MetaTitle, MetaDescription, SocialCardData, Section1Data;
        return _babel_runtime_corejs2_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.wrap(function _callee$(_context) {
          while (1) {
            switch (_context.prev = _context.next) {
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
                return prismic_javascript__WEBPACK_IMPORTED_MODULE_12___default.a.api(apiEndpoint);

              case 14:
                API = _context.sent;
                _context.next = 17;
                return API.query(prismic_javascript__WEBPACK_IMPORTED_MODULE_12___default.a.Predicates.at('document.type', 'page_lunettes'));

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
          }
        }, _callee);
      }));

      function getInitialProps(_x) {
        return _getInitialProps.apply(this, arguments);
      }

      return getInitialProps;
    }()
  }]);

  return PageLunettes;
}(react__WEBPACK_IMPORTED_MODULE_14___default.a.Component);

/* harmony default export */ __webpack_exports__["default"] = (Object(react_redux__WEBPACK_IMPORTED_MODULE_15__["connect"])(mapStateToProps)(PageLunettes));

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
} // Handle HTTP errors since fetch won't.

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

/***/ 3:
/*!***************************************!*\
  !*** multi ./pages/lunettes-genre.js ***!
  \***************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! /home/zamama/code/01-Projects/01-NextJsWebsites/la-rochelle-optique/pages/lunettes-genre.js */"./pages/lunettes-genre.js");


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
//# sourceMappingURL=lunettes-genre.js.map