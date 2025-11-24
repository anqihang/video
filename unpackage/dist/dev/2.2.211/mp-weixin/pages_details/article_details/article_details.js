"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_api = require("../../utils/api.js");
const utils_adv = require("../../utils/adv.js");
require("../../utils/request.js");
const utils_share = require("../../utils/share.js");
const utils_showTabBar = require("../../utils/showTabBar.js");
const utils_popAdv = require("../../utils/popAdv.js");
require("../../utils/util.js");
if (!Array) {
  const _component_coral_adv = common_vendor.resolveComponent("coral-adv");
  const _easycom_ax_topNav2 = common_vendor.resolveComponent("ax-topNav");
  const _component_t_icon = common_vendor.resolveComponent("t-icon");
  const _component_t_image = common_vendor.resolveComponent("t-image");
  const _easycom_ax_tabBar2 = common_vendor.resolveComponent("ax-tabBar");
  (_component_coral_adv + _easycom_ax_topNav2 + _component_t_icon + _component_t_image + _easycom_ax_tabBar2)();
}
const _easycom_ax_topNav = () => "../../components/ax-topNav/ax-topNav.js";
const _easycom_ax_tabBar = () => "../../components/ax-tabBar/ax-tabBar.js";
if (!Math) {
  (_easycom_ax_topNav + _easycom_ax_tabBar)();
}
const __default__ = {
  data() {
    return {};
  }
};
const _sfc_main = /* @__PURE__ */ Object.assign(__default__, {
  __name: "article_details",
  setup(__props) {
    common_vendor.inject("model");
    const appId = common_vendor.inject("appId");
    const showTabBar = getApp().globalData.showTabBar;
    const adAppid = getApp().globalData.adAppid;
    const title = common_vendor.ref("");
    const updataTime = common_vendor.ref("");
    const content = common_vendor.ref("");
    const num = common_vendor.ref({
      read: 0,
      like: 0
    });
    const id = common_vendor.ref(null);
    function f_getNewInfo(o) {
      if (from.value == "home") {
        utils_api.newInfoHome({
          id: o.id
        }).then((data) => {
          var _a;
          title.value = data.article.title;
          updataTime.value = data.article.createTime;
          content.value = data.article.content;
          num.value.read = data.article.readCnt;
          num.value.like = data.article.likeCnt;
          isLike.value = data.article.liked;
          if (((_a = data.recommends) == null ? void 0 : _a.length) > 0)
            suggestList.value = data.recommends;
          if (suggestList.value.length > 0) {
            suggestList.value.forEach((item) => {
              if (item.picPath) {
                item.picPath = item.picPath.split(",")[0];
              }
            });
          }
        });
      } else {
        utils_api.newInfo(o).then((data) => {
          var _a;
          title.value = data.article.title;
          updataTime.value = data.article.createTime;
          content.value = data.article.content;
          num.value.read = data.article.readCnt;
          num.value.like = data.article.likeCnt;
          isLike.value = data.article.liked;
          if (((_a = data.recommends) == null ? void 0 : _a.length) > 0)
            suggestList.value = data.recommends;
          if (suggestList.value.length > 0) {
            suggestList.value.forEach((item) => {
              if (item.picPath) {
                item.picPath = item.picPath.split(",")[0];
              }
            });
          }
        });
      }
      console.log(suggestList.value, "suggest");
    }
    const isLike = common_vendor.ref(false);
    const suggestList = common_vendor.ref([]);
    const isFromShare = common_vendor.ref(false);
    const backPage = common_vendor.ref(null);
    const pagesArr = common_vendor.ref(null);
    pagesArr.value = getCurrentPages();
    const backId = common_vendor.ref(null);
    function f_adLoad(type) {
      getApp().globalData.agreeShow = false;
      let d = { type, appId: appId.value, code: 0 };
      utils_api.sendDebug(d).then((data) => {
      });
    }
    function f_adError(e, type) {
      let d = { type, appId: appId.value, code: e.detail.errCode };
      utils_api.sendDebug(d).then((data) => {
      });
    }
    const advT = common_vendor.ref({
      status: null,
      every: null,
      advId: null,
      type: null,
      typeAd: null
    });
    const advB = common_vendor.ref({
      status: null,
      every: null,
      advId: null,
      type: null,
      typeAd: null
    });
    const advC = common_vendor.ref({
      status: null,
      advId: null,
      intervalNum: null,
      interstitialAd: null,
      timer: null,
      typeAd: null
    });
    function f_getAdv(o) {
      utils_api.Adv(o).then((res) => {
        let typeT = null;
        let typeB = null;
        res.advertPlaceConfigs.forEach((element) => {
          if (element.title == "top_adv") {
            typeT = element.advertTypeId;
            advT.value.status = element.status;
            advT.value.every = element.acticleCnt;
            advT.value.type = element.advertTypeId;
          }
          if (element.title == "bottom_adv") {
            typeB = element.advertTypeId;
            advB.value.status = element.status;
            advB.value.every = element.acticleCnt;
            advB.value.type = element.advertTypeId;
          }
        });
        res.advertTypes.forEach((element) => {
          if (typeT == element.type) {
            advT.value.advId = element.content.trim();
            advT.value.typeAd = element.typeAd;
          }
          if (typeB == element.type) {
            advB.value.advId = element.content.trim();
            advB.value.typeAd = element.typeAd;
          }
          if (element.type == 2) {
            advC.value.status = element.status;
            advC.value.advId = element.content.trim();
            advC.value.intervalNum = element.intervalNum;
            advC.value.typeAd = element.typeAd;
          }
        });
        if (advC.value.status && advC.value.typeAd == 0) {
          utils_adv.createAdv(advC.value);
        }
      });
    }
    const from = common_vendor.ref("");
    const topH = common_vendor.ref(null);
    const bottomH = common_vendor.ref(null);
    common_vendor.onLoad((res) => {
      if (!getApp().globalData.had) {
        utils_showTabBar.f_showTabBar();
      }
      topH.value = getApp().globalData.top;
      bottomH.value = getApp().globalData.bottom;
      from.value = res.from;
      console.log(res, "res");
      if (!res.can) {
        utils_api.getTabBarList({
          appId: appId.value
        }).then((data) => {
          try {
            data.xcxPageList.forEach((element) => {
              if (element.pageType == "3") {
                let shareTabBarId = element.id;
                console.log(element, "ele");
                const info = "path=/pages_details/article_details/article_details&type=noTabBar&share=true&backPage=/pages/article/article&id=" + res.id + "&can=true&tabBarId=" + shareTabBarId;
                utils_share.share(info);
                throw new Error();
              }
            });
          } catch (e) {
          }
        });
      }
      if (getApp().globalData.firstPage) {
        advC.value.firstNow = true;
        getApp().globalData.firstPage = false;
      }
      backId.value = res.tabBarId || getApp().globalData.tabBarId;
      if (res.share) {
        isFromShare.value = true;
      } else {
        isFromShare.value = false;
      }
      backPage.value = res.backPage || "/pages/article/article";
      id.value = res.id - 0;
      f_getNewInfo({
        id: id.value,
        appId: appId.value
      });
    });
    common_vendor.onShow(() => {
      isHidden.value = false;
      setTimeout(() => {
        isHidden.value = true;
        adTimer.value = true;
        utils_popAdv.ad(advC, isShow, adTimer);
      }, 500);
      isShow.value = false;
      getApp().globalData.agreeShow = true;
      common_vendor.wx$1.hideShareMenu({
        menus: ["shareTimeline"]
      });
      f_getAdv({
        appId: appId.value
      });
      if (advC.value.interstitialAd && advC.value.typeAd == 0) {
        utils_adv.showAdv(advC.value);
      }
    });
    common_vendor.onHide(() => {
      if (advC.value.typeAd == 0)
        utils_adv.clearTimer(advC.value);
      if (advC.value.typeAd == 1) {
        adTimer.value = false;
      }
    });
    common_vendor.onUnload(() => {
      if (advC.value.typeAd == 0)
        utils_adv.clearTimer(advC.value);
      if (advC.value.typeAd == 1) {
        adTimer.value = false;
      }
    });
    common_vendor.onMounted(() => {
    });
    function f_like(o) {
      utils_api.like(o).then((data) => {
        if (data.code == 200) {
          isLike.value = true;
        }
      });
    }
    function f_cancelLike(o) {
      utils_api.cancelLike(o).then((data) => {
        if (data.code == 200) {
          isLike.value = false;
        }
      });
    }
    function f_up() {
      if (isLike.value) {
        f_cancelLike({
          id: id.value,
          appId: appId.value
        });
        num.value.like -= 1;
      } else {
        f_like({
          id: id.value,
          appId: appId.value
        });
        num.value.like += 1;
      }
    }
    const showAll = common_vendor.ref(false);
    function f_showAll() {
      showAll.value = true;
    }
    const scrollTop = common_vendor.ref(null);
    const oldScrollTop = common_vendor.ref(null);
    function f_scroll(e) {
      oldScrollTop.value = e.detail.scrollTop;
    }
    function f_refresh(item) {
      f_getNewInfo({
        id: item.id,
        appId: appId.value
      });
      id.value = item.id;
      scrollTop.value = oldScrollTop.value;
      let timer = setTimeout(() => {
        scrollTop.value = 0;
        clearTimeout(timer);
      }, 100);
    }
    common_vendor.onShareAppMessage(() => {
      let c = false;
      getApp().globalData.backPath.forEach((ele) => {
        if (ele.configKey == "article_details") {
          c = true;
        }
      });
      if (getApp().globalData.backPath.length > 0 && c) {
        let a;
        let b;
        let id1;
        getApp().globalData.backPath.forEach((ele) => {
          if (ele.configKey == "article_details") {
            a = ele.configValue;
          }
        });
        switch (a) {
          case "/pages/homeIndex/homeIndex":
            {
              b = 1;
            }
            break;
          case "/pages/article/article":
            {
              b = 3;
            }
            break;
        }
        getApp().globalData.tabBarList.xcxPageList.forEach((ele) => {
          if (ele.pageType == b) {
            id1 = ele.id;
          }
        });
        console.log("配置分享");
        return {
          title: title.value,
          path: "/pages/index/index?path=/pages_details/article_details/article_details&type=noTabBar&share=true&backPage=" + a + "&id=" + id.value + "&tabBarId=" + id1 + "&from=" + from.value + "&can=true"
        };
      } else if (from.value == "home") {
        return {
          title: title.value,
          path: "/pages/index/index?path=/pages_details/article_details/article_details&type=noTabBar&share=true&backPage=/pages/homeIndex/homeIndex&id=" + id.value + "&tabBarId=" + backId.value + "&from=" + from.value + "&can=true"
        };
      } else {
        return {
          title: title.value,
          path: "/pages/index/index?path=/pages_details/article_details/article_details&type=noTabBar&share=true&backPage=/pages/article/article&id=" + id.value + "&tabBarId=" + backId.value + "&from=" + from.value + "&can=true"
        };
      }
    });
    const isShow = common_vendor.ref(false);
    const adTimer = common_vendor.ref(true);
    const isHidden = common_vendor.ref(true);
    function loadCb(e) {
      console.log(e, getApp().globalData.firstEnter);
    }
    function quitCb() {
      console.log("quit");
      isShow.value = false;
    }
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: advC.value.typeAd == 1 && isHidden.value
      }, advC.value.typeAd == 1 && isHidden.value ? {
        b: common_vendor.unref(adAppid),
        c: isShow.value,
        d: common_vendor.o(loadCb),
        e: common_vendor.o(quitCb)
      } : {}, {
        f: common_vendor.p({
          name: title.value,
          back: true,
          isShare: isFromShare.value,
          backId: backId.value,
          backPage: backPage.value,
          typePage: "articleDetail"
        }),
        g: advT.value.typeAd == 0 && advT.value.status == 1 && advT.value.advId && advT.value.type == 3
      }, advT.value.typeAd == 0 && advT.value.status == 1 && advT.value.advId && advT.value.type == 3 ? {
        h: common_vendor.o(($event) => f_adLoad(3)),
        i: common_vendor.o(($event) => f_adError($event, 3)),
        j: advT.value.advId
      } : {}, {
        k: advT.value.typeAd == 0 && advT.value.status == 1 && advT.value.advId && advT.value.type == 1
      }, advT.value.typeAd == 0 && advT.value.status == 1 && advT.value.advId && advT.value.type == 1 ? {
        l: advT.value.advId,
        m: common_vendor.o(($event) => f_adLoad(1)),
        n: common_vendor.o(($event) => f_adError($event, 1))
      } : {}, {
        o: advT.value.typeAd == 1 && advT.value.status == 1
      }, advT.value.typeAd == 1 && advT.value.status == 1 ? {
        p: common_vendor.unref(adAppid),
        q: advT.value.type == 1 ? 1 : 10
      } : {}, {
        r: common_vendor.t(title.value),
        s: common_vendor.t(updataTime.value),
        t: content.value,
        v: common_vendor.t(num.value.read),
        w: isLike.value ? "red" : "",
        x: common_vendor.p({
          name: "thumb-up",
          size: "40rpx"
        }),
        y: common_vendor.o(f_up),
        z: common_vendor.t(num.value.like),
        A: showAll.value ? "unset" : "500rpx",
        B: !showAll.value ? "0 4rpx 2rpx 1rpx #fcfcfc" : "unset",
        C: !showAll.value
      }, !showAll.value ? {
        D: common_vendor.o(f_showAll)
      } : {}, {
        E: common_vendor.p({
          name: "logo-wechat",
          size: "48rpx"
        }),
        F: common_vendor.p({
          name: "logo-wechat",
          size: "48rpx"
        }),
        G: advB.value.typeAd == 0 && advB.value.status == 1 && advB.value.advId && advB.value.type == 3
      }, advB.value.typeAd == 0 && advB.value.status == 1 && advB.value.advId && advB.value.type == 3 ? {
        H: common_vendor.o(($event) => f_adLoad(3)),
        I: common_vendor.o(($event) => f_adError($event, 3)),
        J: advB.value.advId
      } : {}, {
        K: advB.value.typeAd == 0 && advB.value.status == 1 && advB.value.advId && advB.value.type == 1
      }, advB.value.typeAd == 0 && advB.value.status == 1 && advB.value.advId && advB.value.type == 1 ? {
        L: advB.value.advId,
        M: common_vendor.o(($event) => f_adLoad(1)),
        N: common_vendor.o(($event) => f_adError($event, 1))
      } : {}, {
        O: advB.value.typeAd == 1 && advB.value.status == 1
      }, advB.value.typeAd == 1 && advB.value.status == 1 ? {
        P: common_vendor.unref(adAppid),
        Q: advB.value.type == 1 ? 1 : 10
      } : {}, {
        R: suggestList.value.length > 0
      }, suggestList.value.length > 0 ? {
        S: common_vendor.f(suggestList.value, (item, index, i0) => {
          return {
            a: "0ec8dc01-7-" + i0,
            b: common_vendor.p({
              src: "https://xcx.wujingchuanmei.com/api" + item.picPath,
              mode: "aspectFill",
              shape: "round",
              ariaLabel: "img"
            }),
            c: common_vendor.t(item.title),
            d: common_vendor.o(($event) => f_refresh(item), index),
            e: index
          };
        })
      } : {}, {
        T: scrollTop.value,
        U: common_vendor.o(f_scroll),
        V: topH.value,
        W: bottomH.value,
        X: common_vendor.unref(showTabBar)
      }, common_vendor.unref(showTabBar) ? {
        Y: backId.value,
        Z: common_vendor.p({
          id: backId.value
        })
      } : {});
    };
  }
});
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__file", "D:/zz/new1/pages_details/article_details/article_details.vue"]]);
_sfc_main.__runtimeHooks = 6;
wx.createPage(MiniProgramPage);
