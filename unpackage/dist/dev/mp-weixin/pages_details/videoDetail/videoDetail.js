"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_api = require("../../utils/api.js");
if (!Array) {
  const _component_coral_adv = common_vendor.resolveComponent("coral-adv");
  const _easycom_ax_topNav2 = common_vendor.resolveComponent("ax-topNav");
  const _component_t_image = common_vendor.resolveComponent("t-image");
  const _component_t_icon = common_vendor.resolveComponent("t-icon");
  (_component_coral_adv + _easycom_ax_topNav2 + _component_t_image + _component_t_icon)();
}
const _easycom_ax_topNav = () => "../../components/ax-topNav/ax-topNav.js";
if (!Math) {
  _easycom_ax_topNav();
}
const _sfc_main = {
  __name: "videoDetail",
  setup(__props) {
    const topH = common_vendor.ref(getApp().globalData.top);
    const videoRefList = common_vendor.ref([]);
    const videoInfoList = common_vendor.ref([
      {
        id: 0,
        src: "",
        nextId: "",
        prevId: ""
      },
      {
        id: 0,
        src: "",
        nextId: "",
        prevId: ""
      },
      {
        id: 0,
        src: "",
        nextId: "",
        prevId: ""
      },
      {
        id: 0,
        src: "",
        nextId: "",
        prevId: ""
      },
      {
        id: 0,
        src: "",
        nextId: "",
        prevId: ""
      }
    ]);
    const from = common_vendor.ref("");
    const cateId = common_vendor.ref("");
    const current = common_vendor.ref(0);
    common_vendor.onLoad((options2) => {
      for (let i = 0; i < 5; i++) {
        videoRefList.value.push(common_vendor.index.createVideoContext("video" + i));
      }
      common_vendor.index.__f__("log", "at pages_details/videoDetail/videoDetail.vue:175", options2, "options");
      videoInfoList.value[0].id = options2.id;
      from.value = options2.from;
      cateId.value = options2.cateId;
      getVideo({
        id: options2.id
      }).then((res) => {
        videoInfoList.value[0] = {
          id: res.xcxVideo.id,
          src: res.xcxVideo.video,
          nextId: res.nextId,
          prevId: res.prevId
        };
        common_vendor.index.__f__("log", "at pages_details/videoDetail/videoDetail.vue:189", videoInfoList.value);
        if (res.prevId !== 0) {
          getVideo({
            id: res.prevId
          }).then((res2) => {
            videoInfoList.value[4] = {
              id: res2.xcxVideo.id,
              src: res2.xcxVideo.video,
              nextId: res2.nextId,
              prevId: res2.prevId
            };
            if (res2.prevId !== 0) {
              getVideo({
                id: res2.prevId
              }).then((res3) => {
                videoInfoList.value[3] = {
                  id: res3.xcxVideo.id,
                  src: res3.xcxVideo.video,
                  nextId: res3.nextId,
                  prevId: res3.prevId
                };
              });
            }
          });
        }
        if (res.nextId !== 0) {
          getVideo({
            id: res.nextId
          }).then((res2) => {
            videoInfoList.value[1] = {
              id: res2.xcxVideo.id,
              src: res2.xcxVideo.video,
              nextId: res2.nextId,
              prevId: res2.prevId
            };
            if (res2.nextId !== 0) {
              getVideo({
                id: res2.nextId
              }).then((res3) => {
                videoInfoList.value[2] = {
                  id: res3.xcxVideo.id,
                  src: res3.xcxVideo.video,
                  nextId: res3.nextId,
                  prevId: res3.prevId
                };
                common_vendor.index.__f__("log", "at pages_details/videoDetail/videoDetail.vue:236", videoInfoList.value);
              });
            }
          });
        }
      });
    });
    function getVideo(obj) {
      return new Promise((resolve) => {
        if (from.value == "home") {
          utils_api.videoInfoHome({
            id: obj.id,
            cateId: cateId.value
          }).then((data) => {
            resolve(data);
          });
        } else {
          utils_api.videoInfo({
            id: obj.id
          }).then((data) => {
            resolve(data);
          });
        }
      });
    }
    const preEnd = common_vendor.ref(true);
    const nextEnd = common_vendor.ref(false);
    const dir = common_vendor.ref("");
    function f_change(e) {
      let cur = e.detail.current;
      if (cur > current.value && cur !== 4 || current.value === 4 && cur === 0) {
        dir.value = "next";
      } else if (cur < current.value || cur === 4 && current.value === 0) {
        dir.value = "pre";
      }
      current.value = cur;
      videoRefList.value.forEach((i) => {
        i.stop();
      });
      videoRefList.value[current.value].play();
      common_vendor.index.__f__("log", "at pages_details/videoDetail/videoDetail.vue:279", current.value, videoInfoList.value);
      if (dir.value === "next") {
        common_vendor.index.__f__("log", "at pages_details/videoDetail/videoDetail.vue:283", "下", (current.value + 1) % 5);
        const id = videoInfoList.value[(current.value + 1) % 5].nextId;
        if (id) {
          getVideo({
            id
          }).then((res) => {
            const index = (current.value + 2) % 5;
            const target = videoInfoList.value[index];
            target.id = res.xcxVideo.id;
            target.src = res.xcxVideo.video;
            target.nextId = res.nextId;
            target.prevId = res.prevId;
          });
        }
      } else {
        common_vendor.index.__f__("log", "at pages_details/videoDetail/videoDetail.vue:298", "上", current.value, current.value < 1 ? 4 : current.value - 1);
        const id = videoInfoList.value[current.value < 1 ? 4 : current.value - 1].prevId;
        if (id != 0) {
          getVideo({
            id
          }).then((res) => {
            const index = current.value < 2 ? 3 + current.value : current.value - 2;
            const target = videoInfoList.value[index];
            target.id = res.xcxVideo.id;
            target.src = res.xcxVideo.video;
            target.nextId = res.nextId;
            target.prevId = res.prevId;
          });
        }
      }
    }
    function f_animEnd(e) {
      if (dir.value == "next") {
        if (videoInfoList.value[current.value].nextId == 0) {
          nextEnd.value = true;
        }
        preEnd.value = false;
      }
      if (dir.value == "pre") {
        if (videoInfoList.value[current.value].prevId == 0) {
          preEnd.value = true;
        }
        nextEnd.value = false;
      }
    }
    const isFromShare = common_vendor.ref("");
    const backId = common_vendor.ref("");
    const backPage = common_vendor.ref("");
    const lastPage = common_vendor.ref("");
    const options = common_vendor.ref("");
    const firstShow = common_vendor.ref(false);
    const adAppid = getApp().globalData.adAppid;
    const isShow = common_vendor.ref(false);
    const isShow0 = common_vendor.ref(false);
    function adLoad1() {
    }
    function adError12() {
    }
    function adLoad2() {
    }
    function adError2() {
    }
    function loadCb() {
    }
    function quitCb() {
    }
    function loadCb1() {
    }
    function finishedCb0() {
    }
    function quitCb0() {
    }
    function errorCb0() {
    }
    const showYinDao = common_vendor.ref();
    function closeYinDao() {
    }
    const half = common_vendor.ref(false);
    common_vendor.ref(false);
    common_vendor.ref([]);
    common_vendor.ref({
      advId: null,
      typeAd: null,
      intervalNum: 0,
      status: 0
    });
    const advScreenEnter = common_vendor.ref({
      status: null,
      advId: null,
      time: null,
      typeAd: null
    });
    const advReward = common_vendor.ref({
      time: 0,
      title: "",
      id: "",
      status: 0,
      every: null,
      typeAd: null
    });
    common_vendor.ref({
      status: null,
      advId: null,
      finish: false
    });
    common_vendor.ref({
      status: null,
      // every: null,
      advId: null,
      type: null
    });
    common_vendor.ref([]);
    common_vendor.ref([]);
    const advC = common_vendor.ref({
      status: null,
      advId: null,
      intervalNum: null,
      interstitialAd: null,
      firstNow: false,
      timer: null
    });
    common_vendor.ref({
      appId: "",
      time: 0,
      interval: "",
      status: false,
      path: [],
      title: ""
    });
    common_vendor.ref(8);
    common_vendor.ref(null);
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: firstShow.value && advScreenEnter.value.status == 1 && advScreenEnter.value.time != 0
      }, firstShow.value && advScreenEnter.value.status == 1 && advScreenEnter.value.time != 0 ? common_vendor.e({
        b: advScreenEnter.value.typeAd == 0 && advScreenEnter.value.advId && advScreenEnter.value.time != 0
      }, advScreenEnter.value.typeAd == 0 && advScreenEnter.value.advId && advScreenEnter.value.time != 0 ? {
        c: advScreenEnter.value.advId,
        d: common_vendor.o(adLoad1),
        e: common_vendor.o(adError12)
      } : {}, {
        f: advScreenEnter.value.typeAd == 1
      }, advScreenEnter.value.typeAd == 1 ? {
        g: common_vendor.unref(adAppid),
        h: common_vendor.o(adLoad2),
        i: common_vendor.o(adError2)
      } : {}) : {}, {
        j: advReward.value.typeAd == 1
      }, advReward.value.typeAd == 1 ? {
        k: common_vendor.unref(adAppid),
        l: isShow0.value,
        m: common_vendor.o(loadCb1),
        n: common_vendor.o(finishedCb0),
        o: common_vendor.o(quitCb0),
        p: common_vendor.o(errorCb0)
      } : {}, {
        q: advC.value.typeAd == 1
      }, advC.value.typeAd == 1 ? {
        r: common_vendor.unref(adAppid),
        s: isShow.value,
        t: common_vendor.o(loadCb),
        v: common_vendor.o(quitCb)
      } : {}, {
        w: common_vendor.sr("topNav", "2edf271e-3"),
        x: common_vendor.p({
          back: true,
          isShare: isFromShare.value,
          backId: backId.value,
          backPage: backPage.value,
          typePage: "videoDetail",
          lastPage: lastPage.value,
          options: options.value,
          title: `看更多热门`,
          background: "transparent",
          iconBackground: "#00000080",
          borderColor: "white"
        }),
        y: showYinDao.value
      }, showYinDao.value ? {
        z: common_vendor.p({
          src: "/static/yd.gif",
          mode: "aspectFill",
          shape: "round",
          ariaLabel: "img"
        }),
        A: common_vendor.o(closeYinDao),
        B: topH.value
      } : {}, {
        C: videoInfoList.value[0].src,
        D: !half.value && true,
        E: common_vendor.p({
          name: "logo-wechat",
          size: "32rpx"
        }),
        F: common_vendor.p({
          name: "logo-wechat",
          size: "32rpx"
        }),
        G: videoInfoList.value[1].src,
        H: videoInfoList.value[2].src,
        I: videoInfoList.value[3].src,
        J: videoInfoList.value[4].src,
        K: common_vendor.o(f_change),
        L: !preEnd.value,
        M: common_vendor.o(f_animEnd)
      });
    };
  }
};
_sfc_main.__runtimeHooks = 6;
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages_details/videoDetail/videoDetail.js.map
