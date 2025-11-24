"use strict";
const common_vendor = require("../common/vendor.js");
const utils_api = require("./api.js");
const utils_util = require("./util.js");
const f_showTabBar = () => {
  getApp().globalData.had = true;
  common_vendor.index.__f__("log", "at utils/showTabBar.js:12", "showTabBar");
  let menuButtonInfo = common_vendor.index.getMenuButtonBoundingClientRect();
  getApp().globalData.top = menuButtonInfo.bottom + 10 + "px";
  let appId = common_vendor.wx$1.getAccountInfoSync().miniProgram.appId;
  getApp().globalData.appId = appId;
  utils_api.getTabBarList({
    appId
  }).then((data) => {
    getApp().globalData.tabBarList = data;
    getApp().globalData.flashList = data.xcxFloatings;
    const _list = common_vendor.ref([]);
    data.xcxPageList.forEach((res) => {
      if (res.bottomStatus == "1") {
        _list.value.push(res);
      }
    });
    common_vendor.index.__f__("log", "at utils/showTabBar.js:33", _list.value, "_____list");
    if (_list.value.length <= 1) {
      getApp().globalData.showTabBar = false;
      getApp().globalData.bottom = 0;
    } else {
      common_vendor.index.getSystemInfo({
        success(e) {
          if (e.osName == "ios") {
            getApp().globalData.bottom = "164rpx";
          } else {
            getApp().globalData.bottom = "130rpx";
          }
        }
      });
    }
  });
  common_vendor.index.request({
    url: "https://www.51wnl.com/WxProgram/GetAllConfig.ashx?appid=ios-wnl-free&appver=2&lastupdate=",
    data: {},
    method: "GET",
    header: {
      "Content-Type": "application/json"
    }
  }).then((res) => {
    getApp().globalData.festivalData = JSON.parse(utils_util.r.base64decode(res.data.msg.Festival_ZH_CN));
  });
};
exports.f_showTabBar = f_showTabBar;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/showTabBar.js.map
