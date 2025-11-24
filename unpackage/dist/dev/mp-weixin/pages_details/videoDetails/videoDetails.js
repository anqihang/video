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
  const _component_t_icon = common_vendor.resolveComponent("t-icon");
  const _component_t_image = common_vendor.resolveComponent("t-image");
  (_component_coral_adv + _easycom_ax_topNav2 + _component_t_icon + _component_t_image)();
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
  __name: "videoDetails",
  setup(__props) {
    common_vendor.inject("model");
    const appId = common_vendor.ref(null);
    appId.value = common_vendor.wx$1.getAccountInfoSync().miniProgram.appId;
    const adAppid = getApp().globalData.adAppid;
    const title = common_vendor.ref("");
    const updataTime = common_vendor.ref("");
    const num = common_vendor.ref({
      read: 0,
      like: 0
    });
    const videoShow = common_vendor.ref(true);
    const id = common_vendor.ref(null);
    common_vendor.ref(false);
    const suggestList = common_vendor.ref([]);
    const isFromShare = common_vendor.ref(false);
    const backPage = common_vendor.ref(null);
    const vid = common_vendor.ref("");
    const videoSrc = common_vendor.ref(null);
    const rewardAdv = common_vendor.ref(null);
    function f_adLoad(type) {
      getApp().globalData.agreeShow = false;
      let d = {
        type,
        appId: appId.value,
        code: 0
      };
      utils_api.sendDebug(d).then((data) => {
      });
    }
    function f_adError(e, type) {
      let d = {
        type,
        appId: appId.value,
        code: e.detail.errCode
      };
      utils_api.sendDebug(d).then((data) => {
      });
    }
    const advReward = common_vendor.ref({
      time: 0,
      title: "",
      id: "",
      status: 0,
      every: null
    });
    const popupVisible = common_vendor.ref(false);
    const pop2 = common_vendor.ref(false);
    const agreePlay = common_vendor.ref(true);
    const videoContent = common_vendor.ref(null);
    videoContent.value = common_vendor.index.createVideoContext("video1");
    let count = 0;
    function createReward() {
      if (common_vendor.wx$1.createRewardedVideoAd) {
        if (rewardAdv.value) {
          rewardAdv.value = null;
        }
        rewardAdv.value = common_vendor.wx$1.createRewardedVideoAd({
          adUnitId: advReward.value.id
        });
        rewardAdv.value.onLoad(() => {
          common_vendor.index.__f__("log", "at pages_details/videoDetails/videoDetails.vue:287", "激励广告加载成功");
        });
        rewardAdv.value.onError((err) => {
          let d = {
            type: 4,
            appId: appId.value,
            code: err.detail.errCode
          };
          utils_api.sendDebug(d).then((dat) => {
          });
          common_vendor.index.__f__("log", "at pages_details/videoDetails/videoDetails.vue:296", "onError event emit", err);
          agreePlay.value = true;
          if (videoContent.value) {
            common_vendor.index.__f__("log", "at pages_details/videoDetails/videoDetails.vue:299", "继续播放");
            videoContent.value.play();
          }
          count++;
        });
        rewardAdv.value.onClose((res) => {
          common_vendor.index.__f__("log", "at pages_details/videoDetails/videoDetails.vue:305", "onClose event emit", res);
          if (res && res.isEnded || !agreeOver) {
            let d = {
              type: 4,
              appId: appId.value,
              code: 0
            };
            utils_api.sendDebug(d).then((dat) => {
            });
            agreePlay.value = true;
            common_vendor.index.__f__("log", "at pages_details/videoDetails/videoDetails.vue:316", "播放");
            if (videoContent.value) {
              videoContent.value.play();
            }
            count++;
          }
        });
      }
    }
    function showReward() {
      rewardAdv.value.show().catch(() => {
        common_vendor.index.__f__("log", "at pages_details/videoDetails/videoDetails.vue:328", "load");
        rewardAdv.value.load().then(() => {
          rewardAdv.value.show();
          let d = {
            type: 4,
            appId: appId.value,
            code: 0
          };
          utils_api.sendDebug(d).then((dat) => {
          });
        }).catch((err) => {
          let d = {
            type: 4,
            appId: appId.value,
            code: err.detail.errCode
          };
          utils_api.sendDebug(d).then((dat) => {
          });
          common_vendor.index.__f__("log", "at pages_details/videoDetails/videoDetails.vue:348", "激励视频广告加载失败");
          agreePlay.value = true;
          if (videoContent.value) {
            videoContent.value.play();
          }
          count++;
        });
      });
    }
    const agreeOver = getApp().globalData.videoPlayLimit;
    function cancelPop() {
      popupVisible.value = false;
      if (agreeOver) {
        pop2.value = true;
      } else {
        agreePlay.value = true;
        if (videoContent.value) {
          videoContent.value.play();
        }
        count++;
      }
    }
    function enterPop() {
      popupVisible.value = false;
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
      f_refresh();
    }
    function playVideo() {
      common_vendor.index.__f__("log", "at pages_details/videoDetails/videoDetails.vue:421", agreePlay.value, "agree");
      if (agreePlay.value)
        ;
      else {
        videoContent.value.pause();
        popupVisible.value = true;
      }
    }
    const backId = common_vendor.ref(null);
    const cateId = common_vendor.ref("");
    const from = common_vendor.ref("");
    const topH = common_vendor.ref(null);
    common_vendor.onLoad((res) => {
      if (!getApp().globalData.had) {
        utils_showTabBar.f_showTabBar();
        common_vendor.index.__f__("log", "at pages_details/videoDetails/videoDetails.vue:436", 11);
      }
      topH.value = getApp().globalData.top;
      if (!res.can) {
        utils_api.getTabBarList({
          appId: appId.value
        }).then((data) => {
          try {
            data.xcxPageList.forEach((element) => {
              if (element.pageType == "2") {
                let shareTabBarId = element.id;
                const info = "path=/pages_details/videoDetails/videoDetails&type=noTabBar&share=true&backPage=/pages/video/video&id=" + res.id + "&can=true&tabBarId=" + shareTabBarId;
                utils_share.share(info);
                throw new Error();
              }
            });
          } catch (e) {
          }
        });
      }
      cateId.value = res.cateId;
      from.value = res.from;
      common_vendor.index.__f__("log", "at pages_details/videoDetails/videoDetails.vue:479", res, "res");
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
    const advRefresh = common_vendor.ref(false);
    function onAdplay(e) {
      common_vendor.index.__f__("log", "at pages_details/videoDetails/videoDetails.vue:499", "onAdplay", e);
      if (e.detail.type == "begin") {
        advRefresh.value = false;
      }
      if (e.detail.type == "end") {
        advRefresh.value = true;
        getApp().globalData.agreeShow = true;
      }
    }
    function onAdload(e) {
      getApp().globalData.agreeShow = false;
      common_vendor.index.__f__("log", "at pages_details/videoDetails/videoDetails.vue:511", "onAdload", e);
    }
    function onAdclose(e) {
      getApp().globalData.agreeShow = true;
      common_vendor.index.__f__("log", "at pages_details/videoDetails/videoDetails.vue:517", "onAdclose", e);
      advRefresh.value = true;
    }
    function onAderror(e) {
      getApp().globalData.agreeShow = true;
      common_vendor.index.__f__("log", "at pages_details/videoDetails/videoDetails.vue:523", "onAdError", e);
      advRefresh.value = true;
    }
    const tentId = common_vendor.ref(null);
    const nextId = common_vendor.ref(null);
    function returnData(data) {
      shareTitle.value = data.xcxVideo.shareTitle;
      shareImg.value = data.xcxVideo.sharePic || data.xcxVideo.icon;
      num.value.read = data.xcxVideo.playNum + data.xcxVideo.readNum;
      getApp().globalData.playNum++;
      nextId.value = data.nextId;
      vid.value = data.xcxVideo.videoUrl;
      if (vid.value) {
        vid.value = vid.value.trim();
      }
      videoSrc.value = data.xcxVideo.video;
      let http = new RegExp(/http/);
      if (http.test(videoSrc.value)) {
        common_vendor.index.__f__("log", "at pages_details/videoDetails/videoDetails.vue:547", "http");
      } else {
        videoSrc.value = "https://xcx.wujingchuanmei.com/api" + videoSrc.value;
      }
      title.value = data.xcxVideo.title;
      updataTime.value = data.xcxVideo.createTime;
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
            let a = reg.exec(data2);
            let b = reg1.exec(data2);
            let c;
            let d;
            while ((c = reg2.exec(data2)) != null) {
              d = c;
            }
            let e = d[1] + a[1] + "?vkey=" + b[1];
            tentId.value = e;
            let videoS = setTimeout(() => {
              videoShow.value = false;
              clearTimeout(videoS);
            }, 500);
            common_vendor.index.__f__("log", "at pages_details/videoDetails/videoDetails.vue:583", "链接");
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
    const page = common_vendor.ref({
      pageNum: 1,
      pageSize: 5
    });
    function f_getVideoInfo(o) {
      common_vendor.index.__f__("log", "at pages_details/videoDetails/videoDetails.vue:604", getApp().globalData.playNum);
      utils_api.getVideoInfo(id.value).then((res) => {
        common_vendor.index.__f__("log", "at pages_details/videoDetails/videoDetails.vue:620", res, "info");
        returnData(res);
      });
      utils_api.getVideoList({
        appId: appId.value,
        page: page.value
      }).then((res) => {
        common_vendor.index.__f__("log", "at pages_details/videoDetails/videoDetails.vue:627", res, "list");
        suggestList.value = res.videoList;
        if (suggestList.length > 0) {
          suggestList.value.forEach((item) => {
            item.icon = item.icon.split(",")[0];
          });
        }
      });
    }
    let start = false;
    function onVideoTimeUpdate(e) {
      if (advReward.value.status == 0 || !advReward.value.status) {
        count++;
      }
      if (Math.floor(e.detail.currentTime) == 0) {
        start = true;
      }
      if (count == 0 && getApp().globalData.playNum % advReward.value.every == 0 && getApp().globalData.playNum != 0 && start) {
        if (e.detail.currentTime > advReward.value.time) {
          videoContent.value.pause();
          agreePlay.value = false;
          start = false;
          popupVisible.value = true;
        }
        if (!agreePlay.value) {
          common_vendor.index.__f__("log", "at pages_details/videoDetails/videoDetails.vue:654", 1);
        }
      }
    }
    const advS = common_vendor.ref({
      status: null,
      advId: null,
      finish: false
    });
    const advT = common_vendor.ref({
      status: null,
      advId: null,
      type: null,
      typeAd: null
    });
    const advB = common_vendor.ref({
      status: null,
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
      timer: null
    });
    function f_getAdv(o) {
      utils_api.Adv(o).then((res) => {
        let typeT = null;
        let typeB = null;
        res.advertPlaceConfigs.forEach((element) => {
          if (element.title == "top_vid") {
            typeT = element.advertTypeId;
            advT.value.status = element.status;
            advT.value.type = element.advertTypeId;
          }
          if (element.title == "bottom_vid") {
            typeB = element.advertTypeId;
            advB.value.status = element.status;
            advB.value.type = element.advertTypeId;
          }
        });
        res.advertTypes.forEach((element) => {
          if (typeT == element.type) {
            advT.value.advId = element.content.trim();
            advT.value.typeAd = element.typeAd;
          }
          if (typeB == element.type) {
            advB.value.advId = element.content.trim();
            advB.value.typeAd = element.typeAd;
          }
          if (element.type == 2) {
            advC.value.status = element.status;
            advC.value.advId = element.content.trim();
            advC.value.intervalNum = element.intervalNum;
          }
          if (element.type == 4) {
            advReward.value.id = element.content.trim();
            advReward.value.time = element.intervalNum;
            advReward.value.title = element.title;
            advReward.value.status = element.status;
            advReward.value.every = element.num;
            advReward.value.typeAd = element.typeAd;
            if (advReward.value.typeAd == 0) {
              createReward();
            }
          }
          if (element.type == 5) {
            advS.value.status = element.status;
            advS.value.advId = element.content.trim();
          }
        });
        advS.value.finish = true;
        if (advC.value.status) {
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
      f_getAdv({
        appId: appId.value
      });
      common_vendor.wx$1.hideShareMenu({
        menus: ["shareTimeline"]
      });
      if (advC.value.interstitialAd) {
        utils_adv.showAdv(advC.value);
      }
      common_vendor.index.__f__("log", "at pages_details/videoDetails/videoDetails.vue:772", getApp().globalData.bottom, "这里");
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
      getApp().globalData.playNum = 0;
      if (advC.value.typeAd == 1) {
        adTimer.value = false;
      }
    });
    const scrollTop = common_vendor.ref(null);
    const oldScrollTop = common_vendor.ref(null);
    function f_scroll(e) {
      oldScrollTop.value = e.detail.scrollTop;
    }
    function f_refresh(item) {
      if (!item) {
        agreePlay.value = true;
        count = 0;
        advRefresh.value = false;
        start = false;
        const all = common_vendor.ref(true);
        for (let s in suggestList.value) {
          common_vendor.index.__f__("log", "at pages_details/videoDetails/videoDetails.vue:815", suggestList.value[s], s - 0 + 1, id.value);
          if (id.value == suggestList.value[s - 0].id) {
            id.value = suggestList.value[s - 0 + 1].id;
            all.value = false;
            break;
          }
        }
        if (all.value) {
          id.value = suggestList.value[0].id;
        }
        utils_api.getVideoInfo(id.value).then((res) => {
          returnData(res);
        });
      } else {
        agreePlay.value = true;
        count = 0;
        advRefresh.value = false;
        start = false;
        utils_api.getVideoInfo(item.id).then((res) => {
          returnData(res);
        });
        id.value = item.id;
      }
      scrollTop.value = oldScrollTop.value;
      let timer = setTimeout(() => {
        scrollTop.value = 0;
        clearTimeout(timer);
      }, 100);
    }
    const bottomLimit = common_vendor.ref(true);
    function scrollBottom(e) {
      if (bottomLimit.value) {
        common_vendor.index.__f__("log", "at pages_details/videoDetails/videoDetails.vue:853", "触底了");
        bottomLimit.value = false;
        page.value.pageNum++;
        utils_api.getVideoList({
          appId: appId.value,
          page: page.value
        }).then((res) => {
          suggestList.value = suggestList.value.concat(res.videoList);
          if (suggestList.length > 0) {
            suggestList.value.forEach((item) => {
              item.icon = item.icon.split(",")[0];
            });
          }
          if (res.videoList.length < page.value.pageSize) {
            bottomLimit.value = false;
          } else {
            bottomLimit.value = true;
          }
        });
      }
    }
    const videoH = common_vendor.ref(null);
    function loadVideo(e) {
      let w;
      common_vendor.index.getSystemInfo({
        success(sys) {
          common_vendor.index.__f__("log", "at pages_details/videoDetails/videoDetails.vue:880", sys);
          w = sys.screenWidth;
          videoH.value = e.detail.height / e.detail.width * (w - 10) + "px";
        }
      });
    }
    const shareTitle = common_vendor.ref(null);
    const shareImg = common_vendor.ref(null);
    common_vendor.onShareAppMessage(() => {
      let c = false;
      getApp().globalData.backPath.forEach((ele) => {
        if (ele.configKey == "videoDetail") {
          c = true;
        }
      });
      if (getApp().globalData.backPath.length > 0 && c) {
        let a;
        let b;
        let id1;
        getApp().globalData.backPath.forEach((ele) => {
          if (ele.configKey == "videoDetails") {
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
        common_vendor.index.__f__("log", "at pages_details/videoDetails/videoDetails.vue:932", "配置分享");
        return {
          title: shareTitle.value || title.value,
          path: "/pages/index/index?path=/pages_details/video_details/video_details&type=noTabBar&share=true&backPage=" + a + "&id=" + id.value + "&can=true&tabBarId=" + id1 + "&from=" + from.value + "&cateId=" + cateId.value,
          imageUrl: shareImg.value ? "https://xcx.wujingchuanmei.com/api" + shareImg.value : null
        };
      } else if (from.value == "home") {
        return {
          title: shareTitle.value || title.value,
          path: "/pages/index/index?path=/pages_details/videoDetails/videoDetails&type=noTabBar&share=true&backPage=/pages/homeIndex/homeIndex&id=" + id.value + "&can=true&tabBarId=" + backId.value + "&from=" + from.value + "&cateId=" + cateId.value,
          imageUrl: shareImg.value ? "https://xcx.wujingchuanmei.com/api" + shareImg.value : null
          // path: '/pages/index/index?' + 'path=/pages_details/video_details/video_details' + '&type=noTabBar' +
          // 	'&share=true' + '&backPage=/pages/video/video' + '&id=' + id.value + "&can=true" + "&tabBarId=" +
          // 	backId.value+'&from='+from.value+'&cateId=' +cateId.value,
        };
      } else {
        return {
          title: shareTitle.value || title.value,
          // path: '/pages/index/index?' + 'path=/pages_details/video_details/video_details' + '&type=noTabBar' +
          // 	'&share=true' + '&backPage=/pages/homeIndex/homeIndex' + '&id=' + id.value + "&can=true" + "&tabBarId=" +
          // 	backId.value+'&from='+from.value+'&cateId=' +cateId.value,
          path: "/pages/index/index?path=/pages_details/videoDetails/videoDetails&type=noTabBar&share=true&backPage=/pages/video/video&id=" + id.value + "&can=true&tabBarId=" + backId.value + "&from=" + from.value + "&cateId=" + cateId.value,
          imageUrl: shareImg.value ? "https://xcx.wujingchuanmei.com/api" + shareImg.value : null
        };
      }
    });
    const isShow = common_vendor.ref(false);
    const isShow0 = common_vendor.ref(false);
    const adTimer = common_vendor.ref(true);
    const isHidden = common_vendor.ref(true);
    function loadCb(e) {
      common_vendor.index.__f__("log", "at pages_details/videoDetails/videoDetails.vue:1005", e, getApp().globalData.firstEnter);
      let d = {
        type: 12,
        code: 10
      };
      utils_api.sendDebug(d).then((data) => {
      });
    }
    function quitCb() {
      common_vendor.index.__f__("log", "at pages_details/videoDetails/videoDetails.vue:1018", "quit");
      isShow.value = false;
      let d = {
        type: 12,
        code: 11
      };
      utils_api.sendDebug(d).then((data) => {
      });
    }
    function loadCb1(e) {
      common_vendor.index.__f__("log", "at pages_details/videoDetails/videoDetails.vue:1028", "load1", e);
      let d = {
        type: 14,
        code: 10
      };
      utils_api.sendDebug(d).then((data) => {
      });
    }
    function finishedCb0() {
      common_vendor.index.__f__("log", "at pages_details/videoDetails/videoDetails.vue:1037", "完成0");
      isShow0.value = false;
      agreePlay.value = true;
      common_vendor.index.__f__("log", "at pages_details/videoDetails/videoDetails.vue:1040", "下发奖励");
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
      common_vendor.index.__f__("log", "at pages_details/videoDetails/videoDetails.vue:1053", "退出0");
      isShow0.value = false;
      cancelPop();
    }
    function errorCb0(error) {
      common_vendor.index.__f__("log", "at pages_details/videoDetails/videoDetails.vue:1059", error, "显示失败");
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
        m: videoShow.value
      }, videoShow.value ? {} : {}, {
        n: common_vendor.p({
          name: title.value,
          back: true,
          isShare: isFromShare.value,
          backId: backId.value,
          backPage: backPage.value
        }),
        o: advRefresh.value
      }, advRefresh.value ? common_vendor.e({
        p: advT.value.typeAd == 0 && advT.value.status == 1 && advT.value.advId && advT.value.type == 1
      }, advT.value.typeAd == 0 && advT.value.status == 1 && advT.value.advId && advT.value.type == 1 ? {
        q: advT.value.advId,
        r: common_vendor.o(($event) => f_adLoad(1)),
        s: common_vendor.o(($event) => f_adError($event, 1))
      } : {}, {
        t: advT.value.typeAd == 0 && advT.value.status == 1 && advT.value.advId && advT.value.type == 3
      }, advT.value.typeAd == 0 && advT.value.status == 1 && advT.value.advId && advT.value.type == 3 ? {
        v: common_vendor.o(($event) => f_adLoad(3)),
        w: common_vendor.o(($event) => f_adError($event, 3)),
        x: advT.value.advId
      } : {}, {
        y: advT.value.typeAd == 1 && advT.value.status == 1
      }, advT.value.typeAd == 1 && advT.value.status == 1 ? {
        z: common_vendor.unref(adAppid),
        A: advT.value.type == 1 ? 1 : 10
      } : {}) : {}, {
        B: common_vendor.t(title.value),
        C: advS.value.finish
      }, advS.value.finish ? common_vendor.e({
        D: tentId.value || videoSrc.value
      }, tentId.value || videoSrc.value ? {
        E: tentId.value || videoSrc.value,
        F: advS.value.advId,
        G: common_vendor.o(onAdplay),
        H: common_vendor.o(onAdload),
        I: common_vendor.o(onAdclose),
        J: common_vendor.o(onAderror),
        K: videoH.value,
        L: common_vendor.o(loadVideo),
        M: common_vendor.o(($event) => onVideoTimeUpdate($event)),
        N: common_vendor.o(playVideo)
      } : {}) : {}, {
        O: common_vendor.p({
          name: "logo-wechat",
          size: "48rpx"
        }),
        P: common_vendor.p({
          name: "logo-wechat",
          size: "48rpx"
        }),
        Q: advRefresh.value
      }, advRefresh.value ? common_vendor.e({
        R: advB.value.typeAd == 0 && advB.value.status == 1 && advB.value.advId && advB.value.type == 1
      }, advB.value.typeAd == 0 && advB.value.status == 1 && advB.value.advId && advB.value.type == 1 ? {
        S: advB.value.advId,
        T: common_vendor.o(($event) => f_adLoad(1)),
        U: common_vendor.o(($event) => f_adError($event, 1))
      } : {}, {
        V: advB.value.typeAd == 0 && advB.value.status == 1 && advB.value.advId && advB.value.type == 3
      }, advB.value.typeAd == 0 && advB.value.status == 1 && advB.value.advId && advB.value.type == 3 ? {
        W: common_vendor.o(($event) => f_adLoad(3)),
        X: common_vendor.o(($event) => f_adError($event, 3)),
        Y: advB.value.advId
      } : {}, {
        Z: advB.value.typeAd == 1 && advB.value.status == 1
      }, advB.value.typeAd == 1 && advB.value.status == 1 ? {
        aa: common_vendor.unref(adAppid),
        ab: advB.value.type == 1 ? 1 : 10
      } : {}) : {}, {
        ac: suggestList.value
      }, suggestList.value ? {
        ad: common_vendor.f(suggestList.value, (item, index, i0) => {
          return {
            a: "366856b7-7-" + i0,
            b: common_vendor.p({
              src: "https://xcx.wujingchuanmei.com/api" + item.icon,
              mode: "aspectFill",
              shape: "round",
              ariaLabel: "img"
            }),
            c: common_vendor.t(item.title),
            d: common_vendor.t(item.playNum + item.readNum > 1e4 ? parseInt((item.playNum + item.readNum) / 1e4) + "W+" : item.playNum + item.readNum),
            e: common_vendor.o(($event) => f_refresh(item), index),
            f: index
          };
        }),
        ae: common_assets._imports_0$2
      } : {}, {
        af: scrollTop.value,
        ag: common_vendor.o(($event) => scrollBottom(_ctx.item)),
        ah: common_vendor.o(f_scroll),
        ai: topH.value,
        aj: popupVisible.value
      }, popupVisible.value ? {
        ak: common_vendor.t(advReward.value.title),
        al: common_vendor.o(cancelPop),
        am: common_vendor.o(enterPop)
      } : {}, {
        an: pop2.value
      }, pop2.value ? {
        ao: common_vendor.o(leave2),
        ap: common_vendor.o(cancel2)
      } : {});
    };
  }
});
_sfc_main.__runtimeHooks = 2;
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages_details/videoDetails/videoDetails.js.map
