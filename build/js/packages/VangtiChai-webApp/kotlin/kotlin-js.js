(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports'], factory);
  else if (typeof exports === 'object')
    factory(module.exports);
  else
    globalThis['kotlin-js'] = factory(typeof globalThis['kotlin-js'] === 'undefined' ? {} : globalThis['kotlin-js']);
}(function (_) {
  'use strict';
  //region block: pre-declaration
  //endregion
  function get_TO_CONTEXT_FUNCTION() {
    _init_properties_ContextFunction_adapter_kt__6tkqty();
    return TO_CONTEXT_FUNCTION;
  }
  var TO_CONTEXT_FUNCTION;
  var properties_initialized_ContextFunction_adapter_kt_tyhiew;
  function _init_properties_ContextFunction_adapter_kt__6tkqty() {
    if (!properties_initialized_ContextFunction_adapter_kt_tyhiew) {
      properties_initialized_ContextFunction_adapter_kt_tyhiew = true;
      TO_CONTEXT_FUNCTION = new (Function.bind.apply(Function, [null, 'source', 'return function(...args) {\n    return source(this, ...args)\n}']))();
    }
  }
  function JsErrorName(value) {
    // Inline function 'js.reflect.unsafeCast' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return value;
  }
  function get_RAW_ERROR_WRAPPER_TYPE() {
    _init_properties_wrapRawError_kt__75j3je();
    return RAW_ERROR_WRAPPER_TYPE;
  }
  var RAW_ERROR_WRAPPER_TYPE;
  var properties_initialized_wrapRawError_kt_t1ryt0;
  function _init_properties_wrapRawError_kt__75j3je() {
    if (!properties_initialized_wrapRawError_kt_t1ryt0) {
      properties_initialized_wrapRawError_kt_t1ryt0 = true;
      // Inline function 'js.errors.JsErrorName' call
      // Inline function 'js.reflect.unsafeCast' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      RAW_ERROR_WRAPPER_TYPE = 'KotlinRawErrorWrapper';
    }
  }
  function get_POW() {
    _init_properties_BigInt_kt__agomkx();
    return POW;
  }
  var POW;
  var properties_initialized_BigInt_kt_nhzooh;
  function _init_properties_BigInt_kt__agomkx() {
    if (!properties_initialized_BigInt_kt_nhzooh) {
      properties_initialized_BigInt_kt_nhzooh = true;
      POW = Function('base', 'exponent', 'return base ** exponent');
    }
  }
  function get_DEFERRED() {
    _init_properties_Promise_deferred_kt__g1kxou();
    return DEFERRED;
  }
  var DEFERRED;
  var properties_initialized_Promise_deferred_kt_rg4w18;
  function _init_properties_Promise_deferred_kt__g1kxou() {
    if (!properties_initialized_Promise_deferred_kt_rg4w18) {
      properties_initialized_Promise_deferred_kt_rg4w18 = true;
      DEFERRED = Symbol('@@deferred');
    }
  }
  return _;
}));

//# sourceMappingURL=kotlin-js.js.map
