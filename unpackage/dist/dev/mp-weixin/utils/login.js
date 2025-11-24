"use strict";
const common_vendor = require("../common/vendor.js");
function login(appId) {
  return new Promise((resolve, reject) => {
    common_vendor.wx$1.login({
      success: function(res) {
        if (res.code) {
          common_vendor.index.request({
            // url: "http://192.168.2.136:8093/api/xcx/login",
            url: "https://xcx.wujingchuanmei.com/api/xcx/login",
            method: "post",
            data: {
              code: res.code,
              appId
            },
            success: (res2) => {
              const data = res2.data;
              common_vendor.index.setStorageSync("articalToken", data.token);
              common_vendor.index.setStorageSync("openid", data.openid);
              getApp().globalData.share = { shareTitle: data.wechatApp.shareTitle, shareImg: data.wechatApp.sharePic };
              resolve(data);
            }
          });
        }
      }
    });
  });
}
exports.login = login;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/login.js.map
