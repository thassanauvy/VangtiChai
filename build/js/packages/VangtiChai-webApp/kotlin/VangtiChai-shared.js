(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlin-kotlin-stdlib.js', './components-resources-library.js', './androidx-compose-runtime-runtime.js', './compose-multiplatform-core-compose-material3-material3.js', './compose-multiplatform-core-compose-ui-ui-graphics.js', './compose-multiplatform-core-compose-ui-ui-unit.js', './compose-multiplatform-core-compose-ui-ui-text.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlin-kotlin-stdlib.js'), require('./components-resources-library.js'), require('./androidx-compose-runtime-runtime.js'), require('./compose-multiplatform-core-compose-material3-material3.js'), require('./compose-multiplatform-core-compose-ui-ui-graphics.js'), require('./compose-multiplatform-core-compose-ui-ui-unit.js'), require('./compose-multiplatform-core-compose-ui-ui-text.js'));
  else {
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'VangtiChai-shared'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'VangtiChai-shared'.");
    }
    if (typeof globalThis['components-resources-library'] === 'undefined') {
      throw new Error("Error loading module 'VangtiChai-shared'. Its dependency 'components-resources-library' was not found. Please, check whether 'components-resources-library' is loaded prior to 'VangtiChai-shared'.");
    }
    if (typeof globalThis['androidx-compose-runtime-runtime'] === 'undefined') {
      throw new Error("Error loading module 'VangtiChai-shared'. Its dependency 'androidx-compose-runtime-runtime' was not found. Please, check whether 'androidx-compose-runtime-runtime' is loaded prior to 'VangtiChai-shared'.");
    }
    if (typeof globalThis['compose-multiplatform-core-compose-material3-material3'] === 'undefined') {
      throw new Error("Error loading module 'VangtiChai-shared'. Its dependency 'compose-multiplatform-core-compose-material3-material3' was not found. Please, check whether 'compose-multiplatform-core-compose-material3-material3' is loaded prior to 'VangtiChai-shared'.");
    }
    if (typeof globalThis['compose-multiplatform-core-compose-ui-ui-graphics'] === 'undefined') {
      throw new Error("Error loading module 'VangtiChai-shared'. Its dependency 'compose-multiplatform-core-compose-ui-ui-graphics' was not found. Please, check whether 'compose-multiplatform-core-compose-ui-ui-graphics' is loaded prior to 'VangtiChai-shared'.");
    }
    if (typeof globalThis['compose-multiplatform-core-compose-ui-ui-unit'] === 'undefined') {
      throw new Error("Error loading module 'VangtiChai-shared'. Its dependency 'compose-multiplatform-core-compose-ui-ui-unit' was not found. Please, check whether 'compose-multiplatform-core-compose-ui-ui-unit' is loaded prior to 'VangtiChai-shared'.");
    }
    if (typeof globalThis['compose-multiplatform-core-compose-ui-ui-text'] === 'undefined') {
      throw new Error("Error loading module 'VangtiChai-shared'. Its dependency 'compose-multiplatform-core-compose-ui-ui-text' was not found. Please, check whether 'compose-multiplatform-core-compose-ui-ui-text' is loaded prior to 'VangtiChai-shared'.");
    }
    globalThis['VangtiChai-shared'] = factory(typeof globalThis['VangtiChai-shared'] === 'undefined' ? {} : globalThis['VangtiChai-shared'], globalThis['kotlin-kotlin-stdlib'], globalThis['components-resources-library'], globalThis['androidx-compose-runtime-runtime'], globalThis['compose-multiplatform-core-compose-material3-material3'], globalThis['compose-multiplatform-core-compose-ui-ui-graphics'], globalThis['compose-multiplatform-core-compose-ui-ui-unit'], globalThis['compose-multiplatform-core-compose-ui-ui-text']);
  }
}(function (_, kotlin_kotlin, kotlin_components_resources_library, kotlin_androidx_compose_runtime_runtime, kotlin_org_jetbrains_compose_material3_material3, kotlin_org_jetbrains_compose_ui_ui_graphics, kotlin_org_jetbrains_compose_ui_ui_unit, kotlin_org_jetbrains_compose_ui_ui_text) {
  'use strict';
  //region block: imports
  var KProperty1 = kotlin_kotlin.$_$.mi;
  var getPropertyCallableRef = kotlin_kotlin.$_$.vf;
  var emptySet = kotlin_kotlin.$_$.o9;
  var Long = kotlin_kotlin.$_$.kl;
  var ResourceItem = kotlin_components_resources_library.$_$.c;
  var setOf = kotlin_kotlin.$_$.ob;
  var DrawableResource = kotlin_components_resources_library.$_$.b;
  var constructCallableReference = kotlin_kotlin.$_$.lf;
  var lazy = kotlin_kotlin.$_$.qm;
  var protoOf = kotlin_kotlin.$_$.ah;
  var initMetadataForObject = kotlin_kotlin.$_$.eg;
  var readResourceBytes = kotlin_components_resources_library.$_$.a;
  var getResourceUri = kotlin_components_resources_library.$_$.d;
  var VOID = kotlin_kotlin.$_$.e;
  var LinkedHashMap_init_$Create$ = kotlin_kotlin.$_$.t3;
  var sourceInformation = kotlin_androidx_compose_runtime_runtime.$_$.p2;
  var traceEventStart = kotlin_androidx_compose_runtime_runtime.$_$.t2;
  var isTraceInProgress = kotlin_androidx_compose_runtime_runtime.$_$.b2;
  var MaterialTheme = kotlin_org_jetbrains_compose_material3_material3.$_$.a;
  var traceEventEnd = kotlin_androidx_compose_runtime_runtime.$_$.s2;
  var Unit_getInstance = kotlin_kotlin.$_$.b3;
  var _ULong___init__impl__c78o9k = kotlin_kotlin.$_$.o1;
  var _Color___init__impl__r6cqi2 = kotlin_org_jetbrains_compose_ui_ui_graphics.$_$.l2;
  var _TextUnit___init__impl__r5fj1s = kotlin_org_jetbrains_compose_ui_ui_unit.$_$.q3;
  var _TextOverflow___init__impl__obguoe = kotlin_org_jetbrains_compose_ui_ui_text.$_$.m2;
  var Text = kotlin_org_jetbrains_compose_material3_material3.$_$.c;
  var _Dp___init__impl__ms3zkb = kotlin_org_jetbrains_compose_ui_ui_unit.$_$.q2;
  var Surface = kotlin_org_jetbrains_compose_material3_material3.$_$.b;
  var composableLambdaInstance = kotlin_androidx_compose_runtime_runtime.$_$.c;
  var updateChangedFlags = kotlin_androidx_compose_runtime_runtime.$_$.u2;
  //endregion
  //region block: pre-declaration
  initMetadataForObject(drawable, 'drawable');
  initMetadataForObject(string, 'string');
  initMetadataForObject(array, 'array');
  initMetadataForObject(plurals, 'plurals');
  initMetadataForObject(font, 'font');
  initMetadataForObject(Res, 'Res', VOID, VOID, VOID, [1]);
  initMetadataForObject(ComposableSingletons$AppKt, 'ComposableSingletons$AppKt');
  //endregion
  function get_compose_multiplatform(_this__u8e3s4) {
    _init_properties_Drawable0_commonMain_kt__plv2f4();
    var tmp0 = compose_multiplatform$delegate;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('compose_multiplatform', 1, tmp, _get_compose_multiplatform_$ref_ota19d(), null);
    return tmp0.get_value_j01efc_k$();
  }
  var compose_multiplatform$delegate;
  function _collectCommonMainDrawable0Resources(map) {
    _init_properties_Drawable0_commonMain_kt__plv2f4();
    map.put_4fpzoq_k$('compose_multiplatform', get_compose_multiplatform(drawable_getInstance()));
  }
  function compose_multiplatform$delegate$lambda() {
    _init_properties_Drawable0_commonMain_kt__plv2f4();
    // Inline function 'kotlin.collections.setOf' call
    var tmp$ret$0 = emptySet();
    return new DrawableResource('drawable:compose_multiplatform', setOf(new ResourceItem(tmp$ret$0, 'composeResources/vangtichai.shared.generated.resources/drawable/compose-multiplatform.xml', new Long(-1, -1), new Long(-1, -1))));
  }
  function _get_compose_multiplatform_$ref_ota19d() {
    return constructCallableReference(function (p0) {
      return get_compose_multiplatform(p0);
    }, 1, 0, 'vangtichai.shared.generated.resources/compose_multiplatform.<get-compose_multiplatform>|<get-compose_multiplatform>@vangtichai.shared.generated.resources.Res.drawable(){}[0]');
  }
  var properties_initialized_Drawable0_commonMain_kt_e3wo9q;
  function _init_properties_Drawable0_commonMain_kt__plv2f4() {
    if (!properties_initialized_Drawable0_commonMain_kt_e3wo9q) {
      properties_initialized_Drawable0_commonMain_kt_e3wo9q = true;
      compose_multiplatform$delegate = lazy(compose_multiplatform$delegate$lambda);
    }
  }
  var vangtichai_shared_generated_resources_Res_drawable$stable;
  var vangtichai_shared_generated_resources_Res_string$stable;
  var vangtichai_shared_generated_resources_Res_array$stable;
  var vangtichai_shared_generated_resources_Res_plurals$stable;
  var vangtichai_shared_generated_resources_Res_font$stable;
  var vangtichai_shared_generated_resources_Res$stable;
  function drawable() {
    drawable_instance = this;
  }
  var drawable_instance;
  function drawable_getInstance() {
    if (drawable_instance == null)
      new drawable();
    return drawable_instance;
  }
  function string() {
    string_instance = this;
  }
  var string_instance;
  function string_getInstance() {
    if (string_instance == null)
      new string();
    return string_instance;
  }
  function array() {
    array_instance = this;
  }
  var array_instance;
  function array_getInstance() {
    if (array_instance == null)
      new array();
    return array_instance;
  }
  function plurals() {
    plurals_instance = this;
  }
  var plurals_instance;
  function plurals_getInstance() {
    if (plurals_instance == null)
      new plurals();
    return plurals_instance;
  }
  function font() {
    font_instance = this;
  }
  var font_instance;
  function font_getInstance() {
    if (font_instance == null)
      new font();
    return font_instance;
  }
  function Res() {
    Res_instance = this;
  }
  protoOf(Res).readBytes_74yvde_k$ = function (path, $completion) {
    return readResourceBytes('composeResources/vangtichai.shared.generated.resources/' + path, $completion);
  };
  protoOf(Res).getUri_3gtoqs_k$ = function (path) {
    return getResourceUri('composeResources/vangtichai.shared.generated.resources/' + path);
  };
  var Res_instance;
  function Res_getInstance() {
    if (Res_instance == null)
      new Res();
    return Res_instance;
  }
  function get_allDrawableResources(_this__u8e3s4) {
    _init_properties_ActualResourceCollectors_kt__u9rwji();
    var tmp0 = allDrawableResources$delegate;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('allDrawableResources', 1, tmp, _get_allDrawableResources_$ref_ur5d6c(), null);
    return tmp0.get_value_j01efc_k$();
  }
  var allDrawableResources$delegate;
  function get_allStringResources(_this__u8e3s4) {
    _init_properties_ActualResourceCollectors_kt__u9rwji();
    var tmp0 = allStringResources$delegate;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('allStringResources', 1, tmp, _get_allStringResources_$ref_vnst3t(), null);
    return tmp0.get_value_j01efc_k$();
  }
  var allStringResources$delegate;
  function get_allStringArrayResources(_this__u8e3s4) {
    _init_properties_ActualResourceCollectors_kt__u9rwji();
    var tmp0 = allStringArrayResources$delegate;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('allStringArrayResources', 1, tmp, _get_allStringArrayResources_$ref_h1tkxq(), null);
    return tmp0.get_value_j01efc_k$();
  }
  var allStringArrayResources$delegate;
  function get_allPluralStringResources(_this__u8e3s4) {
    _init_properties_ActualResourceCollectors_kt__u9rwji();
    var tmp0 = allPluralStringResources$delegate;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('allPluralStringResources', 1, tmp, _get_allPluralStringResources_$ref_zbk6r9(), null);
    return tmp0.get_value_j01efc_k$();
  }
  var allPluralStringResources$delegate;
  function get_allFontResources(_this__u8e3s4) {
    _init_properties_ActualResourceCollectors_kt__u9rwji();
    var tmp0 = allFontResources$delegate;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('allFontResources', 1, tmp, _get_allFontResources_$ref_7qqkuz(), null);
    return tmp0.get_value_j01efc_k$();
  }
  var allFontResources$delegate;
  function allDrawableResources$delegate$lambda() {
    _init_properties_ActualResourceCollectors_kt__u9rwji();
    // Inline function 'kotlin.collections.mutableMapOf' call
    var map = LinkedHashMap_init_$Create$();
    _collectCommonMainDrawable0Resources(map);
    return map;
  }
  function _get_allDrawableResources_$ref_ur5d6c() {
    return constructCallableReference(function (p0) {
      return get_allDrawableResources(p0);
    }, 1, 0, 'vangtichai.shared.generated.resources/allDrawableResources.<get-allDrawableResources>|<get-allDrawableResources>@vangtichai.shared.generated.resources.Res(){}[0]');
  }
  function allStringResources$delegate$lambda() {
    _init_properties_ActualResourceCollectors_kt__u9rwji();
    // Inline function 'kotlin.collections.mutableMapOf' call
    var map = LinkedHashMap_init_$Create$();
    return map;
  }
  function _get_allStringResources_$ref_vnst3t() {
    return constructCallableReference(function (p0) {
      return get_allStringResources(p0);
    }, 1, 0, 'vangtichai.shared.generated.resources/allStringResources.<get-allStringResources>|<get-allStringResources>@vangtichai.shared.generated.resources.Res(){}[0]');
  }
  function allStringArrayResources$delegate$lambda() {
    _init_properties_ActualResourceCollectors_kt__u9rwji();
    // Inline function 'kotlin.collections.mutableMapOf' call
    var map = LinkedHashMap_init_$Create$();
    return map;
  }
  function _get_allStringArrayResources_$ref_h1tkxq() {
    return constructCallableReference(function (p0) {
      return get_allStringArrayResources(p0);
    }, 1, 0, 'vangtichai.shared.generated.resources/allStringArrayResources.<get-allStringArrayResources>|<get-allStringArrayResources>@vangtichai.shared.generated.resources.Res(){}[0]');
  }
  function allPluralStringResources$delegate$lambda() {
    _init_properties_ActualResourceCollectors_kt__u9rwji();
    // Inline function 'kotlin.collections.mutableMapOf' call
    var map = LinkedHashMap_init_$Create$();
    return map;
  }
  function _get_allPluralStringResources_$ref_zbk6r9() {
    return constructCallableReference(function (p0) {
      return get_allPluralStringResources(p0);
    }, 1, 0, 'vangtichai.shared.generated.resources/allPluralStringResources.<get-allPluralStringResources>|<get-allPluralStringResources>@vangtichai.shared.generated.resources.Res(){}[0]');
  }
  function allFontResources$delegate$lambda() {
    _init_properties_ActualResourceCollectors_kt__u9rwji();
    // Inline function 'kotlin.collections.mutableMapOf' call
    var map = LinkedHashMap_init_$Create$();
    return map;
  }
  function _get_allFontResources_$ref_7qqkuz() {
    return constructCallableReference(function (p0) {
      return get_allFontResources(p0);
    }, 1, 0, 'vangtichai.shared.generated.resources/allFontResources.<get-allFontResources>|<get-allFontResources>@vangtichai.shared.generated.resources.Res(){}[0]');
  }
  var properties_initialized_ActualResourceCollectors_kt_vf8u04;
  function _init_properties_ActualResourceCollectors_kt__u9rwji() {
    if (!properties_initialized_ActualResourceCollectors_kt_vf8u04) {
      properties_initialized_ActualResourceCollectors_kt_vf8u04 = true;
      allDrawableResources$delegate = lazy(allDrawableResources$delegate$lambda);
      allStringResources$delegate = lazy(allStringResources$delegate$lambda);
      allStringArrayResources$delegate = lazy(allStringArrayResources$delegate$lambda);
      allPluralStringResources$delegate = lazy(allPluralStringResources$delegate$lambda);
      allFontResources$delegate = lazy(allFontResources$delegate$lambda);
    }
  }
  function App($composer, $changed) {
    var $composer_0 = $composer;
    $composer_0 = $composer_0.startRestartGroup_lebv1i_k$(-1645557887);
    sourceInformation($composer_0, 'C(App)9@232L80:App.kt#dsien5');
    if ($composer_0.shouldExecute_4fplh_k$(!($changed === 0), $changed & 1)) {
      if (isTraceInProgress()) {
        traceEventStart(-1645557887, $changed, -1, 'com.hassan.vangtichai.App (App.kt:8)');
      }
      MaterialTheme(null, null, null, ComposableSingletons$AppKt_getInstance().lambda$_1793873067_wfva25__1, $composer_0, 3072, 7);
      if (isTraceInProgress()) {
        traceEventEnd();
      }
    } else {
      $composer_0.skipToGroupEnd_lh3zi2_k$();
    }
    var tmp0_safe_receiver = $composer_0.endRestartGroup_yxpjv9_k$();
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.updateScope_t8jcf_k$(App$lambda($changed));
    }
  }
  function ComposableLambda$invoke$ref(p0) {
    return constructCallableReference(function (p0_0, p1) {
      p0.invoke_z8di7s_k$(p0_0, p1);
      return Unit_getInstance();
    }, 2, 0, 'androidx.compose.runtime.internal/ComposableLambda.invoke|invoke(androidx.compose.runtime.Composer;kotlin.Int){}[0]', VOID, [p0]);
  }
  function ComposableSingletons$AppKt$lambda$_781389670$lambda_j70z4p($composer, $changed) {
    var $composer_0 = $composer;
    sourceInformation($composer_0, 'C11@278L18:App.kt#dsien5');
    if ($composer_0.shouldExecute_4fplh_k$(!(($changed & 3) === 2), $changed & 1)) {
      if (isTraceInProgress()) {
        traceEventStart(-781389670, $changed, -1, 'com.hassan.vangtichai.ComposableSingletons$AppKt.lambda$-781389670.<anonymous> (App.kt:11)');
      }
      var tmp = _Color___init__impl__r6cqi2(_ULong___init__impl__c78o9k(new Long(0, 0)));
      var tmp_0 = _TextUnit___init__impl__r5fj1s(new Long(0, 0));
      var tmp_1 = _TextUnit___init__impl__r5fj1s(new Long(0, 0));
      var tmp_2 = _TextUnit___init__impl__r5fj1s(new Long(0, 0));
      var tmp_3 = _TextOverflow___init__impl__obguoe(0);
      Text('VangtiChai', null, tmp, null, tmp_0, null, null, null, tmp_1, null, null, tmp_2, tmp_3, false, 0, 0, null, null, $composer_0, 6, 0, 262142);
      if (isTraceInProgress()) {
        traceEventEnd();
      }
    } else {
      $composer_0.skipToGroupEnd_lh3zi2_k$();
    }
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_0(p0) {
    return constructCallableReference(function (p0_0, p1) {
      p0.invoke_z8di7s_k$(p0_0, p1);
      return Unit_getInstance();
    }, 2, 0, 'androidx.compose.runtime.internal/ComposableLambda.invoke|invoke(androidx.compose.runtime.Composer;kotlin.Int){}[0]', VOID, [p0]);
  }
  function ComposableSingletons$AppKt$lambda$_1793873067$lambda_lsdbzp($composer, $changed) {
    var $composer_0 = $composer;
    sourceInformation($composer_0, 'C10@256L50:App.kt#dsien5');
    if ($composer_0.shouldExecute_4fplh_k$(!(($changed & 3) === 2), $changed & 1)) {
      if (isTraceInProgress()) {
        traceEventStart(-1793873067, $changed, -1, 'com.hassan.vangtichai.ComposableSingletons$AppKt.lambda$-1793873067.<anonymous> (App.kt:10)');
      }
      var tmp = _Color___init__impl__r6cqi2(_ULong___init__impl__c78o9k(new Long(0, 0)));
      var tmp_0 = _Color___init__impl__r6cqi2(_ULong___init__impl__c78o9k(new Long(0, 0)));
      var tmp_1 = _Dp___init__impl__ms3zkb(0.0);
      var tmp_2 = _Dp___init__impl__ms3zkb(0.0);
      Surface(null, null, tmp, tmp_0, tmp_1, tmp_2, null, ComposableSingletons$AppKt_getInstance().lambda$_781389670_h7xv97__1, $composer_0, 12582912, 127);
      if (isTraceInProgress()) {
        traceEventEnd();
      }
    } else {
      $composer_0.skipToGroupEnd_lh3zi2_k$();
    }
    return Unit_getInstance();
  }
  function ComposableSingletons$AppKt() {
    ComposableSingletons$AppKt_instance = this;
    var tmp = this;
    tmp.lambda$_781389670_h7xv97__1 = ComposableLambda$invoke$ref(composableLambdaInstance(-781389670, false, ComposableSingletons$AppKt$lambda$_781389670$lambda_j70z4p));
    var tmp_0 = this;
    tmp_0.lambda$_1793873067_wfva25__1 = ComposableLambda$invoke$ref_0(composableLambdaInstance(-1793873067, false, ComposableSingletons$AppKt$lambda$_1793873067$lambda_lsdbzp));
  }
  protoOf(ComposableSingletons$AppKt).get_lambda$_781389670_gctlvs_k$ = function () {
    return this.lambda$_781389670_h7xv97__1;
  };
  protoOf(ComposableSingletons$AppKt).get_lambda$_1793873067_ivk3ro_k$ = function () {
    return this.lambda$_1793873067_wfva25__1;
  };
  var ComposableSingletons$AppKt_instance;
  function ComposableSingletons$AppKt_getInstance() {
    if (ComposableSingletons$AppKt_instance == null)
      new ComposableSingletons$AppKt();
    return ComposableSingletons$AppKt_instance;
  }
  function App$lambda($$changed) {
    return function ($composer, $force) {
      App($composer, updateChangedFlags($$changed | 1));
      return Unit_getInstance();
    };
  }
  var com_hassan_vangtichai_JsPlatform$stable;
  //region block: init
  vangtichai_shared_generated_resources_Res_drawable$stable = 0;
  vangtichai_shared_generated_resources_Res_string$stable = 0;
  vangtichai_shared_generated_resources_Res_array$stable = 0;
  vangtichai_shared_generated_resources_Res_plurals$stable = 0;
  vangtichai_shared_generated_resources_Res_font$stable = 0;
  vangtichai_shared_generated_resources_Res$stable = 0;
  com_hassan_vangtichai_JsPlatform$stable = 8;
  //endregion
  //region block: exports
  _.$_$ = _.$_$ || {};
  _.$_$.a = App;
  //endregion
  return _;
}));

//# sourceMappingURL=VangtiChai-shared.js.map
