import {
	getTabBarList
} from "@/utils/api.js"
import {
	r
} from "/utils/util.js"
import {
	ref
} from "vue"
export const f_showTabBar = () => {
	getApp().globalData.had = true;
	console.log("showTabBar");
	let menuButtonInfo = uni.getMenuButtonBoundingClientRect();

	getApp().globalData.top = menuButtonInfo.bottom + 10 + 'px';

	let appId = wx.getAccountInfoSync().miniProgram.appId;
	getApp().globalData.appId = appId;

	getTabBarList({
		appId: appId
	}).then((data) => {
		getApp().globalData.tabBarList = data;
		//浮动框
		getApp().globalData.flashList = data.xcxFloatings;

		const _list = ref([]);
		data.xcxPageList.forEach((res) => {
			if (res.bottomStatus == '1') {
				_list.value.push(res);
			}
		})
		console.log(_list.value, '_____list');
		if (_list.value.length <= 1) { //单页面隐藏tabBar
			getApp().globalData.showTabBar = false;
			getApp().globalData.bottom = 0;
		} else {
			uni.getSystemInfo({
				success(e) {
					if (e.osName == 'ios') {
						getApp().globalData.bottom = '164rpx';
					} else {
						getApp().globalData.bottom = '130rpx';
					}
				}
			});
		}
	})
	uni.request({
		url: 'https://www.51wnl.com/WxProgram/GetAllConfig.ashx?appid=ios-wnl-free&appver=2&lastupdate=',
		data: {},
		method: 'GET',
		header: {
			"Content-Type": "application/json"
		}
	}).then((res) => {
		getApp().globalData.festivalData = JSON.parse(r.base64decode(res.data.msg.Festival_ZH_CN));
	})
}