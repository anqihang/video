"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_api = require("../../utils/api.js");
const utils_adv = require("../../utils/adv.js");
const utils_showTabBar = require("../../utils/showTabBar.js");
const utils_popAdv = require("../../utils/popAdv.js");
if (!Array) {
  const _component_coral_adv = common_vendor.resolveComponent("coral-adv");
  const _easycom_ax_topNav2 = common_vendor.resolveComponent("ax-topNav");
  const _component_t_image = common_vendor.resolveComponent("t-image");
  const _component_t_divider = common_vendor.resolveComponent("t-divider");
  (_component_coral_adv + _easycom_ax_topNav2 + _component_t_image + _component_t_divider)();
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
  __name: "SearchList",
  setup(__props) {
    const appId = common_vendor.inject("appId");
    const adAppid = getApp().globalData.adAppid;
    function f_loadAd() {
      getApp().globalData.agreeShow = false;
      getApp().globalData.showAd();
    }
    const list = common_vendor.ref([]);
    const newsObject = common_vendor.ref({
      appId: appId.value,
      page: 1,
      cityId: null,
      cid: null,
      title: null
    });
    const refresh = common_vendor.ref(true);
    function f_touchBottom() {
      if (refresh.value) {
        newsObject.value.page += 1;
        f_getNewList(newsObject.value);
      }
    }
    function f_getNewList(o) {
      utils_api.homeNewList(o).then((data) => {
        common_vendor.index.__f__("log", "at pages_details/SearchList/SearchList.vue:97", "homeNewList", data);
        if (data.articleList.length > 0) {
          data.articleList.forEach((item) => {
            item.picPath = item.picPath.split(",")[0];
          });
        }
        if (data.articleList.length < 1) {
          refresh.value = false;
        }
        list.value = list.value.concat(data.articleList);
      });
    }
    const title = common_vendor.ref("");
    const id = common_vendor.ref(null);
    const search = common_vendor.ref(null);
    const isFromShare = common_vendor.ref(false);
    const backPage = common_vendor.ref(null);
    const typeId = common_vendor.ref(null);
    const topH = common_vendor.ref(null);
    const bottomH = common_vendor.ref(null);
    common_vendor.onLoad((res) => {
      if (!getApp().globalData.had) {
        utils_showTabBar.f_showTabBar();
      }
      topH.value = getApp().globalData.top;
      bottomH.value = getApp().globalData.bottom;
      if (getApp().globalData.firstPage) {
        advC.value.firstNow = true;
        getApp().globalData.firstPage = false;
      }
      common_vendor.index.__f__("log", "at pages_details/SearchList/SearchList.vue:130", res, "searchList");
      isFromShare.value = !!res.share;
      backPage.value = res.backPage;
      title.value = res.name;
      id.value = res.id;
      typeId.value = res.typeId;
      if (typeId.value == "1") {
        newsObject.value.cityId = id.value - 0;
        newsObject.value.cid = null;
      } else if (typeId.value == "2") {
        newsObject.value.cid = id.value - 0;
        newsObject.value.cityId = null;
      } else {
        newsObject.value.cid = null;
        newsObject.value.cityId = null;
      }
      search.value = res.search;
      if (res.search == "undefined") {
        newsObject.value.title = null;
      } else {
        newsObject.value.title = res.search;
      }
      f_getNewList(newsObject.value);
    });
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
          if (element.title == "config_adv") {
            type = element.advertTypeId;
            adv.value.status = element.status;
            adv.value.every = element.acticleCnt;
            adv.value.type = element.advertTypeId;
          }
        });
        res.advertTypes.forEach((element) => {
          if (type == element.type) {
            adv.value.advId = element.content;
            adv.value.typeAd = element.typeAd;
          }
          if (element.type == 2) {
            advC.value.status = element.status;
            advC.value.advId = element.content;
            advC.value.intervalNum = element.intervalNum;
            advC.value.typeAd = element.typeAd;
          }
        });
        if (advC.value.status && advC.value.typeAd == 0) {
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
    function f_go(item) {
      common_vendor.index.navigateTo({
        url: "/pages_details/article_details/article_details?id=" + item.id
      });
    }
    common_vendor.onShareAppMessage(() => {
      return {
        title: getApp().globalData.share.shareTitle || "",
        path: "/pages/index/index?path=/pages_details/SearchList/SearchList&type=noTabBar&share=true&backPage=/pages/category/category&id=" + id.value + "&typeId=" + typeId.value + "&search=" + search.value,
        imageUrl: getApp().globalData.share.shareImg ? "https://xcx.wujingchuanmei.com/api" + getApp().globalData.share.shareImg : null
      };
    });
    const isShow = common_vendor.ref(false);
    const adTimer = common_vendor.ref(true);
    const isHidden = common_vendor.ref(true);
    function loadCb(e) {
      common_vendor.index.__f__("log", "at pages_details/SearchList/SearchList.vue:288", e, getApp().globalData.firstEnter);
      let d = {
        type: 12,
        code: 10
      };
      utils_api.sendDebug(d).then((data) => {
      });
    }
    function errorCb(error) {
      common_vendor.index.__f__("log", "at pages_details/SearchList/SearchList.vue:296", error, 78);
      let d = {
        type: 12,
        code: error.detail.errCode
      };
      utils_api.sendDebug(d).then((data) => {
      });
    }
    function quitCb() {
      common_vendor.index.__f__("log", "at pages_details/SearchList/SearchList.vue:305", "quit");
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
          name: title.value,
          back: true,
          isShare: isFromShare.value,
          backPage: backPage.value
        }),
        h: common_vendor.f(list.value, (item, index, i0) => {
          return common_vendor.e({
            a: common_vendor.t(item.title),
            b: common_vendor.t(item.createTime),
            c: "792fb357-2-" + i0,
            d: common_vendor.p({
              src: "https://xcx.wujingchuanmei.com/api" + item.picPath,
              mode: "aspectFill",
              width: "72",
              height: "72",
              shape: "round",
              ariaLabel: "img"
            }),
            e: common_vendor.o(($event) => f_go(item), index),
            f: adv.value.typeAd == 0 && adv.value.status == 1 && adv.value.advId && adv.value.every != 0 && index != 0 && (index + 1) % adv.value.every == 0 && adv.value.type == 1
          }, adv.value.typeAd == 0 && adv.value.status == 1 && adv.value.advId && adv.value.every != 0 && index != 0 && (index + 1) % adv.value.every == 0 && adv.value.type == 1 ? {
            g: adv.value.advId,
            h: common_vendor.o(f_loadAd, index)
          } : {}, {
            i: adv.value.typeAd == 0 && adv.value.status == 1 && adv.value.advId && adv.value.every != 0 && index != 0 && (index + 1) % adv.value.every == 0 && adv.value.type == 3
          }, adv.value.typeAd == 0 && adv.value.status == 1 && adv.value.advId && adv.value.every != 0 && index != 0 && (index + 1) % adv.value.every == 0 && adv.value.type == 3 ? {
            j: common_vendor.o(f_loadAd, index),
            k: adv.value.advId
          } : {}, {
            l: adv.value.typeAd == 1 && adv.value.status == 1 && adv.value.every != 0 && index != 0 && (index + 1) % adv.value.every == 0
          }, adv.value.typeAd == 1 && adv.value.status == 1 && adv.value.every != 0 && index != 0 && (index + 1) % adv.value.every == 0 ? {
            m: common_vendor.unref(adAppid),
            n: adv.value.type == 1 ? 1 : 10,
            o: "792fb357-3-" + i0
          } : {}, {
            p: index
          });
        }),
        i: common_vendor.p({
          dashed: true,
          content: "已无更多数据"
        }),
        j: common_vendor.o(f_touchBottom),
        k: topH.value
      });
    };
  }
});
_sfc_main.__runtimeHooks = 6;
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages_details/SearchList/SearchList.js.map
