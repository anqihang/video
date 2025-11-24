<template>
	<view class="level1">
		<coral-adv v-if="advC.typeAd==1&&isHidden" :appid="adAppid" :type="4" :isshow="isShow"  @loadCb="loadCb" @errorCb="errorCb" @quitCb="quitCb"></coral-adv>
		<view class="" style="position: fixed;top:0;z-index:10;"><ax-topNav :back="true" :name="topTitle"
				backPage="/pages/homeIndex/homeIndex"></ax-topNav></view>
		<view class="main"
			style="overflow: hidden;display: flex;flex-direction: column;box-sizing: border-box;position:relative;"
			:style="{'margin-top':topH,'margin-bottom':bottomH}">
			<view class="" style="height:100%;width:100%;display: flex;flex-direction: column;">
				<view class="" style="padding:10rpx;">
					<t-search :value="search" placeholder="请输入搜索内容/关键字" shape="round" @blur="f_search($event)"
						@clear="f_clear" style="width:100%;" />
				</view>
				<view class="" style="overflow: hidden;flex:1;">
					<scroll-view scroll-y="true" style="height:100%;display: flex;flex-direction: column"
						@scrolltolower="scrollBottom()">
						<view class="" style="width:100%;" v-if="topShow">
							<ad v-if="advT.typeAd==0&&advT.status == 1 && advT.advId && advT.type == 3" ad-type="video" ad-theme="white"
								@error="adErrorTop($event,3)" @load="adLoadTop(3)" @close="adCloseTop"
								:unit-id="advT.advId"></ad>
							<ad v-if="advT.typeAd==0&&advT.status == 1 && advT.advId && advT.type == 1" :unit-id="advT.advId"
								@error="adErrorTop($event,1)" @load="adLoadTop(1)" @close="adCloseTop"></ad>
							<coral-adv v-if="advT.typeAd==1&&advT.status==1" :appid="adAppid" :type="advT.type==1?1:10" ></coral-adv>
						</view>
						<view v-for="(item1,index1) in list" :key="index1" @click="f_goDetails(item1)"
							style="width:100%;padding:10rpx 20rpx;padding-bottom:0;box-sizing: border-box;position:relative;vertical-align: top;">
							<view class="" style="height:400rpx;position:relative;margin-bottom:10rpx;">
								<t-image
									:src="'https://xcx.wujingchuanmei.com/api' + (item1.picPath?item1.picPath:item1.icon)"
									mode="aspectFill" width="72" height="72" shape="round" aria-label="img"
									style="width:100%;height:100%;vertical-align: top;" />
								<view class=""
									style="position:absolute;z-index:10;top:50%;transform: translateY(-50%);display: flex;justify-content: center;width:100%;">
									<view class=""
										style="background-color: rgba(0, 0, 0, 0.6);height:100rpx;width:100rpx;border-radius: 50%;display: flex;justify-content: center;align-items: center;border:2px solid white;">
										<view class=""
											style="border:40rpx solid white;width:0;border-top:30rpx solid transparent;border-right:0;border-bottom:30rpx solid transparent;transform: translateX(20%);">
										</view>
									</view>
								</view>
								<view class=""
									style="background-color:rgba(0,0,0,0.4);position: absolute;bottom:0rpx;left:0rpx;right:0rpx;z-index:10;overflow: hidden;text-overflow: ellipsis;display: -webkit-box;-webkit-line-clamp: 2;-webkit-box-orient: vertical;word-break: break-all;color:white;padding:0 10rpx;border-radius: 8rpx;">
									<text style="font-size:40rpx;color:white;font-weight:700;">{{item1.title}}
									</text>
								</view>
							</view>
							<view class=""
								style="position:absolute;top:10rpx;right:10rpx;height:60rpx;display: flex;align-items:center;margin-right:10rpx;">
								<view class="" style="display: flex;margin-right:14rpx;">
									<view class="" style="width:40rpx;height:40rpx;">
										<img src="/static/fire.png" alt="" style="width:100%;height:100%;">
									</view>
									<text
										style="color:white;margin:0 8rpx;">{{item1.playNum>10000?((item1.playNum/10000).toFixed(1)+'万'):(item1.playNum)}}</text>
								</view>
							</view>
							<ad v-if="aItem.adv?.typeAd==0 && aItem.adv && aItem.adv.status == 1 && aItem.adv.advId && aItem.adv.acticleCnt != 0 && index1 != 0 && (index1+1) % aItem.adv.acticleCnt == 0 && aItem.adv.advertTypeId == 1"
								:unit-id="aItem.adv.advId" @error="adError($event,1)" @load="adLoad(1)"></ad>
							<ad v-if="aItem.adv?.typeAd==0 && aItem.adv && aItem.adv.status == 1 && aItem.adv.advId && aItem.adv.acticleCnt != 0 && index1 != 0 && (index1+1) % aItem.adv.acticleCnt == 0 && aItem.adv.advertTypeId == 3"
								ad-type="video" ad-theme="white" :unit-id="aItem.adv.advId" @error="adError($event,3)"
								@load="adLoad(3)"></ad>
							<coral-adv v-if="aItem.adv?.typeAd==1&&aItem.adv.status==1&& aItem.adv.acticleCnt != 0 && index1 != 0 && (index1+1) % aItem.adv.acticleCnt == 0" :appid="adAppid" :type="aItem.adv.advertTypeId==1?1:10" ></coral-adv>
						</view>
						<view class=""><t-divider dashed content="已无更多数据" /></view>
						<ad v-if="advB.typeAd==0&&advB.status == 1 && advB.advId && advB.type == 3" ad-type="video" ad-theme="white"  @load="adLoadTop(3)"
							:unit-id="advB.advId"></ad>
						<ad v-if="advB.typeAd==0&&advB.status == 1 && advB.advId && advB.type == 1" :unit-id="advB.advId"  @load="adLoadTop(1)" ></ad>
						<coral-adv v-if="advB.typeAd==1&&advB.status==1" :appid="adAppid" :type="advB.type==1?1:10" ></coral-adv>
					</scroll-view>
				</view>
			</view>
		</view>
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
		Adv,
		getTabBarList,
		getItems,
		getVideoItems,
		homeNewList,
		videoList,
		sendDebug
	} from "../../utils/api.js"
	import {
		ref,
		inject,
		onMounted,
		nextTick,
		getCurrentInstance
	} from "vue";
	import {
		onShow,
		onLoad,
		onUnload,
		onHide,
	} from '@dcloudio/uni-app';
	import {
		createAdv,
		showAdv,
		clearTimer,
	} from "/utils/adv.js";
	import ad from "../../utils/popAdv.js"
	const appId = inject('appId');
	const props = defineProps(['isShow'])
	const navList = ref([]);
	const selectId = ref(0);
	const adAppid = getApp().globalData.adAppid;
	//切换选项卡
	const switchTab = ref(null);

	function adErrorTop(err, type) {
		console.log(err, '顶部');
		topShow.value = false;
		let d = {
			type: type,
			appId: appId.value,
			code: err.detail.errCode
		}
		sendDebug(d).then((data) => {});
	}

	function adLoadTop(type) {
		getApp().globalData.agreeShow = false;
		console.log('顶部加载成功', );
		let d = {
			type: type,
			appId: appId.value,
			code: 0
		}
		sendDebug(d).then((data) => {});
	}

	function adError(err, type) {
		let d = {
			type: type,
			appId: appId.value,
			code: err.detail.errCode
		}
		sendDebug(d).then((data) => {});
	}

	function adLoad(type) {
		getApp().globalData.agreeShow = false;
		let d = {
			type: type,
			appId: appId.value,
			code: 0
		}
		sendDebug(d).then((data) => {});
	}
	//
	const advT = ref({
		status: null,
		every: null,
		advId: null,
		type: null,
		typeAd:null,
	});
	const advB = ref({
		status: null,
		every: null,
		advId: null,
		type: null,
		typeAd:null
	});

	const advType = ref({});
	//获取tabBar列表
	const aItem = ref({})
	async function f_getTabBar(o) {
		await Adv({
			appId: appId.value
		}).then((res) => {
			let type = null;
			let type1 = null;
			let typeT = null;
			let typeB = null;
			res.advertPlaceConfigs.forEach(element => {
				if (element.title == 'config_adv') {
					type = element.advertTypeId;
					advType.value['artical'] = element;
				}
				if (element.title == 'config_vid') {
					type1 = element.advertTypeId;
					advType.value['video'] = element;
				}
				if (element.title == 'top_index') {
					typeT = element.advertTypeId;
					advT.value.status = element.status;
					advT.value.every = element.acticleCnt;
					advT.value.type = element.advertTypeId;
				}
				if (element.title == "bottom_index") {
					typeB = element.advertTypeId;
					advB.value.status = element.status;
					advB.value.every = element.acticleCnt;
					advB.value.type = element.advertTypeId;
				}
			});
			res.advertTypes.forEach(element => {
				if (type == element.type) {
					advType.value['artical'].advId = element.content.trim();
					advType.value['artical'].typeAd = element.typeAd;
				}
				if (type1 == element.type) {
					advType.value['video'].advId = element.content.trim();
					advType.value['video'].typeAd = element.typeAd;
				}
				if (typeT == element.type) {
					advT.value.advId = element.content.trim();
					advT.value.typeAd = element.typeAd;
				}
				if (typeB == element.type) {
					advB.value.advId = element.content.trim();
					advB.value.typeAd = element.typeAd;
				}
			});
		})
		await getTabBarList(o).then((data) => {
			if (data.xcxPageList) {
				data.xcxPageList.forEach((element) => {
					if (element.pageType == '2') {
						videoType.value = element.xcxPage.adConfig;
					}
					if (element.id == getApp().globalData.tabBarId) {
						if (element.pageConfigs) {
							element.pageConfigs.forEach((item) => {
								let a = {};
								a.id = item.id;
								a.type = item.baseColumnType;
								a.styleNum = item.styleNum;
								if (a.type == 3 && advType.value['artical']) {
									a.adv = advType.value['artical'];
								}
								if (a.type == 2 && advType.value['video']) {
									a.adv = advType.value['video'];
								}
								aItem.value = a;
							})
							//获取默认第一个数据
						}
					}
				})
			}
		})
	}
	//获取列表信息
	const isRefresh = ref(true);
	const buttom = ref(false);
	const list = ref([])

	function getList() {
		videoList({
			appId: appId.value,
			title: search.value,
			page: page.value,
		}).then(data => {
			if (data.videoList.length > 0) {
				data.videoList.forEach(item => {
					item.icon = item.icon.split(',')[0];
				});
				page.value++;
			} else {
				//获取不到数据后禁止触底请求
				isRefresh = false;
			}
			if (buttom.value) {
				list.value = list.value.concat(data.videoList);
				buttom.value = false;
			} else {
				list.value = data.videoList;
			}
		});
		advShow.value = true;
	}

	//滚动触底
	function scrollBottom() {
		if (isRefresh.value) {
			getList();
			buttom.value = true;
		}
	}
	const videoType = ref(null);
	//跳转到详情页
	function f_goDetails(item1) {
		console.log(videoType.value, 'videoType',item1);
		let a;
		getApp().globalData.backPath.forEach(ele => {
			if (ele.configKey == 'video_detail') {
				a = ele.configValue;
			}
		});
		if (!a) {
			a = '/pages/homeIndex/homeIndex';
		}
		//todo
		if (videoType.value == 1) {
			uni.navigateTo({
				url: "/pages_details/videoDetails/videoDetails" + '?id=' + item1.id + "&can=true" +
					"&from=home" + "&cateId=" + item1.videoType+'&backPage=' + a+"&catesId="+item1.videoType,
					// '/pages_details/videoDetails/videoDetails' + '?id=' + item1.id + '&can=true' +
					// 	'&from=home' + '&cateId=' + item.cateId + '&backPage=' + a,
			})
		} else if (videoType.value == 2) {
			uni.navigateTo({
				url: "/pages_details/video_details/video_details" + '?id=' + item1.id + "&can=true" +
					"&from=home" + "&cateId=" + item1.videoType+'&backPage=' + a+"&catesId="+item1.videoType,
			})
		}
	}
	//切换首页
	function tf() {
		f_getTabBar({
			appId: appId.value
		});
	}
	const {
		proxy
	} = getCurrentInstance();

	const aa = ref(true);
	const advShow = ref(false);
	const topShow = ref(false);
	onShow(() => {
		isHidden.value = false;
		setTimeout(()=>{
			isHidden.value = true;
			adTimer.value = true;
			ad(advC,isShow,adTimer)
		},500)
		isShow.value =false;
		//todo
		getApp().globalData.agreeShow = true;
		topShow.value = false;

		advShow.value = false;
		// navList.value.forEach((ele) => {
		// 	ele.topShow = false;
		// })
		let t = setTimeout(() => {
			// navList.value.forEach((ele) => {
			// 	ele.topShow = true;
			// })
			topShow.value = true;
			advShow.value = true;
		}, 500)
		tabBarId.value = getApp().globalData.tabBarId;
		tf();
		if (advC.value.intervalNum) {
			showAdv(advC.value);
		}
	})

	//搜索
	const page = ref(1);
	const search = ref('')

	function f_search(e) {
		page.value = 1;
		list.value = [];
		search.value = e.detail.value;
		getList();
	}

	function f_clear() {
		search.value = '';
		page.value = null;
		// if (search.value) {
		isRefresh.value = true;
		page.value = 1;
		// }
		getList();
	}


	//
	let tabBarId = ref(null);
	const topTitle = ref('');
	const that = getCurrentInstance();


	const advC = ref({
		status: null,
		advId: null,
		intervalNum: null,
		interstitialAd: null,
		firstNow: false,
		timer: null,
		typeAd:null
	});
	//获取广告id
	function f_getAdv(o) {
		Adv(o).then(res => {
			res.advertTypes.forEach(element => {
				//插屏广告
				if (element.type == 2) {
					advC.value.status = element.status;
					advC.value.advId = element.content.trim();
					advC.value.intervalNum = element.intervalNum - 0;
					advC.value.typeAd = element.typeAd;
				}
			});
			if (advC.value.status&&advC.value.typeAd==0) {
				//todo
				createAdv(advC.value);
			}
		});
	}
	const showTabBar = getApp().globalData.showTabBar;
	const topH = ref(null);
	const bottomH = ref(null);
	const cateId = ref(null)
	onLoad((res) => {
		search.value = res.search;
		getList();
		topH.value = getApp().globalData.top;
		bottomH.value = '0rpx';
		if (getApp().globalData.firstPage) {
			advC.value.firstNow = true;
			getApp().globalData.firstPage = false;
		}
		f_getAdv({
			appId: appId.value
		});
	})
	onHide(() => {
		if(advC.value.typeAd==0)
		clearTimer(advC.value);
		if(advC.value.typeAd==1){
			adTimer.value = false;
		}
	})
	onUnload(() => {
		if(advC.value.typeAd==0)
		clearTimer(advC.value);
		if(advC.value.typeAd==1){
			adTimer.value = false;
		}
	})
	
	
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
		console.log(error,78);
		let d = {
			type: 12,
			code: error.detail.errCode
		}
		sendDebug(d).then((data) => {})
	}
	
	function quitCb(){
		console.log("quit");
		isShow.value = false;
		let d = {
			type: 12,
			code: 11
		}
		sendDebug(d).then((data) => {})
	}
</script>
<style lang="scss">
	//到app.vue里改样式才生效
	// .t-tabs__content {
	// 	height: calc(100% - 48px);
	// }

	// .t-tabs__content-inner {
	// 	height: 100%;
	// }

	// .t-tabs__track {
	// 	background-color: red !important;
	// }

	// .t-tabs__item--active {
	// 	color: red !important;
	// }

	.bigger {
		--tab-font-size: 32rpx !important;
	}
</style>