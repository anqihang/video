"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const utils_api = require("../../utils/api.js");
const utils_adv = require("../../utils/adv.js");
const utils_popAdv = require("../../utils/popAdv.js");
if (!Array) {
  const _component_coral_adv = common_vendor.resolveComponent("coral-adv");
  const _easycom_ax_topNav2 = common_vendor.resolveComponent("ax-topNav");
  const _component_t_search = common_vendor.resolveComponent("t-search");
  const _component_t_image = common_vendor.resolveComponent("t-image");
  const _component_t_divider = common_vendor.resolveComponent("t-divider");
  (_component_coral_adv + _easycom_ax_topNav2 + _component_t_search + _component_t_image + _component_t_divider)();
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
  __name: "homeSearch",
  props: ["isShow"],
  setup(__props) {
    const appId = common_vendor.inject("appId");
    common_vendor.ref([]);
    common_vendor.ref(0);
    const adAppid = getApp().globalData.adAppid;
    common_vendor.ref(null);
    function adErrorTop(err, type) {
      common_vendor.index.__f__("log", "at pages_details/homeSearch/homeSearch.vue:123", err, "顶部");
      topShow.value = false;
      let d = {
        type,
        appId: appId.value,
        code: err.detail.errCode
      };
      utils_api.sendDebug(d).then((data) => {
      });
    }
    function adLoadTop(type) {
      getApp().globalData.agreeShow = false;
      common_vendor.index.__f__("log", "at pages_details/homeSearch/homeSearch.vue:135", "顶部加载成功");
      let d = {
        type,
        appId: appId.value,
        code: 0
      };
      utils_api.sendDebug(d).then((data) => {
      });
    }
    function adError(err, type) {
      let d = {
        type,
        appId: appId.value,
        code: err.detail.errCode
      };
      utils_api.sendDebug(d).then((data) => {
      });
    }
    function adLoad(type) {
      getApp().globalData.agreeShow = false;
      let d = {
        type,
        appId: appId.value,
        code: 0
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
    const advType = common_vendor.ref({});
    const aItem = common_vendor.ref({});
    async function f_getTabBar(o) {
      await utils_api.Adv({
        appId: appId.value
      }).then((res) => {
        let type = null;
        let type1 = null;
        let typeT = null;
        let typeB = null;
        res.advertPlaceConfigs.forEach((element) => {
          if (element.title == "config_adv") {
            type = element.advertTypeId;
            advType.value["artical"] = element;
          }
          if (element.title == "config_vid") {
            type1 = element.advertTypeId;
            advType.value["video"] = element;
          }
          if (element.title == "top_index") {
            typeT = element.advertTypeId;
            advT.value.status = element.status;
            advT.value.every = element.acticleCnt;
            advT.value.type = element.advertTypeId;
          }
          if (element.title == "bottom_index") {
            typeB = element.advertTypeId;
            advB.value.status = element.status;
            advB.value.every = element.acticleCnt;
            advB.value.type = element.advertTypeId;
          }
        });
        res.advertTypes.forEach((element) => {
          if (type == element.type) {
            advType.value["artical"].advId = element.content.trim();
            advType.value["artical"].typeAd = element.typeAd;
          }
          if (type1 == element.type) {
            advType.value["video"].advId = element.content.trim();
            advType.value["video"].typeAd = element.typeAd;
          }
          if (typeT == element.type) {
            advT.value.advId = element.content.trim();
            advT.value.typeAd = element.typeAd;
          }
          if (typeB == element.type) {
            advB.value.advId = element.content.trim();
            advB.value.typeAd = element.typeAd;
          }
        });
      });
      await utils_api.getTabBarList(o).then((data) => {
        if (data.xcxPageList) {
          data.xcxPageList.forEach((element) => {
            if (element.pageType == "2") {
              videoType.value = element.xcxPage.adConfig;
            }
            if (element.id == getApp().globalData.tabBarId) {
              if (element.pageConfigs) {
                element.pageConfigs.forEach((item) => {
                  let a = {};
                  a.id = item.id;
                  a.type = item.baseColumnType;
                  a.styleNum = item.styleNum;
                  if (a.type == 3 && advType.value["artical"]) {
                    a.adv = advType.value["artical"];
                  }
                  if (a.type == 2 && advType.value["video"]) {
                    a.adv = advType.value["video"];
                  }
                  aItem.value = a;
                });
              }
            }
          });
        }
      });
    }
    const isRefresh = common_vendor.ref(true);
    const buttom = common_vendor.ref(false);
    const list = common_vendor.ref([]);
    function getList() {
      utils_api.videoList({
        appId: appId.value,
        title: search.value,
        page: page.value
      }).then((data) => {
        if (data.videoList.length > 0) {
          data.videoList.forEach((item) => {
            item.icon = item.icon.split(",")[0];
          });
          page.value++;
        } else {
          isRefresh = false;
        }
        if (buttom.value) {
          list.value = list.value.concat(data.videoList);
          buttom.value = false;
        } else {
          list.value = data.videoList;
        }
      });
      advShow.value = true;
    }
    function scrollBottom() {
      if (isRefresh.value) {
        getList();
        buttom.value = true;
      }
    }
    const videoType = common_vendor.ref(null);
    function f_goDetails(item1) {
      common_vendor.index.__f__("log", "at pages_details/homeSearch/homeSearch.vue:298", videoType.value, "videoType", item1);
      let a;
      getApp().globalData.backPath.forEach((ele) => {
        if (ele.configKey == "video_detail") {
          a = ele.configValue;
        }
      });
      if (!a) {
        a = "/pages/homeIndex/homeIndex";
      }
      if (videoType.value == 1) {
        common_vendor.index.navigateTo({
          url: "/pages_details/videoDetails/videoDetails?id=" + item1.id + "&can=true&from=home&cateId=" + item1.videoType + "&backPage=" + a + "&catesId=" + item1.videoType
          // '/pages_details/videoDetails/videoDetails' + '?id=' + item1.id + '&can=true' +
          // 	'&from=home' + '&cateId=' + item.cateId + '&backPage=' + a,
        });
      } else if (videoType.value == 2) {
        common_vendor.index.navigateTo({
          url: "/pages_details/video_details/video_details?id=" + item1.id + "&can=true&from=home&cateId=" + item1.videoType + "&backPage=" + a + "&catesId=" + item1.videoType
        });
      }
    }
    function tf() {
      f_getTabBar({
        appId: appId.value
      });
    }
    common_vendor.ref(true);
    const advShow = common_vendor.ref(false);
    const topShow = common_vendor.ref(false);
    common_vendor.onShow(() => {
      isHidden.value = false;
      setTimeout(() => {
        isHidden.value = true;
        adTimer.value = true;
        utils_popAdv.ad(advC, isShow, adTimer);
      }, 500);
      isShow.value = false;
      getApp().globalData.agreeShow = true;
      topShow.value = false;
      advShow.value = false;
      setTimeout(() => {
        topShow.value = true;
        advShow.value = true;
      }, 500);
      tabBarId.value = getApp().globalData.tabBarId;
      tf();
      if (advC.value.intervalNum) {
        utils_adv.showAdv(advC.value);
      }
    });
    const page = common_vendor.ref(1);
    const search = common_vendor.ref("");
    function f_search(e) {
      page.value = 1;
      list.value = [];
      search.value = e.detail.value;
      getList();
    }
    function f_clear() {
      search.value = "";
      page.value = null;
      isRefresh.value = true;
      page.value = 1;
      getList();
    }
    let tabBarId = common_vendor.ref(null);
    const topTitle = common_vendor.ref("");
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
    getApp().globalData.showTabBar;
    const topH = common_vendor.ref(null);
    const bottomH = common_vendor.ref(null);
    common_vendor.ref(null);
    common_vendor.onLoad((res) => {
      search.value = res.search;
      getList();
      topH.value = getApp().globalData.top;
      bottomH.value = "0rpx";
      if (getApp().globalData.firstPage) {
        advC.value.firstNow = true;
        getApp().globalData.firstPage = false;
      }
      f_getAdv({
        appId: appId.value
      });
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
    const isShow = common_vendor.ref(false);
    const adTimer = common_vendor.ref(true);
    const isHidden = common_vendor.ref(true);
    function loadCb(e) {
      common_vendor.index.__f__("log", "at pages_details/homeSearch/homeSearch.vue:459", e, getApp().globalData.firstEnter);
      let d = {
        type: 12,
        code: 10
      };
      utils_api.sendDebug(d).then((data) => {
      });
    }
    function errorCb(error) {
      common_vendor.index.__f__("log", "at pages_details/homeSearch/homeSearch.vue:468", error, 78);
      let d = {
        type: 12,
        code: error.detail.errCode
      };
      utils_api.sendDebug(d).then((data) => {
      });
    }
    function quitCb() {
      common_vendor.index.__f__("log", "at pages_details/homeSearch/homeSearch.vue:477", "quit");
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
        e: common_vendor.o(errorCb),
        f: common_vendor.o(quitCb)
      } : {}, {
        g: common_vendor.p({
          back: true,
          name: topTitle.value,
          backPage: "/pages/homeIndex/homeIndex"
        }),
        h: common_vendor.o(($event) => f_search($event)),
        i: common_vendor.o(f_clear),
        j: common_vendor.p({
          value: search.value,
          placeholder: "请输入搜索内容/关键字",
          shape: "round"
        }),
        k: topShow.value
      }, topShow.value ? common_vendor.e({
        l: advT.value.typeAd == 0 && advT.value.status == 1 && advT.value.advId && advT.value.type == 3
      }, advT.value.typeAd == 0 && advT.value.status == 1 && advT.value.advId && advT.value.type == 3 ? {
        m: common_vendor.o(($event) => adErrorTop($event, 3)),
        n: common_vendor.o(($event) => adLoadTop(3)),
        o: common_vendor.o((...args) => _ctx.adCloseTop && _ctx.adCloseTop(...args)),
        p: advT.value.advId
      } : {}, {
        q: advT.value.typeAd == 0 && advT.value.status == 1 && advT.value.advId && advT.value.type == 1
      }, advT.value.typeAd == 0 && advT.value.status == 1 && advT.value.advId && advT.value.type == 1 ? {
        r: advT.value.advId,
        s: common_vendor.o(($event) => adErrorTop($event, 1)),
        t: common_vendor.o(($event) => adLoadTop(1)),
        v: common_vendor.o((...args) => _ctx.adCloseTop && _ctx.adCloseTop(...args))
      } : {}, {
        w: advT.value.typeAd == 1 && advT.value.status == 1
      }, advT.value.typeAd == 1 && advT.value.status == 1 ? {
        x: common_vendor.unref(adAppid),
        y: advT.value.type == 1 ? 1 : 10
      } : {}) : {}, {
        z: common_vendor.f(list.value, (item1, index1, i0) => {
          var _a, _b, _c, _d, _e, _f;
          return common_vendor.e({
            a: "622c5cb7-4-" + i0,
            b: common_vendor.p({
              src: "https://xcx.wujingchuanmei.com/api" + (item1.picPath ? item1.picPath : item1.icon),
              mode: "aspectFill",
              width: "72",
              height: "72",
              shape: "round",
              ariaLabel: "img"
            }),
            c: common_vendor.t(item1.title),
            d: common_vendor.t(item1.playNum > 1e4 ? (item1.playNum / 1e4).toFixed(1) + "万" : item1.playNum),
            e: ((_a = aItem.value.adv) == null ? void 0 : _a.typeAd) == 0 && aItem.value.adv && aItem.value.adv.status == 1 && aItem.value.adv.advId && aItem.value.adv.acticleCnt != 0 && index1 != 0 && (index1 + 1) % aItem.value.adv.acticleCnt == 0 && aItem.value.adv.advertTypeId == 1
          }, ((_b = aItem.value.adv) == null ? void 0 : _b.typeAd) == 0 && aItem.value.adv && aItem.value.adv.status == 1 && aItem.value.adv.advId && aItem.value.adv.acticleCnt != 0 && index1 != 0 && (index1 + 1) % aItem.value.adv.acticleCnt == 0 && aItem.value.adv.advertTypeId == 1 ? {
            f: aItem.value.adv.advId,
            g: common_vendor.o(($event) => adError($event, 1), index1),
            h: common_vendor.o(($event) => adLoad(1), index1)
          } : {}, {
            i: ((_c = aItem.value.adv) == null ? void 0 : _c.typeAd) == 0 && aItem.value.adv && aItem.value.adv.status == 1 && aItem.value.adv.advId && aItem.value.adv.acticleCnt != 0 && index1 != 0 && (index1 + 1) % aItem.value.adv.acticleCnt == 0 && aItem.value.adv.advertTypeId == 3
          }, ((_d = aItem.value.adv) == null ? void 0 : _d.typeAd) == 0 && aItem.value.adv && aItem.value.adv.status == 1 && aItem.value.adv.advId && aItem.value.adv.acticleCnt != 0 && index1 != 0 && (index1 + 1) % aItem.value.adv.acticleCnt == 0 && aItem.value.adv.advertTypeId == 3 ? {
            j: aItem.value.adv.advId,
            k: common_vendor.o(($event) => adError($event, 3), index1),
            l: common_vendor.o(($event) => adLoad(3), index1)
          } : {}, {
            m: ((_e = aItem.value.adv) == null ? void 0 : _e.typeAd) == 1 && aItem.value.adv.status == 1 && aItem.value.adv.acticleCnt != 0 && index1 != 0 && (index1 + 1) % aItem.value.adv.acticleCnt == 0
          }, ((_f = aItem.value.adv) == null ? void 0 : _f.typeAd) == 1 && aItem.value.adv.status == 1 && aItem.value.adv.acticleCnt != 0 && index1 != 0 && (index1 + 1) % aItem.value.adv.acticleCnt == 0 ? {
            n: common_vendor.unref(adAppid),
            o: aItem.value.adv.advertTypeId == 1 ? 1 : 10,
            p: "622c5cb7-5-" + i0
          } : {}, {
            q: index1,
            r: common_vendor.o(($event) => f_goDetails(item1), index1)
          });
        }),
        A: common_assets._imports_0$2,
        B: common_vendor.p({
          dashed: true,
          content: "已无更多数据"
        }),
        C: advB.value.typeAd == 0 && advB.value.status == 1 && advB.value.advId && advB.value.type == 3
      }, advB.value.typeAd == 0 && advB.value.status == 1 && advB.value.advId && advB.value.type == 3 ? {
        D: common_vendor.o(($event) => adLoadTop(3)),
        E: advB.value.advId
      } : {}, {
        F: advB.value.typeAd == 0 && advB.value.status == 1 && advB.value.advId && advB.value.type == 1
      }, advB.value.typeAd == 0 && advB.value.status == 1 && advB.value.advId && advB.value.type == 1 ? {
        G: advB.value.advId,
        H: common_vendor.o(($event) => adLoadTop(1))
      } : {}, {
        I: advB.value.typeAd == 1 && advB.value.status == 1
      }, advB.value.typeAd == 1 && advB.value.status == 1 ? {
        J: common_vendor.unref(adAppid),
        K: advB.value.type == 1 ? 1 : 10
      } : {}, {
        L: common_vendor.o(($event) => scrollBottom()),
        M: topH.value,
        N: bottomH.value
      });
    };
  }
});
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages_details/homeSearch/homeSearch.js.map
