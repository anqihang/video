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
    const topNav = common_vendor.ref(null);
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
    const timerVisible = common_vendor.ref(null);
    const countDown = common_vendor.ref(advReward.value.time);
    function playAdward() {
      clearInterval(timerVisible.value);
    }
    common_vendor.watch(popupVisible, (val) => {
      if (val) {
        countDown.value = advReward.value.time;
        timerVisible.value = setInterval(() => {
          countDown.value--;
          if (countDown.value == 0) {
            clearInterval(timerVisible.value);
            common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:486", "播放");
            enterPop();
          }
        }, 1e3);
      }
    });
    const pop2 = common_vendor.ref(false);
    const agreePlay = common_vendor.ref(true);
    const videoContent = common_vendor.ref(null);
    videoContent.value = common_vendor.index.createVideoContext("video1");
    const oldAdvList = common_vendor.ref([]);
    const advbHasShow = common_vendor.ref(false);
    function adLoad1() {
      advbHasShow.value = true;
      common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:503", "cloase ");
      let d = {
        type: 678,
        appId: appId.value,
        code: 0
      };
      utils_api.sendDebug(d).then((data) => {
      });
      getApp().globalData.agreeShow = false;
    }
    function adLoad2() {
      common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:515", "close");
      advbHasShow.value = true;
      let d = {
        type: 1678,
        code: 10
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
    function adError12(e) {
      videoContent.value.play();
      firstShow.value = false;
      getApp().globalData.agreeShow = true;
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
    function adError2(e) {
      common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:574", e);
      let d = {
        type: 1678,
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
      if (count == 0 && getApp().globalData.playNum % advReward.value.every == (advReward.value.every !== 1 && getApp().globalData.topAd == "0" || !advReward.value.every === 0 ? 1 : 0) && getApp().globalData.playNum != 0 && start) {
        if (e.detail.currentTime > 0) {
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
          common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:633", "激励广告加载成功");
          common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:634", "onLoad event emit");
          let d = {
            type: 4,
            code: 0
          };
          utils_api.sendDebug(d).then((dat) => {
          });
        });
        rewardAdv.value.onError((err) => {
          let d = {
            type: 4,
            appId: appId.value,
            code: err.errCode
          };
          utils_api.sendDebug(d).then((dat) => {
          });
          common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:648", "onError event emit", err);
          agreePlay.value = true;
          common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:650", "下发奖励");
          common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:651", "播放");
          if (videoContent.value) {
            videoContent.value.play();
          }
          count++;
          if (err.errCode == 1004) {
            common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:657", "无广告");
          }
        });
        rewardAdv.value.onClose((res) => {
          common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:663", "onClose event emit", res);
          if (res && res.isEnded || !agreeOver) {
            let d = {
              type: 4,
              code: 1
            };
            if (res.isEnded) {
              utils_api.sendDebug(d).then((dat) => {
              });
            }
            agreePlay.value = true;
            common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:676", "下发奖励");
            common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:677", "播放");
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
          common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:696", "激励触发");
          let d = {
            type: 4,
            appId: appId.value,
            code: 0
          };
          utils_api.sendDebug(d).then((dat) => {
          });
        }).catch((err) => {
          common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:705", err, "激励视频广告显示失败");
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
    const mask = common_vendor.ref(false);
    function cancelPop(n) {
      popupVisible.value = false;
      clearInterval(timerVisible.value);
      countDown.value = advReward.value.time;
      if (agreeOver) {
        if (n == 1) {
          mask.value = true;
        } else {
          pop2.value = true;
        }
      } else {
        agreePlay.value = true;
        count++;
        videoContent.value.play();
      }
      showYinDao.value = false;
    }
    function enterPop() {
      popupVisible.value = false;
      countDown.value = advReward.value.time;
      common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:752", "解锁2", rewardAdv.value);
      if (advReward.value.typeAd == 0) {
        if (rewardAdv.value) {
          common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:755", "解锁1");
          showReward();
        } else {
          agreePlay.value = true;
          if (videoContent.value) {
            videoContent.value.play();
            common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:761", "解锁");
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
    function f_play() {
      common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:796", "show");
      mask.value = false;
      if (advReward.value.typeAd == 0) {
        if (rewardAdv.value) {
          showReward();
          common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:801", 23);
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
      common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:836", "onAdplay", e);
      common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:837", /* @__PURE__ */ new Date(), "播放");
      if (e.detail.type == "end" && !advbHasShow.value) {
        getApp().globalData.agreeShow = true;
      }
    }
    function onAdload(e) {
      getApp().globalData.agreeShow = false;
      common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:845", "onAdload1", e);
      let d = {
        type: 5,
        appId: appId.value,
        code: 0
      };
      utils_api.sendDebug(d).then((data) => {
      });
    }
    function onAdclose(e) {
      common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:855", "onAdclose", e);
      common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:857", advRefresh.value, "close");
      if (!advbHasShow.value) {
        getApp().globalData.agreeShow = true;
      }
    }
    function onAderror(e) {
      if (!advbHasShow.value) {
        getApp().globalData.agreeShow = true;
      }
      common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:867", "onAdError", e);
      common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:869", advRefresh.value, "error");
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
      var _a, _b, _c, _d, _e;
      if ((_a = data.recommends[0]) == null ? void 0 : _a.id) {
        options.value["id"] = data.recommends[0].id;
      }
      common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:892", data, "datainfo");
      shareTitle.value = data.xcxVideo.shareTitle;
      shareImg.value = data.xcxVideo.sharePic || data.xcxVideo.icon;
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
      if (((_b = catesId.value) == null ? void 0 : _b.indexOf(cateId.value)) < ((_c = catesId.value) == null ? void 0 : _c.length) - 1 && data.nextId == 0)
        ;
      else if (data.nextId == 0) {
        end.value = true;
      }
      if (data.prevId == 0 && ((_d = catesId.value) == null ? void 0 : _d.indexOf(cateId.value)) == 0) {
        startList.value = true;
      } else {
        startList.value = false;
      }
      beforeId.value = data.prevId;
      vid.value = data.xcxVideo.videoUrl;
      if (vid.value) {
        vid.value = (_e = vid.value) == null ? void 0 : _e.trim();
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
    common_vendor.ref(0);
    common_vendor.ref(0);
    function f_getVideoInfo(o) {
      advbHasShow.value = false;
      getApp().globalData.agreeShow = true;
      start = false;
      getApp().globalData.playNum++;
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
        common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:1062", halfO.value);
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
    const vH = common_vendor.ref(null);
    const mode = common_vendor.ref(0);
    function loadVideo(e) {
      if (e.detail.height > e.detail.width) {
        mode.value = 0;
      } else {
        mode.value = 1;
      }
      common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:1108", "加载", mode.value);
      common_vendor.index.getSystemInfo({
        success(sys) {
          sys.screenWidth;
          sys.screenHeight;
          let menuButtonInfo = common_vendor.index.getMenuButtonBoundingClientRect();
          menuButtonInfo.bottom + 10;
          let h = 0;
          const query = common_vendor.index.createSelectorQuery();
          query.select(".screen").boundingClientRect((data) => {
            common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:1122", data.height, "高度");
            h = data.height;
            if (h - 44 - 30 - 44 - 72 < e.detail.height / e.detail.width * sys.screenWidth) {
              videoH.value = `${h - 44 - 30 - 44 - 72}px`;
            } else {
              videoH.value = e.detail.height / e.detail.width * sys.screenWidth + "px";
            }
          }).exec();
        }
      });
      if (!isShowPlay.value) {
        common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:1138", "播放");
        if (!(firstShow.value && advScreenEnter.value.status == 1 && advScreenEnter.value.time != 0)) {
          videoContent.value.play();
        }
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
    const advScreenEnter = common_vendor.ref({
      status: null,
      advId: null,
      time: null,
      typeAd: null
    });
    const advScreenList = common_vendor.ref([]);
    const advScreen = common_vendor.ref({
      advId: null,
      typeAd: null,
      intervalNum: 0,
      status: 0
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
            advReward.value.isFirst = element.first;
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
          if (element.type == 10) {
            getApp().globalData.agreeShow = false;
            advScreenEnter.value.advId = element.content;
            advScreenEnter.value.time = element.intervalNum;
            advScreenEnter.value.typeAd = element.typeAd;
            advScreenEnter.value.status = element.status;
            half.value = true;
            if (element.intervalNum > 0) {
              setTimeout(() => {
                firstShow.value = false;
                getApp().globalData.agreeShow = true;
                videoContent.value.play();
              }, advScreenEnter.value.time * 1e3);
            }
            if (element.typeAd == 1 && element.status == 1 && element.intervalNum != 0) {
              getApp().globalData.agreeShow = false;
            }
          }
          if (element.type == 11 || element.type == 12) {
            let temp = {
              intervalNum: element.num,
              advId: element.content,
              typeAd: element.typeAd,
              status: element.status
            };
            advScreenList.value.push(temp);
          }
        });
        if (advScreenList.value.length > 0)
          advScreen.value = advScreenList.value[0];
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
    const lastPage = common_vendor.ref(3);
    const options = common_vendor.ref("");
    common_vendor.onLoad((res) => {
      var _a;
      options.value = res;
      if (res.lastPage >= 0) {
        lastPage.value = res.lastPage;
      } else
        lastPage.value = 3;
      common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:1301", res, "传输");
      if (res.pageCount) {
        res.pageCount;
      }
      if (res.lest > 0) {
        let str = [];
        Object.keys(res).forEach((i) => {
          if (i == "lest")
            res.lest--;
          str.push(i + "=" + res[i]);
        });
        common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:1311", "跳转", str);
        common_vendor.index.navigateTo({
          url: "/pages_details/video_details/video_details?" + str.join("&")
        });
        return;
      }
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
      common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:1356", catesId.value, "cateValue");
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
      common_vendor.index.getSystemInfo({
        success(sys) {
          let menuButtonInfo = common_vendor.index.getMenuButtonBoundingClientRect();
          let bottom = menuButtonInfo.bottom + 10;
          vH.value = `${sys.screenHeight - bottom}`;
        }
      });
      isHidden.value = false;
      setTimeout(() => {
        isHidden.value = true;
        adTimer.value = true;
        utils_popAdv.ad(advC, isShow, adTimer);
      }, 500);
      isShow.value = false;
      common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:1389", "show");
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
    const number = common_vendor.ref(1);
    function next1(e) {
      var _a;
      common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:1499", e, "shujv 1");
      videoContent.value.pause();
      isShow0.value = false;
      advList.value = oldAdvList.value;
      if (advList.value.length > 0) {
        let n = Math.floor(Math.random() * advList.value.length);
        advB.value.advId = advList.value[n];
      }
      if (advScreenList.value.length > 0) {
        let n = Math.floor(Math.random() * advScreenList.value.length);
        advScreen.value = advScreenList.value[n];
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
        common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:1528", startList.value, "上");
        if (beforeId.value == 0 && catesId.value.indexOf(cateId.value) > 0) {
          beforeId.value = videoRememberList.value[catesId.value.indexOf(cateId.value) - 1];
        }
        if (number.value > 1)
          number.value--;
        if (!startList.value && beforeId.value != 0 && number.value % (advScreen.value.intervalNum + 1) != 0 || advScreen.value.intervalNum == 0) {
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
        common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:1552", "下", firstShare.value);
        up.value = true;
        if (catesId.value.indexOf(cateId.value) < ((_a = catesId.value) == null ? void 0 : _a.length) - 1 && nextId.value == 0) {
          cateId.value = catesId.value[catesId.value.indexOf(cateId.value) + 1];
        }
        number.value++;
        if (number.value % (advScreen.value.intervalNum + 1) != 0 || advScreen.value.intervalNum == 0) {
          f_getVideoInfo({
            id: nextId.value,
            appId: appId.value,
            first: firstShare.value == 1 ? true : void 0
          });
        }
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
      if (advScreen.value.status == 1 && advScreen.value.intervalNum != 0 && number.value % (advScreen.value.intervalNum + 1) == 0) {
        getApp().globalData.agreeShow = false;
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
      common_vendor.index.openEmbeddedMiniProgram({
        appId: halfO.value.appId,
        path: ((_a = halfO.value.path[index]) == null ? void 0 : _a.path) ? halfO.value.path[index].path : ""
      });
    }
    const shareTitle = common_vendor.ref(null);
    const shareImg = common_vendor.ref(null);
    common_vendor.onShareAppMessage(() => {
      let c = false;
      getApp().globalData.backPath.forEach((ele) => {
        if (ele.configKey == "video_detail") {
          c = true;
        }
      });
      common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:1818", from.value, cateId.value, "配置分享");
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
        common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:1846", "返回");
        return {
          title: shareTitle.value || title.value,
          path: "/pages/index/index?path=/pages_details/video_details/adPlace&type=noTabBar&share=true&backPage=" + a + "&id=" + id.value + "&can=true&tabBarId=" + id1 + "&from=" + from.value + "&cateId=" + cateId.value + "&first=1&catesId=" + catesId.value + "&ad=true&sourceType=video",
          imageUrl: shareImg.value ? "https://xcx.wujingchuanmei.com/api" + shareImg.value : null
        };
      } else if (from.value == "home") {
        common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:1871", "首页");
        return {
          title: shareTitle.value || title.value,
          path: "/pages_details/video_details/adPlace?type=noTabBar&backPage=/pages/homeIndex/homeIndex&id=" + id.value + "&can=true&tabBarId=" + backId.value + "&from=" + from.value + "&cateId=" + cateId.value + "&first=1&catesId=" + catesId.value + "&ad=true&sourceType=video",
          // path:'/pages_details/video_details/video_details' + "?" +
          // 'backPage=/pages/homeIndex/homeIndex' + '&id=' + id.value + "&can=true" +
          //  '&from=' + from.value + '&cateId=' + cateId.value + "&catesId="+catesId.value,
          imageUrl: shareImg.value ? "https://xcx.wujingchuanmei.com/api" + shareImg.value : null
        };
      } else {
        common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:1896", "分享");
        return {
          title: shareTitle.value || title.value,
          path: "/pages_details/video_details/adPlace?type=noTabBar&share=true&backPage=/pages/video/video&id=" + id.value + "&can=true&tabBarId=" + backId.value + "&from=" + from.value + "&cateId=" + cateId.value + "&first=1&catesId=" + catesId.value + "&ad=true&sourceType=video",
          imageUrl: shareImg.value ? "https://xcx.wujingchuanmei.com/api" + shareImg.value : null
        };
      }
    });
    common_vendor.onShareTimeline(() => {
      let c = false;
      getApp().globalData.backPath.forEach((ele) => {
        if (ele.configKey == "video_detail") {
          c = true;
        }
      });
      common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:1928", from.value, cateId.value, "配置分享");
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
        common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:1956", "返回");
        return {
          title: shareTitle.value || title.value,
          query: "/pages/index/index?path=/pages_details/video_details/adPlace&type=noTabBar&share=true&backPage=" + a + "&id=" + id.value + "&can=true&tabBarId=" + id1 + "&from=" + from.value + "&cateId=" + cateId.value + "&first=1&catesId=" + catesId.value + "&ad=true&sourceType=video",
          imageUrl: shareImg.value ? "https://xcx.wujingchuanmei.com/api" + shareImg.value : null
        };
      } else if (from.value == "home") {
        common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:1981", "首页");
        return {
          title: shareTitle.value || title.value,
          query: "/pages_details/video_details/adPlace?type=noTabBar&backPage=/pages/homeIndex/homeIndex&id=" + id.value + "&can=true&tabBarId=" + backId.value + "&from=" + from.value + "&cateId=" + cateId.value + "&first=1&catesId=" + catesId.value + "&ad=true&sourceType=video",
          // path:'/pages_details/video_details/video_details' + "?" +
          // 'backPage=/pages/homeIndex/homeIndex' + '&id=' + id.value + "&can=true" +
          //  '&from=' + from.value + '&cateId=' + cateId.value + "&catesId="+catesId.value,
          imageUrl: shareImg.value ? "https://xcx.wujingchuanmei.com/api" + shareImg.value : null
        };
      } else {
        common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:2006", "分享");
        return {
          title: shareTitle.value || title.value,
          query: "/pages_details/video_details/adPlace?type=noTabBar&share=true&backPage=/pages/video/video&id=" + id.value + "&can=true&tabBarId=" + backId.value + "&from=" + from.value + "&cateId=" + cateId.value + "&first=1&catesId=" + catesId.value + "&ad=true&sourceType=video",
          imageUrl: shareImg.value ? "https://xcx.wujingchuanmei.com/api" + shareImg.value : null
        };
      }
    });
    const isShow = common_vendor.ref(false);
    const isShow0 = common_vendor.ref(false);
    const adTimer = common_vendor.ref(true);
    const isHidden = common_vendor.ref(true);
    function loadCb(e) {
      common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:2059", e, getApp().globalData.firstEnter);
      let d = {
        type: 12,
        code: 10
      };
      utils_api.sendDebug(d).then((data) => {
      });
    }
    function quitCb() {
      common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:2077", "quit");
      isShow.value = false;
      let d = {
        type: 12,
        code: 11
      };
      utils_api.sendDebug(d).then((data) => {
      });
    }
    function loadCb1(e) {
      common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:2087", "三方加载", e);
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
      agreePlay.value = true;
      if (videoContent.value) {
        videoContent.value.play();
      }
      count++;
      let d = {
        type: 14,
        code: 11
      };
      utils_api.sendDebug(d).then((data) => {
      });
    }
    function quitCb0() {
      common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:2111", "退出0");
      isShow0.value = false;
      cancelPop();
    }
    function errorCb0(error) {
      common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:2117", error, "显示失败");
      isShow0.value = false;
      agreePlay.value = true;
      if (videoContent.value) {
        videoContent.value.play();
      }
      count++;
      let d = {
        type: 14,
        code: error.detail.errCode
      };
      utils_api.sendDebug(d).then((data) => {
      });
    }
    let firstShow = common_vendor.ref(true);
    function beforeLeave() {
      common_vendor.index.__f__("log", "at pages_details/video_details/video_details.vue:2134", "回退");
      topNav.value.f_navBack();
    }
    common_vendor.ref([{
      id: 1,
      url: "",
      play: false,
      title: ""
    }, {
      id: 2,
      url: "",
      play: false,
      title: ""
    }, {
      id: 3,
      url: "",
      play: false,
      title: ""
    }]);
    const curId = common_vendor.ref(0);
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.unref(firstShow) && advScreenEnter.value.status == 1 && advScreenEnter.value.time != 0
      }, common_vendor.unref(firstShow) && advScreenEnter.value.status == 1 && advScreenEnter.value.time != 0 ? common_vendor.e({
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
        w: common_vendor.sr(topNav, "0fd58b55-3", {
          "k": "topNav"
        }),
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
        C: advS.value.finish
      }, advS.value.finish ? common_vendor.e({
        D: tentId.value || videoSrc.value,
        E: !half.value && curId.value === 1,
        F: advS.value.advId,
        G: common_vendor.o(onAdplay),
        H: common_vendor.o(onAdload),
        I: common_vendor.o(onAdclose),
        J: common_vendor.o(onAderror),
        K: videoH.value,
        L: common_vendor.o(loadVideo),
        M: common_vendor.o(($event) => onVideoTimeUpdate($event)),
        N: common_vendor.o(playVideo),
        O: half.value && isShowPlay.value
      }, half.value && isShowPlay.value ? {
        P: common_vendor.t(halfO.value.title),
        Q: common_vendor.o(f_clickPlay)
      } : {}) : {}, {
        R: common_vendor.t(title.value),
        S: common_vendor.p({
          name: "logo-wechat",
          size: "32rpx"
        }),
        T: common_vendor.p({
          name: "logo-wechat",
          size: "32rpx"
        }),
        U: advRefresh.value
      }, advRefresh.value ? common_vendor.e({
        V: advB.value.typeAd == 0 && advB.value.advId
      }, advB.value.typeAd == 0 && advB.value.advId ? {
        W: advB.value.advId,
        X: common_vendor.o(adLoad1),
        Y: common_vendor.o(adError1)
      } : {}, {
        Z: advB.value.typeAd == 1
      }, advB.value.typeAd == 1 ? {
        aa: common_vendor.unref(adAppid),
        ab: common_vendor.o(adLoad2),
        ac: common_vendor.o(adError2),
        ad: [7, 8][Math.floor(Math.random() * 2)]
      } : {}) : {}, {
        ae: advScreen.value.intervalNum == 0 || number.value % (advScreen.value.intervalNum + 1) != 0,
        af: advScreen.value.intervalNum != 0 && number.value % (advScreen.value.intervalNum + 1) == 0
      }, advScreen.value.intervalNum != 0 && number.value % (advScreen.value.intervalNum + 1) == 0 ? common_vendor.e({
        ag: advScreen.value.typeAd == 0 && advScreen.value.advId
      }, advScreen.value.typeAd == 0 && advScreen.value.advId ? {
        ah: advScreen.value.advId,
        ai: common_vendor.o(adLoad1),
        aj: common_vendor.o(adError1)
      } : {}, {
        ak: advScreen.value.typeAd == 1
      }, advScreen.value.typeAd == 1 ? {
        al: common_vendor.unref(adAppid),
        am: common_vendor.o(adLoad2),
        an: common_vendor.o(adError2)
      } : {}) : {}, {
        ao: scrollTop.value,
        ap: common_vendor.o(f_scroll),
        aq: common_vendor.o(($event) => next1($event)),
        ar: current.value,
        as: popupVisible.value
      }, popupVisible.value ? {
        at: common_vendor.t(countDown.value),
        av: common_vendor.o(($event) => cancelPop(1)),
        aw: common_vendor.o(playAdward)
      } : {}, {
        ax: pop2.value
      }, pop2.value ? {
        ay: common_vendor.o(leave2),
        az: common_vendor.o(cancel2)
      } : {}, {
        aA: mask.value
      }, mask.value ? {
        aB: common_assets._imports_0$1,
        aC: common_vendor.o(f_play)
      } : {}, {
        aD: common_vendor.o(beforeLeave)
      });
    };
  }
});
_sfc_main.__runtimeHooks = 6;
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages_details/video_details/video_details.js.map
