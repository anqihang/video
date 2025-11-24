"use strict";
const common_vendor = require("../common/vendor.js");
function ad(_advC, _isShow, _adTimer) {
  if (getApp().globalData.firstEnter) {
    setTimeout(() => {
      if (_advC.value.typeAd == 1) {
        common_vendor.index.__f__("log", "at utils/popAdv.js:5", getApp().globalData.agreeShow);
        _isShow.value = true;
        setTimeout(() => {
          _isShow.value = false;
          common_vendor.index.__f__("log", "at utils/popAdv.js:11", "ad");
          ad(_advC, _isShow, _adTimer);
        }, 500);
        getApp().globalData.firstEnter = false;
      }
    }, 1e3);
  } else {
    setTimeout(() => {
      if (_advC.value.typeAd == 1 && _adTimer.value) {
        if (getApp().globalData.agreeShow) {
          _isShow.value = true;
        }
        setTimeout(() => {
          _isShow.value = false;
          common_vendor.index.__f__("log", "at utils/popAdv.js:25", "ad");
          ad(_advC, _isShow, _adTimer);
        }, 500);
      }
    }, _advC.value.intervalNum * 1e3);
  }
}
exports.ad = ad;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/popAdv.js.map
