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
/******/ 	return __webpack_require__(__webpack_require__.s = 12);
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

/***/ 12:
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__("DRbG");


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

/***/ "DRbG":
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_corejs2_core_js_object_set_prototype_of__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__("TRZx");
/* harmony import */ var _babel_runtime_corejs2_core_js_object_set_prototype_of__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_object_set_prototype_of__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_typeof__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__("dhhW");
/* harmony import */ var _babel_runtime_corejs2_core_js_object_get_prototype_of__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__("Bhuq");
/* harmony import */ var _babel_runtime_corejs2_core_js_object_get_prototype_of__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_object_get_prototype_of__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _babel_runtime_corejs2_core_js_object_create__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__("SqZg");
/* harmony import */ var _babel_runtime_corejs2_core_js_object_create__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_object_create__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _babel_runtime_corejs2_core_js_symbol__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__("Z7t5");
/* harmony import */ var _babel_runtime_corejs2_core_js_symbol__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_symbol__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _babel_runtime_corejs2_core_js_object_define_property__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__("hfKm");
/* harmony import */ var _babel_runtime_corejs2_core_js_object_define_property__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_object_define_property__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__("pbKT");
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_asyncToGenerator__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__("O40h");
/* harmony import */ var _babel_runtime_corejs2_core_js_promise__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__("eVuF");
/* harmony import */ var _babel_runtime_corejs2_core_js_promise__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_promise__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__("0iUn");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__("sLSF");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__("MI3g");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__("a7VT");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__("Tit0");
/* harmony import */ var styled_jsx_style__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__("MX0m");
/* harmony import */ var styled_jsx_style__WEBPACK_IMPORTED_MODULE_14___default = /*#__PURE__*/__webpack_require__.n(styled_jsx_style__WEBPACK_IMPORTED_MODULE_14__);
/* harmony import */ var isomorphic_fetch__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__("W+0S");
/* harmony import */ var isomorphic_fetch__WEBPACK_IMPORTED_MODULE_15___default = /*#__PURE__*/__webpack_require__.n(isomorphic_fetch__WEBPACK_IMPORTED_MODULE_15__);
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__("YFqc");
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_16___default = /*#__PURE__*/__webpack_require__.n(next_link__WEBPACK_IMPORTED_MODULE_16__);
/* harmony import */ var prismic_javascript__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__("vNl1");
/* harmony import */ var prismic_javascript__WEBPACK_IMPORTED_MODULE_17___default = /*#__PURE__*/__webpack_require__.n(prismic_javascript__WEBPACK_IMPORTED_MODULE_17__);
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__("4Q3z");
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_18___default = /*#__PURE__*/__webpack_require__.n(next_router__WEBPACK_IMPORTED_MODULE_18__);
/* harmony import */ var _components_Layout__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__("G9T2");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__("cDcd");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_20___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_20__);
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__("h74D");
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_21___default = /*#__PURE__*/__webpack_require__.n(react_redux__WEBPACK_IMPORTED_MODULE_21__);
/* harmony import */ var _store_actions_lunettes__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__("yr/T");















function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = _babel_runtime_corejs2_core_js_object_define_property__WEBPACK_IMPORTED_MODULE_5___default.a || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof _babel_runtime_corejs2_core_js_symbol__WEBPACK_IMPORTED_MODULE_4___default.a ? _babel_runtime_corejs2_core_js_symbol__WEBPACK_IMPORTED_MODULE_4___default.a : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return _babel_runtime_corejs2_core_js_object_define_property__WEBPACK_IMPORTED_MODULE_5___default()(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = _babel_runtime_corejs2_core_js_object_create__WEBPACK_IMPORTED_MODULE_3___default()(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = _babel_runtime_corejs2_core_js_object_get_prototype_of__WEBPACK_IMPORTED_MODULE_2___default.a, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = _babel_runtime_corejs2_core_js_object_create__WEBPACK_IMPORTED_MODULE_3___default()(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == Object(_babel_runtime_corejs2_helpers_esm_typeof__WEBPACK_IMPORTED_MODULE_1__[/* default */ "a"])(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator.return && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(Object(_babel_runtime_corejs2_helpers_esm_typeof__WEBPACK_IMPORTED_MODULE_1__[/* default */ "a"])(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return _babel_runtime_corejs2_core_js_object_set_prototype_of__WEBPACK_IMPORTED_MODULE_0___default.a ? _babel_runtime_corejs2_core_js_object_set_prototype_of__WEBPACK_IMPORTED_MODULE_0___default()(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = _babel_runtime_corejs2_core_js_object_create__WEBPACK_IMPORTED_MODULE_3___default()(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = _babel_runtime_corejs2_core_js_promise__WEBPACK_IMPORTED_MODULE_8___default.a); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, catch: function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function _callSuper(t, o, e) { return o = Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_12__[/* default */ "a"])(o), Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_11__[/* default */ "a"])(t, _isNativeReflectConstruct() ? _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_6___default()(o, e || [], Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_12__[/* default */ "a"])(t).constructor) : o.apply(t, e)); }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_6___default()(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }





// import "../static/css/Lunettes.css"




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
    selectedMarqueOptions: state.products.selectedMarqueOptions
  };
}
;
var PageLunettes = /*#__PURE__*/function (_React$Component) {
  function PageLunettes(props) {
    var _this;
    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_9__[/* default */ "a"])(this, PageLunettes);
    _this = _callSuper(this, PageLunettes, [props]);
    _this.state = {
      openFilter: [],
      products: props.initialProducts,
      mobileFilterOpen: false
    };
    _this.openType = _this.openType.bind(_this);
    _this.handleFliter = _this.handleFliter.bind(_this);
    _this.openMobileFilter = _this.openMobileFilter.bind(_this);
    _this.closeMobileFilter = _this.closeMobileFilter.bind(_this);
    return _this;
  }
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_13__[/* default */ "a"])(PageLunettes, _React$Component);
  return Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_10__[/* default */ "a"])(PageLunettes, [{
    key: "openMobileFilter",
    value: function openMobileFilter() {
      window.scrollTo(0, 0);
      this.setState({
        mobileFilterOpen: true
      });
    }
  }, {
    key: "closeMobileFilter",
    value: function closeMobileFilter() {
      this.setState({
        mobileFilterOpen: false
      });
    }
  }, {
    key: "componentDidMount",
    value: function componentDidMount() {
      var _this2 = this;
      this.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_22__[/* fetchProductsOutlet */ "i"])("outlet")).then(function () {
        _this2.handleFliter();
      });
    }
  }, {
    key: "resetItems",
    value: function resetItems() {
      var _this3 = this;
      window.scrollTo(0, 0);
      this.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_22__[/* fetchProductsOutlet */ "i"])("outlet")).then(function () {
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
        Ludique = _this$props.Ludique,
        Classique = _this$props.Classique,
        Mode = _this$props.Mode,
        Minimaliste = _this$props.Minimaliste,
        Sport = _this$props.Sport,
        Habille = _this$props.Habille,
        Retro = _this$props.Retro,
        Vintage = _this$props.Vintage,
        Glamour = _this$props.Glamour;
      var _this$props2 = this.props,
        Optique = _this$props2.Optique,
        Solaire = _this$props2.Solaire;
      var _this$props3 = this.props,
        Acetate = _this$props3.Acetate,
        Metal = _this$props3.Metal,
        Bois = _this$props3.Bois,
        Serpent = _this$props3.Serpent,
        Cuir = _this$props3.Cuir,
        Plastique = _this$props3.Plastique;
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
        Mat = _this$props5.Mat,
        Miel = _this$props5.Miel,
        Nude = _this$props5.Nude;
      var _this$props6 = this.props,
        Pantos = _this$props6.Pantos,
        Rectangle = _this$props6.Rectangle,
        Carree = _this$props6.Carree,
        Ronde = _this$props6.Ronde,
        Papillon = _this$props6.Papillon,
        Ovale = _this$props6.Ovale;
      var _this$props7 = this.props,
        AnneEtValentin = _this$props7.AnneEtValentin,
        Blake = _this$props7.Blake,
        Dabrach = _this$props7.Dabrach,
        Gaston = _this$props7.Gaston,
        Lgr = _this$props7.Lgr,
        Mykita = _this$props7.Mykita,
        OliverPeoples = _this$props7.OliverPeoples,
        Theo = _this$props7.Theo,
        Ww = _this$props7.Ww;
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
      if (Ludique || Classique || Mode || Minimaliste || Sport || Habille || Retro || Vintage || Glamour) {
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
      if (Acetate || Metal || Bois || Serpent || Cuir || Plastique) {
        products = products.filter(function (oneProduct) {
          return selectedMaterialOptions.some(function (oneCat) {
            return oneProduct.Materiau.includes(oneCat);
          });
        });
      }
      if (Chrome || Cuivre || Gun || Mat || Miel || Nude || Bleu || Vert || Jaune || Noir || Orange || Argentee || EcailleFoncee || Creme || Transparent || Marron || Rose || Rouge || Doree || EcailleClaire) {
        products = products.filter(function (oneProduct) {
          return selectedCouleurOptions.some(function (oneCat) {
            return oneProduct.Couleur.includes(oneCat);
          });
        });
      }
      if (Pantos || Rectangle || Carree || Ronde || Papillon || Ovale) {
        products = products.filter(function (oneProduct) {
          return selectedFormeOptions.some(function (oneCat) {
            return oneProduct.Forme.includes(oneCat);
          });
        });
      }
      if (AnneEtValentin || Blake || Dabrach || Gaston || Lgr || Mykita || OliverPeoples || Theo || Ww) {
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
      this.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_22__[/* filteredProductArray */ "k"])(products));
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
      this.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_22__[/* filtertag */ "l"])(name, checked));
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
          _this4.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_22__[/* filterProduct */ "j"])("Style", selectedStyleOptions));
        } else if (dataset.filter === "Style" && !checked) {
          selectedStyleOptions = selectedStyleOptions.filter(function (oneValue) {
            return oneValue !== value;
          });
          _this4.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_22__[/* filterProduct */ "j"])("Style", selectedStyleOptions));
        }

        //Categories array retrieval for type categorie of the selected product
        if (dataset.filter === "Categorie" && checked) {
          selectedCategorieOptions.push(value);
          _this4.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_22__[/* filterProduct */ "j"])("Categorie", selectedCategorieOptions));
        } else if (dataset.filter === "Categorie" && !checked) {
          selectedCategorieOptions = selectedCategorieOptions.filter(function (oneValue) {
            return oneValue !== value;
          });
          _this4.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_22__[/* filterProduct */ "j"])("Categorie", selectedCategorieOptions));
        }

        //Material array retrieval for type categorie of the selected product
        if (dataset.filter === "Materiau" && checked) {
          selectedMaterialOptions.push(value);
          _this4.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_22__[/* filterProduct */ "j"])("Materiau", selectedMaterialOptions));
        } else if (dataset.filter === "Materiau" && !checked) {
          selectedMaterialOptions = selectedMaterialOptions.filter(function (oneValue) {
            return oneValue !== value;
          });
          _this4.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_22__[/* filterProduct */ "j"])("Materiau", selectedMaterialOptions));
        }

        //Couleur array retrieval for type categorie of the selected product
        if (dataset.filter === "Couleur" && checked) {
          selectedCouleurOptions.push(value);
          _this4.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_22__[/* filterProduct */ "j"])("Couleur", selectedCouleurOptions));
        } else if (dataset.filter === "Couleur" && !checked) {
          selectedCouleurOptions = selectedCouleurOptions.filter(function (oneValue) {
            return oneValue !== value;
          });
          _this4.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_22__[/* filterProduct */ "j"])("Couleur", selectedCouleurOptions));
        }

        //Forme array retrieval for type categorie of the selected product
        if (dataset.filter === "Forme" && checked) {
          selectedFormeOptions.push(value);
          _this4.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_22__[/* filterProduct */ "j"])("Forme", selectedFormeOptions));
        } else if (dataset.filter === "Forme" && !checked) {
          selectedFormeOptions = selectedFormeOptions.filter(function (oneValue) {
            return oneValue !== value;
          });
          _this4.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_22__[/* filterProduct */ "j"])("Forme", selectedFormeOptions));
        }

        //Taille array retrieval for type categorie of the selected product
        if (dataset.filter === "Taille" && checked) {
          selectedTailleOptions.push(value);
          _this4.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_22__[/* filterProduct */ "j"])("Taille", selectedTailleOptions));
        } else if (dataset.filter === "Taille" && !checked) {
          selectedTailleOptions = selectedTailleOptions.filter(function (oneValue) {
            return oneValue !== value;
          });
          _this4.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_22__[/* filterProduct */ "j"])("Taille", selectedTailleOptions));
        }

        //Marque array retrieval for type categorie of the selected product
        if (dataset.filter === "Marque" && checked) {
          selectedMarqueOptions.push(value);
          _this4.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_22__[/* filterProduct */ "j"])("Marque", selectedMarqueOptions));
        } else if (dataset.filter === "Marque" && !checked) {
          selectedMarqueOptions = selectedMarqueOptions.filter(function (oneValue) {
            return oneValue !== value;
          });
          _this4.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_22__[/* filterProduct */ "j"])("Marque", selectedMarqueOptions));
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
        Optique = _this$props11.Optique,
        Solaire = _this$props11.Solaire;
      var _this$props12 = this.props,
        Acetate = _this$props12.Acetate,
        Metal = _this$props12.Metal,
        Bois = _this$props12.Bois,
        Serpent = _this$props12.Serpent,
        Cuir = _this$props12.Cuir,
        Plastique = _this$props12.Plastique;
      var _this$props13 = this.props,
        Ludique = _this$props13.Ludique,
        Classique = _this$props13.Classique,
        Mode = _this$props13.Mode,
        Minimaliste = _this$props13.Minimaliste,
        Sport = _this$props13.Sport,
        Habille = _this$props13.Habille,
        Retro = _this$props13.Retro,
        Vintage = _this$props13.Vintage,
        Glamour = _this$props13.Glamour;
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
        Mat = _this$props15.Mat,
        Miel = _this$props15.Miel,
        Nude = _this$props15.Nude;
      var _this$props16 = this.props,
        Pantos = _this$props16.Pantos,
        Rectangle = _this$props16.Rectangle,
        Carree = _this$props16.Carree,
        Ronde = _this$props16.Ronde,
        Papillon = _this$props16.Papillon,
        Ovale = _this$props16.Ovale;
      var _this$props17 = this.props,
        AnneEtValentin = _this$props17.AnneEtValentin,
        Blake = _this$props17.Blake,
        Dabrach = _this$props17.Dabrach,
        Gaston = _this$props17.Gaston,
        Lgr = _this$props17.Lgr,
        Mykita = _this$props17.Mykita,
        OliverPeoples = _this$props17.OliverPeoples,
        Theo = _this$props17.Theo,
        Ww = _this$props17.Ww;
      var _this$props18 = this.props,
        Xsmall = _this$props18.Xsmall,
        Small = _this$props18.Small,
        Medium = _this$props18.Medium,
        Large = _this$props18.Large;
      var products = this.state.products;
      var productList = products.map(function (oneProduct, index) {
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("li", {
          ref: _this5.setRef,
          id: oneProduct._id
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_16___default.a, {
          prefetch: true,
          href: "/lunettes-outlet-details?product_id=".concat(oneProduct._id),
          key: oneProduct._id
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("a", {
          style: {
            textDecoration: "none"
          }
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("div", {
          className: "product-list-item"
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("img", {
          src: oneProduct.Photo ? oneProduct.Photo[0].url : "",
          alt: oneProduct.Photo.id
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("h3", null, oneProduct.Reference, " ", oneProduct.Marque), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("p", {
          className: "price-tag"
        }, "150\u20AC ", /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("span", {
          className: "previous-price-tag"
        }, " 250\u20AC "), " "), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("div", {
          className: "mobile-lunettes-outlet-couleur-container"
        }, oneProduct.Couleur.map(function (oneColor) {
          return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("img", {
            style: {
              margin: "0 2%"
            },
            src: "/static/images/AssetsFiltre/Couleur/".concat(oneColor, ".svg"),
            alt: oneColor
          });
        }))))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("div", {
          style: {
            margin: "5% auto",
            width: "50%",
            textAlign: "center"
          },
          className: "snipcart-add-item product__button snip-prod btn",
          "data-item-id": oneProduct._id,
          "data-item-name": oneProduct.Reference,
          "data-item-price": "2",
          "data-item-url": "/lunettes-outlet",
          "data-item-image": oneProduct.Photo[0].url
        }, "Ajouter au panier"));
      });
      // ------------------------------------------------------------------------------------------------------------------
      // ------------------------------------------------------------------------------------------------------------------
      // ------------------------------------------------------------------------------------------------------------------
      // ------------------------------------------------------------------------------------------------------------------
      var Categorie = [{
        name: Optique,
        label: "Optique",
        shownlabel: "Optique"
      }, {
        name: Solaire,
        label: "Solaire",
        shownlabel: "Solaire"
      }];
      var CategorieItems = Categorie.map(function (oneItem) {
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("label", {
          key: oneItem.label,
          className: "dropdown-item ".concat(_this5.filterClass(oneItem.name))
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("img", {
          className: "drop-down-item-img",
          src: "./static/images/AssetsFiltre/Categorie/".concat(oneItem.label, ".svg"),
          alt: oneItem.shownlabel
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("input", {
          className: "filter-input",
          type: "checkbox",
          value: oneItem.label,
          onChange: function onChange(event) {
            return _this5.handleEvent(event);
          },
          checked: oneItem.name,
          name: oneItem.label,
          "data-filter": "Categorie"
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("p", null, oneItem.shownlabel));
      });
      var CategorieItemsBottom = Categorie.map(function (oneItem) {
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("label", {
          key: oneItem.label,
          style: {
            display: oneItem.name ? "flex" : "none"
          },
          className: "dropdown-item-bottom ".concat(_this5.filterClass(oneItem.name))
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("img", {
          className: "drop-down-item-img",
          src: "./static/images/AssetsFiltre/Categorie/".concat(oneItem.label, ".svg"),
          alt: oneItem.shownlabel
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("input", {
          className: "filter-input",
          type: "checkbox",
          value: oneItem.label,
          onChange: function onChange(event) {
            return _this5.handleEvent(event);
          },
          checked: oneItem.name,
          name: oneItem.label,
          "data-filter": "Categorie"
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("p", null, oneItem.shownlabel), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("img", {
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
        name: Ludique,
        label: "Ludique",
        shownlabel: "Ludique"
      }, {
        name: Classique,
        label: "Classique",
        shownlabel: "Classique"
      }, {
        name: Mode,
        label: "Mode",
        shownlabel: "Mode"
      }, {
        name: Minimaliste,
        label: "Minimaliste",
        shownlabel: "Minimaliste"
      }, {
        name: Sport,
        label: "Sport",
        shownlabel: "Sport"
      }, {
        name: Habille,
        label: "Habille",
        shownlabel: "Habillé"
      }, {
        name: Retro,
        label: "Retro",
        shownlabel: "Rétro"
      }, {
        name: Vintage,
        label: "Vintage",
        shownlabel: "Vintage"
      }, {
        name: Glamour,
        label: "Glamour",
        shownlabel: "Glamour"
      }];
      var StylesItems = Styles.map(function (oneItem) {
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("label", {
          key: oneItem.label,
          className: "dropdown-item ".concat(_this5.filterClass(oneItem.name))
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("img", {
          className: "drop-down-item-img",
          src: "./static/images/AssetsFiltre/Style/".concat(oneItem.label, ".svg"),
          alt: oneItem.shownlabel
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("input", {
          className: "filter-input",
          type: "checkbox",
          value: oneItem.shownlabel,
          onChange: function onChange(event) {
            return _this5.handleEvent(event);
          },
          checked: oneItem.name,
          name: oneItem.label,
          "data-filter": "Style"
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("p", null, oneItem.shownlabel));
      });
      var StylesItemsBottom = Styles.map(function (oneItem) {
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("label", {
          key: oneItem.label,
          style: {
            display: oneItem.name ? "flex" : "none"
          },
          className: "dropdown-item-bottom ".concat(_this5.filterClass(oneItem.name))
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("img", {
          className: "drop-down-item-img",
          src: "./static/images/AssetsFiltre/Style/".concat(oneItem.label, ".svg"),
          alt: oneItem.shownlabel
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("input", {
          className: "filter-input",
          type: "checkbox",
          value: oneItem.shownlabel,
          onChange: function onChange(event) {
            return _this5.handleEvent(event);
          },
          checked: oneItem.name,
          name: oneItem.label,
          "data-filter": "Style"
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("p", null, oneItem.shownlabel), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("img", {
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
        shownlabel: "AnneEtValentin"
      }, {
        name: Blake,
        label: "Blake",
        shownlabel: "Blake"
      }, {
        name: Dabrach,
        label: "Dabrach",
        shownlabel: "Dabrach"
      }, {
        name: Gaston,
        label: "Gaston",
        shownlabel: "Gaston"
      }, {
        name: Lgr,
        label: "Lgr",
        shownlabel: "Lgr"
      }, {
        name: Mykita,
        label: "Mykita",
        shownlabel: "Mykita"
      }, {
        name: OliverPeoples,
        label: "OliverPeoples",
        shownlabel: "OliverPeoples"
      }, {
        name: Theo,
        label: "Theo",
        shownlabel: "Theo"
      }, {
        name: Ww,
        label: "Ww",
        shownlabel: "Ww"
      }];
      var MarquesItems = Marques.map(function (oneItem) {
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("label", {
          key: oneItem.label,
          className: "dropdown-item ".concat(_this5.filterClass(oneItem.name))
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("img", {
          className: "drop-down-item-img drop-down-item-img-marques",
          src: "./static/images/AssetsFiltre/Marque/".concat(oneItem.label, ".png"),
          alt: oneItem.shownlabel
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("input", {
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
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("label", {
          key: oneItem.label,
          style: {
            display: oneItem.name ? "flex" : "none"
          },
          className: "dropdown-item-bottom  ".concat(_this5.filterClass(oneItem.name))
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("img", {
          className: "drop-down-item-img drop-down-item-img-marques ",
          src: "./static/images/AssetsFiltre/Marque/".concat(oneItem.label, ".png"),
          alt: oneItem.shownlabel
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("input", {
          className: "filter-input",
          type: "checkbox",
          value: oneItem.shownlabel,
          onChange: function onChange(event) {
            return _this5.handleEvent(event);
          },
          checked: oneItem.name,
          name: oneItem.label,
          "data-filter": "Marque"
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("img", {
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
        name: Pantos,
        label: "Pantos",
        shownlabel: "Pantos"
      }, {
        name: Rectangle,
        label: "Rectangle",
        shownlabel: "Rectangle"
      }, {
        name: Carree,
        label: "Carree",
        shownlabel: "Carrée"
      }, {
        name: Ronde,
        label: "Ronde",
        shownlabel: "Ronde"
      }, {
        name: Papillon,
        label: "Papillon",
        shownlabel: "Papillon"
      }, {
        name: Ovale,
        label: "Ovale",
        shownlabel: "Ovale"
      }];
      var FormeItems = Forme.map(function (oneItem) {
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("label", {
          key: oneItem.label,
          className: "dropdown-item ".concat(_this5.filterClass(oneItem.name))
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("img", {
          className: "drop-down-item-img",
          src: "./static/images/AssetsFiltre/Forme/".concat(oneItem.label, ".svg"),
          alt: oneItem.shownlabel
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("input", {
          className: "filter-input",
          type: "checkbox",
          value: oneItem.shownlabel,
          onChange: function onChange(event) {
            return _this5.handleEvent(event);
          },
          checked: oneItem.name,
          name: oneItem.label,
          "data-filter": "Forme"
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("p", null, oneItem.shownlabel));
      });
      var FormeItemsBottom = Forme.map(function (oneItem) {
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("label", {
          key: oneItem.label,
          style: {
            display: oneItem.name ? "flex" : "none"
          },
          className: "dropdown-item-bottom ".concat(_this5.filterClass(oneItem.name))
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("img", {
          className: "drop-down-item-img",
          src: "./static/images/AssetsFiltre/Forme/".concat(oneItem.label, ".svg"),
          alt: oneItem.shownlabel
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("input", {
          className: "filter-input",
          type: "checkbox",
          value: oneItem.shownlabel,
          onChange: function onChange(event) {
            return _this5.handleEvent(event);
          },
          checked: oneItem.name,
          name: oneItem.label,
          "data-filter": "Forme"
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("p", null, oneItem.shownlabel), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("img", {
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
        name: Mat,
        label: "Mat",
        shownlabel: "Mat"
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
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("label", {
          key: oneItem.label,
          className: "dropdown-item ".concat(_this5.filterClass(oneItem.name))
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("img", {
          className: "drop-down-item-img color-filter-image",
          src: "./static/images/AssetsFiltre/Couleur/".concat(oneItem.shownlabel, ".svg"),
          alt: oneItem.shownlabel
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("input", {
          className: "filter-input",
          type: "checkbox",
          value: oneItem.shownlabel,
          onChange: function onChange(event) {
            return _this5.handleEvent(event);
          },
          checked: oneItem.name,
          name: oneItem.label,
          "data-filter": "Couleur"
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("p", null, oneItem.shownlabel));
      });
      var ColorsItemsBottom = Colors.map(function (oneItem) {
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("label", {
          key: oneItem.label,
          style: {
            display: oneItem.name ? "flex" : "none"
          },
          className: "dropdown-item-bottom ".concat(_this5.filterClass(oneItem.name))
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("img", {
          className: "drop-down-item-img",
          src: "./static/images/AssetsFiltre/Couleur/".concat(oneItem.shownlabel, ".svg"),
          alt: oneItem.shownlabel
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("input", {
          className: "filter-input",
          type: "checkbox",
          value: oneItem.shownlabel,
          onChange: function onChange(event) {
            return _this5.handleEvent(event);
          },
          checked: oneItem.name,
          name: oneItem.label,
          "data-filter": "Couleur"
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("p", null, oneItem.shownlabel), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("img", {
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
        name: Metal,
        label: "Metal",
        shownlabel: "Métal"
      }, {
        name: Bois,
        label: "Bois",
        shownlabel: "Bois"
      }, {
        name: Serpent,
        label: "Serpent",
        shownlabel: "Peau de serpent"
      }, {
        name: Cuir,
        label: "Cuir",
        shownlabel: "Cuir"
      }, {
        name: Plastique,
        label: "Plastique",
        shownlabel: "Plastique"
      }];
      var MaterialItems = Materials.map(function (oneItem) {
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("label", {
          key: oneItem.label,
          className: "dropdown-item ".concat(_this5.filterClass(oneItem.name))
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("img", {
          className: "drop-down-item-img",
          src: "./static/images/AssetsFiltre/Materiau/".concat(oneItem.label, ".svg"),
          alt: oneItem.shownlabel
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("input", {
          className: "filter-input",
          type: "checkbox",
          value: oneItem.shownlabel,
          onChange: function onChange(event) {
            return _this5.handleEvent(event);
          },
          checked: oneItem.name,
          name: oneItem.label,
          "data-filter": "Materiau"
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("p", null, oneItem.shownlabel));
      });
      var MaterialItemsBottom = Materials.map(function (oneItem) {
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("label", {
          key: oneItem.label,
          style: {
            display: oneItem.name ? "flex" : "none"
          },
          className: "dropdown-item-bottom ".concat(_this5.filterClass(oneItem.name))
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("img", {
          className: "drop-down-item-img",
          src: "./static/images/AssetsFiltre/Materiau/".concat(oneItem.label, ".svg"),
          alt: oneItem.shownlabel
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("input", {
          className: "filter-input",
          type: "checkbox",
          value: oneItem.shownlabel,
          onChange: function onChange(event) {
            return _this5.handleEvent(event);
          },
          checked: oneItem.name,
          name: oneItem.label,
          "data-filter": "Materiau"
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("p", null, oneItem.shownlabel), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("img", {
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
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("label", {
          key: oneItem.label,
          className: "dropdown-item ".concat(_this5.filterClass(oneItem.name))
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("img", {
          className: "drop-down-item-img drop-down-item-img-tailles",
          src: "./static/images/AssetsFiltre/Taille/".concat(oneItem.label, ".svg"),
          alt: oneItem.shownlabel
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("input", {
          className: "filter-input",
          type: "checkbox",
          value: oneItem.shownlabel,
          onChange: function onChange(event) {
            return _this5.handleEvent(event);
          },
          checked: oneItem.name,
          name: oneItem.label,
          "data-filter": "Taille"
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("p", null, oneItem.shownlabel));
      });
      var TailleItemsBottom = Tailles.map(function (oneItem) {
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("label", {
          key: oneItem.label,
          style: {
            display: oneItem.name ? "flex" : "none"
          },
          className: "dropdown-item-bottom ".concat(_this5.filterClass(oneItem.name))
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("img", {
          className: "drop-down-item-img",
          src: "./static/images/AssetsFiltre/Taille/".concat(oneItem.label, ".svg"),
          alt: oneItem.shownlabel
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("input", {
          className: "filter-input",
          type: "checkbox",
          value: oneItem.shownlabel,
          onChange: function onChange(event) {
            return _this5.handleEvent(event);
          },
          checked: oneItem.name,
          name: oneItem.label,
          "data-filter": "Taille"
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("p", null, oneItem.shownlabel), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("img", {
          className: "filter-close-logo",
          src: "./static/images/close-logo.svg",
          alt: "close"
        }));
      });

      // ------------------------------------------------------------------------------------------------------------------
      // ------------------------------------------------------------------------------------------------------------------
      // ------------------------------------------------------------------------------------------------------------------
      // ------------------------------------------------------------------------------------------------------------------

      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_20___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement(_components_Layout__WEBPACK_IMPORTED_MODULE_19__[/* default */ "a"], {
        bannerSub: Section1Data[3].banner_subtitle[0].text,
        bannerTitle: Section1Data[3].banner_title[0].text,
        bannerImage: Section1Data[3].layout_banner,
        bannerImageLeft: Section1Data[3].layout_banner_left,
        titleBorder: Section1Data[3].layout_title_border.url,
        title: MetaTitle,
        description: MetaDescription,
        ogTitle: SocialCardData.og_title && SocialCardData.og_title[0].text,
        ogDescription: SocialCardData.og_description && SocialCardData.og_description[0].text,
        ogImage: SocialCardData.og_image,
        ogUrl: SocialCardData.og_url && SocialCardData.og_url[0].text
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("div", {
        className: "jsx-3954971756"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("div", {
        className: "jsx-3954971756" + " " + "mobile-filter"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("h4", {
        onClick: this.openMobileFilter,
        className: "jsx-3954971756"
      }, "Filtrer les produits"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("div", {
        style: {
          display: "".concat(this.state.mobileFilterOpen ? 'block' : 'none')
        },
        className: "jsx-3954971756" + " " + "mobile-filter-sidedrawer"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("div", {
        className: "jsx-3954971756" + " " + "mobile-filter-container"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("img", {
        src: "static/images/close.svg",
        alt: "close filtre",
        onClick: this.closeMobileFilter,
        className: "jsx-3954971756" + " " + "close-filter-logo"
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("div", {
        className: "jsx-3954971756" + " " + "filter-list"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("div", {
        className: "jsx-3954971756" + " " + "open-filter-container"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("div", {
        className: "jsx-3954971756" + " " + "open-dropdown-menu-bottom"
      }, CategorieItemsBottom, StylesItemsBottom, MarquesItemsBottom, FormeItemsBottom, ColorsItemsBottom, MaterialItemsBottom, TailleItemsBottom)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("div", {
        className: "jsx-3954971756" + " " + "dropdown"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("div", {
        className: "jsx-3954971756" + " " + ((this.state.openFilter === "openCategorie" ? "active-filter-item" : "filter-item") || "")
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("p", {
        id: "openCategorie",
        onClick: this.openType,
        className: "jsx-3954971756"
      }, "Cat\xE9gorie"), this.state.openFilter === "openCategorie" ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("img", {
        src: "/static/images/triangle.svg",
        alt: "filter jaune arrow",
        id: "openCategorie",
        onClick: this.openType,
        className: "jsx-3954971756"
      }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("img", {
        src: "/static/images/filter-arrow.svg",
        alt: "filter arrow",
        id: "openCategorie",
        onClick: this.openType,
        className: "jsx-3954971756"
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("div", {
        className: "jsx-3954971756" + " " + ((this.state.openFilter === "openCategorie" ? "open-dropdown-menu open-dropdown-menu-categorie" : "dropdown-menu") || "")
      }, CategorieItems)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("div", {
        className: "jsx-3954971756" + " " + "dropdown"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("div", {
        className: "jsx-3954971756" + " " + ((this.state.openFilter === "openStyle" ? "active-filter-item" : "filter-item") || "")
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("p", {
        id: "openStyle",
        onClick: this.openType,
        className: "jsx-3954971756"
      }, "Style"), this.state.openFilter === "openStyle" ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("img", {
        src: "/static/images/triangle.svg",
        alt: "filter jaune arrow",
        id: "openStyle",
        onClick: this.openType,
        className: "jsx-3954971756"
      }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("img", {
        src: "/static/images/filter-arrow.svg",
        alt: "filter arrow",
        id: "openStyle",
        onClick: this.openType,
        className: "jsx-3954971756"
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("div", {
        className: "jsx-3954971756" + " " + ((this.state.openFilter === "openStyle" ? "open-dropdown-menu" : "dropdown-menu") || "")
      }, StylesItems)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("div", {
        className: "jsx-3954971756" + " " + "dropdown"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("div", {
        className: "jsx-3954971756" + " " + ((this.state.openFilter === "openMarque" ? "active-filter-item" : "filter-item") || "")
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("p", {
        id: "openMarque",
        onClick: this.openType,
        className: "jsx-3954971756"
      }, "Marque"), this.state.openFilter === "openMarque" ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("img", {
        src: "/static/images/triangle.svg",
        alt: "filter jaune arrow",
        id: "openMarque",
        onClick: this.openType,
        className: "jsx-3954971756"
      }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("img", {
        src: "/static/images/filter-arrow.svg",
        alt: "filter arrow",
        id: "openMarque",
        onClick: this.openType,
        className: "jsx-3954971756"
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("div", {
        className: "jsx-3954971756" + " " + ((this.state.openFilter === "openMarque" ? "open-dropdown-menu open-dropdown-menu-marques" : "dropdown-menu") || "")
      }, MarquesItems)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("div", {
        className: "jsx-3954971756" + " " + "dropdown"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("div", {
        className: "jsx-3954971756" + " " + ((this.state.openFilter === "openForme" ? "active-filter-item" : "filter-item") || "")
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("p", {
        id: "openForme",
        onClick: this.openType,
        className: "jsx-3954971756"
      }, "Forme"), this.state.openFilter === "openForme" ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("img", {
        src: "/static/images/triangle.svg",
        alt: "filter jaune arrow",
        id: "openForme",
        onClick: this.openType,
        className: "jsx-3954971756"
      }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("img", {
        src: "/static/images/filter-arrow.svg",
        alt: "filter arrow",
        id: "openForme",
        onClick: this.openType,
        className: "jsx-3954971756"
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("div", {
        className: "jsx-3954971756" + " " + ((this.state.openFilter === "openForme" ? "open-dropdown-menu" : "dropdown-menu") || "")
      }, FormeItems)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("div", {
        className: "jsx-3954971756" + " " + "dropdown"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("div", {
        className: "jsx-3954971756" + " " + ((this.state.openFilter === "openCouleur" ? "active-filter-item" : "filter-item") || "")
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("p", {
        id: "openCouleur",
        onClick: this.openType,
        className: "jsx-3954971756"
      }, "Couleur"), this.state.openFilter === "openCouleur" ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("img", {
        src: "/static/images/triangle.svg",
        alt: "filter jaune arrow",
        id: "openCouleur",
        onClick: this.openType,
        className: "jsx-3954971756"
      }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("img", {
        src: "/static/images/filter-arrow.svg",
        alt: "filter arrow",
        id: "openCouleur",
        onClick: this.openType,
        className: "jsx-3954971756"
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("div", {
        className: "jsx-3954971756" + " " + ((this.state.openFilter === "openCouleur" ? "open-dropdown-menu open-dropdown-menu-colors" : "dropdown-menu") || "")
      }, ColorsItems)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("div", {
        className: "jsx-3954971756" + " " + "dropdown"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("div", {
        className: "jsx-3954971756" + " " + ((this.state.openFilter === "openMaterial" ? "active-filter-item " : "filter-item") || "")
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("p", {
        id: "openMaterial",
        onClick: this.openType,
        className: "jsx-3954971756"
      }, "Mat\xE9riau"), this.state.openFilter === "openMaterial" ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("img", {
        src: "/static/images/triangle.svg",
        alt: "filter jaune arrow",
        id: "openMaterial",
        onClick: this.openType,
        className: "jsx-3954971756"
      }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("img", {
        src: "/static/images/filter-arrow.svg",
        alt: "filter arrow",
        id: "openMaterial",
        onClick: this.openType,
        className: "jsx-3954971756"
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("div", {
        className: "jsx-3954971756" + " " + ((this.state.openFilter === "openMaterial" ? "open-dropdown-menu" : "dropdown-menu") || "")
      }, MaterialItems)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("div", {
        className: "jsx-3954971756" + " " + "dropdown"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("div", {
        className: "jsx-3954971756" + " " + ((this.state.openFilter === "openTaille" ? "active-filter-item  active-filter-last-item " : "filter-item  filter-last-item") || "")
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("p", {
        id: "openTaille",
        onClick: this.openType,
        className: "jsx-3954971756"
      }, "Taille"), this.state.openFilter === "openTaille" ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("img", {
        src: "/static/images/triangle-jaune.png",
        alt: "filter jaune arrow",
        id: "openTaille",
        onClick: this.openType,
        className: "jsx-3954971756"
      }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("img", {
        src: "/static/images/filter-arrow.svg",
        alt: "filter arrow",
        id: "openTaille",
        onClick: this.openType,
        className: "jsx-3954971756"
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("div", {
        className: "jsx-3954971756" + " " + ((this.state.openFilter === "openTaille" ? "open-dropdown-menu" : "dropdown-menu") || "")
      }, TailleItems)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("h4", {
        onClick: this.closeMobileFilter,
        className: "jsx-3954971756" + " " + "results-btn"
      }, " Afficher les r\xE9sultats ", /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("b", {
        className: "jsx-3954971756"
      }, this.props.filteredProductArray.length), "  "), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("p", {
        style: {
          alignSelf: "center",
          marginTop: "5%"
        },
        onClick: function onClick() {
          _this5.props.dispatch(Object(_store_actions_lunettes__WEBPACK_IMPORTED_MODULE_22__[/* reset */ "m"])());
          _this5.resetItems();
        },
        className: "jsx-3954971756"
      }, "R\xE9initialiser tous les filtres"))))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement("ul", {
        className: "jsx-3954971756" + " " + "product-list"
      }, productList)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_20___default.a.createElement(styled_jsx_style__WEBPACK_IMPORTED_MODULE_14___default.a, {
        id: "3954971756"
      }, ["@media (max-width:768px){.price-tag{margin-top:-1%;width:100%;font-family:Averta;font-size:20px;font-weight:normal;font-stretch:normal;font-style:normal;line-height:0.9;-webkit-letter-spacing:normal;-moz-letter-spacing:normal;-ms-letter-spacing:normal;letter-spacing:normal;color:var(--dark-grey);text-align:center;}.previous-price-tag{margin-left:2%;color:var(--pastel-red);-webkit-text-decoration:line-through;text-decoration:line-through;}.mobile-lunettes-outlet-couleur-container{text-align:center;}.product-list-item .mobile-lunettes-outlet-couleur-container img{width:18px;background-color:transparent;}.couleurs-dispo{text-align:center;}.product-list{width:100vw;margin:5% 0;display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-flex-direction:column;-ms-flex-direction:column;flex-direction:column;-webkit-flex-wrap:wrap;-ms-flex-wrap:wrap;flex-wrap:wrap;-webkit-box-pack:center;-webkit-justify-content:center;-ms-flex-pack:center;justify-content:center;-webkit-align-items:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;padding:0;list-style-type:none;}.product-list li{margin-bottom:70px;}.product-list-item h2{margin-top:5%;font-family:Averta;font-size:17px;font-weight:normal;font-style:normal;font-stretch:normal;line-height:1.43;-webkit-letter-spacing:normal;-moz-letter-spacing:normal;-ms-letter-spacing:normal;letter-spacing:normal;text-align:center;color:var(--dark-grey);position:relative;}.product-list-item h3{font-family:Averta;font-size:15px;font-weight:bold;font-style:normal;font-stretch:normal;line-height:normal;-webkit-letter-spacing:4.73px;-moz-letter-spacing:4.73px;-ms-letter-spacing:4.73px;letter-spacing:4.73px;text-align:center;position:relative;color:#000000;}.product-list-item img{width:90vw;background-color:#f2f2ed;}.no-result{margin:100px 0;display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-box-pack:center;-webkit-justify-content:center;-ms-flex-pack:center;justify-content:center;font-size:25px;}.mobile-filter{margin-top:10%;display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-box-pack:center;-webkit-justify-content:center;-ms-flex-pack:center;justify-content:center;}.mobile-filter .menu-filter-logo{width:20px;}.mobile-filter h4{font-family:Averta;font-size:16px;font-weight:normal;font-style:normal;font-stretch:normal;line-height:2.5;-webkit-letter-spacing:normal;-moz-letter-spacing:normal;-ms-letter-spacing:normal;letter-spacing:normal;text-align:center;color:var(--dark-grey);}.mobile-filter-sidedrawer{position:absolute;top:0;left:0;width:100vw;height:200vh;background-color:white;z-index:1200;}.mobile-filter-sidedrawer .results-btn{padding:4%;background-color:var(--dark-blue-grey);font-family:Averta;font-size:16px;font-weight:normal;font-style:normal;font-stretch:normal;line-height:2.5;-webkit-letter-spacing:normal;-moz-letter-spacing:normal;-ms-letter-spacing:normal;letter-spacing:normal;text-align:center;color:white;width:-webkit-fit-content;width:-moz-fit-content;width:fit-content;-webkit-align-self:center;-ms-flex-item-align:center;align-self:center;margin-top:10%;}.mobile-filter-sidedrawer .close-filter-logo{position:absolute;top:1%;right:5%;width:20px;}.open-dropdown-menu-bottom{display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;margin-top:3%;overflow-x:scroll;-webkit-overflow-scrolling:touch;margin-right:15%;}.dropdown-item-bottom{padding:1% 5%;margin-right:35px;-webkit-flex-direction:row;-ms-flex-direction:row;flex-direction:row;-webkit-align-items:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:space-evenly;-webkit-justify-content:space-evenly;-ms-flex-pack:space-evenly;justify-content:space-evenly;border:1px solid #ffbf0000;cursor:pointer;width:-webkit-fit-content;width:-moz-fit-content;width:fit-content;white-space:nowrap;margin-bottom:2%;}.open-dropdown-menu-bottom img{padding:0 3%;}.open-dropdown-menu-bottom .drop-down-item-img-marques{width:88px;}.open-dropdown-menu-bottom .filter-selected{width:-webkit-fit-content;width:-moz-fit-content;width:fit-content;white-space:nowrap;background-color:transparent;border:1px solid black;}.filter-list{margin:10% 0;display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-flex-direction:column;-ms-flex-direction:column;flex-direction:column;-webkit-box-pack:center;-webkit-justify-content:center;-ms-flex-pack:center;justify-content:center;position:relative;}.filter-item{width:90%;height:20px;padding:5% 0;margin-left:5%;border-right:none;border-bottom:2px solid rgba(0,0,0,0.23);display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-box-pack:justify;-webkit-justify-content:space-between;-ms-flex-pack:justify;justify-content:space-between;-webkit-align-items:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;cursor:pointer;}.filter-item p{font-family:Averta;font-size:16px;font-weight:normal;font-style:normal;font-stretch:normal;line-height:2.5;-webkit-letter-spacing:normal;-moz-letter-spacing:normal;-ms-letter-spacing:normal;letter-spacing:normal;}.filter-item img,.filter-last-item img{margin-left:5px;width:10px;}.active-filter-item{width:90%;height:20px;padding:5% 0;margin-left:5%;border-right:none;border-bottom:none;display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-box-pack:justify;-webkit-justify-content:space-between;-ms-flex-pack:justify;justify-content:space-between;-webkit-align-items:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;cursor:pointer;}.active-filter-item p{font-size:16px;font-weight:normal;font-style:normal;font-stretch:normal;line-height:2.5;-webkit-letter-spacing:1.3px;-moz-letter-spacing:1.3px;-ms-letter-spacing:1.3px;letter-spacing:1.3px;color:var(--dark-blue-grey);}.active-filter-item img,.active-filter-last-item img{margin-left:5px;width:10px;height:5px;}.dropdown-menu{display:none;}.open-dropdown-menu{display:block;}.open-filter-container{width:100vw;margin:0 5%;}.open-dropdown-menu{display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-align-items:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-flex-flow:wrap;-ms-flex-flow:wrap;flex-flow:wrap;width:100vw;height:30vh;overflow-x:scroll;-webkit-overflow-scrolling:touch;}.open-dropdown-menu::-webkit-scrollbar{width:3px;height:8px;}.open-dropdown-menu::-webkit-scrollbar-thumb{background:#e16c52;}.open-dropdown-menu-categorie p{white-space:nowrap;}.open-dropdown-menu-categorie{height:25vh;}.open-dropdown-menu-categorie .dropdown-item{margin:auto 6%;padding:6%;}.dropdown-item{padding:1%;margin:1%;display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-flex-direction:column;-ms-flex-direction:column;flex-direction:column;-webkit-align-items:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;-ms-flex-pack:center;justify-content:center;width:20%;height:43%;text-align:center;}.dropdown-item p{margin:0;font-size:16px;font-weight:normal;font-style:normal;font-stretch:normal;line-height:2.5;-webkit-letter-spacing:1.3px;-moz-letter-spacing:1.3px;-ms-letter-spacing:1.3px;letter-spacing:1.3px;color:#000000;}.dropdown-item img{margin-bottom:5%;}.dropdown-item .drop-down-item-img{width:60px;height:30px;}.dropdown-item .drop-down-item-img-tailles{width:auto;height:auto;}.open-dropdown-menu-marques .drop-down-item-img{width:88px;height:auto;}.dropdown-item .drop-down-forme-img{width:60px;height:20px;}.dropdown-item .color-filter-image{width:20px;height:20px;}.filter-input{display:none;}.filter-selected{background-color:#DEDEDE;}}"])));
    }
  }], [{
    key: "getInitialProps",
    value: function () {
      var _getInitialProps = Object(_babel_runtime_corejs2_helpers_esm_asyncToGenerator__WEBPACK_IMPORTED_MODULE_7__[/* default */ "a"])(/*#__PURE__*/_regeneratorRuntime().mark(function _callee(_ref) {
        var req, res, query, type, request, initialProducts, apiEndpoint, API, response, MetaTitle, MetaDescription, SocialCardData, Section1Data;
        return _regeneratorRuntime().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              req = _ref.req, res = _ref.res, query = _ref.query;
              type = query.type;
              _context.next = 4;
              return fetch("".concat("https://www.larochelle-optique.com/api", "/lunettes-outlet"));
            case 4:
              request = _context.sent;
              _context.next = 7;
              return request.json();
            case 7:
              initialProducts = _context.sent;
              apiEndpoint = 'https://la-rochelle-optique.prismic.io/api/v2';
              _context.next = 11;
              return prismic_javascript__WEBPACK_IMPORTED_MODULE_17___default.a.api(apiEndpoint);
            case 11:
              API = _context.sent;
              _context.next = 14;
              return API.query(prismic_javascript__WEBPACK_IMPORTED_MODULE_17___default.a.Predicates.at('document.type', 'page_lunettes'));
            case 14:
              response = _context.sent;
              _context.next = 17;
              return response.results[0].data.title;
            case 17:
              _context.t0 = _context.sent;
              if (!_context.t0) {
                _context.next = 20;
                break;
              }
              _context.t0 = response.results[0].data.title[0].text;
            case 20:
              MetaTitle = _context.t0;
              _context.next = 23;
              return response.results[0].data.meta_description;
            case 23:
              _context.t1 = _context.sent;
              if (!_context.t1) {
                _context.next = 26;
                break;
              }
              _context.t1 = response.results[0].data.meta_description[0].text;
            case 26:
              MetaDescription = _context.t1;
              _context.next = 29;
              return response.results[0].data.body1;
            case 29:
              _context.t2 = _context.sent;
              if (!_context.t2) {
                _context.next = 32;
                break;
              }
              _context.t2 = response.results[0].data.body1[0].primary;
            case 32:
              SocialCardData = _context.t2;
              _context.next = 35;
              return response.results[0].data.body[0].items;
            case 35:
              Section1Data = _context.sent;
              return _context.abrupt("return", {
                MetaTitle: MetaTitle,
                MetaDescription: MetaDescription,
                SocialCardData: SocialCardData,
                type: type,
                Section1Data: Section1Data,
                initialProducts: initialProducts
              });
            case 37:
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
}(react__WEBPACK_IMPORTED_MODULE_20___default.a.Component);
/* harmony default export */ __webpack_exports__["default"] = (Object(react_redux__WEBPACK_IMPORTED_MODULE_21__["connect"])(mapStateToProps)(PageLunettes));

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

/***/ "W+0S":
/***/ (function(module, exports) {

module.exports = require("isomorphic-fetch");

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

/***/ "Xm2/":
/***/ (function(module, exports) {

module.exports = require("cors");

/***/ }),

/***/ "YFqc":
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__("cTJO")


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

/***/ }),

/***/ "yr/T":
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "h", function() { return fetchProducts; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "i", function() { return fetchProductsOutlet; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return FETCH_PRODUCTS_BEGIN; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "c", function() { return FETCH_PRODUCTS_SUCCESS; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "b", function() { return FETCH_PRODUCTS_FAILURE; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "e", function() { return FILTER_PRODUCTS; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "f", function() { return FILTER_TAG; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "d", function() { return FILTERED_PRODUCT_ARRAY; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "g", function() { return RESET; });
/* unused harmony export fetchProductsBegin */
/* unused harmony export fetchProductsSuccess */
/* unused harmony export fetchProductsFailure */
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "j", function() { return filterProduct; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "l", function() { return filtertag; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "k", function() { return filteredProductArray; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "m", function() { return reset; });
/* harmony import */ var isomorphic_fetch__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__("W+0S");
/* harmony import */ var isomorphic_fetch__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(isomorphic_fetch__WEBPACK_IMPORTED_MODULE_0__);

var cors = __webpack_require__("Xm2/");
function fetchProducts(kind) {
  return function (dispatch) {
    dispatch(fetchProductsBegin());
    return fetch("".concat("https://www.larochelle-optique.com/api", "/lunettes"), {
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
    return fetch("".concat("https://www.larochelle-optique.com/api", "/lunettes-outlet"), {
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

/***/ })

/******/ });