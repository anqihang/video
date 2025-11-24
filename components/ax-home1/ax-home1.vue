<template>
	<view class="" style="height:100%;width:100%;display: flex;flex-direction: column;">
		<!-- <div @click="f_jumpEmbed">click enable</div> -->

		<view class="" style="padding:10rpx;" v-if="switchTab && switchTab.type == 2">
			<t-search :value="search" placeholder="请输入搜索内容/关键字" shape="round" @blur="f_search($event)" @clear="f_clear"
				style="width:100%;" />
		</view>
		<view style="flex:1;overflow:auto">
			<t-tabs :defaultValue="navList[0].id" style="height:100%;width:100%;" :space-evenly="false"
				v-if="navList.length" @click="changeTab" :swipeable='true'>
				<t-tab-panel :label="item.title" :value="item.id" style="" v-for="(item, index) in navList"
					:key="index">
					<view class="" style="height:100%;overflow: hidden;">
						<scroll-view scroll-y="true" style="height:100%;display: flex;flex-direction: column;"
							:scroll-top="scrollTop" @scroll="f_scroll" :lower-threshold="500"
							@scrolltolower="scrollBottom(item)">
							<view class="" style="display: flex;flex-direction: column;">
								<view class="" style="width:100%;" v-if="item.topShow">
									<!-- <ad unit-id="adunit-8de70fb1883bcfc5"></ad> -->
									<ad ref="adRef"
										v-if="advT.typeAd==0&&advT.status == 1 && advT.advId && advT.type == 3"
										ad-type="video" ad-theme="white" @error="adErrorTop(item, $event,advT.type)"
										@load="adLoadTop(item,advT.type)" @close="adCloseTop" :unit-id="advT.advId">
									</ad>
									<ad ref="adRef"
										v-if="advT.typeAd==0&&advT.status == 1 && advT.advId && advT.type == 1"
										:unit-id="advT.advId" @error="adErrorTop(item,$event,advT.type)"
										@load="adLoadTop(item,advT.type)" @close="adCloseTop"></ad>

									<coral-adv v-if="advT.typeAd==1" :appid="adAppid" :type="advT.type==1?1:10"></coral-adv>
								</view>
								<view v-for="(item1, index1) in item.list" :key="index1" @tap="f_goDetails(item, item1)"
									style="width:100%;padding-bottom:0;box-sizing: border-box;position:relative;vertical-align: top;">
									<view class=""
										style="height:400rpx;position:relative;margin-bottom:10rpx;padding:0 20rpx;">
										<t-image
											:src="'https://xcx.wujingchuanmei.com/api' + (item1.picPath ? item1.picPath : item1.icon)"
											mode="aspectFill" width="72" height="72" shape="round" aria-label="img"
											style="width:100%;height:100%;vertical-align: top;" />
										<view class="" v-if="item.type == 2"
											style="position:absolute;z-index:10;top:50%;transform: translateY(-50%);display: flex;justify-content: center;width:100%;">
											<view class=""
												style="background-color: rgba(0, 0, 0, 0.6);height:100rpx;width:100rpx;border-radius: 50%;display: flex;justify-content: center;align-items: center;border:2px solid white;">
												<view class=""
													style="border:40rpx solid white;width:0;border-top:30rpx solid transparent;border-right:0;border-bottom:30rpx solid transparent;transform: translateX(20%);">
												</view>
											</view>
										</view>
										<view class=""
											style="background-color:rgba(0,0,0,0.4);position: absolute;bottom:0rpx;left:20rpx;right:20rpx;z-index:10;overflow: hidden;text-overflow: ellipsis;display: -webkit-box;-webkit-line-clamp: 2;-webkit-box-orient: vertical;word-break: break-all;color:white;padding:0 10rpx;border-radius: 8rpx;">
											<text
												style="font-size:40rpx;color:white;font-weight:700;">{{ item1.title }}</text>
										</view>
									</view>
									<view class="" v-if="item.type == 2"
										style="position:absolute;top:10rpx;right:10rpx;height:60rpx;display: flex;align-items:center;margin-right:10rpx;padding:0 20rpx;">
										<view class="" style="display: flex;margin-right:14rpx;">
											<view class="" style="width:40rpx;height:40rpx;"><img src="/static/fire.png"
													alt="" style="width:100%;height:100%;" /></view>
											<text style="color:white;margin:0 8rpx;">
												{{ item1.playNum + item1.readNum > 10000 ? parseInt((item1.playNum + item1.readNum) / 10000) + 'W+' : item1.playNum + item1.readNum }}
											</text>
										</view>
									</view>
									<!-- :style="{height:videoH}" -->
									<!--  -->
									<view class="" v-show="item1.adShow" style="width:100%;margin-bottom:10rpx;">
										<ad v-if="
											item.adv &&item.adv?.typeAd==0&&
												item.adv.status == 1 &&
												item.adv.advId &&
												item.adv?.acticleCnt != 0 &&
												index1 != 0 &&
												(index1 + 1) % item.adv?.acticleCnt == 0 &&
												item.adv.advertTypeId == 1
										" :unit-id="item.adv.advId" @load="f_adLoad(item.list, index1,$event,1)"
											@error="f_adError(item.list, index1, $event,1)"></ad>
										<ad v-if="
											item.adv &&item.adv?.typeAd==0&&
												item.adv.status == 1 &&
												item.adv.advId &&
												item.adv?.acticleCnt != 0 &&
												index1 != 0 &&
												(index1 + 1) % item.adv?.acticleCnt == 0 &&
												item.adv.advertTypeId == 3
										" ad-type="video" ad-theme="white" :unit-id="item.adv.advId" @load="f_adLoad(item.list, index1,$event,3)"
											@error="f_adError(item.list, index1, $event,3)"></ad>
										<coral-adv
											v-if="item.adv?.typeAd==1&&item.adv?.status == 1&&item.adv?.acticleCnt != 0&&index1 != 0 && (index1 + 1) % item.adv?.acticleCnt == 0"
											:appid="adAppid" :type="item.adv.advertTypeId=='1'?1:10"></coral-adv>
									</view>
								</view>
								<view class=""><t-divider dashed content="已无更多数据" /></view>
								<ad v-if="advB.status==0 && advB.status == 1 && advB.advId && advB.type == 3"
									ad-type="video" @load="adLoadTop(item,advT.type)" ad-theme="white"
									:unit-id="advB.advId"></ad>
								<ad v-if="advB.status==0 && advB.status == 1 && advB.advId && advB.type == 1"
									:unit-id="advB.advId" @load="adLoadTop(item,advT.type)"></ad>
								<coral-adv v-if="advB.typeAd==1&&advB.status==1" :appid="adAppid" :type="advB.type==1?1:10"></coral-adv>
							</view>
						</scroll-view>
					</view>
				</t-tab-panel>     
			</t-tabs>
		</view>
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
		Adv,
		getTabBarList,
		getItems,
		getVideoItems,
		homeNewList,
		videoList,
		sendDebug
	} from '../../utils/api.js';
	import {
		ref,
		inject,
		onMounted,
		getCurrentInstance,
		nextTick,
		watch
	} from 'vue';
	import {
		onLoad,
		onShow,
		onHide
	} from '@dcloudio/uni-app';
	import {
		f_showTabBar
	} from '../../utils/showTabBar.js';

	// const appId = inject('appId');
	const appId = ref(null);
	appId.value = wx.getAccountInfoSync().miniProgram.appId;
	const props = defineProps(['isShow']);
	const navList = ref([]);
	const selectId = ref(0);
	//切换选项卡
	const switchTab = ref(null);
	const scrollTop = ref(0);
	const oldScrollTop = ref(0)
	const adAppid = getApp().globalData.adAppid;

	function f_scroll(e) {
		oldScrollTop.value = e.detail.scrollTop;
	}

	function changeTab(e) {
		if (!advT.value.status && !advB.value.status) {
			getApp().globalData.agreeShow = true;
		}

		navList.value.forEach(element => {
			element.list = [];
			if (element.id == e.detail.value) {
				//todo
				if (element.adv) {
					getApp().globalData.agreeShow = false;
				} else {}

				switchTab.value = element;
				element.page = 1;
				// if (!element.alive) {
				if (element.page == 1) getList(element);
				else getList1(element);
				// console.log(switchTab.value, '切换');
				scrollTop.value = oldScrollTop.value;
				nextTick(() => {
					scrollTop.value = 0;
				})
				// }
			}
		});
	}

	function adErrorTop(item, err, type) {
		item.topShow = false;
		let d = {
			type: type,
			code: err.detail.errCode
		}
		sendDebug(d).then((data) => {
		})
	}

	function adLoadTop(item, type) {
		// getApp().globalData.agreeShow = false;
		item.topShow = true;
		let d = {
			type: type,
			code: 0
		}
		sendDebug(d).then((data) => {
		})
	}

	function adCloseTop() {}
		
	//
	const advT = ref({
		status: null,
		every: null,
		advId: null,
		type: null,
	});
	const advB = ref({
		status: null,
		every: null,
		advId: null,
		type: null,
	});

	const advType = ref({});
	//获取tabBar列表
	async function f_getTabBar(o) {
		await Adv({
			appId: appId.value,
		}).then(res => {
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
					advT.value.every = element?.acticleCnt;
					advT.value.type = element.advertTypeId;
				}
				if (element.title == 'bottom_index') {
					typeB = element.advertTypeId;
					advB.value.status = element.status;
					advB.value.every = element?.acticleCnt;
					advB.value.type = element.advertTypeId;
				}
			});
			res.advertTypes.forEach(element => {
				if (type == element.type) {
					advType.value['artical'].advId = element.content?.trim();
					advType.value['artical'].typeAd = element.typeAd;
				}
				if (type1 == element.type) {
					advType.value['video'].advId = element.content?.trim();
					advType.value['video'].typeAd = element.typeAd;
				}
				if (typeT == element.type) {
					advT.value.advId = element.content?.trim();
					advT.value.typeAd = element.typeAd;
				}
				if (typeB == element.type) {
					advB.value.advId = element.content?.trim();
					advB.value.typeAd = element.typeAd;
				}
			});
		});
		await getTabBarList(o).then(data => {
			if (data.xcxPageList) {
				data.xcxPageList.forEach(element => {
					if (element.pageType == '2') {
						videoType.value = element.xcxPage.adConfig;
					}
					if (element.id == getApp().globalData.tabBarId) {
						if (element.pageConfigs) {
							element.pageConfigs.forEach(item => {
								let a = {};
								a.id = item.id;
								a.title = item.baseTitle;
								//美文
								a.name = item.videoTypeName;
								//视频
								a.type = item.baseColumnType;
								a.list = [];
								a.styleNum = item.styleNum;
								a.page = 1;
								//标签页激活状态
								a.alive = false;
								//是否允许触底获取数据
								a.isRefresh = true;
								// a.cateId = item.baseVideoType;
								a.cateNum = 0;
								a.catesId = item.baseVideosType?.split(",").map(item => Number(
									item));
								a.cateId = a.catesId?.[a.cateNum];
								//顶部广告的显示
								a.topShow = true;
								a.topIf = true;
								a.anum = 0;
								a.buttom = false;
								a.search = false;
								if (a.type == 3 && advType.value['artical']) {
									a.adv = advType.value['artical'];
								}
								if (a.type == 2 && advType.value['video']) {
									a.adv = advType.value['video'];
								}
								navList.value.push(a);
							});
							//获取默认第一个数据
							getList(navList.value[0]);
							switchTab.value = navList.value[0];
						}
					}
				});
			}
		});
	}
	//获取列表信息
	function getList(element) {
		if (page.value) {
			element.page = page.value;
		}
		switch (element.type) {
			case '2': {
				element.path = '/pages/video/video';
				// element.page =1;
				videoList({
					appId: appId.value,
					title: search.value,
					page: element.page,
					// type: search.value ? null : element.cateId,
					type: search.value ? null : element.catesId[0],
					//todo
					pageSize: element.adv?.acticleCnt * 3,
				}).then(data => {
					if (search.value && data.videoList.length > 0) {
						uni.navigateTo({
							url: '/pages_details/homeSearch/homeSearch?search=' + search.value,
						});
						search.value = '';
						page.value = null;
						element.page = 2;
						switchTab.value.page = 1;
						element.list = [];
						return;
					}
					if (data.videoList.length > 0) {

						element.page++;

						element.alive = true;
						data.videoList.forEach(item => {
							item.icon = item.icon.split(',')[0];
							item.adShow = true;
						});
						element.isRefresh = true;
					} else {
						//获取不到数据后禁止触底请求
						element.isRefresh = false;
					}
					if (element.buttom) {
						element.list = element.list.concat(data.videoList);

						element.buttom = false;
					} else {
						element.list = data.videoList;
					}
				});
			}
			break;
			case '3': {
				element.path = '/pages/article/article';
				homeNewList({
					// appId: appId.value,
					page: element.page,
					cid: element.cateId,
					pageSize: element.adv?.acticleCnt*3,
				}).then(data => {
					if (data.articleList.length > 0) {
						element.page++;
						element.alive = true;
						data.articleList.forEach(item => {
							if (item.picPath) {
								//可能不上传图片,非空判断
								item.picPath = item.picPath.split(',')[0];
															item.adShow = true;
															}
						});
						
					} else {
						//获取不到数据后禁止触底请求
						element.isRefresh = false;
					}
					element.list = element.list.concat(data.articleList);
					element.buttom = false;
				});
			}
			break;
			default:
				break;
		}
	}

	//
	//获取列表信息
	function getList1(element) {
		if (page.value) {
			element.page = page.value;
		}
		switch (element.type) {
			case '2': {
				element.path = '/pages/video/video';
				videoList({
					appId: appId.value,
					title: search.value,
					page: element.page,
					type: search.value ? null : element.catesId[element.cateNum],
					pageSize: element.adv?.acticleCnt * 3,
				}).then(data => {
					if (search.value && data.videoList.length > 0) {
						console.log('接口1');
						uni.navigateTo({
							url: '/pages_details/homeSearch/homeSearch?search=' + search.value,
						});
						search.value = '';
						page.value = null;
						element.page = 2;
						switchTab.value.page = 1;
						element.list = [];
						// switchTab.value.isRefresh = true;
						return;
					}
					if (data.videoList.length > 0) {
						element.page++;
						// if(page.value!=0){
						// 	page.value++;
						// }
						element.alive = true;
						data.videoList.forEach(item => {
							item.icon = item.icon.split(',')[0];
							item.adShow = true;
						});
						element.isRefresh = true;
					} else {
						//获取不到数据后禁止触底请求
						element.isRefresh = false;
					}
					console.log(element.page, element.buttom, element.cateNum, element.catesId.length, '底部到了1');
					if (data.videoList.length == 0 && element.cateNum + 1 < element.catesId.length) {
						console.log(112);
						element.cateNum++;
						element.isRefresh = true;
						element.page = 1;
						getList1(element);
					} else {
						console.log(data.videoList);
						// if(element.buttom){
						element.list = element.list.concat(data.videoList);
						element.buttom = false;
					}
				});
			}
			break;
			case '3': {
				element.path = '/pages/article/article';
				homeNewList({
					// appId: appId.value,
					page: element.page,
					cid: element.cateId,
					pageSize: element.adv?.acticleCnt*3,
				}).then(data => {
					if (data.articleList.length > 0) {
						element.page++;
						element.alive = true;
						data.articleList.forEach(item => {
							if (item.picPath) {
								//可能不上传图片,非空判断
								item.picPath = item.picPath.split(',')[0];
								item.adShow = true;
							}
						});
					} else {
						//获取不到数据后禁止触底请求
						element.isRefresh = false;
					}
					element.list = element.list.concat(data.articleList);
					element.buttom = false;
				});
			}
			break;
			default:
				break;
		}
	}

	//滚动触底
	function scrollBottom(item) {
		console.log(item, '触底');
		if (item.isRefresh && !item.buttom) {
			item.buttom = true;
			if (item.page == 1) item.page = 2;
			getList1(item);
		}
	}
	const videoType = ref(null);
	//跳转到详情页
	function f_goDetails(item, item1) {
		console.log(switchTab.value, item, item1, '跳');
		if (!item) {
			return
		}
		// return;
		// console.log(item, item1, 'itee');
		let a;
		getApp().globalData.backPath.forEach(ele => {
			if (ele.configKey == 'video_detail') {
				a = ele.configValue;
			}
		});
		if (!a) {
			a = '/pages/homeIndex/homeIndex';
		}
		console.log(item.type,videoType.value,'跳转页面')
		if (item.type == 2) {
			console.log(videoType.value, 'videoType');
			//todo
			if (videoType.value == 1) {
				uni.navigateTo({
					url: '/pages_details/videoDetails/videoDetails' + '?id=' + item1.id + '&can=true' +
						'&from=home' + '&cateId=' + item.cateId + '&backPage=' + a,
				});
			} else if (videoType.value == 2) {
				// uni.navigateTo({
				// 	url:'/pages_details/videoDetail/videoDetail' + '?id=' + item1.id + '&can=true' +
				// 		'&from=home' + '&cateId=' + item.cateId + '&backPage=' + a + "&catesId=" + item.catesId,
				// })
				// return;
				uni.navigateTo({
					url: '/pages_details/video_details/video_details' + '?id=' + item1.id + '&can=true' +
						'&from=home' + '&cateId=' + item.cateId + '&backPage=' + a + "&catesId=" + item.catesId,
				});
			}
		} else if (item.type == 3) {
			uni.navigateTo({
				url: '/pages_details/article_details/article_details' + '?id=' + item1.id + '&can=true' +
					'&from=home' + '&cateId=' + item.cateId + '&backPage=' + a,
			});
		}
	}
	//切换首页
	function tf() {
		if (navList.value.length < 1) {
			f_getTabBar({
				appId: appId.value,
			});
		}
	}
	const {
		proxy
	} = getCurrentInstance();
	onLoad(res => {
		console.log(res);
		if (!getApp().globalData.had) {
			f_showTabBar();
		}
	});
	const aa = ref(true);
	// const cycleAdvShow = ref(false);
	const listAdv = ref([]);
	const cc = ref(0);

	function f_adLoad(list, index1, e, type) {
		cc.value++;
		console.log('加载成功了ad', list[index1]);
		let t = setTimeout(() => {
			list[index1].adShow = true;
		}, 0);
		let d = {
			type: type,
			code: 0
		}
		sendDebug(d).then((data) => {	})
	}

	function f_adError(list, index1, e, type) {
		list[index1].adShow = false;
		console.log('加载失败了ad', list[index1], e);
		let d = {
			type: type,
			code: e.detail.errCode
		}
		sendDebug(d).then((data) => {
			console.log("home1 598");
		})
	}
	onShow(() => {
		getApp().globalData.agreeShow = true;
		watch(advT.value, () => {
			if (advT.value.status == 1) {
				getApp().globalData.agreeShow = false;
			}
		})
		watch(advB.value, () => {
			if (advB.value.status == 1) {
				getApp().globalData.agreeShow = false;
			}
		})
		if (advT.value.status == 1) {
			getApp().globalData.agreeShow = false;
		}
		if (advB.value.status == 1) {
			getApp().globalData.agreeShow = false;
		}

		if (navList.value[0]?.adv?.status == 1) {
			getApp().globalData.agreeShow = false;
		} else {
			// getApp().globalData.agreeShow = true;
		}

		let wa = watch(navList.value, () => {
			if (navList.value[0].adv?.status == 1) {
				getApp().globalData.agreeShow = false;
			} else {
				// getApp().globalData.agreeShow = true;
			}
			wa();
		})
		// getApp().globalData.agreeShow = true;
		// scrollTop.value = oldScrollTop.value;
		// nextTick(()=>{
		// 	scrollTop.value = 0;
		// })
		loadVideo();
		navList.value.forEach(ele => {
			
		});
		listAdv.value = listAdv.value.map(item => {
			return true;
		});
		let t = setTimeout(() => {
			navList.value.forEach(ele => {
				ele.topShow = true;
			});
			// cycleAdvShow.value = true;
		}, 500);
		if (switchTab.value) {
			// switchTab.value.buttom = true;
		}
		if (switchTab.value) {
			console.log(switchTab.value, '总');
			// switchTab.value.page = 1;
			if (switchTab.value.page == 1)
				getList(switchTab.value);
		}
	});
	//暴露
	defineExpose({
		tf,
	});
	//搜索
	const page = ref(null);
	const search = ref('');

	function f_search(e) {
		search.value = e.detail.value;
		switchTab.value.search = true;

		navList.value.forEach(ele => {
			ele.alive = false;
		});
		if (e.detail.value) {
			page.value = 1;
		} else {
			page.value = null;
		}
		if (search.value) {
			getList(switchTab.value);
		}
	}

	function f_clear() {
		console.log('清空');
		search.value = '';
		page.value = null;
		navList.value.forEach(ele => {
			if (ele.search) {
				ele.isRefresh = true;
				ele.page = 1;
				ele.search = false;
			}
		});
		getList(switchTab.value);
	}

	const videoH = ref(null);

	function loadVideo(e) {
		let w;
		uni.getSystemInfo({
			success(sys) {
				w = sys.screenWidth;
				videoH.value = 0.728 * (w - 20) + 'px';
				// videoH.value ='260px'
			}
		})
	}
	const adRef = ref(null);

	onHide(() => {

	})

	// setTimeout(()=>{
	// 	f_jumpEmbed();
	// 	console.log(233);
	// },4*1000)
	// function f_jumpEmbed(){
	// 	wx.openEmbeddedMiniProgram({
	// 		appId:"wxece3a9a4c82f58c9",
	// 		path:"",
	// 		success(res) {
	// 		    // 打开成功
	// 			console.log(res);
	// 			}
	// 	})
	// }
</script>
<style lang="scss">
	//到app.vue里改样式才生效
	.t-tabs__content {
		height: calc(100% - 48px);
	}

	.t-tabs__content-inner {
		height: 100%;
	}

	.t-tabs__track {
		background-color: red !important;
	}

	.t-tabs__item--active {
		color: red !important;
	}

	.bigger {
		--tab-font-size: 32rpx !important;
	}
</style>