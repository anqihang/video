"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_api = require("../../utils/api.js");
const utils_showTabBar = require("../../utils/showTabBar.js");
if (!Array) {
  const _component_coral_adv = common_vendor.resolveComponent("coral-adv");
  const _component_t_image = common_vendor.resolveComponent("t-image");
  (_component_coral_adv + _component_t_image)();
}
const __default__ = {
  data() {
    return {};
  }
};
const _sfc_main = /* @__PURE__ */ Object.assign(__default__, {
  __name: "ax-home",
  props: ["isShow"],
  setup(__props, { expose: __expose }) {
    const appId = common_vendor.ref(null);
    appId.value = common_vendor.wx$1.getAccountInfoSync().miniProgram.appId;
    const props = __props;
    const adAppid = getApp().adAppid;
    common_vendor.onLoad(() => {
      if (!getApp().globalData.had) {
        utils_showTabBar.f_showTabBar();
      }
    });
    const list = common_vendor.ref([]);
    function changeList(e) {
      switch (e.type) {
        case "3":
          f_getArticleList(e);
          break;
        case "2":
          f_getVideoList(e);
          break;
      }
    }
    const videoType = common_vendor.ref(null);
    function f_goInfo(item, item1) {
      let a;
      getApp().globalData.backPath.forEach((ele) => {
        if (ele.configKey == "video_detail") {
          a = ele.configValue;
        }
      });
      if (!a) {
        a = "/pages/homeIndex/homeIndex";
      }
      if (item.type == 2) {
        if (videoType.value == 1) {
          common_vendor.index.navigateTo({
            url: "/pages_details/videoDetails/videoDetails?id=" + item1.id + "&can=true&from=home&cateId=" + item.cateId + "&backPage=" + a
          });
        } else if (videoType.value == 2) {
          common_vendor.index.navigateTo({
            url: "/pages_details/video_details/video_details?id=" + item1.id + "&can=true&from=home&cateId=" + item.cateId + "&backPage=" + a
          });
        }
      } else if (item.type == 3) {
        common_vendor.index.navigateTo({
          url: "/pages_details/article_details/article_details?id=" + item1.id + "&can=true&from=home&backPage=" + a
        });
      } else if (item.type == 6) {
        common_vendor.index.navigateToMiniProgram({
          appId: item1.baseAppid,
          path: item1.basePath
        });
      }
    }
    function f_getArticleList(e) {
      const page = e.page + 1;
      e.page++;
      utils_api.homeNewList({
        // appId: appId.value,
        page,
        cid: e.cateId,
        pageSize: e.num
      }).then((data) => {
        if (data.articleList.length > 0) {
          data.articleList.forEach((item) => {
            if (item.picPath) {
              item.picPath = item.picPath.split(
                ","
              )[0];
            }
          });
          e.content = data.articleList;
        }
        if (data.articleList.length < 1) {
          e.page = 0;
          f_getArticleList(e);
        }
      });
    }
    function f_getVideoList(e) {
      const page = e.page + 1;
      e.page++;
      utils_api.videoList({
        // appId: appId.value,
        page,
        type: e.cateId,
        pageSize: e.num
      }).then((data) => {
        if (data.videoList.length > 0) {
          data.videoList.forEach((item) => {
            item.icon = item.icon.split(",")[0];
          });
          e.content = data.videoList;
        }
        if (data.videoList.length < 1) {
          e.page = 0;
          f_getVideoList(e);
        }
      });
    }
    async function f_getTabBar(o) {
      let advObject = {};
      const advType = {};
      await utils_api.Adv({
        appId: appId.value
      }).then((res) => {
        res.advertTypes.forEach((element) => {
          advObject[element.type] = element.content;
          advType[element.type] = element.typeAd;
        });
      });
      await utils_api.getTabBarList(o).then((data) => {
        if (data.xcxPageList) {
          data.xcxPageList.forEach((element) => {
            if (element.pageType == "2") {
              videoType.value = element.xcxPage.adConfig;
            }
            if (element.id == getApp().globalData.tabBarId && props.isShow) {
              if (element.pageConfigs) {
                element.pageConfigs.forEach((item) => {
                  let a = {};
                  a.id = item.id;
                  a.title = item.baseTitle;
                  a.vertical = item.styleCss;
                  a.name = item.videoTypeName;
                  a.type = item.baseColumnType;
                  a.content = [];
                  a.adPosition = item.adSpace;
                  a.advId = advObject[item.adType];
                  a.typeAd = advType[item.adType];
                  a.icon = item.baseIcon;
                  a.page = 1;
                  a.num = item.styleNum;
                  a.adType = item.adType;
                  a.changeButton = item.styleButton;
                  a.secondTitle = item.baseSiteTitle;
                  a.cateId = item.baseVideoType;
                  switch (item.baseColumnType) {
                    case "2":
                      {
                        a.path = "/pages/video/video";
                        utils_api.videoList({
                          // appId: appId.value,
                          page: 1,
                          type: a.cateId,
                          pageSize: item.styleNum
                        }).then((data2) => {
                          if (data2.videoList.length > 0) {
                            data2.videoList.forEach((item2) => {
                              item2.icon = item2.icon.split(",")[0];
                            });
                          }
                          a.content = data2.videoList;
                          listen();
                        });
                      }
                      break;
                    case "3":
                      {
                        a.path = "/pages/article/article";
                        utils_api.homeNewList({
                          // appId: appId.value,
                          page: 1,
                          cid: a.cateId,
                          pageSize: item.styleNum
                        }).then((data2) => {
                          if (data2.articleList.length > 0) {
                            data2.articleList.forEach((item2) => {
                              if (item2.picPath) {
                                item2.picPath = item2.picPath.split(
                                  ","
                                )[0];
                              }
                            });
                          }
                          a.content = data2.articleList;
                          listen();
                        });
                      }
                      break;
                    case "6":
                      {
                        a.content = [item];
                        listen();
                      }
                      break;
                  }
                  list.value.push(a);
                });
              }
              common_vendor.index.__f__("log", "at components/ax-home/ax-home.vue:337", list.value, "home");
            }
          });
        }
      });
    }
    const vif = common_vendor.ref(true);
    function listen() {
      vif.value = true;
      list.value.forEach((element) => {
        vif.value = false;
        let tim = setTimeout(() => {
          vif.value = true;
          clearTimeout(tim);
        }, 200);
      });
    }
    function tf() {
      if (!list.value.length) {
        f_getTabBar({
          appId: appId.value
        });
      }
    }
    common_vendor.onShow(() => {
      getApp().globalData.agreeShow = true;
      common_vendor.watch(list.value, () => {
        common_vendor.index.__f__("log", "at components/ax-home/ax-home.vue:371", list.value, "list");
        for (let s of list.value) {
          if (s.adPosition != 1) {
            getApp().globalData.agreeShow = false;
          }
        }
      });
      common_vendor.index.__f__("log", "at components/ax-home/ax-home.vue:378", "show");
    });
    common_vendor.onHide(() => {
      common_vendor.index.__f__("log", "at components/ax-home/ax-home.vue:381", "hide");
    });
    __expose({
      tf
    });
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
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: vif.value
      }, vif.value ? {
        b: common_vendor.f(list.value, (item, index, i0) => {
          return common_vendor.e({
            a: (item == null ? void 0 : item.typeAd) == 0 && item.adPosition == "2" && item.advId && item.adType == "1"
          }, (item == null ? void 0 : item.typeAd) == 0 && item.adPosition == "2" && item.advId && item.adType == "1" ? {
            b: item.advId,
            c: common_vendor.o(($event) => {
              var _a;
              return adLoadTop(item, (_a = _ctx.advT) == null ? void 0 : _a.type);
            }, item.id),
            d: common_vendor.o(($event) => adErrorTop(item, $event, _ctx.advT.type), item.id)
          } : {}, {
            e: (item == null ? void 0 : item.typeAd) == 0 && item.adPosition == "2" && item.advId && item.adType == "3"
          }, (item == null ? void 0 : item.typeAd) == 0 && item.adPosition == "2" && item.advId && item.adType == "3" ? {
            f: item.advId,
            g: common_vendor.o(($event) => {
              var _a;
              return adLoadTop(item, (_a = _ctx.advT) == null ? void 0 : _a.type);
            }, item.id),
            h: common_vendor.o(($event) => adErrorTop(item, $event, _ctx.advT.type), item.id)
          } : {}, {
            i: (item == null ? void 0 : item.typeAd) == 1 && item.adPosition == "2"
          }, (item == null ? void 0 : item.typeAd) == 1 && item.adPosition == "2" ? {
            j: common_vendor.unref(adAppid),
            k: item.adType == 1 ? 1 : 10,
            l: "506d7122-0-" + i0
          } : {}, {
            m: item.type != 6 && item.icon
          }, item.type != 6 && item.icon ? {
            n: "https://xcx.wujingchuanmei.com/api" + item.icon
          } : {}, {
            o: common_vendor.t(item.title),
            p: common_vendor.t(item.secondTitle),
            q: item.content.length && item.changeButton == 1 && !(item.type == 6)
          }, item.content.length && item.changeButton == 1 && !(item.type == 6) ? {
            r: common_vendor.o(($event) => changeList(item), item.id)
          } : {}, {
            s: common_vendor.f(item.content, (item1, index2, i1) => {
              return common_vendor.e({
                a: "506d7122-1-" + i0 + "-" + i1,
                b: common_vendor.p({
                  src: "https://xcx.wujingchuanmei.com/api" + (item1.picPath ? item1.picPath : item1.icon ? item1.icon : item1.baseIcon),
                  mode: "aspectFill",
                  ariaLabel: "img"
                })
              }, item.type - 0 == 3 ? {} : {}, item.type - 0 == 2 ? {} : {}, {
                c: common_vendor.t(item1.title),
                d: item1.id,
                e: common_vendor.o(($event) => f_goInfo(item, item1), item1.id)
              });
            }),
            t: item.type - 0 == 3,
            v: item.type - 0 == 2,
            w: item.type == 6 ? "100%" : "calc(100% / " + (item.vertical - 0 + 1) + ")",
            x: item.adPosition == "3" && item.advId
          }, item.adPosition == "3" && item.advId ? common_vendor.e({
            y: (item == null ? void 0 : item.typeAd) == 0 && item.adType == "1"
          }, (item == null ? void 0 : item.typeAd) == 0 && item.adType == "1" ? {
            z: item.advId,
            A: common_vendor.o(($event) => {
              var _a;
              return adLoadTop(item, (_a = _ctx.advT) == null ? void 0 : _a.type);
            }, item.id)
          } : {}, {
            B: (item == null ? void 0 : item.typeAd) == 0 && item.adType == "3"
          }, (item == null ? void 0 : item.typeAd) == 0 && item.adType == "3" ? {
            C: item.advId,
            D: common_vendor.o(($event) => {
              var _a;
              return adLoadTop(item, (_a = _ctx.advT) == null ? void 0 : _a.type);
            }, item.id)
          } : {}, {
            E: (item == null ? void 0 : item.typeAd) == 1
          }, (item == null ? void 0 : item.typeAd) == 1 ? {
            F: common_vendor.unref(adAppid),
            G: item.adType == "1" ? 1 : 10,
            H: "506d7122-2-" + i0
          } : {}) : {}, {
            I: item.id
          });
        })
      } : {});
    };
  }
});
wx.createComponent(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/components/ax-home/ax-home.js.map
