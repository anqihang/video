"use strict";
const common_vendor = require("../common/vendor.js");
const share = function(info) {
  common_vendor.index.getStorageSync("articalToken");
  common_vendor.index.__f__("log", "at utils/share.js:4", "share");
  common_vendor.index.__f__("log", "at utils/share.js:5", info);
  common_vendor.index.__f__("log", "at utils/share.js:7", info.indexOf("&can"));
  common_vendor.index.__f__("log", "at utils/share.js:9", "share无参");
  common_vendor.index.redirectTo({
    url: "/pages/index/index?" + info
  });
};
exports.share = share;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/share.js.map
