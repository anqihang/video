"use strict";
const common_vendor = require("../common/vendor.js");
const utils_api = require("./api.js");
const createAdv = function(adv) {
  if (common_vendor.wx$1.createInterstitialAd) {
    adv.interstitialAd = null;
    clearTimer(adv);
    adv.interstitialAd = common_vendor.wx$1.createInterstitialAd({
      adUnitId: adv.advId
    });
    adv.interstitialAd.onLoad(() => {
      common_vendor.index.__f__("log", "at utils/adv.js:14", "onLoad event emit");
      let d = {
        type: 2,
        code: 0
      };
      utils_api.sendDebug(d).then((data) => {
      });
    });
    adv.interstitialAd.onError((err) => {
      common_vendor.index.__f__("log", "at utils/adv.js:22", "onError event emit", err);
      if (err.errCode == 1004) {
        if (adv.advId)
          ;
      }
    });
    adv.interstitialAd.onClose((res) => {
      common_vendor.index.__f__("log", "at utils/adv.js:28", "onClose event emit", res);
      clearTimer(adv);
      showAdv(adv);
    });
    showAdv(adv);
  }
};
const showAdv = function(adv) {
  common_vendor.index.__f__("log", "at utils/adv.js:37", getApp().globalData.agreeShow, "agreeshow");
  if (adv.firstNow) {
    common_vendor.index.__f__("log", "at utils/adv.js:39", adv);
    let tim;
    tim = setTimeout(() => {
      common_vendor.index.__f__("log", "at utils/adv.js:42", "定时", getApp().globalData.agreeShow);
      if (adv.interstitialAd && getApp().globalData.agreeShow) {
        common_vendor.index.__f__("log", "at utils/adv.js:44", 123, adv.interstitialAd);
        adv.interstitialAd.show().then(() => {
          common_vendor.index.__f__("log", "at utils/adv.js:48", "插屏广告显示中，不再定时拉取广告,立即");
          let d = {
            type: 2,
            code: 1
          };
          utils_api.sendDebug(d).then((data) => {
          });
          clearInterval(adv.timer);
        }).catch((err) => {
          common_vendor.index.__f__("log", "at utils/adv.js:57", "插屏显示错误", err);
          if (err.errCode == 1004)
            ;
          if (err.errCode == 2002)
            ;
          else if (err.errMsg == "no ad data") {
            clearTimer(adv);
            createAdv(adv);
          }
        });
      }
      adv.firstNow = false;
      clearTimeout(tim);
    }, 300);
  }
  adv.timer = setInterval(() => {
    if (adv.interstitialAd && getApp().globalData.agreeShow) {
      adv.interstitialAd.show().then(() => {
        common_vendor.index.__f__("log", "at utils/adv.js:76", "插屏广告显示中，不再定时拉取广告", /* @__PURE__ */ new Date());
        let d = {
          type: 2,
          code: 1
        };
        utils_api.sendDebug(d).then((data) => {
        });
        clearInterval(adv.timer);
      }).catch((err) => {
        common_vendor.index.__f__("log", "at utils/adv.js:85", "插屏显示错误1", err, /* @__PURE__ */ new Date(), adv.timer);
        if (err.errCode == 1004)
          ;
        if (err.errCode == 2002)
          ;
        if (err.errMsg == "no ad data") {
          common_vendor.index.__f__("log", "at utils/adv.js:94", "插屏");
          clearTimer(adv);
          createAdv(adv);
        } else if (err.errCode == 2005) {
          clearTimer(adv);
        }
      });
    }
    common_vendor.index.__f__("log", "at utils/adv.js:102", "定时", getApp().globalData.agreeShow);
  }, adv.intervalNum * 1e3);
};
const clearTimer = function(adv) {
  clearInterval(adv.timer);
};
exports.clearTimer = clearTimer;
exports.createAdv = createAdv;
exports.showAdv = showAdv;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/adv.js.map
