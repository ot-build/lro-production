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
/******/ 	return __webpack_require__(__webpack_require__.s = 18);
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

/***/ 18:
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__("1VzV");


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

/***/ "1VzV":
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_corejs2_core_js_promise__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__("eVuF");
/* harmony import */ var _babel_runtime_corejs2_core_js_promise__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_promise__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _babel_runtime_corejs2_core_js_object_set_prototype_of__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__("TRZx");
/* harmony import */ var _babel_runtime_corejs2_core_js_object_set_prototype_of__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_object_set_prototype_of__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_typeof__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__("dhhW");
/* harmony import */ var _babel_runtime_corejs2_core_js_object_get_prototype_of__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__("Bhuq");
/* harmony import */ var _babel_runtime_corejs2_core_js_object_get_prototype_of__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_object_get_prototype_of__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _babel_runtime_corejs2_core_js_object_create__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__("SqZg");
/* harmony import */ var _babel_runtime_corejs2_core_js_object_create__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_object_create__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _babel_runtime_corejs2_core_js_symbol__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__("Z7t5");
/* harmony import */ var _babel_runtime_corejs2_core_js_symbol__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_symbol__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _babel_runtime_corejs2_core_js_object_define_property__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__("hfKm");
/* harmony import */ var _babel_runtime_corejs2_core_js_object_define_property__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_object_define_property__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__("pbKT");
/* harmony import */ var _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__("rt45");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_asyncToGenerator__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__("O40h");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__("vYYK");
/* harmony import */ var _babel_runtime_corejs2_core_js_json_stringify__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__("9Jkg");
/* harmony import */ var _babel_runtime_corejs2_core_js_json_stringify__WEBPACK_IMPORTED_MODULE_11___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_json_stringify__WEBPACK_IMPORTED_MODULE_11__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__("0iUn");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__("sLSF");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__("MI3g");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__("a7VT");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__("Tit0");
/* harmony import */ var styled_jsx_style__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__("MX0m");
/* harmony import */ var styled_jsx_style__WEBPACK_IMPORTED_MODULE_17___default = /*#__PURE__*/__webpack_require__.n(styled_jsx_style__WEBPACK_IMPORTED_MODULE_17__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__("cDcd");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_18___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_18__);
/* harmony import */ var _components_Layout__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__("G9T2");
/* harmony import */ var prismic_javascript__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__("vNl1");
/* harmony import */ var prismic_javascript__WEBPACK_IMPORTED_MODULE_20___default = /*#__PURE__*/__webpack_require__.n(prismic_javascript__WEBPACK_IMPORTED_MODULE_20__);
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__("Dtiu");
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_21___default = /*#__PURE__*/__webpack_require__.n(styled_components__WEBPACK_IMPORTED_MODULE_21__);
/* harmony import */ var _components_TitleTextButton__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__("dQy7");
/* harmony import */ var _components_GreenContactSection__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__("MPqF");

















var _templateObject, _templateObject2, _templateObject3, _templateObject4, _templateObject5, _templateObject6, _templateObject7, _templateObject8, _templateObject9, _templateObject10, _templateObject11, _templateObject12, _templateObject13, _templateObject14, _templateObject15, _templateObject16, _templateObject17, _templateObject18, _templateObject19, _templateObject20, _templateObject21, _templateObject22, _templateObject23;

function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = _babel_runtime_corejs2_core_js_object_define_property__WEBPACK_IMPORTED_MODULE_6___default.a || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof _babel_runtime_corejs2_core_js_symbol__WEBPACK_IMPORTED_MODULE_5___default.a ? _babel_runtime_corejs2_core_js_symbol__WEBPACK_IMPORTED_MODULE_5___default.a : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return _babel_runtime_corejs2_core_js_object_define_property__WEBPACK_IMPORTED_MODULE_6___default()(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = _babel_runtime_corejs2_core_js_object_create__WEBPACK_IMPORTED_MODULE_4___default()(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = _babel_runtime_corejs2_core_js_object_get_prototype_of__WEBPACK_IMPORTED_MODULE_3___default.a, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = _babel_runtime_corejs2_core_js_object_create__WEBPACK_IMPORTED_MODULE_4___default()(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == Object(_babel_runtime_corejs2_helpers_esm_typeof__WEBPACK_IMPORTED_MODULE_2__[/* default */ "a"])(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator.return && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(Object(_babel_runtime_corejs2_helpers_esm_typeof__WEBPACK_IMPORTED_MODULE_2__[/* default */ "a"])(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return _babel_runtime_corejs2_core_js_object_set_prototype_of__WEBPACK_IMPORTED_MODULE_1___default.a ? _babel_runtime_corejs2_core_js_object_set_prototype_of__WEBPACK_IMPORTED_MODULE_1___default()(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = _babel_runtime_corejs2_core_js_object_create__WEBPACK_IMPORTED_MODULE_4___default()(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = _babel_runtime_corejs2_core_js_promise__WEBPACK_IMPORTED_MODULE_0___default.a); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, catch: function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function _callSuper(t, o, e) { return o = Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_15__[/* default */ "a"])(o), Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_14__[/* default */ "a"])(t, _isNativeReflectConstruct() ? _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_7___default()(o, e || [], Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_15__[/* default */ "a"])(t).constructor) : o.apply(t, e)); }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(_babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_7___default()(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }






var Contact = /*#__PURE__*/function (_Component) {
  function Contact(props) {
    var _this;
    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_12__[/* default */ "a"])(this, Contact);
    _this = _callSuper(this, Contact, [props]);
    _this.state = {
      data: [],
      firstName: "",
      familyName: "",
      email: "",
      message: "",
      number: "",
      feedbackMessage: "",
      donneePersonnelle: false,
      displayMobile: false,
      Popup: 100
    };
    return _this;
  }
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_16__[/* default */ "a"])(Contact, _Component);
  return Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_13__[/* default */ "a"])(Contact, [{
    key: "handleSubmit",
    value: function handleSubmit(event) {
      var _this2 = this;
      event.preventDefault();
      if (!this.state.donneePersonnelle) {
        this.setState({
          feedbackMessage: "Merci de valider les conditions pour envoyer vôtre demande"
        });
      } else {
        var rawResponse = fetch("".concat("https://www.larochelle-optique.com/api", "/send-email"), {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json"
          },
          body: _babel_runtime_corejs2_core_js_json_stringify__WEBPACK_IMPORTED_MODULE_11___default()(this.state)
        }).then(function (info) {
          // console.log(info)
          _this2.setState({
            feedbackMessage: "Nous vous remercions de votre message, une personne de l'équipe prendra contact avec vous dans les meilleurs délais.",
            firstName: "",
            familyName: "",
            email: "",
            message: "",
            number: ""
          });
        }).catch(function (err) {
          return console.log("HandleSubmit pb", err);
        });
      }
    }
  }, {
    key: "updateElement",
    value: function updateElement(event) {
      var _event$target = event.target,
        id = _event$target.id,
        value = _event$target.value;
      this.setState(Object(_babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_10__[/* default */ "a"])({}, id, value));
    }
  }, {
    key: "updateCheckbox",
    value: function updateCheckbox(event) {
      var _event$target2 = event.target,
        checked = _event$target2.checked,
        value = _event$target2.value;
      this.setState(Object(_babel_runtime_corejs2_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_10__[/* default */ "a"])({}, value, checked));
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
        displayMobile: window.innerWidth <= 760
      });
    }
  }, {
    key: "render",
    value: function render() {
      var _this3 = this;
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
        Section2Data = _this$props2.Section2Data;
      var _this$state = this.state,
        firstName = _this$state.firstName,
        familyName = _this$state.familyName,
        email = _this$state.email,
        message = _this$state.message,
        feedbackMessage = _this$state.feedbackMessage,
        number = _this$state.number,
        donneePersonnelle = _this$state.donneePersonnelle;
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_18___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_18___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_18___default.a.createElement(_components_Layout__WEBPACK_IMPORTED_MODULE_19__[/* default */ "a"], {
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
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_18___default.a.createElement(PageContainer, null, Section1Data.items.map(function (item, index) {
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_18___default.a.createElement(Popup, {
          style: {
            display: _this3.state.Popup == index ? 'flex' : 'none'
          }
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_18___default.a.createElement(OverlayPop, {
          onClick: function onClick() {
            return _this3.setState({
              Popup: 100
            });
          }
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_18___default.a.createElement(ClosePop, {
          src: "/static/images/close-popup.svg",
          onClick: function onClick() {
            return _this3.setState({
              Popup: 100
            });
          }
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_18___default.a.createElement(PopupImage, {
          src: item.item_popup_image1.url,
          alt: item.item_popup_image1.alt
        }));
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_18___default.a.createElement(PageWrapper, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_18___default.a.createElement(Section1, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_18___default.a.createElement(_components_TitleTextButton__WEBPACK_IMPORTED_MODULE_22__[/* default */ "a"], {
        title: Section1Data.primary.section1_title[0].text,
        paragraph: Section1Data.primary.section1_description[0].text,
        align: "center"
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_18___default.a.createElement(OffresWrapper, null, Section1Data.items.map(function (item, index) {
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_18___default.a.createElement(Item, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_18___default.a.createElement(ItemTop, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_18___default.a.createElement(ItemTitle, null, item.item_title[0].text), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_18___default.a.createElement(ItemSubtitle, null, item.item_subtitle[0].text), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_18___default.a.createElement(ItemParagraph, null, item.item_paragraph[0].text)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_18___default.a.createElement(ItemBottom, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_18___default.a.createElement(ButtonRead, {
          className: "btn btn-mail",
          onClick: function onClick() {
            _this3.setState({
              Popup: index
            });
            window.scrollTo(0, 0);
          }
        }, item.item_button_lire[0].text), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_18___default.a.createElement(ButtonDownload, {
          target: "_blank",
          href: item.item_popup_image1.url,
          download: true,
          className: "btn btn-mail"
        }, Section1Data.items[0].item_button_telecharger[0].text)));
      }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_18___default.a.createElement(Section2, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_18___default.a.createElement(BlocWrapper, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_18___default.a.createElement(_components_TitleTextButton__WEBPACK_IMPORTED_MODULE_22__[/* default */ "a"], {
        title: "Nous contacter",
        paragraph: "Vous avez une question ou notre offre d\u2019emploi vous int\xE9resse ? Merci de remplir le formulaire ci-dessous, nous reviendrons vers vous dans les plus brefs d\xE9lais.",
        align: "center"
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_18___default.a.createElement(ContactForm, {
        onSubmit: function onSubmit(event) {
          return _this3.handleSubmit(event);
        }
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_18___default.a.createElement(FormRow, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_18___default.a.createElement(ContactInput, {
        type: "text",
        id: "firstName",
        "aria-describedby": "emailHelp",
        value: firstName,
        placeholder: "NOM *",
        onChange: function onChange(event) {
          return _this3.updateElement(event);
        }
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_18___default.a.createElement(ContactInput, {
        type: "text",
        id: "familyName",
        "aria-describedby": "emailHelp",
        value: familyName,
        placeholder: "PR\xC9NOM *",
        onChange: function onChange(event) {
          return _this3.updateElement(event);
        }
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_18___default.a.createElement(FormRow, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_18___default.a.createElement(ContactInput, {
        type: "email",
        className: "form-control",
        id: "email",
        "aria-describedby": "emailHelp",
        value: email,
        placeholder: "E-MAIL *",
        onChange: function onChange(event) {
          return _this3.updateElement(event);
        }
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_18___default.a.createElement(ContactInput, {
        type: "number",
        className: "form-control",
        id: "number",
        "aria-describedby": "emailHelp",
        value: number,
        placeholder: "T\xC9L\xC9PHONE *",
        onChange: function onChange(event) {
          return _this3.updateElement(event);
        }
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_18___default.a.createElement(FormRow, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_18___default.a.createElement(ContactInputArea, {
        type: "text",
        id: "message",
        "aria-describedby": "emailHelp",
        value: message,
        placeholder: "Message *",
        onChange: function onChange(event) {
          return _this3.updateElement(event);
        }
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_18___default.a.createElement("div", {
        className: "jsx-3387815953" + " " + "form-donnee-personnelle"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_18___default.a.createElement("label", {
        className: "jsx-3387815953" + " " + "label-input-donneePersonnelle"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_18___default.a.createElement("input", {
        type: "checkbox",
        id: "donneePersonnelle",
        checked: donneePersonnelle,
        value: "donneePersonnelle",
        onChange: function onChange(event) {
          return _this3.updateCheckbox(event);
        },
        className: "jsx-3387815953" + " " + "checkbox-form"
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_18___default.a.createElement("span", {
        className: "jsx-3387815953" + " " + "checkmark"
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_18___default.a.createElement(TextDonnee, {
        className: "text-donneePersonnelle"
      }, " ", "En cochant cette case et en soumettant ce formulaire j\u2019accepte que mes donn\xE9es personelles soient utilis\xE9es pour me recontacter dans le cadre de ma demande indiqu\xE9e dans ce formulaire. Aucun autre traitement ne sera effectu\xE9 avec mes informations.")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_18___default.a.createElement("button", {
        type: "submit",
        className: "jsx-3387815953" + " " + "btn btn-mail"
      }, "Envoyer"), feedbackMessage && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_18___default.a.createElement("h5", {
        className: "jsx-3387815953" + " " + "success-message"
      }, feedbackMessage))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_18___default.a.createElement(_components_GreenContactSection__WEBPACK_IMPORTED_MODULE_23__[/* default */ "a"], {
        data: Section2Data
      })))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_18___default.a.createElement(styled_jsx_style__WEBPACK_IMPORTED_MODULE_17___default.a, {
        id: "3387815953"
      }, [".label-input-donneePersonnelle.jsx-3387815953{font-family:\"Gotham\";margin-right:15px;color:#333333;}", ".label-input-donneePersonnelle.jsx-3387815953{display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;position:relative;padding-left:35px;margin-bottom:12px;cursor:pointer;font-size:22px;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;}", ".label-input-donneePersonnelle.jsx-3387815953 input.jsx-3387815953{position:absolute;opacity:0;cursor:pointer;height:0;width:0;}", ".checkmark.jsx-3387815953{position:absolute;top:0;left:0;height:25px;width:25px;background-color:#ccc;}", ".label-input-donneePersonnelle.jsx-3387815953:hover input.jsx-3387815953~.checkmark.jsx-3387815953{background-color:#143931;}", ".label-input-donneePersonnelle.jsx-3387815953 input.jsx-3387815953:checked~.checkmark.jsx-3387815953{background-color:#143931;}", ".checkmark.jsx-3387815953:after{content:\"\";position:absolute;display:none;}", ".label-input-donneePersonnelle.jsx-3387815953 input.jsx-3387815953:checked~.checkmark.jsx-3387815953:after{display:block;}", ".label-input-donneePersonnelle.jsx-3387815953 .checkmark.jsx-3387815953:after{left:9px;top:5px;width:5px;height:10px;border:solid white;border-width:0 3px 3px 0;-webkit-transform:rotate(45deg);-ms-transform:rotate(45deg);-webkit-transform:rotate(45deg);-ms-transform:rotate(45deg);transform:rotate(45deg);}", ".form-donnee-personnelle.jsx-3387815953{display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-box-pack:justify;-webkit-justify-content:space-between;-ms-flex-pack:justify;justify-content:space-between;width:100%;margin-top:30px;margin-bottom:20px;margin-left:5px;}", ".btn-mail.jsx-3387815953{background-color:transparent;cursor:pointer;width:150px;}", ".btn-mail.jsx-3387815953:hover{color:white;background-color:var(--dark-blue-grey);}", "@media (max-width:768px){.form-donnee-personnelle.jsx-3387815953{display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-box-pack:justify;-webkit-justify-content:space-between;-ms-flex-pack:justify;justify-content:space-between;width:90%;margin-top:30px;margin-bottom:20px;margin-left:5px;}}"]));
    }
  }], [{
    key: "getInitialProps",
    value: function () {
      var _getInitialProps = Object(_babel_runtime_corejs2_helpers_esm_asyncToGenerator__WEBPACK_IMPORTED_MODULE_9__[/* default */ "a"])(/*#__PURE__*/_regeneratorRuntime().mark(function _callee(_ref) {
        var req, res, query, apiEndpoint, API, response, Section1Data, Section2Data, TitleBorder, LayoutImageLeft, LayoutImage, LayoutTitle, LayoutSubtitle, MetaTitle, MetaDescription, SocialCardData;
        return _regeneratorRuntime().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              req = _ref.req, res = _ref.res, query = _ref.query;
              apiEndpoint = 'https://la-rochelle-optique.prismic.io/api/v2';
              _context.next = 4;
              return prismic_javascript__WEBPACK_IMPORTED_MODULE_20___default.a.api(apiEndpoint);
            case 4:
              API = _context.sent;
              _context.next = 7;
              return API.query(prismic_javascript__WEBPACK_IMPORTED_MODULE_20___default.a.Predicates.at('document.type', 'page_recrutement'));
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
              Section1Data = _context.t0;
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
              TitleBorder = response.results[0].data.title_border && response.results[0].data.title_border;
              LayoutImageLeft = response.results[0].data.layout_image_left && response.results[0].data.layout_image_left;
              _context.next = 24;
              return response.results[0].data.layout_image;
            case 24:
              _context.t2 = _context.sent;
              if (!_context.t2) {
                _context.next = 27;
                break;
              }
              _context.t2 = response.results[0].data.layout_image;
            case 27:
              LayoutImage = _context.t2;
              _context.next = 30;
              return response.results[0].data.layout_title;
            case 30:
              _context.t3 = _context.sent;
              if (!_context.t3) {
                _context.next = 33;
                break;
              }
              _context.t3 = response.results[0].data.layout_title[0].text;
            case 33:
              LayoutTitle = _context.t3;
              _context.next = 36;
              return response.results[0].data.layout_subtitle;
            case 36:
              _context.t4 = _context.sent;
              if (!_context.t4) {
                _context.next = 39;
                break;
              }
              _context.t4 = response.results[0].data.layout_subtitle[0].text;
            case 39:
              LayoutSubtitle = _context.t4;
              _context.next = 42;
              return response.results[0].data.title;
            case 42:
              _context.t5 = _context.sent;
              if (!_context.t5) {
                _context.next = 45;
                break;
              }
              _context.t5 = response.results[0].data.title[0].text;
            case 45:
              MetaTitle = _context.t5;
              _context.next = 48;
              return response.results[0].data.meta_description;
            case 48:
              _context.t6 = _context.sent;
              if (!_context.t6) {
                _context.next = 51;
                break;
              }
              _context.t6 = response.results[0].data.meta_description[0].text;
            case 51:
              MetaDescription = _context.t6;
              _context.next = 54;
              return response.results[0].data.body1;
            case 54:
              _context.t7 = _context.sent;
              if (!_context.t7) {
                _context.next = 57;
                break;
              }
              _context.t7 = response.results[0].data.body1[0].primary;
            case 57:
              SocialCardData = _context.t7;
              return _context.abrupt("return", {
                Section1Data: Section1Data,
                Section2Data: Section2Data,
                TitleBorder: TitleBorder,
                LayoutImageLeft: LayoutImageLeft,
                LayoutImage: LayoutImage,
                LayoutTitle: LayoutTitle,
                LayoutSubtitle: LayoutSubtitle,
                MetaTitle: MetaTitle,
                MetaDescription: MetaDescription,
                SocialCardData: SocialCardData
              });
            case 59:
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
}(react__WEBPACK_IMPORTED_MODULE_18__["Component"]);
/* harmony default export */ __webpack_exports__["default"] = (Contact);
var PageContainer = styled_components__WEBPACK_IMPORTED_MODULE_21___default.a.div(_templateObject || (_templateObject = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_8__[/* default */ "a"])(["\nwidth: 100vw;\n"])));
var Popup = styled_components__WEBPACK_IMPORTED_MODULE_21___default.a.div(_templateObject2 || (_templateObject2 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_8__[/* default */ "a"])(["\nposition: absolute;\ntop: 0;\n/* bottom: 0; */\nwidth: 100vw;\nmin-height: 400vh;\nz-index: 2;\ndisplay: flex;\nflex-direction: column;\n/* justify-content: center; */\nalign-items: center;\noverflow-y: scroll;\n"])));
var OverlayPop = styled_components__WEBPACK_IMPORTED_MODULE_21___default.a.div(_templateObject3 || (_templateObject3 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_8__[/* default */ "a"])(["\nposition: absolute;\ntop: 0;\nwidth: 100%;\nheight: 100%;\nz-index: 3;\nbackground-color: black;\nopacity: 0.7;\nfilter: blur(50px) ;\n"])));
var ClosePop = styled_components__WEBPACK_IMPORTED_MODULE_21___default.a.img(_templateObject4 || (_templateObject4 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_8__[/* default */ "a"])(["\nposition: absolute;\ntop: 0;\nright: 17%;\ncursor: pointer;\nz-index: 4;\n"])));
var PopupImage = styled_components__WEBPACK_IMPORTED_MODULE_21___default.a.img(_templateObject5 || (_templateObject5 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_8__[/* default */ "a"])(["\nz-index: 4;\nwidth: 60%;\n@media (max-width: 768px){\nwidth: 90%;\nmargin-top: 120px;\n}\n/* height: 100vh; */\n"])));
// -----------------------------------------------------
// -----------------------------------------------------
// -----------------------------------------------------

var PageWrapper = styled_components__WEBPACK_IMPORTED_MODULE_21___default.a.div(_templateObject6 || (_templateObject6 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_8__[/* default */ "a"])(["\nwidth: 100%;\ndisplay: flex;\nflex-direction: column;\njustify-content: center;\nalign-items: center;\n"])));
var Section1 = styled_components__WEBPACK_IMPORTED_MODULE_21___default.a.section(_templateObject7 || (_templateObject7 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_8__[/* default */ "a"])(["\nwidth: 50%;\ndisplay: flex;\npadding-bottom: 5%;\nflex-direction: column;\njustify-content: center;\nalign-items: center;\n@media (max-width: 768px){\nwidth: 90%;\n}\n"])));

// --------------------------------------------------------
// --------------------------------------------------------

var OffresWrapper = styled_components__WEBPACK_IMPORTED_MODULE_21___default.a.div(_templateObject8 || (_templateObject8 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_8__[/* default */ "a"])(["\ndisplay: flex;\n@media (max-width: 768px){\nwidth: 100%;\nflex-direction: column;\nalign-items: center;\n}\n"])));
var Item = styled_components__WEBPACK_IMPORTED_MODULE_21___default.a.div(_templateObject9 || (_templateObject9 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_8__[/* default */ "a"])(["\ndisplay: flex;\nflex-direction: column;\nwidth: 400px;\nheight: 600px;\nmargin: 10px;\n@media (max-width: 768px){\nwidth: 100%;\n}\n"])));
var ItemTop = styled_components__WEBPACK_IMPORTED_MODULE_21___default.a.div(_templateObject10 || (_templateObject10 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_8__[/* default */ "a"])(["\nwidth: 100%;\nheight: 450px;\nbackground-color: var(--dark-blue-grey);\ndisplay: flex;\nflex-direction: column;\n"])));
var ItemTitle = styled_components__WEBPACK_IMPORTED_MODULE_21___default.a.h3(_templateObject11 || (_templateObject11 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_8__[/* default */ "a"])(["\nwidth: 80%;\nmargin-left: 10%;\nmargin-bottom: 0;\nfont-family: GTSectraDisplayTrial-Super;\nfont-size: 43px;\nfont-weight: normal;\nfont-stretch: normal;\nfont-style: normal;\nline-height: 1.33;\nletter-spacing: normal;\ncolor: #ffffff;\ntext-align: left;\n"])));
var ItemSubtitle = styled_components__WEBPACK_IMPORTED_MODULE_21___default.a.h4(_templateObject12 || (_templateObject12 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_8__[/* default */ "a"])(["\nwidth: 80%;\nmargin-left: 10%;\nfont-size: 25px;\nfont-weight: bold;\nfont-family: Averta;\nfont-stretch: normal;\nfont-style: normal;\nline-height: 1.44;\nletter-spacing: normal;\ncolor: var(--mango);\nmargin-bottom: 0;\ntext-align: left;\n"])));
var ItemParagraph = styled_components__WEBPACK_IMPORTED_MODULE_21___default.a.p(_templateObject13 || (_templateObject13 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_8__[/* default */ "a"])(["\nwidth: 80%;\nmargin-left: 10%;\nfont-family: Averta;\nfont-size: 17px;\nfont-weight: normal;\nfont-stretch: normal;\nfont-style: normal;\nline-height: 1.44;\nletter-spacing: normal;\ncolor: #ffffff;\n"])));
var ItemBottom = styled_components__WEBPACK_IMPORTED_MODULE_21___default.a.div(_templateObject14 || (_templateObject14 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_8__[/* default */ "a"])(["\nwidth: 80%;\npadding: 10%;\nheight: 150px;\nbackground-color: #f2f2ed;\ndisplay: flex;\njustify-content: space-between;\nalign-items: center;\n"])));
var ButtonRead = styled_components__WEBPACK_IMPORTED_MODULE_21___default.a.a(_templateObject15 || (_templateObject15 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_8__[/* default */ "a"])(["\ncursor: pointer;\nwidth: 80px;\n@media (max-width: 768px){\nwidth: 50px;    \n}\n"])));
var ButtonDownload = styled_components__WEBPACK_IMPORTED_MODULE_21___default.a.a(_templateObject16 || (_templateObject16 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_8__[/* default */ "a"])(["\ncursor: pointer;\nwidth: 120px;\n@media (max-width: 768px){\nwidth: 100px;    \n}\n"])));
// ---------------------------------------------------------------------
// ---------------------------------------------------------------------
// ---------------------------------------------------------------------

var Section2 = styled_components__WEBPACK_IMPORTED_MODULE_21___default.a.section(_templateObject17 || (_templateObject17 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_8__[/* default */ "a"])(["\nwidth: 50%;\npadding: 0 25% 10%;\ndisplay: flex;\nflex-direction: column;\nbackground-color: #f2f2ed;\nalign-items: center;\n@media (max-width: 768px){\nwidth: 100%;\n}\n"])));
var BlocWrapper = styled_components__WEBPACK_IMPORTED_MODULE_21___default.a.div(_templateObject18 || (_templateObject18 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_8__[/* default */ "a"])(["\nwidth: 100%;\ndisplay: flex;\njustify-content: center;\nalign-items: center;\n"])));
var ContactForm = styled_components__WEBPACK_IMPORTED_MODULE_21___default.a.form(_templateObject19 || (_templateObject19 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_8__[/* default */ "a"])(["\nwidth: 100%;\ndisplay: flex;\nflex-direction: column;\nalign-items: center;\n"])));
var FormRow = styled_components__WEBPACK_IMPORTED_MODULE_21___default.a.div(_templateObject20 || (_templateObject20 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_8__[/* default */ "a"])(["\nwidth: 100%;\ndisplay: flex;\njustify-content: center;\nalign-items: center;\n@media (max-width: 768px){\nwidth: 100%;\nflex-direction: column;\n}\n"])));
var ContactInput = styled_components__WEBPACK_IMPORTED_MODULE_21___default.a.input(_templateObject21 || (_templateObject21 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_8__[/* default */ "a"])(["\nwidth: 50%;\nheight: 50px;\nborder-radius: 15px;\nborder: solid 1px var(--dark-blue-grey);\nmargin: 5px;\npadding-left: 15px;\n::placeholder {\nfont-family: Averta;\nfont-size: 17px;\nfont-weight: normal;\nfont-stretch: normal;\nfont-style: normal;\nline-height: 1.06;\nletter-spacing: normal;\ncolor: var(--dark-blue-grey);\nopacity: 0.4;\n}\n@media (max-width: 768px){\nwidth: 85%;\n}\n"])));
var ContactInputArea = styled_components__WEBPACK_IMPORTED_MODULE_21___default.a.input(_templateObject22 || (_templateObject22 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_8__[/* default */ "a"])(["\nwidth: 100%;\nheight: 180px;\nborder-radius: 15px;\nborder: solid 1px var(--dark-blue-grey);\nmargin: 5px;\npadding-left: 15px;\n::placeholder {\nfont-family: Averta;\nfont-size: 17px;\nfont-weight: normal;\nfont-stretch: normal;\nfont-style: normal;\nline-height: 1.06;\nletter-spacing: normal;\ncolor: var(--dark-blue-grey);\nopacity: 0.4;\ndisplay: flex;\n}\n@media (max-width: 768px){\nwidth: 85%;\n}\n"])));
var TextDonnee = styled_components__WEBPACK_IMPORTED_MODULE_21___default.a.p(_templateObject23 || (_templateObject23 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_8__[/* default */ "a"])(["\n    color: var(--dark-grey);\n    margin-top: 0;\n"])));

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

/***/ "MPqF":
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







var _templateObject, _templateObject2, _templateObject3, _templateObject4, _templateObject5, _templateObject6, _templateObject7, _templateObject8;

function _callSuper(t, o, e) { return o = Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__[/* default */ "a"])(o), Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__[/* default */ "a"])(t, _isNativeReflectConstruct() ? _babel_runtime_corejs2_core_js_reflect_construct__WEBPACK_IMPORTED_MODULE_0___default()(o, e || [], Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__[/* default */ "a"])(t).constructor) : o.apply(t, e)); }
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
    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_2__[/* default */ "a"])(this, Section2);
    _this = _callSuper(this, Section2, [props]);
    _this.state = {
      displayMobile: false
    };
    return _this;
  }
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__[/* default */ "a"])(Section2, _Component);
  return Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__[/* default */ "a"])(Section2, [{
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
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(Section, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(Wrapper, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(react_plx__WEBPACK_IMPORTED_MODULE_10___default.a, {
        className: "Contact-RedAsset",
        parallaxData: parallaxRedAsset
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(ImageAsset, {
        src: "/static/images/HomePage/Section2/Homepage_section2_icon_parallaxsquare.svg"
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(react_plx__WEBPACK_IMPORTED_MODULE_10___default.a, {
        className: "Contact-YellowAsset",
        parallaxData: parallaxYellowAsset
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(ImageAsset, {
        src: "/static/images/HomePage/Section7/Homepage_section7_icon_parallaxsquare.svg"
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(Title, null, data.primary.section2_title[0].text), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(Description, null, data.primary.section2_description[0].text), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(Button, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(LinkButtonA, {
        href: "tel:".concat(data.primary.section2_button[0].text)
      }, data.primary.section2_button[0].text)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(MapImage, {
        src: this.state.displayMobile ? data.primary.section2_image.mobile.url : data.primary.section2_image.url,
        alt: data.primary.section2_image.alt
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_8___default.a.createElement(styled_jsx_style__WEBPACK_IMPORTED_MODULE_7___default.a, {
        id: "1263978812"
      }, ["span.section2-underlined{border:none;border-bottom:15px solid;padding:0;color:var(--mango);border-image:url('/static/images/HomePage/Section2/Homepage_section2_icon_wordline.svg') 40;}", ".Contact-YellowAsset{position:absolute;top:0;left:0;}", ".Contact-RedAsset{position:absolute;bottom:0;right:50px;}", "@media (max-width:768px){.Contact-YellowAsset{display:none;}.Contact-RedAsset{right:10px;}}"]));
    }
  }]);
}(react__WEBPACK_IMPORTED_MODULE_8__["Component"]);
/* harmony default export */ __webpack_exports__["a"] = (Section2);
var Section = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject || (_templateObject = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__[/* default */ "a"])(["\n/* margin-top: 5%; */\npadding-bottom: 10%;\nwidth: 100vw;\nbackground-color: var(--dark-blue-grey);\nposition: relative;\noverflow: visible;\n@media (max-width: 768px){\npadding-bottom: 0;\n}\n"])));
var Wrapper = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject2 || (_templateObject2 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__[/* default */ "a"])(["\nwidth: 100%;\nheight: 100%;\ndisplay: flex;\nflex-direction: column;\njustify-content: center;\nalign-items: center;\nposition: relative;\n"])));
var ImageAsset = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.img(_templateObject3 || (_templateObject3 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__[/* default */ "a"])([""])));
var MapImage = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.img(_templateObject4 || (_templateObject4 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__[/* default */ "a"])(["\n@media (max-width: 768px){\nwidth: 100%;\n}\n"])));
var Title = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.h2(_templateObject5 || (_templateObject5 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__[/* default */ "a"])(["\nmargin-top: 10%;\ncolor: var(--off-white);\n"])));
var Description = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.p(_templateObject6 || (_templateObject6 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__[/* default */ "a"])(["\nmargin-bottom: 0;\nwidth: 45%;\ntext-align: center;\nfont-size: 31px;\nfont-weight: normal;\nfont-style: normal;\nfont-stretch: normal;\nline-height: 1.29;\nletter-spacing: normal;\ntext-align: center;\ncolor: var(--off-white);\n@media (max-width: 768px){\n width: 90%;   \n font-size: 25px;\nmargin-top: 0;\n}\n"])));
var Button = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.div(_templateObject7 || (_templateObject7 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__[/* default */ "a"])(["\nmargin: 5% 0;\n@media (max-width: 768px){\nmargin: 70px 0 90px 0;\n}\n"])));
var LinkButtonA = styled_components__WEBPACK_IMPORTED_MODULE_9___default.a.a(_templateObject8 || (_templateObject8 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_1__[/* default */ "a"])(["\ntext-decoration: none;\npadding: 15px 20px;\nfont-size: 17px;\nfont-weight: normal;\nfont-style: normal;\nfont-stretch: normal;\nline-height: 1.06;\nletter-spacing: normal;\ntext-align: center;\nborder: solid 1px #ffffff;\nborder-radius: 15px;\ncolor: #ffffff;\ntransition: all 0.5s ease;\ncursor: pointer;\n&:hover {\nbackground-color: white;\ncolor: var(--dark-blue-grey);\n}\n"])));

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

/***/ "Uj1u":
/***/ (function(module, exports) {

module.exports = require("react-plx");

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

/***/ "dQy7":
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__("rt45");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__("cDcd");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__("Dtiu");
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(styled_components__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__("YFqc");
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(next_link__WEBPACK_IMPORTED_MODULE_3__);

var _templateObject, _templateObject2, _templateObject3, _templateObject4, _templateObject5;



var BlocText = function BlocText(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(Bloc, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(Wrapper, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(Title, {
    align: props.align
  }, props.title), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(Paragraph, {
    align: props.align
  }, props.paragraph), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(LinkButton, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_3___default.a, {
    href: props.href
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
    classname: "btn"
  }, props.button)))));
};
/* harmony default export */ __webpack_exports__["a"] = (BlocText);
var Bloc = styled_components__WEBPACK_IMPORTED_MODULE_2___default.a.div(_templateObject || (_templateObject = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__[/* default */ "a"])(["\nwidth: 100%;\npadding: 5%;\n"])));
var Wrapper = styled_components__WEBPACK_IMPORTED_MODULE_2___default.a.div(_templateObject2 || (_templateObject2 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__[/* default */ "a"])(["\ndisplay: flex;\nflex-direction: column;\njustify-content: center;\nalign-items: flex-start;\n@media (max-width: 768px){\nwidth: 100%;\n}\n"])));
var Title = styled_components__WEBPACK_IMPORTED_MODULE_2___default.a.h2(_templateObject3 || (_templateObject3 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__[/* default */ "a"])(["\nwidth: 100%;\ntext-align: ", ";\ncolor: var(--dark-grey);\n@media (max-width: 768px){\n    line-height: 1.2;\n}\n"])), function (props) {
  return props.align == 'center' ? 'center' : 'left';
});
var Paragraph = styled_components__WEBPACK_IMPORTED_MODULE_2___default.a.p(_templateObject4 || (_templateObject4 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__[/* default */ "a"])(["\nwidth: 100%;\ntext-align: ", ";\ncolor: var(--dark-grey);\n"])), function (props) {
  return props.align == 'center' ? 'center' : 'left';
});
var LinkButton = styled_components__WEBPACK_IMPORTED_MODULE_2___default.a.div(_templateObject5 || (_templateObject5 = Object(_babel_runtime_corejs2_helpers_esm_taggedTemplateLiteral__WEBPACK_IMPORTED_MODULE_0__[/* default */ "a"])([""])));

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

/***/ })

/******/ });