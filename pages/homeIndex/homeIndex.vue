<template>
	<view class="level1">

		<coral-adv v-if="advC.typeAd==1&&isHidden" :appid="adAppid" :type="4" :isshow="isShow" @loadCb="loadCb"
			@quitCb="quitCb" @errorCb="errorCb"></coral-adv>
		<view class="" style="position: fixed;top:0;z-index:300;"><ax-topNav :name="topTitle"></ax-topNav></view>
		<view class=""
			style="width:100vw;height:100vh;position:absolute; display: flex;justify-content: center;align-items: center;z-index:301;background-color:rgba(0,0,0,0.6);"
			v-if="showSub">
			<view class=""
				style="width:100vw;height:100vh;background-color: rgba(0,0,0,0.6);position:fixed;z-index:9999;display: flex;justify-content: center;align-items: center;"
				@click="()=>{f_guidSub();showSub=false;}">
				<image src="../../static/yd.gif" mode="aspectFill" style="height:50%;width:70%;"></image>
			</view>
		</view>
		<view class="" v-if="sub==2"
			style="width:100vw;height:100vh;background-color: rgba(0,0,0);position:fixed;z-index:1001;display: flex;justify-content: center;">
			<div
				style="width:70%;height:340rpx;margin-top:20%;display: flex;flex-direction: column;align-items: center;">
				<div style="color:white;">点击「允许」，以后不再询问</div>
				<div
					style="width:100%;border-radius: 20rpx;background-color: white;margin-top:20rpx;display: flex;justify-content: center;flex-direction: column;align-items: center;padding:30rpx 60rpx;position:relative;">
					<div style="position:absolute;z-index:10;"
						:style="{'left':(anim?'440rpx':'510rpx'),'top':(anim?'250rpx':'138rpx'),'transform':anim2?'scale(0.8)':''}"
						:class="(anim||anim2)?'point':''">
						<image src="/static/hand.jpg" mode="aspectFit" style="width:80rpx;height:80rpx;"></image>
					</div>
					<div style="color:red;font-weight: bold;font-size: 18px;">
						<span>{{anim?'第二步：点击允许':'第一步：打开开关'}}</span>
					</div>
					<div
						style="display: flex;justify-content: space-between;align-items: center;width:100%;margin: 40rpx 0;">
						<div>视频更新通知</div>
						<div style="width:20%;height:60rpx;border-radius: 999px;position:relative;"
							:style="{'background-color':(anim1?'#05c160':'rgba(0,0,0,0.2)')}">
							<div style="height: 100%;background-color: white;border-radius: 100%;aspect-ratio: 1/1;position:absolute;"
								:class="!anim1?'':'switch'" :style="{'left':(!anim1?'0px':'calc(100% - 60rpx)')}"></div>
						</div>
					</div>
					<div style="display: flex;align-items: center;width:100%;">
						<button class="btn"
							style="width:50%;margin-right:40rpx;border:0;outline: none;box-shadow: 0 0 0 1px rgba(0,0,0,0.04);background-color: #05c16010;">
							<span style="font-weight: bold;color:#05c160;">拒绝</span>
						</button>
						<button class="btn" style="width:50%;box-shadow: 0 0 0 1px rgba(0,0,0,0.04);font-weight: bold;"
							:style="{'background-color':(anim?'#05c160':'#05c16010')}">
							<span :style="{'color':(anim?'white':'rgba(0,0,0,0.1)')}">允许</span>
						</button>
					</div>
				</div>
			</div>
		</view>
		<view class=""
			style="width:100vw;height:100vh;background-color: rgba(0,0,0,0.6);position:fixed;z-index:9999;display: flex;justify-content: center;align-items: center;"
			v-if="rg" @tap="f_sub">
			<image src="../../static/yd.gif" mode="aspectFill" style="height:50%;width:70%;"></image>
		</view>
		<view class=""
			style="width:100vw;height:100vh;position:absolute; display: flex;justify-content: center;align-items: center;z-index:301;background-color:rgba(0,0,0,0.6);"
			v-if="bGuid">
			<!-- showSub -->
			<!-- @click="f_sub" -->
			<view class=""
				style="width:80%;background-color:#f0f2f5;display: flex;flex-direction: column;justify-content: space-around;border-radius: 6px;padding:40rpx 0 0;box-sizing: border-box;position:relative;">
				<view class="" style="position: absolute;top:0;right:0;width:60rpx;height:60rpx;" @click="bGuid=false">
					<image src="/static/svg/close.svg" mode="aspectFit" style="width:100%;height:100%;"></image>
				</view>
				<view class=""
					style="text-align: center;flex:1;display: flex;align-items: center;justify-content: center;flex-shrink: 0;">
					<image src="../../static/guid.png" mode="aspectFit" style="width:100%;height:800rpx;"></image>
				</view>
				<view class=""
					style="text-align: center;flex:1;display: flex;align-items: center;justify-content: center;padding:40rpx 48rpx;box-sizing: border-box;">
					<button class="" open-type="openSetting"
						style="background-color:#05c160;width:100%;height:100%;display: flex;justify-content: center;align-items: center;border-radius: 10rpx;color:white;">
						去设置
					</button>
				</view>
			</view>
		</view>

		<view class="main"
			style="overflow: hidden;display: flex;flex-direction: column;box-sizing: border-box;position:relative;"
			:style="{'margin-top':topH,'margin-bottom':bottomH}">
			<view class="" style="">
			</view>
			<ax-home ref="home" id='home' style="height:100%;position:absolute;width:100%;"
				:style="{'z-index':type?'1':'-1'}" :is-show="type"></ax-home>
			<ax-home1 ref="home1" id="home1" style="height:100%;position:absolute;width:100%;"
				:style="{'z-index':type?'-1':'1'}" :is-show="!type"></ax-home1>
		</view>
		<view class="tabBar" style="position: fixed;bottom: 0;z-index:300;" v-if="showTabBar"><ax-tabBar :id="tabBarId"
				@setTabBarId="getTabBarId"></ax-tabBar>
		</view>
		<ax-Flash v-if="showFlash"></ax-Flash>
	</view>
</template>

<script>
	export default {
		data() {
			return {

			};
		}
	}
</script>
<script setup>
	import {
		onShow,
		onLoad,
		onUnload,
		onHide,
		onShareAppMessage
	} from '@dcloudio/uni-app';
	import {
		ref,
		inject,
		nextTick,
		getCurrentInstance,
	} from "vue";
	import {
		getTabBarList,
		Adv,
		apiGetAccessToken,
		apiGetTemplate,
		apiSend,
		sendDebug
	} from "../../utils/api.js";
	import {
		createAdv,
		showAdv,
		clearTimer,
	} from "/utils/adv.js";
	import {
		share
	} from "/utils/share.js"
	import {
		f_showTabBar
	} from "../../utils/showTabBar.js"
	import ad from "../../utils/popAdv.js"
	//
	const appId = ref(null);
	appId.value = wx.getAccountInfoSync().miniProgram.appId;
	// const appId = inject('appId');
	let tabBarId = ref(null);
	const type = ref(false);
	const topTitle = ref('');
	const that = getCurrentInstance();
	const adAppid = getApp().globalData.adAppid;

	function getTabBarId(item) {
		tabBarId.value = getApp().globalData.tabBarId;
		f_getPage({
			appId: appId.value
		});
	}
	const showFlash = ref(false);

	function f_getPage(o) {
		//限制只执行一次
		let a = false,
			b = false;
		//获取tabBar列表
		getTabBarList(o).then((data) => {
			data.xcxPageList.forEach((element) => {
				if (element.pageType == "1" && element.id == tabBarId.value) {
					topTitle.value = element.xcxPage.siteTitle;
					if (element.xcxPage.adConfig == '1') { //新首页
						showFlash.value = element.xcxPage.isShow == '0' ? false : true;
						type.value = false;
						if (!a) {
							that.refs.home1.tf();
							a = true;
						}
					} else if (element.xcxPage.adConfig == '2') { //旧首页
						showFlash.value = element.xcxPage.isShow == '0' ? false : true;
						type.value = true;
						if (!b) {
							that.refs.home.tf();
							b = true;
						}
					}
				}
			})
		})
	}
	const advC = ref({
		status: null,
		advId: null,
		intervalNum: null,
		interstitialAd: null,
		firstNow: false,
		timer: null,
		typeAd: null,
	});
	const subC = ref({
		status: 0,
		acticleCnt: 0,
		show: false,
	})
	//获取广告id
	function f_getAdv(o) {
		Adv(o).then(res => {
			console.log(res, "广告显示");
			res.advertPlaceConfigs?.forEach(element => {
				if (element.title == "subscription") {
					subC.value.show = true;
					subC.value.status = element.status;
					subC.value.acticleCnt = element.acticleCnt;
				}
			})
			res.advertTypes.forEach(element => {
				//插屏广告
				if (element.type == 2) {
					advC.value.status = element.status;
					advC.value.advId = element.content.trim();
					advC.value.intervalNum = element.intervalNum - 0;
					advC.value.typeAd = element.typeAd;
					
				}
			});
			if (advC.value.status && advC.value.typeAd == 0) {
				//todo
				createAdv(advC.value);
			}
		});
	}
	const topH = ref(null);
	const bottomH = ref(null);
	onLoad((res) => {
		console.log("这里是第一次");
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
				try {
					data.xcxPageList.forEach((element) => {
						if (element.pageType == "1") {
							let shareTabBarId = element.id;
							console.log(element, 'ele');
							const info = 'path=/pages/homeIndex/homeIndex' +
								'&type=tabBar' +
								'&share=true' + "&can=true" + "&tabBarId=" + shareTabBarId;
							getApp().globalData.in = 0;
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
		f_getAdv({
			appId: appId.value
		});
	})
	onShow(() => {
		isHidden.value = false;
		setTimeout(() => {
			isHidden.value = true;
			adTimer.value = true;
		    ad(advC,isShow,adTimer);
		}, 500)

		if (!getApp().globalData.had) {
			f_showTabBar();
		}
		uni.hideTabBar({
			animation: false,
		});
		tabBarId.value = getApp().globalData.tabBarId;

		f_getPage({
			appId: appId.value
		});

		if (advC.value.intervalNum && advC.value.typeAd == 0) {
			showAdv(advC.value);
		}
		//订阅
		bGuid.value = false;
		sub.value = 0;
		console.log("订阅");
		f_time();
	})
	onHide(() => {
		if (advC.value.typeAd == 0)
			clearTimer(advC.value);
		showSub.value = false;
		bGuid.value = false;
		rg.value = false;
		sub.value = 0;
		if (advC.value.typeAd == 1)
			adTimer.value=false
	})
	onUnload(() => {
		if (advC.value.typeAd == 0)
			clearTimer(advC.value);
		if (advC.value.typeAd == 1)
			adTimer.value=false
	})
	const flashList = getApp().globalData.flashList;
	const showTabBar = getApp().globalData.showTabBar;
	//右上角分享好友
	onShareAppMessage(() => {
		return {
			title: getApp().globalData.share.shareTitle||topTitle.value,
			path: '/pages/index/index?' + 'path=/pages/homeIndex/homeIndex' + "&tabBarId=" + getApp().globalData
				.tabBarId,
			imageUrl:getApp().globalData.share.shareImg?'https://xcx.wujingchuanmei.com/api'+getApp().globalData.share.shareImg:null,
		};
	});


	const showSub = ref(false);
	const rg = ref(false);
	let count = ref(0);
	const sub = ref(0);
	const templates = ref([]);
	const timer = ref(null);
	//订阅
	function f_time() {
		console.log(subC.value, getApp().globalData.in, '则里');
		if (getApp().globalData.in == 0) {
			getApp().globalData.in = 1;
			let t = setInterval(() => {
				count.value++;
				if (count.value > 10) {
					clearInterval(t);
				}
				if (subC.value.show) {
					clearInterval(t);
					if (subC.value.status == "1") {
						console.log(1);
						uni.getSetting({
							withSubscriptions: true,
							success: async function(res) {
								console.log(res, 21111111);
								templates.value = []
								await apiGetTemplate(appId.value).then((res) => {
									res.data.data.map(ele => {
										templates.value.push(ele.priTmplId)
									})
								})
								if (res.subscriptionsSetting.itemSettings && Object.values(res
										.subscriptionsSetting
										.itemSettings).some((ele, index) => {
										if (ele == "accept" && templates.value.includes(Object
												.keys(res
													.subscriptionsSetting.itemSettings)[index])) {
											return true;
										}
									})) {
									rg.value = true;
								} else if (!res.subscriptionsSetting.itemSettings) {
									clearTimeout(timer.value);
									timer.value = setTimeout(() => {
										showSub.value = true;
										sub.value += 1;
									}, subC.value.acticleCnt * 1000);
								} else if (res.subscriptionsSetting.itemSettings && Object
									.values(res
										.subscriptionsSetting
										.itemSettings).every((ele, index) => {
										if (templates.value.includes(Object.keys(res
												.subscriptionsSetting.itemSettings)[index])) {
											if (ele == "reject") {
												return true;
											} else {
												return false;
											}
										} else {
											return true;
										}
									})) {
									showSub.value = true;
								}
							}
						});
					}
				}
			}, 500)
		}
	}

	//
	const bGuid = ref(false);

	function f_guidSub() {

		uni.getSetting({
			withSubscriptions: true,
			success(res) {
				if (res.subscriptionsSetting.itemSettings && Object.values(res
						.subscriptionsSetting
						.itemSettings).every((ele, index) => {
						if (templates.value.includes(Object.keys(res.subscriptionsSetting.itemSettings)[
								index])) {
							if (ele == "reject") {
								return true;
							} else {
								return false
							}
						} else {
							return true;
						}
					})) {
					console.log("reject");
					showSub.value = false;
					bGuid.value = true;
				} else {
					f_sub();
				}
			}
		});
	}
	async function f_sub() {

		showSub.value = false;
		rg.value = false;
		let $b = await apiGetTemplate(appId.value).then((res) => {
			console.log(res.data, 'template');
			let $arr = res.data.data.map((ele) => {
				return ele.priTmplId
			})
			return $arr;
		})
		console.log($b);
		if (sub.value == 1) {
			sub.value = 2;
		}
		await uni.requestSubscribeMessage({
			tmplIds: $b,
			success(res) {
				let a = [];
				for (let key in res) {
					if (res[key] == 'accept') {
						a.push(key);
						// apiSend(key, appId.value);
					}
					if (key == 'errMessage') {
						return;
					}
				}
				sub.value = 0;
				if (a.length > 0)
					apiSend(a.join(","), appId.value)
			},
			fail(err) {
				console.log("订阅失败", err);
			}
		})
	}

	//
	const anim = ref(false);
	const anim1 = ref(false);
	const anim2 = ref(false);

	function f_anim() {
		anim1.value = false;
		anim.value = false;
		setTimeout(() => {
			anim2.value = true;
			setTimeout(() => {
				anim2.value = false;
				anim1.value = true;
				setTimeout(() => {
					anim.value = true;
					setTimeout(() => {
						anim2.value = true;
						setTimeout(() => {
							anim2.value = false;
							f_anim()
						}, 500)
					}, 500)
				}, 500)
			}, 500)
		}, 300)
	}
	f_anim()

	const isShow = ref(false);
	const adTimer = ref(true);
	const isHidden = ref(true)

	function loadCb(e) {
		console.log(e, getApp().globalData.firstEnter);
		console.log("三方加载成功");
		let d = {
			type: 12,
			code: 10
		}
		sendDebug(d).then((data) => {})
	}

	function errorCb(error) {
		console.log(error, 78);
		if (error.errCode == 2003) {
			isHidden.value = false;
			setTimeout(() => {
				isHidden.value = true;
			}, 500)
		}
		let d = {
					type: 12,
					code: error.detail.errCode
				}
				sendDebug(d).then((data) => {})
	}

	function quitCb() {
		console.log("quit");
		isShow.value = false
		let d = {
			type: 12,
			code: 11
		}
		sendDebug(d).then((data) => {})
	}
</script>

<style lang="scss">
	.btn::after {
		border: 0 !important;
	}

	.switch {
		transition: left;
		transition-duration: 0.5s;
	}

	.point {
		transition: all;
		transition-duration: 0.5s;
	}
</style>