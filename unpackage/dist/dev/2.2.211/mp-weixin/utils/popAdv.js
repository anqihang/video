"use strict";
function ad(_advC, _isShow, _adTimer) {
  if (getApp().globalData.firstEnter) {
    setTimeout(() => {
      if (_advC.value.typeAd == 1) {
        console.log(getApp().globalData.agreeShow);
        _isShow.value = true;
        setTimeout(() => {
          _isShow.value = false;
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
          ad(_advC, _isShow, _adTimer);
        }, 500);
      }
    }, _advC.value.intervalNum * 1e3);
  }
}
exports.ad = ad;
