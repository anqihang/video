"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_api = require("../../utils/api.js");
const utils_adv = require("../../utils/adv.js");
const utils_share = require("../../utils/share.js");
const utils_showTabBar = require("../../utils/showTabBar.js");
const utils_popAdv = require("../../utils/popAdv.js");
require("../../utils/request.js");
require("../../utils/util.js");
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
const __default__ = {
  data() {
    return {};
  },
  mounted() {
  }
};
const _sfc_main = /* @__PURE__ */ Object.assign(__default__, {
  __name: "video_details",
  setup(__props) {
    common_vendor.inject("model");
    const appId = common_vendor.ref("");
    appId.value = common_vendor.index.getAccountInfoSync().miniProgram.appId;
    getApp().globalData.showTabBar;
    const title = common_vendor.ref("");
    const updataTime = common_vendor.ref("");
    const adAppid = getApp().globalData.adAppid;
    const id = common_vendor.ref(null);
    const isFromShare = common_vendor.ref(false);
    const backPage = common_vendor.ref(null);
    const vid = common_vendor.ref("");
    const videoSrc = common_vendor.ref(null);
    const rewardAdv = common_vendor.ref(null);
    const advReward = common_vendor.ref({
      time: 0,
      title: "",
      id: "",
      status: 0,
      every: null,
      typeAd: null
    });
    const popupVisible = common_vendor.ref(false);
    const pop2 = common_vendor.ref(false);
    const agreePlay = common_vendor.ref(true);
    const videoContent = common_vendor.ref(null);
    videoContent.value = common_vendor.index.createVideoContext("video1");
    const oldAdvList = common_vendor.ref([]);
    const advbHasShow = common_vendor.ref(false);
    function adLoad1() {
      advbHasShow.value = true;
      console.log("cloase ");
      let d = {
        type: 678,
        appId: appId.value,
        code: 0
      };
      utils_api.sendDebug(d).then((data) => {
      });
      getApp().globalData.agreeShow = false;
    }
    function adError1(e) {
      if (advList.value.length > 1) {
        advRefresh.value = false;
        advList.value = advList.value.filter((ele) => {
          return ele != advB.value.advId;
        });
        let n = Math.floor(Math.random() * advList.value.length);
        advB.value.advId = advList.value[n];
        let ttt = setTimeout(() => {
          advRefresh.value = true;
          clearTimeout(ttt);
        }, 1e3);
      }
      let d = {
        type: 678,
        appId: appId.value,
        code: e.detail.errCode
      };
      utils_api.sendDebug(d).then((data) => {
      });
    }
    let count = 0;
    let start = false;
    const half = common_vendor.ref(true);
    let numPlay = 0;
    function onVideoTimeUpdate(e) {
      if (advReward.value.status == 0 || !advReward.value.status) {
        count++;
      }
      if (Math.floor(e.detail.currentTime) == 0) {
        start = true;
      }
      if (half.value) {
        if (e.detail.currentTime > halfO.value.time && numPlay == 0 && start) {
          numPlay = 1;
          videoContent.value.pause();
          isShowPlay.value = true;
        }
        return;
      }
      if (count == 0 && getApp().globalData.playNum % advReward.value.every == 0 && getApp().globalData.playNum != 0 && start) {
        if (e.detail.currentTime > advReward.value.time) {
          videoContent.value.pause();
          agreePlay.value = false;
          start = false;
        }
        if (!agreePlay.value) {
          popupVisible.value = true;
        }
      }
    }
    function createReward() {
      if (common_vendor.wx$1.createRewardedVideoAd) {
        if (rewardAdv.value) {
          rewardAdv.value = null;
        }
        rewardAdv.value = common_vendor.wx$1.createRewardedVideoAd({
          adUnitId: advReward.value.id
        });
        rewardAdv.value.onLoad(() => {
          console.log("激励广告加载成功");
          console.log("onLoad event emit");
        });
        rewardAdv.value.onError((err) => {
          let d = {
            type: 4,
            appId: appId.value,
            code: err.errCode
          };
          utils_api.sendDebug(d).then((dat) => {
          });
          console.log("onError event emit", err);
          agreePlay.value = true;
          console.log("下发奖励");
          console.log("播放");
          if (videoContent.value) {
            videoContent.value.play();
          }
          count++;
          if (err.errCode == 1004) {
            console.log("无广告");
          }
        });
        rewardAdv.value.onClose((res) => {
          console.log("onClose event emit", res);
          if (res && res.isEnded || !agreeOver) {
            let d = {
              type: 4,
              appId: appId.value,
              code: 0
            };
            utils_api.sendDebug(d).then((dat) => {
            });
            agreePlay.value = true;
            console.log("下发奖励");
            console.log("播放");
            if (videoContent.value) {
              videoContent.value.play();
            }
            count++;
          } else {
            cancelPop();
          }
        });
      }
    }
    function showReward() {
      rewardAdv.value.show().catch(() => {
        rewardAdv.value.load().then(() => {
          rewardAdv.value.show();
          console.log("激励触发");
          let d = {
            type: 4,
            appId: appId.value,
            code: 0
          };
          utils_api.sendDebug(d).then((dat) => {
          });
        }).catch((err) => {
          console.log(err, "激励视频广告显示失败");
          let d = {
            type: 4,
            appId: appId.value,
            code: err == null ? void 0 : err.errCode
          };
          utils_api.sendDebug(d).then((dat) => {
          });
          agreePlay.value = true;
          if (videoContent.value) {
            videoContent.value.play();
          }
          count++;
        });
      });
    }
    const showYinDao = common_vendor.ref(false);
    const agreeOver = getApp().globalData.videoPlayLimit;
    function cancelPop() {
      console.log(agreeOver, "agreeOver");
      popupVisible.value = false;
      if (agreeOver)
        ;
      else {
        agreePlay.value = true;
        count++;
        videoContent.value.play();
      }
      showYinDao.value = false;
    }
    function enterPop() {
      popupVisible.value = false;
      console.log("解锁2", rewardAdv.value);
      if (advReward.value.typeAd == 0) {
        if (rewardAdv.value) {
          console.log("解锁1");
          showReward();
        } else {
          agreePlay.value = true;
          if (videoContent.value) {
            videoContent.value.play();
            console.log("解锁");
          }
          count++;
        }
      }
      if (advReward.value.typeAd == 1) {
        isShow0.value = true;
        setTimeout(() => {
          isShow0.value = false;
        }, 1e3);
      }
    }
    function cancel2() {
      pop2.value = false;
      if (advReward.value.typeAd == 0) {
        if (rewardAdv.value) {
          showReward();
        } else {
          agreePlay.value = true;
          if (videoContent.value) {
            videoContent.value.play();
          }
          count++;
        }
      }
      if (advReward.value.typeAd == 1) {
        isShow0.value = true;
        setTimeout(() => {
          isShow0.value = false;
        }, 1e3);
      }
    }
    function leave2() {
      pop2.value = false;
      if (nextId.value != 0) {
        nextVideo();
      }
    }
    function playVideo() {
      if (agreePlay.value)
        ;
      else {
        videoContent.value.pause();
        popupVisible.value = true;
      }
    }
    const advRefresh = common_vendor.ref(false);
    function onAdplay(e) {
      console.log("onAdplay", e);
      console.log(/* @__PURE__ */ new Date(), "播放");
      if (e.detail.type == "end" && !advbHasShow.value) {
        getApp().globalData.agreeShow = true;
      }
    }
    function onAdload(e) {
      getApp().globalData.agreeShow = false;
      console.log("onAdload1", e);
      let d = {
        type: 5,
        appId: appId.value,
        code: 0
      };
      utils_api.sendDebug(d).then((data) => {
      });
    }
    function onAdclose(e) {
      console.log("onAdclose", e);
      console.log(advRefresh.value, "close");
      if (!advbHasShow.value) {
        getApp().globalData.agreeShow = true;
      }
    }
    function onAderror(e) {
      if (!advbHasShow.value) {
        getApp().globalData.agreeShow = true;
      }
      console.log("onAdError", e);
      console.log(advRefresh.value, "error");
      let d = {
        type: 5,
        appId: appId.value,
        code: e.detail.errCode
      };
      utils_api.sendDebug(d).then((data) => {
      });
    }
    const current = common_vendor.ref(0);
    const nextId = common_vendor.ref(null);
    const beforeId = common_vendor.ref(null);
    const tentId = common_vendor.ref(null);
    common_vendor.ref(0);
    const isSlid = common_vendor.ref(false);
    const videoShow = common_vendor.ref(true);
    function returnData(data) {
      var _a, _b, _c, _d;
      console.log(id.value);
      if (firstReq.value == 0) {
        cateId.value = data.xcxVideo.videoType + "";
        f_getVideoInfo({
          id: id.value,
          appId: appId.value
        });
        firstReq.value = 1;
        return;
      }
      if (nextId.value == 0 && up.value) {
        up.value = false;
        nextId.value = data.nextId;
        f_getVideoInfo({
          id: data.nextId,
          appId: appId.value
        });
        return;
      }
      if (data.xcxVideo.videoType != cateId.value) {
        cateId.value = data.xcxVideo.videoType + "";
        f_getVideoInfo({
          id: id.value,
          appId: appId.value
        });
        return;
      }
      up.value = false;
      if (nextId.value != data.nextId) {
        getApp().globalData.playNum++;
      }
      nextId.value = data.nextId;
      if (((_a = catesId.value) == null ? void 0 : _a.indexOf(cateId.value)) < ((_b = catesId.value) == null ? void 0 : _b.length) - 1 && data.nextId == 0)
        ;
      else if (data.nextId == 0) {
        end.value = true;
      }
      if (data.prevId == 0 && ((_c = catesId.value) == null ? void 0 : _c.indexOf(cateId.value)) == 0) {
        startList.value = true;
      } else {
        startList.value = false;
      }
      beforeId.value = data.prevId;
      vid.value = data.xcxVideo.videoUrl;
      if (vid.value) {
        vid.value = (_d = vid.value) == null ? void 0 : _d.trim();
      }
      let a = data.xcxVideo.video;
      let http = new RegExp(/http/);
      if (http.test(a)) {
        videoSrc.value = data.xcxVideo.video;
      } else {
        videoSrc.value = "https://xcx.wujingchuanmei.com/api" + a;
      }
      title.value = data.xcxVideo.title;
      updataTime.value = data.xcxVideo.createTime;
      current.value = 1;
      if (vid.value) {
        common_vendor.index.request({
          url: `https://vv.video.qq.com/getinfo?vids=${vid.value}&platform=101001&charge=0&otype=json&defn=shd`,
          // url: `http://vv.video.qq.com/getinfo?vids=s00463bm7i3&platform=101001&charge=0&otype=json&defn=shd`,
          method: "get",
          success(res) {
            let data2 = res.data;
            let reg = new RegExp(/fn"\:"([\w{0,}\.]{0,}mp4)"/);
            let reg1 = new RegExp(/fvkey"\:"(\w+)"/);
            let reg2 = new RegExp(/url"\:"([0-9a-zA-Z\/\:\_\.\-]{0,})"/, "g");
            let a2 = reg.exec(data2);
            let b = reg1.exec(data2);
            let c;
            let d;
            while ((c = reg2.exec(data2)) != null) {
              d = c;
            }
            let e = d[1] + a2[1] + "?vkey=" + b[1];
            tentId.value = e;
            let videoS = setTimeout(() => {
              videoShow.value = false;
              clearTimeout(videoS);
            }, 500);
          },
          fail(error) {
          },
          complete() {
          }
        });
      } else {
        tentId.value = null;
        let videoS = setTimeout(() => {
          videoShow.value = false;
          clearTimeout(videoS);
        }, 500);
      }
    }
    const end = common_vendor.ref(false);
    const startList = common_vendor.ref(false);
    function f_getVideoInfo(o) {
      advbHasShow.value = false;
      getApp().globalData.agreeShow = true;
      start = false;
      if (from.value == "home") {
        if (!end.value) {
          utils_api.videoInfoHome({
            id: o.id,
            cateId: cateId.value
            // first: o.first
          }).then((data) => {
            var _a;
            if (data.nextId == 0 && catesId.value.toReversed().indexOf(cateId.value) != 0) {
              videoRememberList.value[(_a = catesId.value) == null ? void 0 : _a.indexOf(cateId.value)] = o.id;
            }
            returnData(data);
          });
        }
      } else {
        utils_api.videoInfo(o).then((data) => {
          returnData(data);
        });
      }
      numPlay = 0;
      if (half.value) {
        console.log(halfO.value);
        if (getApp().globalData.playNum % halfO.value.interval == 0 && halfO.value.time == 0) {
          isShowPlay.value = true;
          numPlay = 1;
        } else {
          numPlay = 1;
          isShowPlay.value = false;
        }
      }
    }
    const advS = common_vendor.ref({
      status: null,
      advId: null,
      finish: false
    });
    const advB = common_vendor.ref({
      status: null,
      // every: null,
      advId: null,
      type: null
    });
    const advC = common_vendor.ref({
      status: null,
      advId: null,
      intervalNum: null,
      interstitialAd: null,
      firstNow: false,
      timer: null
    });
    const advList = common_vendor.ref([]);
    const ysTime = common_vendor.ref(8);
    const tt = common_vendor.ref(null);
    const num = common_vendor.ref([]);
    const videoH = common_vendor.ref(null);
    function loadVideo(e) {
      let windowHeight;
      common_vendor.index.getSystemInfo({
        success(sys) {
          sys.screenWidth;
          windowHeight = sys.screenHeight;
          let menuButtonInfo = common_vendor.index.getMenuButtonBoundingClientRect();
          let bottom = menuButtonInfo.bottom + 10;
          if (windowHeight - bottom - 44 - 20 - 24 - 46 < e.detail.height / e.detail.width * sys.screenWidth) {
            videoH.value = `${windowHeight - bottom - 30 - 44 - 20 - 24 - 46}px`;
          } else {
            videoH.value = e.detail.height / e.detail.width * sys.screenWidth + "px";
          }
        }
      });
      if (!isShowPlay.value) {
        videoContent.value.play();
      }
    }
    const halfO = common_vendor.ref({
      appId: "",
      time: 0,
      interval: "",
      status: false,
      path: [],
      title: ""
    });
    function f_getAdv(o) {
      utils_api.Adv(o).then((res) => {
        half.value = false;
        halfO.value.path = res.advertThrConfigs;
        res.advertPlaceConfigs.forEach((element) => {
        });
        res.advertTypes.forEach((element) => {
          var _a, _b, _c, _d;
          if (element.type == 6) {
            advB.value.typeAd = element.typeAd;
          }
          if (element.type == 6 || element.type == 7 || element.type == 8) {
            advList.value.push((_a = element.content) == null ? void 0 : _a.trim());
            if (element.intervalNum > 0) {
              ysTime.value = element.intervalNum;
            }
          }
          oldAdvList.value = advList.value;
          if (advList.value.length > 0) {
            let n = Math.floor(Math.random() * advList.value.length);
            advB.value.advId = advList.value[n];
            num.value.push(n);
          }
          if (element.type == 2) {
            advC.value.status = element.status;
            advC.value.advId = (_b = element.content) == null ? void 0 : _b.trim();
            advC.value.intervalNum = element.intervalNum;
            advC.value.typeAd = element.typeAd;
          }
          if (element.type == 4) {
            advReward.value.id = (_c = element.content) == null ? void 0 : _c.trim();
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
          if (element.type == 5) {
            advS.value.status = element.status;
            advS.value.advId = (_d = element.content) == null ? void 0 : _d.trim();
          }
          if (element.type == 9) {
            halfO.value.appId = element.content;
            half.value = element.status == 1;
            halfO.value.time = element.intervalNum;
            halfO.value.interval = element.num;
            halfO.value.title = element.title;
          }
        });
        advS.value.finish = true;
        if (advC.value.status && advC.value.typeAd == 0) {
          utils_adv.createAdv(advC.value);
        }
        if (tt.value) {
          clearTimeout(tt.value);
        }
        tt.value = setTimeout(() => {
          advRefresh.value = true;
          clearTimeout(tt.value);
        }, ysTime.value * 1e3);
      });
    }
    function closeYinDao() {
      showYinDao.value = false;
    }
    const backId = common_vendor.ref(null);
    const cateId = common_vendor.ref("");
    const catesId = common_vendor.ref([]);
    const from = common_vendor.ref("");
    const topH = common_vendor.ref(null);
    common_vendor.ref(null);
    const tabBarList = common_vendor.ref([]);
    const firstShare = common_vendor.ref(null);
    const firstReq = common_vendor.ref(0);
    common_vendor.onLoad((res) => {
      var _a;
      console.log(res, "传输");
      firstShare.value = res.first;
      if (!getApp().globalData.had) {
        utils_showTabBar.f_showTabBar();
      }
      getApp().globalData.appId = common_vendor.wx$1.getAccountInfoSync().miniProgram.appId;
      topH.value = getApp().globalData.top;
      getApp().globalData.top = topH.value;
      if (!res.can) {
        utils_api.getTabBarList({
          appId: appId.value
        }).then((data) => {
          tabBarList.value = data;
          try {
            data.xcxPageList.forEach((element) => {
              if (element.pageType == "2") {
                let shareTabBarId = element.id;
                const info = "path=/pages_details/video_details/video_details&type=noTabBar&share=true&backPage=/pages/video/video&id=" + res.id + "&can=true&tabBarId=" + shareTabBarId;
                utils_share.share(info);
                throw new Error();
              }
            });
          } catch (e) {
          }
        });
      }
      from.value = res.from;
      cateId.value = res.cateId;
      catesId.value = (_a = res.catesId) == null ? void 0 : _a.split(",");
      console.log(catesId.value, "cateValue");
      if (getApp().globalData.firstPage) {
        advC.value.firstNow = true;
        getApp().globalData.firstPage = false;
      }
      backId.value = res.tabBarId || getApp().globalData.tabBarId;
      isFromShare.value = res.share;
      backPage.value = res.backPage || "/pages/video/video";
      id.value = res.id - 0;
      f_getVideoInfo({
        id: id.value,
        appId: appId.value
      });
    });
    const isOpenE = common_vendor.ref(0);
    common_vendor.onShow(() => {
      isHidden.value = false;
      setTimeout(() => {
        isHidden.value = true;
        adTimer.value = true;
        utils_popAdv.ad(advC, isShow, adTimer);
      }, 500);
      isShow.value = false;
      console.log("show");
      if (isOpenE.value == 1) {
        setTimeout(() => {
          var _a;
          (_a = videoContent.value) == null ? void 0 : _a.play();
        }, 500);
        isShowPlay.value = false;
        return;
      }
      isOpenE.value = 1;
      f_getAdv({
        appId: appId.value
      });
      common_vendor.wx$1.hideShareMenu({
        menus: ["shareTimeline"]
      });
      if (getApp().globalData.isFirst == 0) {
        getApp().globalData.isFirst++;
        showYinDao.value = true;
      }
      if (advC.value.interstitialAd && advC.value.typeAd == 0) {
        utils_adv.showAdv(advC.value);
      }
    });
    common_vendor.onHide(() => {
      if (advC.value.typeAd == 0) {
        utils_adv.clearTimer(advC.value);
      }
      rewardAdv.value = null;
      if (advC.value.typeAd == 1) {
        adTimer.value = false;
      }
    });
    common_vendor.onUnload(() => {
      if (advC.value.typeAd == 0) {
        utils_adv.clearTimer(advC.value);
      }
      rewardAdv.value = null;
      getApp().globalData.playNum = 0;
      if (advC.value.typeAd == 1) {
        adTimer.value = false;
      }
    });
    common_vendor.onMounted(() => {
    });
    const scrollTop = common_vendor.ref(null);
    const oldScrollTop = common_vendor.ref(null);
    function f_scroll(e) {
      oldScrollTop.value = e.detail.scrollTop;
    }
    function nextVideo() {
      advRefresh.value = false;
      if (end.value != true) {
        current.value = 2;
        setTimeout(() => {
        }, 600);
        scrollTop.value = oldScrollTop.value;
        setTimeout(() => {
          scrollTop.value = 0;
          popupVisible.value = false;
          agreePlay.value = true;
          count = 0;
        }, 100);
      } else {
        common_vendor.index.showToast({
          title: "已是最后一条视频",
          duration: 2e3,
          icon: "none"
        });
      }
      advList.value = oldAdvList.value;
      if (tt.value) {
        clearTimeout(tt.value);
      }
      tt.value = setTimeout(() => {
        advRefresh.value = true;
        clearTimeout(tt.value);
      }, ysTime.value * 1e3);
      if (advList.value.length > 0) {
        let n = Math.floor(Math.random() * advList.value.length);
        advB.value.advId = advList.value[n];
      }
    }
    common_vendor.ref(false);
    const up = common_vendor.ref(false);
    const videoRememberList = common_vendor.ref([]);
    function next1(e) {
      var _a;
      isShow0.value = false;
      console.log(getApp().globalData.playNum, "log");
      advList.value = oldAdvList.value;
      if (advList.value.length > 0) {
        let n = Math.floor(Math.random() * advList.value.length);
        advB.value.advId = advList.value[n];
      }
      if (tt.value) {
        clearTimeout(tt.value);
      }
      tt.value = setTimeout(() => {
        advRefresh.value = true;
        clearTimeout(tt.value);
      }, ysTime.value * 1e3);
      advRefresh.value = false;
      advS.value.finish = false;
      advS.value.finish = true;
      if (e.detail.current == 0) {
        console.log(startList.value, "上");
        console.log(beforeId.value, "");
        console.log(catesId.value, cateId.value, "cate");
        if (beforeId.value == 0 && catesId.value.indexOf(cateId.value) > 0) {
          beforeId.value = videoRememberList.value[catesId.value.indexOf(cateId.value) - 1];
        }
        if (!startList.value && beforeId.value != 0) {
          f_getVideoInfo({
            id: beforeId.value,
            appId: appId.value
          });
        }
        id.value = beforeId.value;
        current.value = 0;
        let t = setTimeout(() => {
          current.value = 1;
          clearTimeout(t);
        }, 100);
      }
      if (e.detail.current == 2) {
        isSlid.value = true;
        console.log("下", firstShare.value);
        up.value = true;
        console.log(nextId.value, cateId.value, catesId.value);
        if (catesId.value.indexOf(cateId.value) < ((_a = catesId.value) == null ? void 0 : _a.length) - 1 && nextId.value == 0) {
          cateId.value = catesId.value[catesId.value.indexOf(cateId.value) + 1];
          console.log(1);
        }
        console.log(cateId.value, "");
        f_getVideoInfo({
          id: nextId.value,
          appId: appId.value,
          first: firstShare.value == 1 ? true : void 0
        });
        firstShare.value = 0;
        id.value = nextId.value;
        current.value = 2;
        let t = setTimeout(() => {
          current.value = 1;
          clearTimeout(t);
        }, 100);
        scrollTop.value = oldScrollTop.value;
        let tim = setTimeout(() => {
          scrollTop.value = 0;
          clearTimeout(tim);
        }, 100);
      }
      let t1 = setTimeout(() => {
        popupVisible.value = false;
        agreePlay.value = true;
        count = 0;
        clearTimeout(t1);
      }, 200);
    }
    const isShowPlay = common_vendor.ref(true);
    let index = 0;
    function f_clickPlay() {
      var _a;
      if (!halfO.value.appId) {
        return;
      }
      if (index < halfO.value.path.length) {
        index++;
      } else {
        index = 0;
      }
      console.log(halfO.value.path[index]);
      common_vendor.index.openEmbeddedMiniProgram({
        appId: halfO.value.appId,
        path: ((_a = halfO.value.path[index]) == null ? void 0 : _a.path) ? halfO.value.path[index].path : ""
      });
    }
    common_vendor.onShareAppMessage(() => {
      let c = false;
      getApp().globalData.backPath.forEach((ele) => {
        if (ele.configKey == "video_detail") {
          c = true;
        }
      });
      if (getApp().globalData.backPath.length > 0 && c) {
        let a;
        let b;
        let id1;
        getApp().globalData.backPath.forEach((ele) => {
          if (ele.configKey == "video_detail") {
            a = ele.configValue;
          }
        });
        switch (a) {
          case "/pages/homeIndex/homeIndex":
            {
              b = 1;
            }
            break;
          case "/pages/video/video":
            {
              b = 2;
            }
            break;
        }
        getApp().globalData.tabBarList.xcxPageList.forEach((ele) => {
          if (ele.pageType == b) {
            id1 = ele.id;
          }
        });
        console.log(from.value, cateId.value, "配置分享");
        return {
          title: title.value,
          path: "/pages/index/index?path=/pages_details/video_details/video_details&type=noTabBar&share=true&backPage=" + a + "&id=" + id.value + "&can=true&tabBarId=" + id1 + "&from=" + from.value + "&cateId=" + cateId.value + "&first=1&catesId=" + catesId.value
        };
      } else if (from.value == "home") {
        return {
          title: title.value,
          path: "/pages_details/video_details/video_details?type=noTarbar&backPage=/pages/homeIndex/homeIndex&id=" + id.value + "&can=true&tabBarId=" + backId.value + "&from=" + from.value + "&cateId=" + cateId.value + "&first=1&catesId=" + catesId.value
          // path:'/pages_details/video_details/video_details' + "?" +
          // 'backPage=/pages/homeIndex/homeIndex' + '&id=' + id.value + "&can=true" +
          //  '&from=' + from.value + '&cateId=' + cateId.value + "&catesId="+catesId.value,
        };
      } else {
        return {
          title: title.value,
          path: "/pages_details/video_details/video_details?type=noTabBar&share=true&backPage=/pages/video/video&id=" + id.value + "&can=true&tabBarId=" + backId.value + "&from=" + from.value + "&cateId=" + cateId.value + "&first=1&catesId=" + catesId.value
        };
      }
    });
    const isShow = common_vendor.ref(false);
    const isShow0 = common_vendor.ref(false);
    const adTimer = common_vendor.ref(true);
    const isHidden = common_vendor.ref(true);
    function loadCb(e) {
      console.log(e, getApp().globalData.firstEnter);
    }
    function quitCb() {
      console.log("quit");
      isShow.value = false;
    }
    function loadCb1(e) {
      console.log("load1", e);
    }
    function finishedCb0() {
      console.log("完成0");
      isShow0.value = false;
      agreePlay.value = true;
      console.log("下发奖励");
      if (videoContent.value) {
        videoContent.value.play();
      }
      count++;
    }
    function quitCb0() {
      console.log("退出0");
      isShow0.value = false;
      cancelPop();
    }
    function errorCb0(error) {
      console.log(error, "显示失败");
      isShow0.value = false;
      agreePlay.value = true;
      if (videoContent.value) {
        videoContent.value.play();
      }
      count++;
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
        h: advC.value.typeAd == 1
      }, advC.value.typeAd == 1 ? {
        i: common_vendor.unref(adAppid),
        j: isShow.value,
        k: common_vendor.o(loadCb),
        l: common_vendor.o(quitCb)
      } : {}, {
        m: common_vendor.p({
          back: true,
          isShare: isFromShare.value,
          backId: backId.value,
          backPage: backPage.value,
          color: "black",
          typePage: "videoDetail"
        }),
        n: showYinDao.value
      }, showYinDao.value ? {
        o: common_vendor.p({
          src: "/static/yd.gif",
          mode: "aspectFill",
          shape: "round",
          ariaLabel: "img"
        }),
        p: common_vendor.o(closeYinDao),
        q: topH.value
      } : {}, {
        r: videoShow.value
      }, videoShow.value ? {} : {}, {
        s: common_vendor.t(title.value),
        t: advS.value.finish
      }, advS.value.finish ? common_vendor.e({
        v: tentId.value || videoSrc.value,
        w: !half.value,
        x: advS.value.advId,
        y: common_vendor.o(onAdplay),
        z: common_vendor.o(onAdload),
        A: common_vendor.o(onAdclose),
        B: common_vendor.o(onAderror),
        C: videoH.value,
        D: common_vendor.o(loadVideo),
        E: common_vendor.o(($event) => onVideoTimeUpdate($event)),
        F: common_vendor.o(playVideo),
        G: half.value && isShowPlay.value
      }, half.value && isShowPlay.value ? {
        H: common_vendor.t(halfO.value.title),
        I: common_vendor.o(f_clickPlay)
      } : {}) : {}, {
        J: common_vendor.p({
          name: "logo-wechat",
          size: "48rpx"
        }),
        K: common_vendor.p({
          name: "refresh",
          size: "48rpx"
        }),
        L: common_vendor.o(nextVideo),
        M: advRefresh.value
      }, advRefresh.value ? common_vendor.e({
        N: advB.value.typeAd == 0 && advB.value.advId
      }, advB.value.typeAd == 0 && advB.value.advId ? {
        O: advB.value.advId,
        P: common_vendor.o(adLoad1),
        Q: common_vendor.o(adError1)
      } : {}, {
        R: advB.value.typeAd == 1
      }, advB.value.typeAd == 1 ? {
        S: common_vendor.unref(adAppid),
        T: [7, 8][Math.floor(Math.random() * 2)]
      } : {}) : {}, {
        U: scrollTop.value,
        V: common_vendor.o(f_scroll),
        W: common_vendor.o(($event) => next1($event)),
        X: current.value,
        Y: topH.value,
        Z: popupVisible.value
      }, popupVisible.value ? {
        aa: common_vendor.t(advReward.value.title),
        ab: common_vendor.o(cancelPop),
        ac: common_vendor.o(enterPop)
      } : {}, {
        ad: pop2.value
      }, pop2.value ? {
        ae: common_vendor.o(leave2),
        af: common_vendor.o(cancel2)
      } : {});
    };
  }
});
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__file", "D:/zz/new1/pages_details/video_details/video_details.vue"]]);
_sfc_main.__runtimeHooks = 6;
wx.createPage(MiniProgramPage);
