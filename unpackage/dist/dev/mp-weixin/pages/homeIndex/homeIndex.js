"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const utils_api = require("../../utils/api.js");
const utils_adv = require("../../utils/adv.js");
const utils_share = require("../../utils/share.js");
const utils_showTabBar = require("../../utils/showTabBar.js");
const utils_popAdv = require("../../utils/popAdv.js");
if (!Array) {
  const _component_coral_adv = common_vendor.resolveComponent("coral-adv");
  const _easycom_ax_topNav2 = common_vendor.resolveComponent("ax-topNav");
  const _easycom_ax_home2 = common_vendor.resolveComponent("ax-home");
  const _easycom_ax_home12 = common_vendor.resolveComponent("ax-home1");
  const _easycom_ax_tabBar2 = common_vendor.resolveComponent("ax-tabBar");
  const _easycom_ax_Flash2 = common_vendor.resolveComponent("ax-Flash");
  (_component_coral_adv + _easycom_ax_topNav2 + _easycom_ax_home2 + _easycom_ax_home12 + _easycom_ax_tabBar2 + _easycom_ax_Flash2)();
}
const _easycom_ax_topNav = () => "../../components/ax-topNav/ax-topNav.js";
const _easycom_ax_home = () => "../../components/ax-home/ax-home.js";
const _easycom_ax_home1 = () => "../../components/ax-home1/ax-home1.js";
const _easycom_ax_tabBar = () => "../../components/ax-tabBar/ax-tabBar.js";
const _easycom_ax_Flash = () => "../../components/ax-Flash/ax-Flash.js";
if (!Math) {
  (_easycom_ax_topNav + _easycom_ax_home + _easycom_ax_home1 + _easycom_ax_tabBar + _easycom_ax_Flash)();
}
const __default__ = {
  data() {
    return {};
  }
};
const _sfc_main = /* @__PURE__ */ Object.assign(__default__, {
  __name: "homeIndex",
  setup(__props) {
    const appId = common_vendor.ref(null);
    appId.value = common_vendor.wx$1.getAccountInfoSync().miniProgram.appId;
    let tabBarId = common_vendor.ref(null);
    const type = common_vendor.ref(false);
    const topTitle = common_vendor.ref("");
    const that = common_vendor.getCurrentInstance();
    const adAppid = getApp().globalData.adAppid;
    function getTabBarId(item) {
      tabBarId.value = getApp().globalData.tabBarId;
      f_getPage({
        appId: appId.value
      });
    }
    const showFlash = common_vendor.ref(false);
    function f_getPage(o) {
      let a = false, b = false;
      utils_api.getTabBarList(o).then((data) => {
        data.xcxPageList.forEach((element) => {
          if (element.pageType == "1" && element.id == tabBarId.value) {
            topTitle.value = element.xcxPage.siteTitle;
            if (element.xcxPage.adConfig == "1") {
              showFlash.value = element.xcxPage.isShow == "0" ? false : true;
              type.value = false;
              if (!a) {
                that.refs.home1.tf();
                a = true;
              }
            } else if (element.xcxPage.adConfig == "2") {
              showFlash.value = element.xcxPage.isShow == "0" ? false : true;
              type.value = true;
              if (!b) {
                that.refs.home.tf();
                b = true;
              }
            }
          }
        });
      });
    }
    const advC = common_vendor.ref({
      status: null,
      advId: null,
      intervalNum: null,
      interstitialAd: null,
      firstNow: false,
      timer: null,
      typeAd: null
    });
    const subC = common_vendor.ref({
      status: 0,
      acticleCnt: 0,
      show: false
    });
    function f_getAdv(o) {
      utils_api.Adv(o).then((res) => {
        var _a;
        common_vendor.index.__f__("log", "at pages/homeIndex/homeIndex.vue:205", res, "广告显示");
        (_a = res.advertPlaceConfigs) == null ? void 0 : _a.forEach((element) => {
          if (element.title == "subscription") {
            subC.value.show = true;
            subC.value.status = element.status;
            subC.value.acticleCnt = element.acticleCnt;
          }
        });
        res.advertTypes.forEach((element) => {
          if (element.type == 2) {
            advC.value.status = element.status;
            advC.value.advId = element.content.trim();
            advC.value.intervalNum = element.intervalNum - 0;
            advC.value.typeAd = element.typeAd;
          }
        });
        if (advC.value.status && advC.value.typeAd == 0) {
          utils_adv.createAdv(advC.value);
        }
      });
    }
    const topH = common_vendor.ref(null);
    const bottomH = common_vendor.ref(null);
    common_vendor.onLoad((res) => {
      common_vendor.index.__f__("log", "at pages/homeIndex/homeIndex.vue:232", "这里是第一次");
      if (!getApp().globalData.had) {
        utils_showTabBar.f_showTabBar();
      }
      topH.value = getApp().globalData.top;
      bottomH.value = getApp().globalData.bottom;
      let rre = "";
      try {
        const re = getApp().globalData.options.replace(/\&/g, '","').replace(/\=/g, '":"');
        rre = JSON.parse('{"' + re + '"}');
      } catch (err) {
      }
      if (!rre.can) {
        utils_api.getTabBarList({
          appId: appId.value
        }).then((data) => {
          try {
            data.xcxPageList.forEach((element) => {
              if (element.pageType == "1") {
                let shareTabBarId = element.id;
                common_vendor.index.__f__("log", "at pages/homeIndex/homeIndex.vue:252", element, "ele");
                const info = "path=/pages/homeIndex/homeIndex&type=tabBar&share=true&can=true&tabBarId=" + shareTabBarId;
                getApp().globalData.in = 0;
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
      f_getAdv({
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
      if (!getApp().globalData.had) {
        utils_showTabBar.f_showTabBar();
      }
      common_vendor.index.hideTabBar({
        animation: false
      });
      tabBarId.value = getApp().globalData.tabBarId;
      f_getPage({
        appId: appId.value
      });
      if (advC.value.intervalNum && advC.value.typeAd == 0) {
        utils_adv.showAdv(advC.value);
      }
      bGuid.value = false;
      sub.value = 0;
      common_vendor.index.__f__("log", "at pages/homeIndex/homeIndex.vue:299", "订阅");
      f_time();
    });
    common_vendor.onHide(() => {
      if (advC.value.typeAd == 0)
        utils_adv.clearTimer(advC.value);
      showSub.value = false;
      bGuid.value = false;
      rg.value = false;
      sub.value = 0;
      if (advC.value.typeAd == 1)
        adTimer.value = false;
    });
    common_vendor.onUnload(() => {
      if (advC.value.typeAd == 0)
        utils_adv.clearTimer(advC.value);
      if (advC.value.typeAd == 1)
        adTimer.value = false;
    });
    getApp().globalData.flashList;
    const showTabBar = getApp().globalData.showTabBar;
    common_vendor.onShareAppMessage(() => {
      return {
        title: getApp().globalData.share.shareTitle || topTitle.value,
        path: "/pages/index/index?path=/pages/homeIndex/homeIndex&tabBarId=" + getApp().globalData.tabBarId,
        imageUrl: getApp().globalData.share.shareImg ? "https://xcx.wujingchuanmei.com/api" + getApp().globalData.share.shareImg : null
      };
    });
    const showSub = common_vendor.ref(false);
    const rg = common_vendor.ref(false);
    let count = common_vendor.ref(0);
    const sub = common_vendor.ref(0);
    const templates = common_vendor.ref([]);
    const timer = common_vendor.ref(null);
    function f_time() {
      common_vendor.index.__f__("log", "at pages/homeIndex/homeIndex.vue:339", subC.value, getApp().globalData.in, "则里");
      if (getApp().globalData.in == 0) {
        getApp().globalData.in = 1;
        let t = setInterval(() => {
          count.value++;
          if (count.value > 10) {
            clearInterval(t);
          }
          if (subC.value.show) {
            clearInterval(t);
            if (subC.value.status == "1") {
              common_vendor.index.__f__("log", "at pages/homeIndex/homeIndex.vue:350", 1);
              common_vendor.index.getSetting({
                withSubscriptions: true,
                success: async function(res) {
                  common_vendor.index.__f__("log", "at pages/homeIndex/homeIndex.vue:354", res, 21111111);
                  templates.value = [];
                  await utils_api.apiGetTemplate(appId.value).then((res2) => {
                    res2.data.data.map((ele) => {
                      templates.value.push(ele.priTmplId);
                    });
                  });
                  if (res.subscriptionsSetting.itemSettings && Object.values(res.subscriptionsSetting.itemSettings).some((ele, index) => {
                    if (ele == "accept" && templates.value.includes(Object.keys(res.subscriptionsSetting.itemSettings)[index])) {
                      return true;
                    }
                  })) {
                    rg.value = true;
                  } else if (!res.subscriptionsSetting.itemSettings) {
                    clearTimeout(timer.value);
                    timer.value = setTimeout(() => {
                      showSub.value = true;
                      sub.value += 1;
                    }, subC.value.acticleCnt * 1e3);
                  } else if (res.subscriptionsSetting.itemSettings && Object.values(res.subscriptionsSetting.itemSettings).every((ele, index) => {
                    if (templates.value.includes(Object.keys(res.subscriptionsSetting.itemSettings)[index])) {
                      if (ele == "reject") {
                        return true;
                      } else {
                        return false;
                      }
                    } else {
                      return true;
                    }
                  })) {
                    showSub.value = true;
                  }
                }
              });
            }
          }
        }, 500);
      }
    }
    const bGuid = common_vendor.ref(false);
    function f_guidSub() {
      common_vendor.index.getSetting({
        withSubscriptions: true,
        success(res) {
          if (res.subscriptionsSetting.itemSettings && Object.values(res.subscriptionsSetting.itemSettings).every((ele, index) => {
            if (templates.value.includes(Object.keys(res.subscriptionsSetting.itemSettings)[index])) {
              if (ele == "reject") {
                return true;
              } else {
                return false;
              }
            } else {
              return true;
            }
          })) {
            common_vendor.index.__f__("log", "at pages/homeIndex/homeIndex.vue:424", "reject");
            showSub.value = false;
            bGuid.value = true;
          } else {
            f_sub();
          }
        }
      });
    }
    async function f_sub() {
      showSub.value = false;
      rg.value = false;
      let $b = await utils_api.apiGetTemplate(appId.value).then((res) => {
        common_vendor.index.__f__("log", "at pages/homeIndex/homeIndex.vue:438", res.data, "template");
        let $arr = res.data.data.map((ele) => {
          return ele.priTmplId;
        });
        return $arr;
      });
      common_vendor.index.__f__("log", "at pages/homeIndex/homeIndex.vue:444", $b);
      if (sub.value == 1) {
        sub.value = 2;
      }
      await common_vendor.index.requestSubscribeMessage({
        tmplIds: $b,
        success(res) {
          let a = [];
          for (let key in res) {
            if (res[key] == "accept") {
              a.push(key);
            }
            if (key == "errMessage") {
              return;
            }
          }
          sub.value = 0;
          if (a.length > 0)
            utils_api.apiSend(a.join(","), appId.value);
        },
        fail(err) {
          common_vendor.index.__f__("log", "at pages/homeIndex/homeIndex.vue:466", "订阅失败", err);
        }
      });
    }
    const anim = common_vendor.ref(false);
    const anim1 = common_vendor.ref(false);
    const anim2 = common_vendor.ref(false);
    function f_anim() {
      anim1.value = false;
      anim.value = false;
      setTimeout(() => {
        anim2.value = true;
        setTimeout(() => {
          anim2.value = false;
          anim1.value = true;
          setTimeout(() => {
            anim.value = true;
            setTimeout(() => {
              anim2.value = true;
              setTimeout(() => {
                anim2.value = false;
                f_anim();
              }, 500);
            }, 500);
          }, 500);
        }, 500);
      }, 300);
    }
    f_anim();
    const isShow = common_vendor.ref(false);
    const adTimer = common_vendor.ref(true);
    const isHidden = common_vendor.ref(true);
    function loadCb(e) {
      common_vendor.index.__f__("log", "at pages/homeIndex/homeIndex.vue:504", e, getApp().globalData.firstEnter);
      common_vendor.index.__f__("log", "at pages/homeIndex/homeIndex.vue:505", "三方加载成功");
      let d = {
        type: 12,
        code: 10
      };
      utils_api.sendDebug(d).then((data) => {
      });
    }
    function errorCb(error) {
      common_vendor.index.__f__("log", "at pages/homeIndex/homeIndex.vue:514", error, 78);
      if (error.errCode == 2003) {
        isHidden.value = false;
        setTimeout(() => {
          isHidden.value = true;
        }, 500);
      }
      let d = {
        type: 12,
        code: error.detail.errCode
      };
      utils_api.sendDebug(d).then((data) => {
      });
    }
    function quitCb() {
      common_vendor.index.__f__("log", "at pages/homeIndex/homeIndex.vue:529", "quit");
      isShow.value = false;
      let d = {
        type: 12,
        code: 11
      };
      utils_api.sendDebug(d).then((data) => {
      });
    }
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: advC.value.typeAd == 1 && isHidden.value
      }, advC.value.typeAd == 1 && isHidden.value ? {
        b: common_vendor.unref(adAppid),
        c: isShow.value,
        d: common_vendor.o(loadCb),
        e: common_vendor.o(quitCb),
        f: common_vendor.o(errorCb)
      } : {}, {
        g: common_vendor.p({
          name: topTitle.value
        }),
        h: showSub.value
      }, showSub.value ? {
        i: common_assets._imports_0,
        j: common_vendor.o(() => {
          f_guidSub();
          showSub.value = false;
        })
      } : {}, {
        k: sub.value == 2
      }, sub.value == 2 ? {
        l: common_assets._imports_1,
        m: anim.value ? "440rpx" : "510rpx",
        n: anim.value ? "250rpx" : "138rpx",
        o: anim2.value ? "scale(0.8)" : "",
        p: common_vendor.n(anim.value || anim2.value ? "point" : ""),
        q: common_vendor.t(anim.value ? "第二步：点击允许" : "第一步：打开开关"),
        r: common_vendor.n(!anim1.value ? "" : "switch"),
        s: !anim1.value ? "0px" : "calc(100% - 60rpx)",
        t: anim1.value ? "#05c160" : "rgba(0,0,0,0.2)",
        v: anim.value ? "white" : "rgba(0,0,0,0.1)",
        w: anim.value ? "#05c160" : "#05c16010"
      } : {}, {
        x: rg.value
      }, rg.value ? {
        y: common_assets._imports_0,
        z: common_vendor.o(f_sub)
      } : {}, {
        A: bGuid.value
      }, bGuid.value ? {
        B: common_assets._imports_2,
        C: common_vendor.o(($event) => bGuid.value = false),
        D: common_assets._imports_3
      } : {}, {
        E: common_vendor.sr("home", "35c54cfc-2"),
        F: type.value ? "1" : "-1",
        G: common_vendor.p({
          id: "home",
          ["is-show"]: type.value
        }),
        H: common_vendor.sr("home1", "35c54cfc-3"),
        I: type.value ? "-1" : "1",
        J: common_vendor.p({
          id: "home1",
          ["is-show"]: !type.value
        }),
        K: topH.value,
        L: bottomH.value,
        M: common_vendor.unref(showTabBar)
      }, common_vendor.unref(showTabBar) ? {
        N: common_vendor.unref(tabBarId),
        O: common_vendor.o(getTabBarId),
        P: common_vendor.p({
          id: common_vendor.unref(tabBarId)
        })
      } : {}, {
        Q: showFlash.value
      }, showFlash.value ? {} : {});
    };
  }
});
_sfc_main.__runtimeHooks = 2;
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/homeIndex/homeIndex.js.map
