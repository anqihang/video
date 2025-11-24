"use strict";
const common_vendor = require("../common/vendor.js");
const createAdv = function(adv) {
  if (common_vendor.wx$1.createInterstitialAd) {
    adv.interstitialAd = null;
    clearTimer(adv);
    adv.interstitialAd = common_vendor.wx$1.createInterstitialAd({
      adUnitId: adv.advId
    });
    adv.interstitialAd.onLoad(() => {
      console.log("onLoad event emit");
    });
    adv.interstitialAd.onError((err) => {
      console.log("onError event emit", err);
      if (err.errCode == 1004) {
        if (adv.advId)
          ;
      }
    });
    adv.interstitialAd.onClose((res) => {
      console.log("onClose event emit", res);
      clearTimer(adv);
      showAdv(adv);
    });
    showAdv(adv);
  }
};
const showAdv = function(adv) {
  console.log(getApp().globalData.agreeShow, "agreeshow");
  if (adv.firstNow) {
    console.log(adv);
    let tim;
    tim = setTimeout(() => {
      console.log("定时", getApp().globalData.agreeShow);
      if (adv.interstitialAd && getApp().globalData.agreeShow) {
        console.log(123, adv.interstitialAd);
        adv.interstitialAd.show().then(() => {
          console.log("插屏广告显示中，不再定时拉取广告,立即");
          clearInterval(adv.timer);
        }).catch((err) => {
          console.log("插屏显示错误", err);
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
    }, 2 * 1e3);
  }
  adv.timer = setInterval(() => {
    if (adv.interstitialAd && getApp().globalData.agreeShow) {
      adv.interstitialAd.show().then(() => {
        console.log("插屏广告显示中，不再定时拉取广告", /* @__PURE__ */ new Date());
        clearInterval(adv.timer);
      }).catch((err) => {
        console.log("插屏显示错误1", err, /* @__PURE__ */ new Date(), adv.timer);
        if (err.errCode == 1004)
          ;
        if (err.errCode == 2002)
          ;
        if (err.errMsg == "no ad data") {
          console.log("插屏");
          clearTimer(adv);
          createAdv(adv);
        } else if (err.errCode == 2005) {
          clearTimer(adv);
        }
      });
    }
    console.log("定时", getApp().globalData.agreeShow);
  }, adv.intervalNum * 1e3);
};
const clearTimer = function(adv) {
  clearInterval(adv.timer);
};
exports.clearTimer = clearTimer;
exports.createAdv = createAdv;
exports.showAdv = showAdv;
