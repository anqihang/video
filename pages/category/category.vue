<template>
	<view class="level1">
		<coral-adv v-if="advC.typeAd==1&&isHidden" :appid="adAppid" :type="4" :isshow="isShow" @loadCb="loadCb"
			@errorCb="errorCb" @quitCb="quitCb"></coral-adv>
		<view class="" style="position: fixed;top:0;"><ax-topNav :name="topTitle"></ax-topNav></view>
		<!-- name="分类" -->
		<view class="main" style="padding: 0 20rpx;" :style="{'margin-top':topH,'margin-bottom':bottomH}">
			<view class="search" style="padding:16rpx 0;">
				<t-search :value="search" placeholder="请输入搜索内容/关键字" shape="round" @blur="f_search($event)"
					style="width:100%;" />
				<!-- <input type="text" name="" id="" v-model="search" @input="f_search"> -->
			</view>
			<view class="" style="padding:16rpx;"><text>搜索热点</text></view>
			<view class="" style="width:100%;display: flex;flex-wrap: wrap;">
				<view v-for="(item, index) in categoryList" :key="index"
					style="width:50%;padding:10rpx 0;margin:10rpx 0;" @click="f_goSearchList(item)">
					<view class="" style="display: flex;">
						<view
							style="width:50rpx;aspect-ratio: 1 / 1;background-color: #fff;text-align: center;line-height: 50rpx;background-color: red;color:white;border-radius: 10rpx;;">
							{{ index + 1 }}
						</view>
						<view style="margin-left:10rpx;">{{ item.title }}</view>
					</view>
				</view>
				<view class="" style="width:100%;"><t-divider dashed content="已无更多数据" /></view>
			</view>
		</view>
		<view class="tabBar" style="position: fixed;bottom: 0;z-index:10;" v-if="showTabBar"><ax-tabBar :id="tabBarId"
				@setTabBarId="getTabBarId"></ax-tabBar></view>
		<!-- name="美文分类" -->
	</view>
</template>

<script>
	export default {
		data() {
			return {};
		},
	};
</script>
<script setup>
	import {
		categoryItems,
		Adv,
		getTabBarList,
	} from '../../utils/api.js';
	import {
		createAdv,
		clearTimer,
		showAdv,
	} from "../../utils/adv.js";
	import {
		onMounted,
		ref,
		inject,
	} from 'vue';
	import {
		onLoad,
		onShow,
		onHide,
		onUnload,
		onShareAppMessage,
	} from '@dcloudio/uni-app';
	import {
		share
	} from "/utils/share.js"
	import {
		f_showTabBar
	} from '../../utils/showTabBar.js';
	import ad from "../../utils/popAdv.js"
	// const appId = inject('appId');
	const appId = ref(null);
	appId.value = wx.getAccountInfoSync().miniProgram.appId;
	const showTabBar = getApp().globalData.showTabBar;
	let tabBarId = ref(null);

	function getTabBarId(item) {
		tabBarId.value = getApp().globalData.tabBarId;
		f_getPage({
			appId: appId.value
		});
	}
	//搜索内容
	const search = ref('');
	const categoryList = ref([]);

	function f_getCategoryItems(o) {
		categoryItems(o).then(data => {
			categoryList.value = data.articleCateList;
		});
	}
	//顶部标题
	const topTitle = ref(null);

	function f_getPage(o) {
		//获取tabBar列表
		getTabBarList(o).then((data) => {
			data.xcxPageList.forEach((element) => {
				if (element.pageType == "4" && element.id == tabBarId.value) {
					topTitle.value = element.xcxPage.siteTitle;
				}
			})
		})
	}
	//全局广告插屏广告
	const advC = ref({
		status: null,
		advId: null,
		intervalNum: null,
		interstitialAd: null,
		firstNow: false,
		timer: null,
		typeAd: null,
	});

	//获取广告
	function getAdv() {
		Adv({
			appId: appId.value,
		}).then(res => {
			res.advertPlaceConfigs.forEach(element => {});
			res.advertTypes.forEach(element => {
				if (element.type == 2) {
					advC.value.status = element.status;
					advC.value.advId = element.content.trim();
					advC.value.intervalNum = element.intervalNum;
					advC.value.typeAd = element.typeAd;
				}
			});
			if (advC.value.status && advC.value.typeAd == 0) {
				//todo
				createAdv(advC.value);
			}
		});
	}
	onShow(() => {
		isHidden.value = false;
		setTimeout(() => {
			isHidden.value = true;
			adTimer.value = true;
			ad(advC, isShow, adTimer);
		}, 500)
		isShow.value = false;

		uni.hideTabBar({
			animation: false,
		});
		wx.hideShareMenu({
			menus: ['shareTimeline']
		})
		getAdv({
			appId: appId.value,
		});
		tabBarId.value = getApp().globalData.tabBarId;
		if (advC.value.interstitialAd) {
			//todo
			showAdv(advC.value);
		}
	});
	onHide(() => {
		if (advC.value.typeAd == 0)
			clearTimer(advC.value);
		if (advC.value.typeAd == 1) {
			adTimer.value = false;
		}
	});
	onUnload(() => {
		if (advC.value.typeAd == 0)
			clearTimer(advC.value);
		if (advC.value.typeAd == 1) {
			adTimer.value = false;
		}
	});
	const topH = ref(null);
	const bottomH = ref(null);
	onLoad((res) => {
		if (!getApp().globalData.had) {
			f_showTabBar();
		}
		topH.value = getApp().globalData.top;
		bottomH.value = getApp().globalData.bottom;
		let rre = '';
		try {
			const re = getApp().globalData.options.replace(/\&/g, '","').replace(/\=/g, '":"');
			rre = JSON.parse('{"' + re + '"}');
		} catch (err) {}
		if (!rre.can) {
			getTabBarList({
				appId: appId.value
			}).then((data) => {
				console.log('arti');
				try {
					data.xcxPageList.forEach((element) => {
						if (element.pageType == "4") {
							let shareTabBarId = element.id;
							console.log(element, 'ele');
							const info = 'path=/pages/category/category' +
								'&type=tabBar' +
								'&share=true' + "&can=true" + "&tabBarId=" + shareTabBarId;
							share(info);
							throw new Error();
						}
					})
				} catch (e) {}
			})
		}


		if (getApp().globalData.firstPage) {
			advC.value.firstNow = true;
			getApp().globalData.firstPage = false;
		}
		f_getCategoryItems({
			appId: appId.value,
		});
		f_getPage({
			appId: appId.value
		});
	});
	//根据分类跳转
	function f_goSearchList(item) {
		uni.navigateTo({
			url: '/pages_details/SearchList/SearchList' + '?name=' + item.title + '&id=' + item.id + '&typeId=' +
				item.type,
		});
	}
	//根据搜索跳转
	function f_search(e) {
		search.value = e.detail.value;
		uni.navigateTo({
			url: '/pages_details/SearchList/SearchList' + '?name=' + '' + '&id=' + null + '&search=' + search
				.value,
		});
	}
	//右上角分享好友
	onShareAppMessage(() => {
		return {
			title: getApp().globalData.share.shareTitle || topTitle.value,
			path: '/pages/index/index?' + 'path=/pages/category/category' + "&tabBarId=" + getApp().globalData
				.tabBarId,
			imageUrl:getApp().globalData.share.shareImg?'https://xcx.wujingchuanmei.com/api'+getApp().globalData.share.shareImg:null,
			// + '&type=tabBar' + '&share=true',
		};
	});

	const isShow = ref(false);
	const adTimer = ref(true);
	const isHidden = ref(true)

	function loadCb(e) {
		console.log(e, getApp().globalData.firstEnter);
		let d = {
			type: 12,
			code: 10
		}
		sendDebug(d).then((data) => {})
	}

	function errorCb(error) {
		console.log(error);
		// if (error.errCode == 2003||error.errCode==2002) {
		// 	isHidden.value = false;
		// 	setTimeout(() => {
		// 		isHidden.value = true;
		// 	})
		// }
		let d = {
			type: 12,
			code: error.detail.errCode
		}
		sendDebug(d).then((data) => {})
	}

	function quitCb() {
		console.log("quit");
		isShow.value = false;
		let d = {
			type: 12,
			code: 11
		}
		sendDebug(d).then((data) => {})
	}
</script>

<style lang="scss"></style>