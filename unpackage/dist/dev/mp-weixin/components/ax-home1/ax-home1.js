"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const utils_api = require("../../utils/api.js");
const utils_showTabBar = require("../../utils/showTabBar.js");
if (!Array) {
  const _component_t_search = common_vendor.resolveComponent("t-search");
  const _component_coral_adv = common_vendor.resolveComponent("coral-adv");
  const _component_t_image = common_vendor.resolveComponent("t-image");
  const _component_t_divider = common_vendor.resolveComponent("t-divider");
  const _component_t_tab_panel = common_vendor.resolveComponent("t-tab-panel");
  const _component_t_tabs = common_vendor.resolveComponent("t-tabs");
  (_component_t_search + _component_coral_adv + _component_t_image + _component_t_divider + _component_t_tab_panel + _component_t_tabs)();
}
const __default__ = {
  data() {
    return {};
  }
};
const _sfc_main = /* @__PURE__ */ Object.assign(__default__, {
  __name: "ax-home1",
  props: ["isShow"],
  setup(__props, { expose: __expose }) {
    const appId = common_vendor.ref(null);
    appId.value = common_vendor.wx$1.getAccountInfoSync().miniProgram.appId;
    const navList = common_vendor.ref([]);
    common_vendor.ref(0);
    const switchTab = common_vendor.ref(null);
    const scrollTop = common_vendor.ref(0);
    const oldScrollTop = common_vendor.ref(0);
    const adAppid = getApp().globalData.adAppid;
    function f_scroll(e) {
      oldScrollTop.value = e.detail.scrollTop;
    }
    function changeTab(e) {
      if (!advT.value.status && !advB.value.status) {
        getApp().globalData.agreeShow = true;
      }
      navList.value.forEach((element) => {
        element.list = [];
        if (element.id == e.detail.value) {
          if (element.adv) {
            getApp().globalData.agreeShow = false;
          }
          switchTab.value = element;
          element.page = 1;
          if (element.page == 1)
            getList(element);
          else
            getList1(element);
          scrollTop.value = oldScrollTop.value;
          common_vendor.nextTick$1(() => {
            scrollTop.value = 0;
          });
        }
      });
    }
    function adErrorTop(item, err, type) {
      item.topShow = false;
      let d = {
        type,
        code: err.detail.errCode
      };
      utils_api.sendDebug(d).then((data) => {
      });
    }
    function adLoadTop(item, type) {
      item.topShow = true;
      let d = {
        type,
        code: 0
      };
      utils_api.sendDebug(d).then((data) => {
      });
    }
    function adCloseTop() {
    }
    const advT = common_vendor.ref({
      status: null,
      every: null,
      advId: null,
      type: null
    });
    const advB = common_vendor.ref({
      status: null,
      every: null,
      advId: null,
      type: null
    });
    const advType = common_vendor.ref({});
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
            advT.value.every = element == null ? void 0 : element.acticleCnt;
            advT.value.type = element.advertTypeId;
          }
          if (element.title == "bottom_index") {
            typeB = element.advertTypeId;
            advB.value.status = element.status;
            advB.value.every = element == null ? void 0 : element.acticleCnt;
            advB.value.type = element.advertTypeId;
          }
        });
        res.advertTypes.forEach((element) => {
          var _a, _b, _c, _d;
          if (type == element.type) {
            advType.value["artical"].advId = (_a = element.content) == null ? void 0 : _a.trim();
            advType.value["artical"].typeAd = element.typeAd;
          }
          if (type1 == element.type) {
            advType.value["video"].advId = (_b = element.content) == null ? void 0 : _b.trim();
            advType.value["video"].typeAd = element.typeAd;
          }
          if (typeT == element.type) {
            advT.value.advId = (_c = element.content) == null ? void 0 : _c.trim();
            advT.value.typeAd = element.typeAd;
          }
          if (typeB == element.type) {
            advB.value.advId = (_d = element.content) == null ? void 0 : _d.trim();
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
                  var _a, _b;
                  let a = {};
                  a.id = item.id;
                  a.title = item.baseTitle;
                  a.name = item.videoTypeName;
                  a.type = item.baseColumnType;
                  a.list = [];
                  a.styleNum = item.styleNum;
                  a.page = 1;
                  a.alive = false;
                  a.isRefresh = true;
                  a.cateNum = 0;
                  a.catesId = (_a = item.baseVideosType) == null ? void 0 : _a.split(",").map((item2) => Number(
                    item2
                  ));
                  a.cateId = (_b = a.catesId) == null ? void 0 : _b[a.cateNum];
                  a.topShow = true;
                  a.topIf = true;
                  a.anum = 0;
                  a.buttom = false;
                  a.search = false;
                  if (a.type == 3 && advType.value["artical"]) {
                    a.adv = advType.value["artical"];
                  }
                  if (a.type == 2 && advType.value["video"]) {
                    a.adv = advType.value["video"];
                  }
                  navList.value.push(a);
                });
                getList(navList.value[0]);
                switchTab.value = navList.value[0];
              }
            }
          });
        }
      });
    }
    function getList(element) {
      var _a, _b;
      if (page.value) {
        element.page = page.value;
      }
      switch (element.type) {
        case "2":
          {
            element.path = "/pages/video/video";
            utils_api.videoList({
              appId: appId.value,
              title: search.value,
              page: element.page,
              // type: search.value ? null : element.cateId,
              type: search.value ? null : element.catesId[0],
              //todo
              pageSize: ((_a = element.adv) == null ? void 0 : _a.acticleCnt) * 3
            }).then((data) => {
              if (search.value && data.videoList.length > 0) {
                common_vendor.index.navigateTo({
                  url: "/pages_details/homeSearch/homeSearch?search=" + search.value
                });
                search.value = "";
                page.value = null;
                element.page = 2;
                switchTab.value.page = 1;
                element.list = [];
                return;
              }
              if (data.videoList.length > 0) {
                element.page++;
                element.alive = true;
                data.videoList.forEach((item) => {
                  item.icon = item.icon.split(",")[0];
                  item.adShow = true;
                });
                element.isRefresh = true;
              } else {
                element.isRefresh = false;
              }
              if (element.buttom) {
                element.list = element.list.concat(data.videoList);
                element.buttom = false;
              } else {
                element.list = data.videoList;
              }
            });
          }
          break;
        case "3":
          {
            element.path = "/pages/article/article";
            utils_api.homeNewList({
              // appId: appId.value,
              page: element.page,
              cid: element.cateId,
              pageSize: ((_b = element.adv) == null ? void 0 : _b.acticleCnt) * 3
            }).then((data) => {
              if (data.articleList.length > 0) {
                element.page++;
                element.alive = true;
                data.articleList.forEach((item) => {
                  if (item.picPath) {
                    item.picPath = item.picPath.split(",")[0];
                    item.adShow = true;
                  }
                });
              } else {
                element.isRefresh = false;
              }
              element.list = element.list.concat(data.articleList);
              element.buttom = false;
            });
          }
          break;
      }
    }
    function getList1(element) {
      var _a, _b;
      if (page.value) {
        element.page = page.value;
      }
      switch (element.type) {
        case "2":
          {
            element.path = "/pages/video/video";
            utils_api.videoList({
              appId: appId.value,
              title: search.value,
              page: element.page,
              type: search.value ? null : element.catesId[element.cateNum],
              pageSize: ((_a = element.adv) == null ? void 0 : _a.acticleCnt) * 3
            }).then((data) => {
              if (search.value && data.videoList.length > 0) {
                common_vendor.index.__f__("log", "at components/ax-home1/ax-home1.vue:430", "接口1");
                common_vendor.index.navigateTo({
                  url: "/pages_details/homeSearch/homeSearch?search=" + search.value
                });
                search.value = "";
                page.value = null;
                element.page = 2;
                switchTab.value.page = 1;
                element.list = [];
                return;
              }
              if (data.videoList.length > 0) {
                element.page++;
                element.alive = true;
                data.videoList.forEach((item) => {
                  item.icon = item.icon.split(",")[0];
                  item.adShow = true;
                });
                element.isRefresh = true;
              } else {
                element.isRefresh = false;
              }
              common_vendor.index.__f__("log", "at components/ax-home1/ax-home1.vue:457", element.page, element.buttom, element.cateNum, element.catesId.length, "底部到了1");
              if (data.videoList.length == 0 && element.cateNum + 1 < element.catesId.length) {
                common_vendor.index.__f__("log", "at components/ax-home1/ax-home1.vue:459", 112);
                element.cateNum++;
                element.isRefresh = true;
                element.page = 1;
                getList1(element);
              } else {
                common_vendor.index.__f__("log", "at components/ax-home1/ax-home1.vue:465", data.videoList);
                element.list = element.list.concat(data.videoList);
                element.buttom = false;
              }
            });
          }
          break;
        case "3":
          {
            element.path = "/pages/article/article";
            utils_api.homeNewList({
              // appId: appId.value,
              page: element.page,
              cid: element.cateId,
              pageSize: ((_b = element.adv) == null ? void 0 : _b.acticleCnt) * 3
            }).then((data) => {
              if (data.articleList.length > 0) {
                element.page++;
                element.alive = true;
                data.articleList.forEach((item) => {
                  if (item.picPath) {
                    item.picPath = item.picPath.split(",")[0];
                    item.adShow = true;
                  }
                });
              } else {
                element.isRefresh = false;
              }
              element.list = element.list.concat(data.articleList);
              element.buttom = false;
            });
          }
          break;
      }
    }
    function scrollBottom(item) {
      common_vendor.index.__f__("log", "at components/ax-home1/ax-home1.vue:507", item, "触底");
      if (item.isRefresh && !item.buttom) {
        item.buttom = true;
        if (item.page == 1)
          item.page = 2;
        getList1(item);
      }
    }
    const videoType = common_vendor.ref(null);
    function f_goDetails(item, item1) {
      common_vendor.index.__f__("log", "at components/ax-home1/ax-home1.vue:517", switchTab.value, item, item1, "跳");
      if (!item) {
        return;
      }
      let a;
      getApp().globalData.backPath.forEach((ele) => {
        if (ele.configKey == "video_detail") {
          a = ele.configValue;
        }
      });
      if (!a) {
        a = "/pages/homeIndex/homeIndex";
      }
      common_vendor.index.__f__("log", "at components/ax-home1/ax-home1.vue:532", item.type, videoType.value, "跳转页面");
      if (item.type == 2) {
        common_vendor.index.__f__("log", "at components/ax-home1/ax-home1.vue:534", videoType.value, "videoType");
        if (videoType.value == 1) {
          common_vendor.index.navigateTo({
            url: "/pages_details/videoDetails/videoDetails?id=" + item1.id + "&can=true&from=home&cateId=" + item.cateId + "&backPage=" + a
          });
        } else if (videoType.value == 2) {
          common_vendor.index.navigateTo({
            url: "/pages_details/video_details/video_details?id=" + item1.id + "&can=true&from=home&cateId=" + item.cateId + "&backPage=" + a + "&catesId=" + item.catesId
          });
        }
      } else if (item.type == 3) {
        common_vendor.index.navigateTo({
          url: "/pages_details/article_details/article_details?id=" + item1.id + "&can=true&from=home&cateId=" + item.cateId + "&backPage=" + a
        });
      }
    }
    function tf() {
      if (navList.value.length < 1) {
        f_getTabBar({
          appId: appId.value
        });
      }
    }
    common_vendor.onLoad((res) => {
      common_vendor.index.__f__("log", "at components/ax-home1/ax-home1.vue:571", res);
      if (!getApp().globalData.had) {
        utils_showTabBar.f_showTabBar();
      }
    });
    common_vendor.ref(true);
    const listAdv = common_vendor.ref([]);
    const cc = common_vendor.ref(0);
    function f_adLoad(list, index1, e, type) {
      cc.value++;
      common_vendor.index.__f__("log", "at components/ax-home1/ax-home1.vue:583", "加载成功了ad", list[index1]);
      setTimeout(() => {
        list[index1].adShow = true;
      }, 0);
      let d = {
        type,
        code: 0
      };
      utils_api.sendDebug(d).then((data) => {
      });
    }
    function f_adError(list, index1, e, type) {
      list[index1].adShow = false;
      common_vendor.index.__f__("log", "at components/ax-home1/ax-home1.vue:596", "加载失败了ad", list[index1], e);
      let d = {
        type,
        code: e.detail.errCode
      };
      utils_api.sendDebug(d).then((data) => {
        common_vendor.index.__f__("log", "at components/ax-home1/ax-home1.vue:602", "home1 598");
      });
    }
    common_vendor.onShow(() => {
      var _a, _b;
      getApp().globalData.agreeShow = true;
      common_vendor.watch(advT.value, () => {
        if (advT.value.status == 1) {
          getApp().globalData.agreeShow = false;
        }
      });
      common_vendor.watch(advB.value, () => {
        if (advB.value.status == 1) {
          getApp().globalData.agreeShow = false;
        }
      });
      if (advT.value.status == 1) {
        getApp().globalData.agreeShow = false;
      }
      if (advB.value.status == 1) {
        getApp().globalData.agreeShow = false;
      }
      if (((_b = (_a = navList.value[0]) == null ? void 0 : _a.adv) == null ? void 0 : _b.status) == 1) {
        getApp().globalData.agreeShow = false;
      }
      let wa = common_vendor.watch(navList.value, () => {
        var _a2;
        if (((_a2 = navList.value[0].adv) == null ? void 0 : _a2.status) == 1) {
          getApp().globalData.agreeShow = false;
        }
        wa();
      });
      loadVideo();
      navList.value.forEach((ele) => {
      });
      listAdv.value = listAdv.value.map((item) => {
        return true;
      });
      setTimeout(() => {
        navList.value.forEach((ele) => {
          ele.topShow = true;
        });
      }, 500);
      if (switchTab.value)
        ;
      if (switchTab.value) {
        common_vendor.index.__f__("log", "at components/ax-home1/ax-home1.vue:660", switchTab.value, "总");
        if (switchTab.value.page == 1)
          getList(switchTab.value);
      }
    });
    __expose({
      tf
    });
    const page = common_vendor.ref(null);
    const search = common_vendor.ref("");
    function f_search(e) {
      search.value = e.detail.value;
      switchTab.value.search = true;
      navList.value.forEach((ele) => {
        ele.alive = false;
      });
      if (e.detail.value) {
        page.value = 1;
      } else {
        page.value = null;
      }
      if (search.value) {
        getList(switchTab.value);
      }
    }
    function f_clear() {
      common_vendor.index.__f__("log", "at components/ax-home1/ax-home1.vue:692", "清空");
      search.value = "";
      page.value = null;
      navList.value.forEach((ele) => {
        if (ele.search) {
          ele.isRefresh = true;
          ele.page = 1;
          ele.search = false;
        }
      });
      getList(switchTab.value);
    }
    const videoH = common_vendor.ref(null);
    function loadVideo(e) {
      let w;
      common_vendor.index.getSystemInfo({
        success(sys) {
          w = sys.screenWidth;
          videoH.value = 0.728 * (w - 20) + "px";
        }
      });
    }
    common_vendor.ref(null);
    common_vendor.onHide(() => {
    });
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: switchTab.value && switchTab.value.type == 2
      }, switchTab.value && switchTab.value.type == 2 ? {
        b: common_vendor.o(($event) => f_search($event)),
        c: common_vendor.o(f_clear),
        d: common_vendor.p({
          value: search.value,
          placeholder: "请输入搜索内容/关键字",
          shape: "round"
        })
      } : {}, {
        e: navList.value.length
      }, navList.value.length ? {
        f: common_vendor.f(navList.value, (item, index, i0) => {
          return common_vendor.e({
            a: item.topShow
          }, item.topShow ? common_vendor.e({
            b: advT.value.typeAd == 0 && advT.value.status == 1 && advT.value.advId && advT.value.type == 3
          }, advT.value.typeAd == 0 && advT.value.status == 1 && advT.value.advId && advT.value.type == 3 ? {
            c: common_vendor.o(($event) => adErrorTop(item, $event, advT.value.type), index),
            d: common_vendor.o(($event) => adLoadTop(item, advT.value.type), index),
            e: common_vendor.o(adCloseTop, index),
            f: advT.value.advId
          } : {}, {
            g: advT.value.typeAd == 0 && advT.value.status == 1 && advT.value.advId && advT.value.type == 1
          }, advT.value.typeAd == 0 && advT.value.status == 1 && advT.value.advId && advT.value.type == 1 ? {
            h: advT.value.advId,
            i: common_vendor.o(($event) => adErrorTop(item, $event, advT.value.type), index),
            j: common_vendor.o(($event) => adLoadTop(item, advT.value.type), index),
            k: common_vendor.o(adCloseTop, index)
          } : {}, {
            l: advT.value.typeAd == 1
          }, advT.value.typeAd == 1 ? {
            m: common_vendor.unref(adAppid),
            n: advT.value.type == 1 ? 1 : 10,
            o: "7d1ad6b6-3-" + i0 + "," + ("7d1ad6b6-2-" + i0)
          } : {}) : {}, {
            p: common_vendor.f(item.list, (item1, index1, i1) => {
              var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q, _r, _s, _t;
              return common_vendor.e({
                a: "7d1ad6b6-4-" + i0 + "-" + i1 + "," + ("7d1ad6b6-2-" + i0),
                b: common_vendor.p({
                  src: "https://xcx.wujingchuanmei.com/api" + (item1.picPath ? item1.picPath : item1.icon),
                  mode: "aspectFill",
                  width: "72",
                  height: "72",
                  shape: "round",
                  ariaLabel: "img"
                })
              }, item.type == 2 ? {} : {}, {
                c: common_vendor.t(item1.title)
              }, item.type == 2 ? {
                d: common_assets._imports_0$2,
                e: common_vendor.t(item1.playNum + item1.readNum > 1e4 ? parseInt((item1.playNum + item1.readNum) / 1e4) + "W+" : item1.playNum + item1.readNum)
              } : {}, {
                f: item.adv && ((_a = item.adv) == null ? void 0 : _a.typeAd) == 0 && item.adv.status == 1 && item.adv.advId && ((_b = item.adv) == null ? void 0 : _b.acticleCnt) != 0 && index1 != 0 && (index1 + 1) % ((_c = item.adv) == null ? void 0 : _c.acticleCnt) == 0 && item.adv.advertTypeId == 1
              }, item.adv && ((_d = item.adv) == null ? void 0 : _d.typeAd) == 0 && item.adv.status == 1 && item.adv.advId && ((_e = item.adv) == null ? void 0 : _e.acticleCnt) != 0 && index1 != 0 && (index1 + 1) % ((_f = item.adv) == null ? void 0 : _f.acticleCnt) == 0 && item.adv.advertTypeId == 1 ? {
                g: item.adv.advId,
                h: common_vendor.o(($event) => f_adLoad(item.list, index1, $event, 1), index1),
                i: common_vendor.o(($event) => f_adError(item.list, index1, $event, 1), index1)
              } : {}, {
                j: item.adv && ((_g = item.adv) == null ? void 0 : _g.typeAd) == 0 && item.adv.status == 1 && item.adv.advId && ((_h = item.adv) == null ? void 0 : _h.acticleCnt) != 0 && index1 != 0 && (index1 + 1) % ((_i = item.adv) == null ? void 0 : _i.acticleCnt) == 0 && item.adv.advertTypeId == 3
              }, item.adv && ((_j = item.adv) == null ? void 0 : _j.typeAd) == 0 && item.adv.status == 1 && item.adv.advId && ((_k = item.adv) == null ? void 0 : _k.acticleCnt) != 0 && index1 != 0 && (index1 + 1) % ((_l = item.adv) == null ? void 0 : _l.acticleCnt) == 0 && item.adv.advertTypeId == 3 ? {
                k: item.adv.advId,
                l: common_vendor.o(($event) => f_adLoad(item.list, index1, $event, 3), index1),
                m: common_vendor.o(($event) => f_adError(item.list, index1, $event, 3), index1)
              } : {}, {
                n: ((_m = item.adv) == null ? void 0 : _m.typeAd) == 1 && ((_n = item.adv) == null ? void 0 : _n.status) == 1 && ((_o = item.adv) == null ? void 0 : _o.acticleCnt) != 0 && index1 != 0 && (index1 + 1) % ((_p = item.adv) == null ? void 0 : _p.acticleCnt) == 0
              }, ((_q = item.adv) == null ? void 0 : _q.typeAd) == 1 && ((_r = item.adv) == null ? void 0 : _r.status) == 1 && ((_s = item.adv) == null ? void 0 : _s.acticleCnt) != 0 && index1 != 0 && (index1 + 1) % ((_t = item.adv) == null ? void 0 : _t.acticleCnt) == 0 ? {
                o: common_vendor.unref(adAppid),
                p: item.adv.advertTypeId == "1" ? 1 : 10,
                q: "7d1ad6b6-5-" + i0 + "-" + i1 + "," + ("7d1ad6b6-2-" + i0)
              } : {}, {
                r: item1.adShow,
                s: index1,
                t: common_vendor.o(($event) => f_goDetails(item, item1), index1)
              });
            }),
            q: item.type == 2,
            r: item.type == 2,
            s: "7d1ad6b6-6-" + i0 + "," + ("7d1ad6b6-2-" + i0)
          }, advB.value.status == 0 && advB.value.status == 1 && advB.value.advId && advB.value.type == 3 ? {
            t: common_vendor.o(($event) => adLoadTop(item, advT.value.type), index),
            v: advB.value.advId
          } : {}, advB.value.status == 0 && advB.value.status == 1 && advB.value.advId && advB.value.type == 1 ? {
            w: advB.value.advId,
            x: common_vendor.o(($event) => adLoadTop(item, advT.value.type), index)
          } : {}, advB.value.typeAd == 1 && advB.value.status == 1 ? {
            y: common_vendor.unref(adAppid),
            z: advB.value.type == 1 ? 1 : 10,
            A: "7d1ad6b6-7-" + i0 + "," + ("7d1ad6b6-2-" + i0)
          } : {}, {
            B: common_vendor.o(f_scroll, index),
            C: common_vendor.o(($event) => scrollBottom(item), index),
            D: index,
            E: "7d1ad6b6-2-" + i0 + ",7d1ad6b6-1",
            F: common_vendor.p({
              label: item.title,
              value: item.id
            })
          });
        }),
        g: common_vendor.p({
          dashed: true,
          content: "已无更多数据"
        }),
        h: advB.value.status == 0 && advB.value.status == 1 && advB.value.advId && advB.value.type == 3,
        i: advB.value.status == 0 && advB.value.status == 1 && advB.value.advId && advB.value.type == 1,
        j: advB.value.typeAd == 1 && advB.value.status == 1,
        k: scrollTop.value,
        l: common_vendor.o(changeTab),
        m: common_vendor.p({
          defaultValue: navList.value[0].id,
          spaceEvenly: false,
          swipeable: true
        })
      } : {});
    };
  }
});
wx.createComponent(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/components/ax-home1/ax-home1.js.map
