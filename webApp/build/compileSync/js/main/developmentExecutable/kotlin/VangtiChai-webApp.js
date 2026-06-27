(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlin-kotlin-stdlib.js', './compose-multiplatform-core-compose-ui-ui.js', './androidx-compose-runtime-runtime.js', './VangtiChai-shared.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlin-kotlin-stdlib.js'), require('./compose-multiplatform-core-compose-ui-ui.js'), require('./androidx-compose-runtime-runtime.js'), require('./VangtiChai-shared.js'));
  else {
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'VangtiChai:webApp'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'VangtiChai:webApp'.");
    }
    if (typeof globalThis['compose-multiplatform-core-compose-ui-ui'] === 'undefined') {
      throw new Error("Error loading module 'VangtiChai:webApp'. Its dependency 'compose-multiplatform-core-compose-ui-ui' was not found. Please, check whether 'compose-multiplatform-core-compose-ui-ui' is loaded prior to 'VangtiChai:webApp'.");
    }
    if (typeof globalThis['androidx-compose-runtime-runtime'] === 'undefined') {
      throw new Error("Error loading module 'VangtiChai:webApp'. Its dependency 'androidx-compose-runtime-runtime' was not found. Please, check whether 'androidx-compose-runtime-runtime' is loaded prior to 'VangtiChai:webApp'.");
    }
    if (typeof globalThis['VangtiChai-shared'] === 'undefined') {
      throw new Error("Error loading module 'VangtiChai:webApp'. Its dependency 'VangtiChai-shared' was not found. Please, check whether 'VangtiChai-shared' is loaded prior to 'VangtiChai:webApp'.");
    }
    globalThis['VangtiChai:webApp'] = factory(typeof globalThis['VangtiChai:webApp'] === 'undefined' ? {} : globalThis['VangtiChai:webApp'], globalThis['kotlin-kotlin-stdlib'], globalThis['compose-multiplatform-core-compose-ui-ui'], globalThis['androidx-compose-runtime-runtime'], globalThis['VangtiChai-shared']);
  }
}(function (_, kotlin_kotlin, kotlin_org_jetbrains_compose_ui_ui, kotlin_androidx_compose_runtime_runtime, kotlin_VangtiChai_shared) {
  'use strict';
  //region block: imports
  var VOID = kotlin_kotlin.$_$.e;
  var ComposeViewport = kotlin_org_jetbrains_compose_ui_ui.$_$.t9;
  var Unit_getInstance = kotlin_kotlin.$_$.b3;
  var constructCallableReference = kotlin_kotlin.$_$.lf;
  var sourceInformation = kotlin_androidx_compose_runtime_runtime.$_$.p2;
  var traceEventStart = kotlin_androidx_compose_runtime_runtime.$_$.t2;
  var isTraceInProgress = kotlin_androidx_compose_runtime_runtime.$_$.b2;
  var App = kotlin_VangtiChai_shared.$_$.a;
  var traceEventEnd = kotlin_androidx_compose_runtime_runtime.$_$.s2;
  var composableLambdaInstance = kotlin_androidx_compose_runtime_runtime.$_$.c;
  var protoOf = kotlin_kotlin.$_$.ah;
  var initMetadataForObject = kotlin_kotlin.$_$.eg;
  //endregion
  //region block: pre-declaration
  initMetadataForObject(ComposableSingletons$MainKt, 'ComposableSingletons$MainKt');
  //endregion
  function main() {
    ComposeViewport(VOID, VOID, ComposableSingletons$MainKt_getInstance().lambda$_590709718_lw274q_1);
  }
  function ComposableLambda$invoke$ref(p0) {
    return constructCallableReference(function (p0_0, p1) {
      p0.invoke_z8di7s_k$(p0_0, p1);
      return Unit_getInstance();
    }, 2, 0, 'androidx.compose.runtime.internal/ComposableLambda.invoke|invoke(androidx.compose.runtime.Composer;kotlin.Int){}[0]', VOID, [p0]);
  }
  function ComposableSingletons$MainKt$lambda$_590709718$lambda_1z8ebg($composer, $changed) {
    var $composer_0 = $composer;
    sourceInformation($composer_0, 'C8@217L5:main.kt#dsien5');
    if ($composer_0.shouldExecute_4fplh_k$(!(($changed & 3) === 2), $changed & 1)) {
      if (isTraceInProgress()) {
        traceEventStart(-590709718, $changed, -1, 'com.hassan.vangtichai.ComposableSingletons$MainKt.lambda$-590709718.<anonymous> (main.kt:8)');
      }
      App($composer_0, 0);
      if (isTraceInProgress()) {
        traceEventEnd();
      }
    } else {
      $composer_0.skipToGroupEnd_lh3zi2_k$();
    }
    return Unit_getInstance();
  }
  function ComposableSingletons$MainKt() {
    ComposableSingletons$MainKt_instance = this;
    var tmp = this;
    tmp.lambda$_590709718_lw274q_1 = ComposableLambda$invoke$ref(composableLambdaInstance(-590709718, false, ComposableSingletons$MainKt$lambda$_590709718$lambda_1z8ebg));
  }
  protoOf(ComposableSingletons$MainKt).get_lambda$_590709718_z6y1pt_k$ = function () {
    return this.lambda$_590709718_lw274q_1;
  };
  var ComposableSingletons$MainKt_instance;
  function ComposableSingletons$MainKt_getInstance() {
    if (ComposableSingletons$MainKt_instance == null)
      new ComposableSingletons$MainKt();
    return ComposableSingletons$MainKt_instance;
  }
  function mainWrapper() {
    main();
  }
  mainWrapper();
  return _;
}));

//# sourceMappingURL=VangtiChai-webApp.js.map
