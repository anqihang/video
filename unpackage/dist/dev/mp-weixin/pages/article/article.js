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
  __name: "article",
  setup(__props) {
    const showTabBar = getApp().globalData.showTabBar;
    const appId = common_vendor.ref(null);
    appId.value = common_vendor.wx$1.getAccountInfoSync().miniProgram.appId;
    let tabBarId = common_vendor.ref(null);
    const adAppid = getApp().globalData.adAppid;
    const BS = common_vendor.ref(true);
    function getTabBarId(item) {
      tabBarId.value = getApp().globalData.tabBarId;
      f_getPage({
        appId: appId.value
      });
    }
    const navList = common_vendor.ref([]);
    let select = common_vendor.ref(-1);
    const search = common_vendor.ref("");
    function f_getItems(o) {
      utils_api.getItems(o).then((res) => {
        navList.value = res.articleCateList;
      });
    }
    function f_changeSelect(item) {
      select.value = item.id;
      if (item.id == -1) {
        newsObject.value.cid = "";
      }
      if (item.type == 2) {
        newsObject.value.cid = item.id;
      }
      newsObject.value.title = search.value;
      isRefresh.value = true;
      newsObject.value.page = 1;
      f_getNewList(newsObject.value);
    }
    function f_search(e) {
      newsObject.value.page = 1;
      search.value = e.detail.value;
      f_getNewList({
        appId: appId.value,
        page: newsObject.value.page,
        title: e.detail.value,
        cid: newsObject.value.cid
      });
    }
    function f_clear() {
      newsObject.value.page = 1;
      search.value = "";
      newsObject.value.title = "";
      isRefresh.value = true;
      f_getNewList(newsObject.value);
    }
    const list = common_vendor.ref([]);
    const newsObject = common_vendor.ref({
      appId: appId.value,
      page: 1,
      cid: "",
      title: ""
    });
    const buttom = common_vendor.ref(false);
    const isRefresh = common_vendor.ref(true);
    function f_getNewList(o) {
      utils_api.homeNewList(o).then((data) => {
        if (data.articleList.length > 0) {
          data.articleList.forEach((item) => {
            if (item.picPath) {
              item.picPath = item.picPath.split(",")[0];
            }
          });
        }
        if (buttom.value) {
          list.value = list.value.concat(data.articleList);
          buttom.value = false;
        } else {
          list.value = data.articleList;
        }
        if (data.articleList.length < 1) {
          isRefresh.value = false;
        }
      });
    }
    function f_touchBottom(e) {
      if (isRefresh.value) {
        buttom.value = true;
        newsObject.value.page += 1;
        f_getNewList(newsObject.value);
      }
    }
    const topTitle = common_vendor.ref(null);
    const showFlash = common_vendor.ref(false);
    function f_getPage(o) {
      utils_api.getTabBarList(o).then((data) => {
        data.xcxPageList.forEach((element) => {
          if (element.pageType == "3" && element.id == tabBarId.value) {
            topTitle.value = element.xcxPage.siteTitle;
            showFlash.value = element.xcxPage.isShow == "0" ? false : true;
            if (element.xcxPage.adConfig == "1") {
              BS.value = false;
            } else if (element.xcxPage.adConfig == "2") {
              BS.value = true;
            }
          }
        });
      });
    }
    const adv = common_vendor.ref({
      status: null,
      every: null,
      //间隔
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
    function f_adLoad(type) {
      let d = {
        type,
        code: 0
      };
      utils_api.sendDebug(d).then((data) => {
      });
    }
    function f_adError(e, type) {
      let d = {
        type,
        code: e.detail.errCode
      };
      utils_api.sendDebug(d).then((data) => {
      });
    }
    function loadAd() {
      common_vendor.index.__f__("log", "at pages/article/article.vue:302", "loadAd");
    }
    function f_getAdv(o) {
      utils_api.Adv(o).then((res) => {
        let type = null;
        res.advertPlaceConfigs.forEach((element) => {
          if (element.title == "config_adv") {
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
            advC.value.intervalNum = element.intervalNum - 0;
            advC.value.typeAd = element.typeAd;
          }
        });
        if (advC.value.status) {
          if (advC.value.typeAd == 0)
            utils_adv.createAdv(advC.value);
        }
      });
    }
    const topH = common_vendor.ref(null);
    const bottomH = common_vendor.ref(null);
    common_vendor.onLoad((res) => {
      if (!common_vendor.wx$1.getStorage("articalToken"))
        ;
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
          common_vendor.index.__f__("log", "at pages/article/article.vue:354", "arti");
          try {
            data.xcxPageList.forEach((element) => {
              if (element.pageType == "3") {
                let shareTabBarId = element.id;
                common_vendor.index.__f__("log", "at pages/article/article.vue:359", element, "ele");
                const info = "path=/pages/article/article&type=tabBar&share=true&can=true&tabBarId=" + shareTabBarId;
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
      common_vendor.index.__f__("log", "at pages/article/article.vue:375", "aaa");
      f_getNewList(newsObject.value);
      f_getItems({
        appId: appId.value
      });
      f_getPage({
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
      common_vendor.watch(adv.value, () => {
        if (adv.value.status == 1) {
          getApp().globalData.agreeShow = false;
        } else {
          getApp().globalData.agreeShow = true;
        }
      });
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
    function f_go(item) {
      let a;
      getApp().globalData.backPath.forEach((ele) => {
        if (ele.configKey == "video_detail") {
          a = ele.configValue;
        }
      });
      if (!a) {
        a = "/pages/article/article";
      }
      common_vendor.index.navigateTo({
        url: "/pages_details/article_details/article_details?id=" + item.id + "&tabBarId=" + tabBarId.value + "&can=true&backPage=" + a
      });
    }
    common_vendor.onShareAppMessage(() => {
      return {
        title: getApp().globalData.share.shareTitle || topTitle.value,
        // path: '/pages/index/index?' + 'path=/pages/article/article' + '&share=true',
        path: "/pages/index/index?path=/pages/article/article&tabBarId=" + getApp().globalData.tabBarId,
        imageUrl: getApp().globalData.share.shareImg ? "https://xcx.wujingchuanmei.com/api" + getApp().globalData.share.shareImg : null
      };
    });
    const isShow = common_vendor.ref(false);
    const adTimer = common_vendor.ref(true);
    const isHidden = common_vendor.ref(true);
    function loadCb(e) {
      common_vendor.index.__f__("log", "at pages/article/article.vue:474", e, getApp().globalData.firstEnter);
      let d = {
        type: 12,
        code: 10
      };
      utils_api.sendDebug(d).then((data) => {
      });
    }
    function errorCb(error) {
      common_vendor.index.__f__("log", "at pages/article/article.vue:482", error);
      let d = {
        type: 12,
        code: error.detail.errCode
      };
      utils_api.sendDebug(d).then((data) => {
      });
    }
    function quitCb() {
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
        b: _ctx.adAappid,
        c: isShow.value,
        d: common_vendor.o(loadCb),
        e: common_vendor.o(errorCb),
        f: common_vendor.o(quitCb)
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
          return common_vendor.e(BS.value ? {
            a: common_vendor.t(item.title),
            b: common_vendor.t(item.createTime),
            c: "095f4bfc-3-" + i0,
            d: common_vendor.p({
              src: "https://xcx.wujingchuanmei.com/api" + item.picPath,
              mode: "aspectFill",
              width: "72",
              height: "72",
              shape: "round",
              ariaLabel: "img"
            })
          } : {
            e: "095f4bfc-4-" + i0,
            f: common_vendor.p({
              src: "https://xcx.wujingchuanmei.com/api" + item.picPath,
              mode: "aspectFill",
              shape: "round",
              ariaLabel: "img"
            }),
            g: common_vendor.t(item.title)
          }, {
            h: common_vendor.o(($event) => f_go(item), index),
            i: adv.value.typeAd == 0 && adv.value.status == 1 && adv.value.advId && adv.value.every != 0 && index != 0 && (index + 1) % adv.value.every == 0 && adv.value.type == 1
          }, adv.value.typeAd == 0 && adv.value.status == 1 && adv.value.advId && adv.value.every != 0 && index != 0 && (index + 1) % adv.value.every == 0 && adv.value.type == 1 ? {
            j: common_vendor.o(($event) => f_adLoad(1), index),
            k: common_vendor.o(($event) => f_adError($event, 1), index),
            l: adv.value.advId
          } : {}, {
            m: adv.value.typeAd == 0 && adv.value.status == 1 && adv.value.advId && adv.value.every != 0 && index != 0 && (index + 1) % adv.value.every == 0 && adv.value.type == 3
          }, adv.value.typeAd == 0 && adv.value.status == 1 && adv.value.advId && adv.value.every != 0 && index != 0 && (index + 1) % adv.value.every == 0 && adv.value.type == 3 ? {
            n: common_vendor.o(($event) => f_adLoad(3), index),
            o: common_vendor.o(($event) => f_adError($event, 3), index),
            p: adv.value.advId
          } : {}, {
            q: adv.value.typeAd == 1 && adv.value.status == 1 && adv.value.every != 0 && index != 0 && (index + 1) % adv.value.every == 0
          }, adv.value.typeAd == 1 && adv.value.status == 1 && adv.value.every != 0 && index != 0 && (index + 1) % adv.value.every == 0 ? {
            r: common_vendor.unref(adAppid),
            s: adv.value.type == 1 ? 1 : 10,
            t: common_vendor.o(loadAd, index),
            v: "095f4bfc-5-" + i0
          } : {}, {
            w: index
          });
        }),
        o: BS.value,
        p: BS.value ? "266rpx" : "428rpx",
        q: BS.value ? "1px solid #d8d8d8" : "",
        r: common_vendor.p({
          dashed: true,
          content: "已无更多数据"
        }),
        s: common_vendor.o(f_touchBottom),
        t: topH.value,
        v: bottomH.value,
        w: common_vendor.unref(showTabBar)
      }, common_vendor.unref(showTabBar) ? {
        x: common_vendor.o(getTabBarId),
        y: common_vendor.unref(tabBarId),
        z: common_vendor.p({
          id: common_vendor.unref(tabBarId)
        })
      } : {}, {
        A: showFlash.value
      }, showFlash.value ? {} : {});
    };
  }
});
_sfc_main.__runtimeHooks = 6;
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/article/article.js.map
