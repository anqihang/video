"use strict";
Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
const common_vendor = require("./common/vendor.js");
const utils_util = require("./utils/util.js");
const utils_api = require("./utils/api.js");
if (!Math) {
  "./pages/index/index.js";
  "./pages/article/article.js";
  "./pages/category/category.js";
  "./pages/video/video.js";
  "./pages/homeIndex/homeIndex.js";
  "./pages/calendar/calendar.js";
  "./pages_details/article_details/article_details.js";
  "./pages_details/SearchList/SearchList.js";
  "./pages_details/video_details/video_details.js";
  "./pages_details/video_details/adPlace.js";
  "./pages_details/videoDetails/videoDetails.js";
  "./pages_details/webview/webview.js";
  "./pages_details/homeSearch/homeSearch.js";
  "./pages_details/videoDetail/videoDetail.js";
}
const __default__ = {
  onLaunch: function() {
    common_vendor.index.__f__("log", "at App.vue:4", "App Launch");
    common_vendor.wx$1.hideShareMenu({
      menus: ["shareTimeline"]
    });
    const accountInfo = common_vendor.index.getAccountInfoSync();
    utils_api.Adv({ appId: accountInfo.miniProgram.appId }).then((res) => {
      common_vendor.index.__f__("log", "at App.vue:12", res, "aaa");
      res.advertPlaceConfigs.forEach((ele) => {
        if (ele.title == "excitation") {
          this.globalData.videoPlayLimit = ele.status;
        }
      });
    });
  },
  onShow: function() {
    common_vendor.index.__f__("log", "at App.vue:22", "App Show");
    this.globalData.in = 0;
    common_vendor.index.__f__("log", "at App.vue:24", this.globalData.in);
  },
  onLoad: function() {
    common_vendor.index.__f__("log", "at App.vue:27", "App Load");
  },
  onHide: function() {
    common_vendor.index.__f__("log", "at App.vue:30", "App Hide");
  },
  globalData: {
    share: {},
    readCount: 0,
    adAppid: 121328,
    firstEnter: true,
    agreeShow: true,
    videoPlayLimit: null,
    in: 0,
    advCount: 0,
    appId: "",
    top: "",
    bottom: "",
    options: "",
    timeSelect: "",
    firstPage: true,
    festivalData: null,
    tabBarId: null,
    tabBarList: [],
    isFirst: 0,
    //观看视频的数量
    playNum: 0,
    showTabBar: true,
    flashList: [{
      id: 0,
      appId: "wx486e5812610e7d65",
      src: "https://mp.weixin.qq.com/s/zSZ96_kHHLTV4Q-SljeIuQ",
      isApp: false
    }, {
      id: 1,
      appId: "wxd02a9f032acb12fb",
      src: "",
      isApp: true
    }, {
      id: 2,
      appId: "wxf6372777032517e5",
      src: "",
      isApp: true
    }],
    backPath: []
  }
};
const _sfc_main = /* @__PURE__ */ Object.assign(__default__, {
  __name: "App",
  setup(__props) {
    const model = common_vendor.ref("");
    const appId = common_vendor.ref("");
    const { proxy } = common_vendor.getCurrentInstance();
    common_vendor.onLaunch(() => {
      proxy.globalData.top = common_vendor.index.getMenuButtonBoundingClientRect().bottom + 10 + "px";
      common_vendor.index.getSystemInfo({
        success(e) {
        }
      });
      appId.value = common_vendor.wx$1.getAccountInfoSync().miniProgram.appId;
      utils_api.getBackPath(appId.value).then((res) => {
        proxy.globalData.backPath = res.buttonConfigList;
      });
      utils_api.getTabBarList({ appId: appId.value }).then((data) => {
        var _a;
        proxy.globalData.tabBarList = data;
        proxy.globalData.flashList = (_a = data.xcxFloatings) == null ? void 0 : _a.filter((item) => item.floatType == 0);
      });
      common_vendor.index.getSystemInfo({
        success(e) {
          model.value = e.osName;
          common_vendor.provide("model", model);
        }
      });
      common_vendor.provide("appId", appId);
      function f_fail() {
        common_vendor.index.request({
          url: "https://www.51wnl.com/WxProgram/GetAllConfig.ashx?appid=ios-wnl-free&appver=2&lastupdate=",
          data: {},
          method: "GET",
          header: {
            "Content-Type": "application/json"
          }
        }).then((res) => {
          proxy.globalData.festivalData = JSON.parse(utils_util.r.base64decode(res.data.msg.Festival_ZH_CN));
        });
      }
      function f_success() {
      }
      proxy.globalData.festivalData ? f_success() : f_fail();
      setTimeout(() => {
        common_vendor.index.__f__("log", "at App.vue:143", "定时到了");
      }, 1e3 * 3);
    });
    return () => {
    };
  }
});
function createApp() {
  const app = common_vendor.createSSRApp(_sfc_main);
  return {
    app
  };
}
createApp().app.mount("#app");
exports.createApp = createApp;
//# sourceMappingURL=../.sourcemap/mp-weixin/app.js.map
