"use strict";
const common_vendor = require("../common/vendor.js");
const utils_request = require("./request.js");
const accountInfo = common_vendor.index.getAccountInfoSync();
const homeNewList = (data) => {
  let _data = {
    pageNum: data.page,
    appId: data.appId || "",
    cid: data.cid || "",
    title: data.title || "",
    reasonable: false,
    pageSize: data.pageSize || 5
  };
  return new Promise((resolve, reject) => {
    utils_request.get("/news/index", _data).then((res) => {
      resolve(res.data);
    });
  });
};
const newInfo = (data) => {
  let _data = {
    id: data.id,
    appId: data.appId
  };
  return new Promise((resolve, reject) => {
    common_vendor.index.showLoading({
      title: "文章详情数据加载中",
      icon: "loading",
      mask: true
    });
    utils_request.get("/news/show", _data).then((res) => {
      resolve(res.data);
      common_vendor.index.hideLoading();
    });
  });
};
const newInfoHome = (data) => {
  let _data = {
    id: data.id
  };
  return new Promise((resolve, reject) => {
    common_vendor.index.showLoading({
      title: "文章详情数据加载中",
      icon: "loading",
      mask: true
    });
    utils_request.get("/news/typeShow", _data).then((res) => {
      resolve(res.data);
      common_vendor.index.hideLoading();
    });
  });
};
const like = (data) => {
  let _data = {
    id: data.id,
    appId: data.appId
  };
  return new Promise((resolve, reject) => {
    utils_request.get("/news/likes", _data).then((res) => {
      resolve(res.data);
    });
  });
};
const cancelLike = (data) => {
  let _data = {
    id: data.id,
    appId: data.appId
  };
  return new Promise((resolve, reject) => {
    utils_request.get("/news/unlikes", _data).then((res) => {
      resolve(res.data);
    });
  });
};
const categoryItems = (data) => {
  let _data = {
    appId: data.appId,
    type: data.type
  };
  return new Promise((resolve, reject) => {
    common_vendor.index.showLoading({
      title: "数据加载中",
      icon: "loading",
      mask: true
    });
    utils_request.post("/news/category", _data).then((res) => {
      resolve(res.data);
      common_vendor.index.hideLoading();
    });
  });
};
const getItems = (data) => {
  let _data = {
    appId: data.appId
    // type:data.type
  };
  return new Promise((resolve, reject) => {
    utils_request.post("/news/category", _data).then((res) => {
      resolve(res.data);
    });
  });
};
const Adv = (data) => {
  let _data = {
    appId: data.appId
    // type:data.type
  };
  return new Promise((resolve, reject) => {
    utils_request.post("/getAdvConfig", _data).then((res) => {
      resolve(res.data);
    });
  });
};
const videoList = (data) => {
  let _data = {
    pageNum: data.page,
    // pageSize: 10,
    appid: data.appId || "",
    title: data.title || "",
    reasonable: false,
    pageSize: data.pageSize || 10
  };
  if (!data.title && data.type) {
    _data.videoType = data.type;
  }
  return new Promise((resolve, reject) => {
    utils_request.get("/video/index", _data).then((res) => {
      resolve(res.data);
    });
  });
};
const videoInfoHome = (data) => {
  let _data = {
    id: data.id,
    typeId: data.cateId
  };
  if (data.first) {
    _data.first = data.first;
  }
  return new Promise((resolve, reject) => {
    utils_request.get("/video/typeShow", _data).then((res) => {
      resolve(res.data);
    });
  });
};
const videoInfo = (data) => {
  let _data = {
    id: data.id,
    appId: data.appId
  };
  if (data.first) {
    _data.first = data.first;
  }
  return new Promise((resolve, reject) => {
    utils_request.get("/video/show", _data).then((res) => {
      resolve(res.data);
    });
  });
};
const getVideoItems = (data) => {
  let _data = {
    appid: data.appId
    // type:data.type
  };
  return new Promise((resolve, reject) => {
    utils_request.post("/video/type", _data).then((res) => {
      resolve(res.data);
    });
  });
};
const getTabBarList = (data) => {
  let _data = {
    appId: data.appId
  };
  return new Promise((resolve, reject) => {
    utils_request.get("/xcxPageBottom", _data).then((res) => {
      resolve(res.data);
    });
  });
};
const getBackPath = (data) => {
  return new Promise((resolve, reject) => {
    utils_request.get("/buttonConfig", {
      appId: data
    }).then((res) => {
      resolve(res.data);
    });
  });
};
const getVideoList = (data) => {
  return new Promise((resolve, reject) => {
    utils_request.get("/video/singleList", {
      appid: data.appId,
      pageNum: data.page.pageNum,
      pageSize: data.page.pageSize
    }).then((res) => {
      resolve(res.data);
    });
  });
};
const getVideoInfo = (data) => {
  return new Promise((resolve, reject) => {
    utils_request.get("/video/singleShow", {
      id: data
    }).then((res) => {
      resolve(res.data);
    });
  });
};
const sendDebug = (data) => {
  return new Promise((resolve, reject) => {
    utils_request.post("/logInfos", {
      type: data.type,
      appid: accountInfo.miniProgram.appId,
      code: data.code
    }).then((res) => {
      resolve(res.data);
    });
  });
};
function apiGetTemplate(appId) {
  return new Promise((resolve, reject) => {
    utils_request.get("/getMessageTemplateList?appId=" + appId).then((res) => {
      resolve(res);
    });
  });
}
function apiSend(templateId, appId) {
  let _data = {
    templateId,
    openId: common_vendor.index.getStorageSync("openid"),
    appid: appId
  };
  common_vendor.index.__f__("log", "at utils/api.js:373", _data);
  return new Promise((resolve, reject) => {
    utils_request.post("/Send/User", _data).then((res) => {
      common_vendor.index.__f__("log", "at utils/api.js:377", res);
    });
  });
}
exports.Adv = Adv;
exports.apiGetTemplate = apiGetTemplate;
exports.apiSend = apiSend;
exports.cancelLike = cancelLike;
exports.categoryItems = categoryItems;
exports.getBackPath = getBackPath;
exports.getItems = getItems;
exports.getTabBarList = getTabBarList;
exports.getVideoInfo = getVideoInfo;
exports.getVideoItems = getVideoItems;
exports.getVideoList = getVideoList;
exports.homeNewList = homeNewList;
exports.like = like;
exports.newInfo = newInfo;
exports.newInfoHome = newInfoHome;
exports.sendDebug = sendDebug;
exports.videoInfo = videoInfo;
exports.videoInfoHome = videoInfoHome;
exports.videoList = videoList;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/api.js.map
