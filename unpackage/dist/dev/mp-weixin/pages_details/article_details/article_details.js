"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_api = require("../../utils/api.js");
const utils_adv = require("../../utils/adv.js");
require("../../utils/request.js");
const utils_share = require("../../utils/share.js");
const utils_showTabBar = require("../../utils/showTabBar.js");
const utils_popAdv = require("../../utils/popAdv.js");
if (!Array) {
  const _component_coral_adv = common_vendor.resolveComponent("coral-adv");
  const _easycom_ax_topNav2 = common_vendor.resolveComponent("ax-topNav");
  const _component_t_icon = common_vendor.resolveComponent("t-icon");
  const _component_t_image = common_vendor.resolveComponent("t-image");
  (_component_coral_adv + _easycom_ax_topNav2 + _component_t_icon + _component_t_image)();
}
const _easycom_ax_topNav = () => "../../components/ax-topNav/ax-topNav.js";
if (!Math) {
  _easycom_ax_topNav();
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
    getApp().globalData.showTabBar;
    const adAppid = getApp().globalData.adAppid;
    const title = common_vendor.ref("");
    const updataTime = common_vendor.ref("");
    const content = common_vendor.ref("");
    const num = common_vendor.ref({
      read: 0,
      like: 0
    });
    const id = common_vendor.ref(null);
    const time = common_vendor.ref(0);
    const timer = common_vendor.ref(null);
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
          shareTitle.value = data.article.shareTitle;
          shareImg.value = data.article.sharePic || data.article.picPath;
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
          shareTitle.value = data.article.shareTitle;
          shareImg.value = data.article.sharePic;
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
      common_vendor.index.__f__("log", "at pages_details/article_details/article_details.vue:298", suggestList.value, "suggest");
    }
    const isLike = common_vendor.ref(false);
    const suggestList = common_vendor.ref([]);
    const isFromShare = common_vendor.ref(false);
    const backPage = common_vendor.ref(null);
    const pagesArr = common_vendor.ref(null);
    pagesArr.value = getCurrentPages();
    const backId = common_vendor.ref(null);
    const isShow0 = common_vendor.ref(false);
    function f_adLoad(type) {
      getApp().globalData.agreeShow = false;
      let d = {
        type,
        appId: appId.value,
        code: 0
      };
      utils_api.sendDebug(d).then((data) => {
      });
    }
    function f_adError(e, type) {
      let d = {
        type,
        appId: appId.value,
        code: e.detail.errCode
      };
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
    const advReward = common_vendor.ref({
      id: null,
      time: null,
      title: null,
      status: null,
      every: null,
      typeAd: null
    });
    const rewardAdv = common_vendor.ref(null);
    const mask = common_vendor.ref(false);
    const popupVisible = common_vendor.ref(false);
    const pop2 = common_vendor.ref(false);
    function cancelPop(n) {
      if (n == 1) {
        mask.value = true;
        popupVisible.value = false;
      } else {
        pop2.value = true;
      }
    }
    function leave2() {
      pop2.value = false;
    }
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
          var _a;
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
          if (element.type == 4) {
            advReward.value.id = (_a = element.content) == null ? void 0 : _a.trim();
            advReward.value.time = element.intervalNum;
            advReward.value.title = element.title;
            advReward.value.status = element.status;
            advReward.value.every = element.num;
            advReward.value.typeAd = element.typeAd;
            if (advReward.value.typeAd == 0) {
              rewardAdv.value = null;
              createReward();
            }
          }
        });
        if (advC.value.status && advC.value.typeAd == 0) {
          utils_adv.createAdv(advC.value);
        }
      });
    }
    function createReward() {
      if (common_vendor.wx$1.createRewardedVideoAd) {
        rewardAdv.value = common_vendor.wx$1.createRewardedVideoAd({
          adUnitId: advReward.value.id
        });
        rewardAdv.value.onLoad(() => {
          common_vendor.index.__f__("log", "at pages_details/article_details/article_details.vue:442", "onLoad event emit");
          let d = {
            type: 4,
            code: 0
          };
          utils_api.sendDebug(d).then((dat) => {
          });
        });
        rewardAdv.value.onError((err) => {
          common_vendor.index.__f__("log", "at pages_details/article_details/article_details.vue:450", "onError event emit", err);
          showAll.value = true;
          let d = {
            type: 4,
            appId: appId.value,
            code: err.errCode
          };
          utils_api.sendDebug(d).then((dat) => {
          });
        });
        rewardAdv.value.onClose((res) => {
          let d = {
            type: 4,
            code: 1
          };
          if (res.isEnded) {
            utils_api.sendDebug(d).then((dat) => {
            });
          }
          if (res.isEnded) {
            popupVisible.value = false;
            showAll.value = true;
            pop2.value = false;
          } else {
            cancelPop();
          }
          common_vendor.index.__f__("log", "at pages_details/article_details/article_details.vue:474", "onClose event emit", res);
        });
      }
    }
    function showReward() {
      mask.value = false;
      pop2.value = false;
      popupVisible.value = false;
      if (advReward.value.typeAd == 1) {
        isShow0.value = true;
        setTimeout(() => {
          isShow0.value = false;
        }, 1e3);
      } else if (advReward.value.typeAd == 0) {
        rewardAdv.value.show().catch(() => {
          common_vendor.index.__f__("log", "at pages_details/article_details/article_details.vue:491", "err");
          rewardAdv.value.load().then(() => rewardAdv.value.show()).catch((err) => {
            common_vendor.index.__f__("log", "at pages_details/article_details/article_details.vue:495", "激励视频 广告显示失败", err);
            showAll.value = true;
          });
        });
      }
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
      common_vendor.index.__f__("log", "at pages_details/article_details/article_details.vue:516", res, "res");
      if (!res.can) {
        utils_api.getTabBarList({
          appId: appId.value
        }).then((data) => {
          try {
            data.xcxPageList.forEach((element) => {
              if (element.pageType == "3") {
                let shareTabBarId = element.id;
                common_vendor.index.__f__("log", "at pages_details/article_details/article_details.vue:525", element, "ele");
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
      getApp().globalData.readCount++;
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
      if (getApp().globalData.readCount % advReward.value.every === 0) {
        popupVisible.value = true;
      } else
        showAll.value = true;
    }
    const scrollTop = common_vendor.ref(null);
    const oldScrollTop = common_vendor.ref(null);
    function f_scroll(e) {
      oldScrollTop.value = e.detail.scrollTop;
    }
    function f_refresh(item) {
      getApp().globalData.readCount++;
      if (timer.value)
        clearInterval(timer.value);
      time.value = 0;
      showAll.value = false;
      f_getNewInfo({
        id: item.id,
        appId: appId.value
      });
      id.value = item.id;
      scrollTop.value = oldScrollTop.value;
      let timer1 = setTimeout(() => {
        scrollTop.value = 0;
        clearTimeout(timer1);
      }, 100);
    }
    const shareTitle = common_vendor.ref(null);
    const shareImg = common_vendor.ref(null);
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
        common_vendor.index.__f__("log", "at pages_details/article_details/article_details.vue:704", "配置分享");
        return {
          title: shareTitle.value || title.value,
          path: "/pages/index/index?path=/pages_details/video_details/adPlace&type=noTabBar&share=true&backPage=" + a + "&id=" + id.value + "&tabBarId=" + id1 + "&from=" + from.value + "&can=true&ad=true&sourceType=article",
          imageUrl: shareImg.value ? "https://xcx.wujingchuanmei.com/api" + shareImg.value : null
        };
      } else if (from.value == "home") {
        return {
          title: shareTitle.value || title.value,
          path: "/pages/index/index?path=/pages_details/video_details/adPlace&type=noTabBar&share=true&backPage=/pages/homeIndex/homeIndex&id=" + id.value + "&tabBarId=" + backId.value + "&from=" + from.value + "&can=true&ad=true&sourceType=article",
          imageUrl: shareImg.value ? "https://xcx.wujingchuanmei.com/api" + shareImg.value : null
        };
      } else {
        return {
          title: shareTitle.value || title.value,
          path: "/pages/index/index?path=/pages_details/video_details/adPlace&type=noTabBar&share=true&backPage=/pages/article/article&id=" + id.value + "&tabBarId=" + backId.value + "&from=" + from.value + "&can=true&ad=true&sourceType=article",
          imageUrl: shareImg.value ? "https://xcx.wujingchuanmei.com/api" + shareImg.value : null
        };
      }
    });
    const isShow = common_vendor.ref(false);
    const adTimer = common_vendor.ref(true);
    const isHidden = common_vendor.ref(true);
    function loadCb(e) {
      common_vendor.index.__f__("log", "at pages_details/article_details/article_details.vue:751", e, getApp().globalData.firstEnter);
      let d = {
        type: 12,
        code: 10
      };
      utils_api.sendDebug(d).then((data) => {
      });
    }
    function errorCb(error2) {
      common_vendor.index.__f__("log", "at pages_details/article_details/article_details.vue:760", error2, 78);
      let d = {
        type: 12,
        code: error2.detail.errCode
      };
      utils_api.sendDebug(d).then((data) => {
      });
    }
    function quitCb() {
      common_vendor.index.__f__("log", "at pages_details/article_details/article_details.vue:769", "quit");
      isShow.value = false;
      let d = {
        type: 12,
        code: 11
      };
      utils_api.sendDebug(d).then((data) => {
      });
    }
    function loadCb1() {
      let d = {
        //三方激励
        type: 14,
        code: 10
      };
      utils_api.sendDebug(d).then((data) => {
      });
    }
    function finishedCb0() {
      isShow0.value = false;
      showAll.value = true;
      pop2.value = false;
      let d = {
        type: 14,
        code: 11
      };
      utils_api.sendDebug(d).then((data) => {
      });
    }
    function quitCb0() {
      common_vendor.index.__f__("log", "at pages_details/article_details/article_details.vue:795", "退出0");
      isShow0.value = false;
      cancelPop();
    }
    function errorCb0() {
      common_vendor.index.__f__("log", "at pages_details/article_details/article_details.vue:800", error, "显示失败");
      isShow0.value = false;
      let d = {
        type: 14,
        code: error.detail.errCode
      };
      utils_api.sendDebug(d).then((data) => {
      });
    }
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: advReward.value.typeAd == 1
      }, advReward.value.typeAd == 1 ? {
        b: common_vendor.unref(adAppid),
        c: isShow0.value,
        d: common_vendor.o(loadCb1),
        e: common_vendor.o(finishedCb0),
        f: common_vendor.o(quitCb0),
        g: common_vendor.o(errorCb0)
      } : {}, {
        h: advC.value.typeAd == 1 && isHidden.value
      }, advC.value.typeAd == 1 && isHidden.value ? {
        i: common_vendor.unref(adAppid),
        j: isShow.value,
        k: common_vendor.o(loadCb),
        l: common_vendor.o(quitCb),
        m: common_vendor.o(errorCb)
      } : {}, {
        n: common_vendor.p({
          name: title.value,
          back: true,
          isShare: isFromShare.value,
          backId: backId.value,
          backPage: backPage.value,
          typePage: "articleDetail"
        }),
        o: advT.value.typeAd == 0 && advT.value.status == 1 && advT.value.advId && advT.value.type == 3
      }, advT.value.typeAd == 0 && advT.value.status == 1 && advT.value.advId && advT.value.type == 3 ? {
        p: common_vendor.o(($event) => f_adLoad(3)),
        q: common_vendor.o(($event) => f_adError($event, 3)),
        r: advT.value.advId
      } : {}, {
        s: advT.value.typeAd == 0 && advT.value.status == 1 && advT.value.advId && advT.value.type == 1
      }, advT.value.typeAd == 0 && advT.value.status == 1 && advT.value.advId && advT.value.type == 1 ? {
        t: advT.value.advId,
        v: common_vendor.o(($event) => f_adLoad(1)),
        w: common_vendor.o(($event) => f_adError($event, 1))
      } : {}, {
        x: advT.value.typeAd == 1 && advT.value.status == 1
      }, advT.value.typeAd == 1 && advT.value.status == 1 ? {
        y: common_vendor.unref(adAppid),
        z: advT.value.type == 1 ? 1 : 10
      } : {}, {
        A: common_vendor.t(title.value),
        B: common_vendor.t(updataTime.value),
        C: content.value,
        D: common_vendor.t(num.value.read),
        E: isLike.value ? "red" : "",
        F: common_vendor.p({
          name: "thumb-up",
          size: "40rpx"
        }),
        G: common_vendor.o(f_up),
        H: common_vendor.t(num.value.like),
        I: showAll.value ? "unset" : "500rpx",
        J: !showAll.value ? "0 4rpx 2rpx 1rpx #fcfcfc" : "unset",
        K: !showAll.value
      }, !showAll.value ? {
        L: common_vendor.o(f_showAll)
      } : {}, {
        M: common_vendor.p({
          name: "logo-wechat",
          size: "48rpx"
        }),
        N: common_vendor.p({
          name: "logo-wechat",
          size: "48rpx"
        }),
        O: advB.value.typeAd == 0 && advB.value.status == 1 && advB.value.advId && advB.value.type == 3
      }, advB.value.typeAd == 0 && advB.value.status == 1 && advB.value.advId && advB.value.type == 3 ? {
        P: common_vendor.o(($event) => f_adLoad(3)),
        Q: common_vendor.o(($event) => f_adError($event, 3)),
        R: advB.value.advId
      } : {}, {
        S: advB.value.typeAd == 0 && advB.value.status == 1 && advB.value.advId && advB.value.type == 1
      }, advB.value.typeAd == 0 && advB.value.status == 1 && advB.value.advId && advB.value.type == 1 ? {
        T: advB.value.advId,
        U: common_vendor.o(($event) => f_adLoad(1)),
        V: common_vendor.o(($event) => f_adError($event, 1))
      } : {}, {
        W: advB.value.typeAd == 1 && advB.value.status == 1
      }, advB.value.typeAd == 1 && advB.value.status == 1 ? {
        X: common_vendor.unref(adAppid),
        Y: advB.value.type == 1 ? 1 : 10
      } : {}, {
        Z: suggestList.value.length > 0
      }, suggestList.value.length > 0 ? {
        aa: common_vendor.f(suggestList.value, (item, index, i0) => {
          return {
            a: "d717a4ea-8-" + i0,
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
        ab: scrollTop.value,
        ac: common_vendor.o(f_scroll),
        ad: topH.value,
        ae: bottomH.value,
        af: popupVisible.value
      }, popupVisible.value ? {
        ag: common_vendor.t(advReward.value.title),
        ah: common_vendor.o(($event) => cancelPop(1)),
        ai: common_vendor.o(showReward)
      } : {}, {
        aj: mask.value
      }, mask.value ? {
        ak: common_vendor.o(showReward)
      } : {}, {
        al: pop2.value
      }, pop2.value ? {
        am: common_vendor.o(leave2),
        an: common_vendor.o(showReward)
      } : {});
    };
  }
});
_sfc_main.__runtimeHooks = 2;
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages_details/article_details/article_details.js.map
