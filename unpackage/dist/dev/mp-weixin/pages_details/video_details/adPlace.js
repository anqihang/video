"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const utils_api = require("../../utils/api.js");
if (!Array) {
  const _easycom_ax_topNav2 = common_vendor.resolveComponent("ax-topNav");
  const _component_coral_adv = common_vendor.resolveComponent("coral-adv");
  (_easycom_ax_topNav2 + _component_coral_adv)();
}
const _easycom_ax_topNav = () => "../../components/ax-topNav/ax-topNav.js";
if (!Math) {
  _easycom_ax_topNav();
}
const _sfc_main = {
  __name: "adPlace",
  setup(__props) {
    let arr = [];
    const appId = common_vendor.ref("");
    appId.value = common_vendor.index.getAccountInfoSync().miniProgram.appId;
    common_vendor.onShow(() => {
      f_getAdv({
        appId: appId.value
      });
    });
    const cateId = common_vendor.ref("");
    const from = common_vendor.ref("");
    const isFromShare = common_vendor.ref("");
    const backPage = common_vendor.ref("");
    const backId = common_vendor.ref(0);
    const type = common_vendor.ref("");
    common_vendor.onLoad((options) => {
      type.value = options.sourceType;
      common_vendor.index.__f__("log", "at pages_details/video_details/adPlace.vue:144", options, "传值");
      Object.keys(options).forEach((i) => {
        if (i !== "id")
          arr.push(i + "=" + options[i]);
      });
      from.value = options.from;
      cateId.value = options.cateId;
      isFromShare.value = options.share;
      backPage.value = options.backPage || "/pages/video/video";
      backId.value = options.tabBarId || getApp().globalData.tabBarId;
      if (options.sourceType === "video") {
        f_getVideoInfo({
          id: options.id,
          appId: appId.value
        });
      } else {
        f_getArticleInfo({
          id: options.id,
          appId: appId.value
        });
      }
    });
    common_vendor.ref("");
    function toDetail() {
      common_vendor.index.__f__("log", "at pages_details/video_details/adPlace.vue:169", arr, idsList.value, "xiangqing");
      common_vendor.index.__f__("log", "at pages_details/video_details/adPlace.vue:170", idsList.value[curId.value]);
      arr.push("id=" + idsList.value[curId.value]);
      if (type.value === "video") {
        common_vendor.index.reLaunch({
          url: "/pages_details/video_details/video_details?" + arr.join("&")
        });
      } else {
        common_vendor.index.reLaunch({
          url: "/pages_details/article_details/article_details?" + arr.join("&")
        });
      }
    }
    const advB = common_vendor.ref({
      status: null,
      // every: null,
      advId: null,
      type: null
    });
    const advList = common_vendor.ref([]);
    function f_getAdv(o) {
      utils_api.Adv(o).then((res) => {
        res.advertTypes.forEach((element) => {
          var _a;
          if (element.type == 6) {
            advB.value.typeAd = element.typeAd;
          }
          if (element.type == 6 || element.type == 7 || element.type == 8) {
            advList.value.push((_a = element.content) == null ? void 0 : _a.trim());
          }
          if (advList.value.length > 0) {
            let n = Math.floor(Math.random() * advList.value.length);
            advB.value.advId = advList.value[n];
          }
          common_vendor.index.__f__("log", "at pages_details/video_details/adPlace.vue:205", advB.value, "广告");
        });
      });
    }
    const shareTitle = common_vendor.ref([]);
    const shareImg = common_vendor.ref([]);
    const idsList = common_vendor.ref([]);
    const preId = common_vendor.ref(0);
    const nextId = common_vendor.ref(0);
    const circular = common_vendor.ref(false);
    const curId = common_vendor.ref(0);
    function f_getVideoInfo(o) {
      common_vendor.index.__f__("log", "at pages_details/video_details/adPlace.vue:227", "当前查询值", o.id);
      getVideoImg(o).then((res) => {
        var _a, _b, _c;
        common_vendor.index.__f__("log", "at pages_details/video_details/adPlace.vue:229", "值查询", res);
        shareTitle.value[curId.value] = (_a = res.xcxVideo) == null ? void 0 : _a.shareTitle;
        shareImg.value[curId.value] = ((_b = res.xcxVideo) == null ? void 0 : _b.sharePic) || ((_c = res.xcxVideo) == null ? void 0 : _c.icon);
        nextId.value = res.nextId;
        preId.value = res.prevId;
        common_vendor.index.__f__("log", "at pages_details/video_details/adPlace.vue:234", preId.value, "撒谎给你");
        idsList.value[curId.value] = o.id;
        if (preId.value == 0 || nextId.value == 0)
          ;
        else {
          if (preId.value !== 0) {
            getVideoImg({
              id: preId.value,
              appId: o.appId
            }).then((res2) => {
              var _a2;
              shareTitle.value[curId.value > 0 ? curId.value - 1 : 2] = (_a2 = res2.xcxVideo) == null ? void 0 : _a2.shareTitle;
              shareImg.value[curId.value > 0 ? curId.value - 1 : 2] = res2.xcxVideo.sharePic || res2.xcxVideo.icon;
              idsList.value[curId.value > 0 ? curId.value - 1 : 2] = preId.value;
            });
          }
          if (nextId.value !== 0) {
            getVideoImg({
              id: nextId.value,
              appId: o.appId
            }).then((res2) => {
              var _a2;
              shareTitle.value[curId.value < 2 ? curId.value + 1 : 0] = (_a2 = res2.xcxVideo) == null ? void 0 : _a2.shareTitle;
              shareImg.value[curId.value < 2 ? curId.value + 1 : 0] = res2.xcxVideo.sharePic || res2.xcxVideo.icon;
              idsList.value[curId.value < 2 ? curId.value + 1 : 0] = nextId.value;
            });
          }
        }
      });
    }
    function getVideoImg(o) {
      return new Promise((resolve, reject) => {
        if (from.value == "home") {
          utils_api.videoInfoHome({
            id: o.id,
            cateId: cateId.value
          }).then((res) => {
            resolve(res);
          });
        } else {
          utils_api.videoInfo(o).then((res) => {
            resolve(res);
          });
        }
      });
    }
    function f_getArticleInfo(o) {
      common_vendor.index.__f__("log", "at pages_details/video_details/adPlace.vue:282", o, "传值");
      getArticleImg(o).then((res) => {
        var _a, _b, _c, _d, _e, _f, _g;
        shareTitle.value[curId.value] = (_a = res.article) == null ? void 0 : _a.shareTitle;
        shareImg.value[curId.value] = ((_b = res.article) == null ? void 0 : _b.sharePic) || ((_c = res.article) == null ? void 0 : _c.picPath);
        nextId.value = (_e = (_d = res.recommends) == null ? void 0 : _d[0]) == null ? void 0 : _e.id;
        preId.value = (_g = (_f = res.recommends) == null ? void 0 : _f[1]) == null ? void 0 : _g.id;
        common_vendor.index.__f__("log", "at pages_details/video_details/adPlace.vue:288", preId.value, "撒谎给你");
        idsList.value[curId.value] = o.id;
        if (!preId.value || preId.value == 0 || !nextId.value || nextId.value == 0)
          ;
        else {
          if (preId.value && preId.value !== 0) {
            getArticleImg({
              id: preId.value,
              appId: o.appId
            }).then((res2) => {
              var _a2, _b2, _c2;
              shareTitle.value[curId.value > 0 ? curId.value - 1 : 2] = (_a2 = res2.article) == null ? void 0 : _a2.shareTitle;
              shareImg.value[curId.value > 0 ? curId.value - 1 : 2] = ((_b2 = res2.article) == null ? void 0 : _b2.sharePic) || ((_c2 = res2.article) == null ? void 0 : _c2.picPath);
              idsList.value[curId.value > 0 ? curId.value - 1 : 2] = preId.value;
            });
          }
          if (nextId.value && nextId.value !== 0) {
            getArticleImg({
              id: nextId.value,
              appId: o.appId
            }).then((res2) => {
              var _a2, _b2, _c2;
              shareTitle.value[curId.value < 2 ? curId.value + 1 : 0] = (_a2 = res2.article) == null ? void 0 : _a2.shareTitle;
              shareImg.value[curId.value < 2 ? curId.value + 1 : 0] = ((_b2 = res2.article) == null ? void 0 : _b2.sharePic) || ((_c2 = res2.article) == null ? void 0 : _c2.picPath);
              idsList.value[curId.value < 2 ? curId.value + 1 : 0] = nextId.value;
            });
          }
        }
      });
    }
    function getArticleImg(o) {
      return new Promise((resolve, reject) => {
        if (from.value === "home") {
          utils_api.newInfoHome({
            id: o.id
          }).then((res) => resolve(res));
        } else {
          utils_api.newInfo(o).then((res) => resolve(res));
        }
      });
    }
    function change(e) {
      animEnd.value = false;
      common_vendor.index.__f__("log", "at pages_details/video_details/adPlace.vue:331", e.detail.current, nextId.value, preId.value);
      if (e.detail.current > curId.value && !(e.detail.current == 2 && curId.value == 0) || e.detail.current == 0 && curId.value == 2) {
        common_vendor.index.__f__("log", "at pages_details/video_details/adPlace.vue:335", "下");
        curId.value = e.detail.current;
        if (type.value === "video") {
          f_getVideoInfo({
            id: nextId.value,
            appId: appId.value
          });
        } else {
          f_getArticleInfo({
            id: nextId.value,
            appId: appId.value
          });
        }
      } else {
        common_vendor.index.__f__("log", "at pages_details/video_details/adPlace.vue:349", "上");
        curId.value = e.detail.current;
        if (type.value === "video") {
          f_getVideoInfo({
            id: preId.value,
            appId: appId.value
          });
        } else {
          f_getArticleInfo({
            id: preId.value,
            appId: appId.value
          });
        }
      }
    }
    const animEnd = common_vendor.ref(false);
    function changeEnd(e) {
      animEnd.value = true;
      common_vendor.index.__f__("log", "at pages_details/video_details/adPlace.vue:368", "结束", e);
      if (preId.value == 0 || nextId.value == 0) {
        circular.value = false;
      } else {
        circular.value = true;
      }
    }
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.p({
          back: true,
          isShare: isFromShare.value,
          backId: backId.value,
          backPage: backPage.value,
          color: "black",
          typePage: "videoDetail"
        }),
        b: "https://xcx.wujingchuanmei.com/api" + shareImg.value[0],
        c: type.value === "video"
      }, type.value === "video" ? {
        d: common_assets._imports_0$1
      } : {}, {
        e: common_vendor.t(type.value == "video" ? "播放视频" : "查看详情"),
        f: common_vendor.s(`border-width:${type.value === "video" ? "0px" : "1px"};background:${type.value == "video" ? "#0cc160" : "#fdc636"};border-radius: ${type.value == "video" ? "12px" : "999px"};color:${type.value !== "video" ? "black" : "white"}`),
        g: common_vendor.o(toDetail),
        h: !animEnd.value || curId.value == 0
      }, !animEnd.value || curId.value == 0 ? common_vendor.e({
        i: advB.value.typeAd == 0 && advB.value.advId
      }, advB.value.typeAd == 0 && advB.value.advId ? {
        j: advB.value.advId
      } : {}, {
        k: advB.value.typeAd == 1
      }, advB.value.typeAd == 1 ? {
        l: _ctx.adAppid,
        m: [7, 8][Math.floor(Math.random() * 2)]
      } : {}) : {}, {
        n: "https://xcx.wujingchuanmei.com/api" + shareImg.value[1],
        o: type.value === "video"
      }, type.value === "video" ? {
        p: common_assets._imports_0$1
      } : {}, {
        q: common_vendor.t(type.value == "video" ? "播放视频" : "查看详情"),
        r: common_vendor.s(`border-width:${type.value === "video" ? "0px" : "1px"};background:${type.value == "video" ? "#0cc160" : "#fdc636"};border-radius: ${type.value == "video" ? "12px" : "999px"};color:${type.value !== "video" ? "black" : "white"}`),
        s: common_vendor.o(toDetail),
        t: !animEnd.value || curId.value == 1
      }, !animEnd.value || curId.value == 1 ? common_vendor.e({
        v: advB.value.typeAd == 0 && advB.value.advId
      }, advB.value.typeAd == 0 && advB.value.advId ? {
        w: advB.value.advId
      } : {}, {
        x: advB.value.typeAd == 1
      }, advB.value.typeAd == 1 ? {
        y: _ctx.adAppid,
        z: [7, 8][Math.floor(Math.random() * 2)]
      } : {}) : {}, {
        A: "https://xcx.wujingchuanmei.com/api" + shareImg.value[2],
        B: type.value === "video"
      }, type.value === "video" ? {
        C: common_assets._imports_0$1
      } : {}, {
        D: common_vendor.t(type.value == "video" ? "播放视频" : "查看详情"),
        E: common_vendor.s(`border-width:${type.value === "video" ? "0px" : "1px"};background:${type.value == "video" ? "#0cc160" : "#fdc636"};border-radius: ${type.value == "video" ? "12px" : "999px"};color:${type.value !== "video" ? "black" : "white"}`),
        F: common_vendor.o(toDetail),
        G: !animEnd.value || curId.value == 2
      }, !animEnd.value || curId.value == 2 ? common_vendor.e({
        H: advB.value.typeAd == 0 && advB.value.advId
      }, advB.value.typeAd == 0 && advB.value.advId ? {
        I: advB.value.advId
      } : {}, {
        J: advB.value.typeAd == 1
      }, advB.value.typeAd == 1 ? {
        K: _ctx.adAppid,
        L: [7, 8][Math.floor(Math.random() * 2)]
      } : {}) : {}, {
        M: common_vendor.o(change),
        N: common_vendor.o(changeEnd),
        O: circular.value
      });
    };
  }
};
_sfc_main.__runtimeHooks = 2;
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages_details/video_details/adPlace.js.map
