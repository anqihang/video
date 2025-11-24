"use strict";
const common_vendor = require("../../common/vendor.js");
const __default__ = {
  data() {
    return {};
  }
};
const _sfc_main = /* @__PURE__ */ Object.assign(__default__, {
  __name: "webview",
  setup(__props) {
    const href = common_vendor.ref(null);
    common_vendor.onLoad((res) => {
      getApp().globalData.agreeShow = false;
      if (res.src) {
        href.value = res.src;
        common_vendor.index.__f__("log", "at pages_details/webview/webview.vue:26", href.value);
      }
    });
    return (_ctx, _cache) => {
      return {
        a: href.value
      };
    };
  }
});
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages_details/webview/webview.js.map
