"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_api = require("../../utils/api.js");
const utils_adv = require("../../utils/adv.js");
const utils_share = require("../../utils/share.js");
const utils_showTabBar = require("../../utils/showTabBar.js");
const utils_popAdv = require("../../utils/popAdv.js");
if (!Array) {
  const _component_coral_adv = common_vendor.resolveComponent("coral-adv");
  const _easycom_ax_topNav2 = common_vendor.resolveComponent("ax-topNav");
  const _component_t_search = common_vendor.resolveComponent("t-search");
  const _component_t_image = common_vendor.resolveComponent("t-image");
  const _component_t_divider = common_vendor.resolveComponent("t-divider");
  const _easycom_ax_tabBar2 = common_vendor.resolveComponent("ax-tabBar");
  const _easycom_ax_Flash2 = common_vendor.resolveComponent("ax-Flash");
  (_component_coral_adv + _easycom_ax_topNav2 + _component_t_search + _component_t_image + _component_t_divider + _easycom_ax_tabBar2 + _easycom_ax_Flash2)();
}
const _easycom_ax_topNav = () => "../../components/ax-topNav/ax-topNav.js";
const _easycom_ax_tabBar = () => "../../components/ax-tabBar/ax-tabBar.js";
const _easycom_ax_Flash = () => "../../components/ax-Flash/ax-Flash.js";
if (!Math) {
  (_easycom_ax_topNav + _easycom_ax_tabBar + _easycom_ax_Flash)();
}
const __default__ = {
  data() {
    return {};
  }
};
const _sfc_main = /* @__PURE__ */ Object.assign(__default__, {
  __name: "video",
  setup(__props) {
    const appId = common_vendor.ref(null);
    appId.value = common_vendor.wx$1.getAccountInfoSync().miniProgram.appId;
    let tabBarId = common_vendor.ref(null);
    const showTabBar = getApp().globalData.showTabBar;
    const adAppid = getApp().globalData.adAppid;
    function getTabBarId(item) {
      tabBarId.value = getApp().globalData.tabBarId;
      f_getPage({
        appId: appId.value
      });
    }
    const navList = common_vendor.ref([]);
    let select = common_vendor.ref(-1);
    const list = common_vendor.ref([]);
    const page = common_vendor.ref(1);
    const newsObject = common_vendor.ref({
      appId: appId.value,
      page: page.value,
      type: null
    });
    const buttom = common_vendor.ref(false);
    const refresh = common_vendor.ref(true);
    function f_getVideoList(o) {
      utils_api.videoList(o).then((data) => {
        if (data.videoList.length > 0) {
          data.videoList.forEach((item) => {
            item.icon = item.icon.split(",")[0];
            item.adShow = true;
          });
        }
        if (data.videoList.length < 1) {
          refresh.value = false;
        }
        if (buttom.value) {
          list.value = list.value.concat(data.videoList);
          buttom.value = false;
        } else {
          list.value = data.videoList;
        }
      });
    }
    function f_getItems(o) {
      utils_api.getVideoItems(o).then((res) => {
        navList.value = res.xcxVideoTypeList;
      });
    }
    const search = common_vendor.ref("");
    function f_changeSelect(item) {
      select.value = item.id;
      if (item.id == -1) {
        newsObject.value.type = null;
      } else {
        newsObject.value.type = item.id;
      }
      newsObject.value.title = search.value;
      refresh.value = true;
      page.value = 1;
      f_getVideoList(newsObject.value);
    }
    function f_search(e) {
      page.value = 1;
      search.value = e.detail.value;
      const title = e.detail.value;
      f_getVideoList({
        appId: appId.value,
        page: page.value,
        title,
        type: newsObject.value.type
      });
    }
    function f_clear() {
      search.value = "";
      newsObject.value.title = "";
      refresh.value = true;
      page.value = 1;
      f_getVideoList(newsObject.value);
    }
    const topTitle = common_vendor.ref(null);
    const showFlash = common_vendor.ref(false);
    const videoInfoType = common_vendor.ref(false);
    function f_getPage(o) {
      utils_api.getTabBarList(o).then((data) => {
        data.xcxPageList.forEach((element) => {
          if (element.pageType == "2" && element.id == tabBarId.value) {
            showFlash.value = element.xcxPage.isShow == "0" ? false : true;
            topTitle.value = element.xcxPage.siteTitle;
            tabBarId.value = element.id;
          }
          if (element.pageType == "2") {
            if (element.xcxPage.adConfig == "1") {
              videoInfoType.value = false;
            } else if (element.xcxPage.adConfig == "2") {
              videoInfoType.value = true;
            }
          }
        });
      });
    }
    function f_adLoad(list2, index1, type) {
      common_vendor.index.__f__("log", "at pages/video/video.vue:246", "加载成功了ad", list2[index1]);
      setTimeout(() => {
        list2[index1].adShow = true;
      }, 200);
      let d = {
        type,
        appId: appId.value,
        code: 0
      };
      utils_api.sendDebug(d).then((data) => {
        common_vendor.index.__f__("log", "at pages/video/video.vue:256", "video 256");
      });
    }
    function f_adError(list2, index1, e, type) {
      list2[index1].adShow = false;
      common_vendor.index.__f__("log", "at pages/video/video.vue:262", "加载失败了ad", e);
      let d = {
        type,
        appId: appId.value,
        code: e.detail.errCode
      };
      utils_api.sendDebug(d).then((data) => {
        common_vendor.index.__f__("log", "at pages/video/video.vue:269", "video 269");
      });
    }
    const adv = common_vendor.ref({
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
      firstNow: false,
      timer: null,
      typeAd: null
    });
    function f_getAdv(o) {
      utils_api.Adv(o).then((res) => {
        let type = null;
        res.advertPlaceConfigs.forEach((element) => {
          if (element.title == "config_vid") {
            type = element.advertTypeId;
            adv.value.status = element.status;
            adv.value.every = element.acticleCnt;
            adv.value.type = element.advertTypeId;
          }
        });
        res.advertTypes.forEach((element) => {
          if (type == element.type) {
            adv.value.advId = element.content.trim();
            adv.value.typeAd = element.typeAd;
          }
          if (element.type == 2) {
            advC.value.status = element.status;
            advC.value.advId = element.content.trim();
            advC.value.intervalNum = element.intervalNum;
            advC.value.typeAd = element.typeAd;
          }
        });
        if (advC.value.status && adv.value.typeAd == 0) {
          utils_adv.createAdv(advC.value);
        }
      });
    }
    common_vendor.onShow(() => {
      isHidden.value = false;
      setTimeout(() => {
        isHidden.value = true;
        adTimer.value = true;
        utils_popAdv.ad(advC, isShow, adTimer);
      }, 500);
      isShow.value = false;
      if (adv.value.status == 1) {
        getApp().globalData.agreeShow = false;
      } else {
        getApp().globalData.agreeShow = true;
      }
      common_vendor.index.hideTabBar({
        animation: false
      });
      common_vendor.wx$1.hideShareMenu({
        menus: ["shareTimeline"]
      });
      f_getAdv({
        appId: appId.value
      });
      tabBarId.value = getApp().globalData.tabBarId;
      f_getPage({
        appId: appId.value
      });
      if (advC.value.interstitialAd && advC.typeAd == 0) {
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
    const topH = common_vendor.ref(null);
    const bottomH = common_vendor.ref(null);
    common_vendor.onLoad((res) => {
      utils_showTabBar.f_showTabBar();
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
          common_vendor.index.__f__("log", "at pages/video/video.vue:381", "arti");
          try {
            data.xcxPageList.forEach((element) => {
              if (element.pageType == "2") {
                let shareTabBarId = element.id;
                common_vendor.index.__f__("log", "at pages/video/video.vue:386", element, "ele");
                const info = "path=/pages/video/video&type=tabBar&share=true&can=true&tabBarId=" + shareTabBarId;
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
      f_getItems({
        appId: appId.value
      });
      f_getPage({
        appId: appId.value
      });
      f_getVideoList(newsObject.value);
    });
    function f_go(item) {
      let a;
      getApp().globalData.backPath.forEach((ele) => {
        if (ele.configKey == "video_detail") {
          a = ele.configValue;
        }
      });
      if (!a) {
        a = "/pages/video/video";
      }
      common_vendor.index.__f__("log", "at pages/video/video.vue:421", videoInfoType.value, "12");
      if (videoInfoType.value) {
        common_vendor.index.navigateTo({
          url: "/pages_details/video_details/video_details?id=" + item.id + "&can=true&tabBarId=" + tabBarId.value + "&backPage=" + a
          // + '&tabBarId=' + tabBarId					.value,
        });
      } else {
        common_vendor.index.navigateTo({
          url: "/pages_details/videoDetails/videoDetails?id=" + item.id + "&can=true&tabBarId=" + tabBarId.value + "&backPage=" + a
          // + '&tabBarId=' + tabBarId.value,
        });
      }
    }
    function f_touchBottom(e) {
      if (refresh.value) {
        buttom.value = true;
        page.value += 1;
        f_getVideoList({
          appId: appId.value,
          page: page.value,
          type: newsObject.value.type,
          title: search.value
        });
      }
    }
    common_vendor.onShareAppMessage(() => {
      return {
        title: getApp().globalData.share.shareTitle || topTitle.value,
        path: "/pages/index/index?path=/pages/video/video&tabBarId=" + getApp().globalData.tabBarId,
        imageUrl: getApp().globalData.share.shareImg ? "https://xcx.wujingchuanmei.com/api" + getApp().globalData.share.shareImg : null
        // + '&type=tabBar' + '&share=true' + '&id=' +				newsObject.value.type,
      };
    });
    const isShow = common_vendor.ref(false);
    const adTimer = common_vendor.ref(true);
    const isHidden = common_vendor.ref(true);
    function loadCb(e) {
      common_vendor.index.__f__("log", "at pages/video/video.vue:478", e, getApp().globalData.firstEnter);
      let d = {
        type: 12,
        code: 10
      };
      utils_api.sendDebug(d).then((data) => {
      });
    }
    function errorCb(error) {
      common_vendor.index.__f__("log", "at pages/video/video.vue:487", error);
      let d = {
        type: 12,
        code: error.detail.errCode
      };
      utils_api.sendDebug(d).then((data) => {
      });
    }
    function quitCb() {
      common_vendor.index.__f__("log", "at pages/video/video.vue:502", "quit");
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
        h: common_vendor.o(($event) => f_search($event)),
        i: common_vendor.o(f_clear),
        j: common_vendor.p({
          value: search.value,
          placeholder: "请输入搜索内容/关键字",
          shape: "round"
        }),
        k: common_vendor.unref(select) == -1 ? 1 : "",
        l: common_vendor.o(($event) => f_changeSelect({
          id: -1
        })),
        m: common_vendor.f(navList.value, (item, index, i0) => {
          return {
            a: common_vendor.t(item.title),
            b: item.id == common_vendor.unref(select) ? 1 : "",
            c: index,
            d: common_vendor.o(($event) => f_changeSelect(item), index)
          };
        }),
        n: common_vendor.f(list.value, (item, index, i0) => {
          return common_vendor.e({
            a: "5b3d8ee8-3-" + i0,
            b: common_vendor.p({
              src: "https://xcx.wujingchuanmei.com/api" + item.icon,
              mode: "aspectFill",
              shape: "round",
              ariaLabel: "img"
            }),
            c: common_vendor.t(item.title),
            d: common_vendor.o(($event) => f_go(item), index),
            e: adv.value.typeAd == 0 && adv.value.status == 1 && adv.value.advId && adv.value.every != 0 && index != 0 && (index + 1) % adv.value.every == 0 && adv.value.type == 1
          }, adv.value.typeAd == 0 && adv.value.status == 1 && adv.value.advId && adv.value.every != 0 && index != 0 && (index + 1) % adv.value.every == 0 && adv.value.type == 1 ? {
            f: adv.value.advId,
            g: common_vendor.o(($event) => f_adLoad(list.value, index, 1), index),
            h: common_vendor.o(($event) => f_adError(list.value, index, $event, 1), index)
          } : {}, {
            i: adv.value.typeAd == 0 && adv.value.status == 1 && adv.value.advId && adv.value.every != 0 && index != 0 && (index + 1) % adv.value.every == 0 && adv.value.type == 3
          }, adv.value.typeAd == 0 && adv.value.status == 1 && adv.value.advId && adv.value.every != 0 && index != 0 && (index + 1) % adv.value.every == 0 && adv.value.type == 3 ? {
            j: adv.value.advId,
            k: common_vendor.o(($event) => f_adLoad(list.value, index, 3), index),
            l: common_vendor.o(($event) => f_adError(list.value, index, $event, 3), index)
          } : {}, {
            m: adv.value.typeAd == 1 && adv.value.status == 1 && adv.value.every != 0 && index != 0 && (index + 1) % adv.value.every == 0
          }, adv.value.typeAd == 1 && adv.value.status == 1 && adv.value.every != 0 && index != 0 && (index + 1) % adv.value.every == 0 ? {
            n: common_vendor.unref(adAppid),
            o: adv.value.type == 1 ? 1 : 10,
            p: "5b3d8ee8-4-" + i0
          } : {}, {
            q: item.adShow,
            r: index
          });
        }),
        o: common_vendor.p({
          dashed: true,
          content: "已无更多数据"
        }),
        p: common_vendor.o(f_touchBottom),
        q: topH.value,
        r: bottomH.value,
        s: common_vendor.unref(showTabBar)
      }, common_vendor.unref(showTabBar) ? {
        t: common_vendor.unref(tabBarId),
        v: common_vendor.o(getTabBarId),
        w: common_vendor.p({
          id: common_vendor.unref(tabBarId)
        })
      } : {}, {
        x: showFlash.value
      }, showFlash.value ? {} : {});
    };
  }
});
_sfc_main.__runtimeHooks = 6;
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/video/video.js.map
