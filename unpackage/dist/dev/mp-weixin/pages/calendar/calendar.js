"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_api = require("../../utils/api.js");
const utils_adv = require("../../utils/adv.js");
const pages_calendar_index = require("./index.js");
const utils_share = require("../../utils/share.js");
const utils_popAdv = require("../../utils/popAdv.js");
const common_lunar = require("../../common/lunar.js");
const utils_showTabBar = require("../../utils/showTabBar.js");
if (!Array) {
  const _component_coral_adv = common_vendor.resolveComponent("coral-adv");
  const _easycom_ax_topNav2 = common_vendor.resolveComponent("ax-topNav");
  const _easycom_ax_tabBar2 = common_vendor.resolveComponent("ax-tabBar");
  (_component_coral_adv + _easycom_ax_topNav2 + _easycom_ax_tabBar2)();
}
const _easycom_ax_topNav = () => "../../components/ax-topNav/ax-topNav.js";
const _easycom_ax_tabBar = () => "../../components/ax-tabBar/ax-tabBar.js";
if (!Math) {
  (_easycom_ax_topNav + Calendar + _easycom_ax_tabBar)();
}
const Calendar = () => "../../components/Li-Calendar/Li-Calendar.js";
const __default__ = {
  components: {
    Calendar
  },
  data() {
    return {
      time: "",
      currentDay: (/* @__PURE__ */ new Date()).getDate(),
      selectDay: "",
      dayStr: "",
      weekStr: "",
      yearStr: "",
      yi: "",
      ji: ""
    };
  },
  created() {
    let curDate = /* @__PURE__ */ new Date();
    this.selectDay = curDate.getFullYear() + "/" + (curDate.getMonth() + 1) + "/" + curDate.getDate();
    this.render();
  },
  onLoad() {
  },
  onReady() {
  },
  onShow() {
  },
  methods: {
    render(setDateStr) {
      common_vendor.index.__f__("info", "at pages/calendar/calendar.vue:123", "开始进行首页下数据渲染:" + setDateStr);
      let dd = setDateStr ? new Date(setDateStr) : new Date(this.selectDay);
      let d = common_lunar.Lunar.fromDate(dd);
      this.dayStr = d.getMonthInChinese() + "月" + d.getDayInChinese();
      this.yearStr = d.getYearInGanZhi() + "(" + d.getYearShengXiao() + ")年";
      this.weekStr = "星期" + d.getWeekInChinese();
      this.ji = d.getDayJi().join(" ");
      this.yi = d.getDayYi().join(" ");
    },
    dayChange(data) {
      this.selectDay = data.time;
      this.render(data.time);
      common_vendor.index.__f__("log", "at pages/calendar/calendar.vue:135", "日期选择变更", data);
      this.currentDay = data.day;
      common_vendor.index.__f__("log", "at pages/calendar/calendar.vue:137", this.currentDay, "curr");
    }
    // monthChange(data) {
    // 	uni.__f__('log','at pages/calendar/calendar.vue:141',"月份选择变更", data)
    // },
  }
};
const _sfc_main = /* @__PURE__ */ Object.assign(__default__, {
  __name: "calendar",
  setup(__props) {
    const showTabBar = getApp().globalData.showTabBar;
    const topTitle = common_vendor.ref("万年历");
    const appId = common_vendor.ref(null);
    appId.value = common_vendor.wx$1.getAccountInfoSync().miniProgram.appId;
    let tabBarId = common_vendor.ref(null);
    const adAppid = getApp().globalData.adAppid;
    function getTabBarId(item) {
      tabBarId.value = getApp().globalData.tabBarId;
      common_vendor.index.__f__("log", "at pages/calendar/calendar.vue:187", tabBarId, "TABid");
      f_getPage({
        appId: appId.value
      });
    }
    function f_getPage(o) {
      utils_api.getTabBarList(o).then((data) => {
        data.xcxPageList.forEach((element) => {
          if (element.pageType == "5" && element.id == tabBarId.value) {
            topTitle.value = element.xcxPage.siteTitle;
            tabBarId.value = element.id;
          }
        });
      });
    }
    const advT = common_vendor.ref({});
    const advM = common_vendor.ref({});
    const advB = common_vendor.ref({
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
        let typeT = null;
        let typeM = null;
        res.advertPlaceConfigs.forEach((element) => {
          if (element.title == "bottom_day") {
            type = element.advertTypeId;
            advB.value.status = element.status;
            advB.value.every = element.acticleCnt;
            advB.value.type = element.advertTypeId;
          }
          if (element.title == "top_day") {
            typeT = element.advertTypeId;
            advT.value.status = element.status;
            advT.value.every = element.acticleCnt;
            advT.value.type = element.advertTypeId;
          }
          if (element.title == "middle_day") {
            typeM = element.advertTypeId;
            advM.value.status = element.status;
            advM.value.every = element.acticleCnt;
            advM.value.type = element.advertTypeId;
          }
        });
        res.advertTypes.forEach((element) => {
          if (type == element.type) {
            advB.value.advId = element.content.trim();
            advB.value.typeAd = element.typeAd;
          }
          if (typeT == element.type) {
            advT.value.advId = element.content.trim();
            advT.value.typeAd = element.typeAd;
          }
          if (typeM == element.type) {
            advM.value.advId = element.content.trim();
            advM.value.typeAd = element.typeAd;
          }
          if (element.type == 2) {
            advC.value.status = element.status;
            advC.value.advId = element.content.trim();
            advC.value.intervalNum = element.intervalNum - 0;
            advC.value.typeAd = element.typeAd;
          }
          if (advC.value.status) {
            utils_adv.createAdv(advC.value);
          }
        });
      });
    }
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
          common_vendor.index.__f__("log", "at pages/calendar/calendar.vue:297", "arti");
          try {
            data.xcxPageList.forEach((element) => {
              if (element.pageType == "5") {
                let shareTabBarId = element.id;
                common_vendor.index.__f__("log", "at pages/calendar/calendar.vue:302", element, "ele");
                const info = "path=/pages/calendar/calendar&type=tabBar&share=true&can=true&tabBarId=" + shareTabBarId;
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
      f_getPage({
        appId: appId.value
      });
      holidays.value.nowMonth = (/* @__PURE__ */ new Date()).getMonth() + 1;
      holidays.value.nowYear = (/* @__PURE__ */ new Date()).getFullYear();
      pages_calendar_index.ca.initPageData(holidays);
    });
    common_vendor.onShow(() => {
      isHidden.value = false;
      setTimeout(() => {
        isHidden.value = true;
        adTimer.value = true;
        utils_popAdv.ad(advC, isShow, adTimer);
      }, 500);
      isShow.value = false;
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
      if (advC.value.interstitialAd) {
        utils_adv.showAdv(advC.value);
      }
    });
    const holidays = common_vendor.ref({
      title: "",
      desc: "",
      nowDate: /* @__PURE__ */ new Date(),
      isDown: false,
      nowMonth: "",
      nowYear: "",
      data: {
        ad: [],
        jiejiariData: {
          activeClass: "active",
          height: 0,
          time: 300,
          list: []
        },
        termData: {
          activeClass: "",
          height: 0,
          time: 300,
          list: []
        },
        hotData: {
          activeClass: "",
          height: 0,
          time: 300,
          list: []
        },
        allHolidays: []
      }
    });
    function monthChange(data) {
      common_vendor.index.__f__("log", "at pages/calendar/calendar.vue:382", "月份选择变更", data, "1");
      holidays.value.nowMonth = data.date.split("/")[1];
      holidays.value.nowYear = data.date.split("/")[0];
      common_vendor.index.__f__("log", "at pages/calendar/calendar.vue:385", holidays.value.nowMonth, "mo");
      pages_calendar_index.ca.initPageData(holidays);
      common_vendor.index.__f__("log", "at pages/calendar/calendar.vue:387", "22");
    }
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
    common_vendor.onShareAppMessage(() => {
      return {
        title: getApp().globalData.share.shareTitle || topTitle.value,
        path: "/pages/index/index?path=/pages/calendar/calendar&tabBarId=" + getApp().globalData.tabBarId,
        imageUrl: getApp().globalData.share.shareImg ? "https://xcx.wujingchuanmei.com/api" + getApp().globalData.share.shareImg : null
        // + '&type=tabBar' + '&share=true' + '&id=' +				newsObject.value.type,
      };
    });
    const isShow = common_vendor.ref(false);
    const adTimer = common_vendor.ref(true);
    const isHidden = common_vendor.ref(true);
    function loadCb(e) {
      common_vendor.index.__f__("log", "at pages/calendar/calendar.vue:417", e, getApp().globalData.firstEnter);
      let d = {
        type: 12,
        code: 10
      };
      utils_api.sendDebug(d).then((data) => {
      });
    }
    function errorCb(error) {
      common_vendor.index.__f__("log", "at pages/calendar/calendar.vue:425", error);
      let d = {
        type: 12,
        code: error.detail.errCode
      };
      utils_api.sendDebug(d).then((data) => {
      });
    }
    function quitCb() {
      common_vendor.index.__f__("log", "at pages/calendar/calendar.vue:439", "quit");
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
          name: topTitle.value
        }),
        h: advT.value.typeAd == 0 && advT.value.status == 1 && advT.value.advId && advT.value.type == 3
      }, advT.value.typeAd == 0 && advT.value.status == 1 && advT.value.advId && advT.value.type == 3 ? {
        i: advT.value.advId
      } : {}, {
        j: advT.value.typeAd == 0 && advT.value.status == 1 && advT.value.advId && advT.value.type == 1
      }, advT.value.typeAd == 0 && advT.value.status == 1 && advT.value.advId && advT.value.type == 1 ? {
        k: advT.value.advId
      } : {}, {
        l: advT.value.typeAd == 1 && advT.value.status == 1
      }, advT.value.typeAd == 1 && advT.value.status == 1 ? {
        m: common_vendor.unref(adAppid),
        n: advT.value.type == 3 ? 10 : 1
      } : {}, {
        o: common_vendor.o(_ctx.dayChange),
        p: common_vendor.o(monthChange),
        q: common_vendor.t(_ctx.currentDay),
        r: common_vendor.t(_ctx.dayStr),
        s: common_vendor.t(_ctx.weekStr),
        t: common_vendor.t(_ctx.yearStr),
        v: common_vendor.t(_ctx.yi),
        w: common_vendor.t(_ctx.ji),
        x: advM.value.typeAd == 0 && advM.value.status == 1 && advM.value.advId && advM.value.type == 3
      }, advM.value.typeAd == 0 && advM.value.status == 1 && advM.value.advId && advM.value.type == 3 ? {
        y: advM.value.advId
      } : {}, {
        z: advM.value.typeAd == 0 && advM.value.status == 1 && advM.value.advId && advM.value.type == 1
      }, advM.value.typeAd == 0 && advM.value.status == 1 && advM.value.advId && advM.value.type == 1 ? {
        A: advM.value.advId
      } : {}, {
        B: advM.value.typeAd == 1 && advM.value.status == 1
      }, advM.value.typeAd == 1 && advM.value.status == 1 ? {
        C: common_vendor.unref(adAppid),
        D: advM.value.type == 1 ? 1 : 10
      } : {}, {
        E: common_vendor.f(holidays.value.data.allHolidays, (item, k0, i0) => {
          return {
            a: common_vendor.t(item.name),
            b: common_vendor.t(item.date.replace("-", "月")),
            c: common_vendor.t(item.days),
            d: item.cur ? 1 : "",
            e: !item.cur && item.ju > 0 ? 1 : "",
            f: item.key
          };
        }),
        F: advB.value.typeAd == 0 && advB.value.status == 1 && advB.value.advId && advB.value.type == 3
      }, advB.value.typeAd == 0 && advB.value.status == 1 && advB.value.advId && advB.value.type == 3 ? {
        G: advB.value.advId
      } : {}, {
        H: advB.value.typeAd == 0 && advB.value.status == 1 && advB.value.advId && advB.value.type == 1
      }, advB.value.typeAd == 0 && advB.value.status == 1 && advB.value.advId && advB.value.type == 1 ? {
        I: advB.value.advId
      } : {}, {
        J: advB.value.typeAd == 1 && advB.value.status == 1
      }, advB.value.typeAd == 1 && advB.value.status == 1 ? {
        K: common_vendor.unref(adAppid),
        L: advB.value.type == 1 ? 1 : 10
      } : {}, {
        M: topH.value,
        N: bottomH.value,
        O: common_vendor.unref(showTabBar)
      }, common_vendor.unref(showTabBar) ? {
        P: common_vendor.o(getTabBarId),
        Q: common_vendor.unref(tabBarId),
        R: common_vendor.p({
          id: common_vendor.unref(tabBarId)
        })
      } : {});
    };
  }
});
_sfc_main.__runtimeHooks = 2;
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/calendar/calendar.js.map
