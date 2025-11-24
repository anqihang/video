<template>
	<view class="level1" style="align-items: center;">
		<coral-adv v-if="advReward.typeAd==1" :appid="adAppid" :type="2" :isshow="isShow0" @loadCb="loadCb1"
			@finishedCb="finishedCb0" @quitCb="quitCb0" @errorCb="errorCb0"></coral-adv>
		<coral-adv v-if="advC.typeAd==1&&isHidden" :appid="adAppid" :type="4" :isshow="isShow" @loadCb="loadCb"
			@quitCb="quitCb" @errorCb="errorCb"></coral-adv>
		<view class="" style="position: fixed;top:0;z-index:10;"><ax-topNav :name="title" :back="true"
				:isShare="isFromShare" :backId="backId" :backPage="backPage" typePage="articleDetail"></ax-topNav>
		</view>
		<view id="main" class="main" style="display: flex;flex-direction: column;position: relative"
			:style="{'margin-top':topH,'margin-bottom':bottomH}">
			<view class="" style="margin:0 10rpx;flex:1;overflow: auto;">
				<scroll-view class="scroll" :scroll-top="scrollTop" style="height:100%;" scroll-y="true"
					@scroll="f_scroll">
					<ad v-if="advT.typeAd==0&&advT.status == 1 && advT.advId && advT.type == 3" ad-type="video"
						ad-theme="white" @load="f_adLoad(3)" @error="f_adError($event,3)" :unit-id="advT.advId"></ad>
					<ad v-if="advT.typeAd==0&&advT.status == 1 && advT.advId && advT.type == 1" :unit-id="advT.advId"
						@load="f_adLoad(1)" @error="f_adError($event,1)"></ad>

					<coral-adv v-if="advT.typeAd==1&&advT.status==1" :appid="adAppid"
						:type="advT.type==1?1:10"></coral-adv>
					<view class=""
						style="flex:1;overflow: hidden;text-overflow: ellipsis;display: -webkit-box;-webkit-line-clamp: 3;-webkit-box-orient: vertical;word-break: break-all;margin-bottom: 8rpx;margin:20rpx 10rpx;">
						<text style="font-size: 36rpx;">{{ title }}</text>
					</view>
					<view class="" style="color:#d8d8d8;font-size: 26rpx;margin: 20rpx 10rpx;">{{ updataTime }}</view>
					<view class="" style="overflow: hidden;transition:all 0.4s;"
						:style="{ height: showAll ? 'unset' : '500rpx', 'box-shadow': !showAll ? '0 4rpx 2rpx 1rpx #fcfcfc' : 'unset' }">
						<view id="html" class="" v-html="content" style="width:100%;">
						</view>
						<view class="" style="display: flex;margin-top:50rpx;padding-bottom:30rpx;">
							<view class="" style="margin-right:20rpx;"><text>阅读</text></view>
							<view class="" style="margin-right:20rpx;">
								<text style="color:darkgray">{{ num.read }}</text>
							</view>
							<view class="" @click="f_up"><t-icon name="thumb-up" size="40rpx"
									:style="{ color: isLike ? 'red' : '' }" /></view>
							<view class="" style="margin-left:20rpx;">
								<text style="color:darkgray">{{ num.like }}</text>
							</view>
						</view>
					</view>
					<view class="" v-if="!showAll"
						style="display: flex;justify-content: center;padding:30rpx 0 30rpx 0;">
						<view class="" @click="f_showAll"
							style="padding:10rpx 20rpx;border-radius: 30rpx;color:white;background-color: red;">
							<text>点击阅读原文</text>
						</view>
					</view>
					<view class="" style="display: flex;justify-content: center;margin-bottom:20rpx;">
						<view class=""
							style="display: flex;justify-content: center;border-radius: 40rpx;overflow: hidden;">
							<view class="" style="background-color: red;padding:10rpx 20rpx;display: flex;">
								<button
									style="border:0;background-color: red;margin:0;display: flex;padding: 0;align-items: center;line-height:0;outline: none;"
									open-type="share">
									<t-icon name="logo-wechat" size="48rpx" style="color:white;padding:0 10rpx;" />
									<text style="color:white;">分享给好友</text>
								</button>
							</view>
							<view class="" style="background-color: limegreen;padding:10rpx 30rpx;display: flex;">
								<button
									style="border:0;background-color: transparent;margin:0;display: flex;padding: 0;align-items: center;line-height:0;outline: none;"
									open-type="share">
									<t-icon name="logo-wechat" size="48rpx" style="color:white;padding:0 10rpx;" />
									<text style="color:white;">分享给群聊</text>
								</button>
							</view>
						</view>
					</view>
					<ad v-if="advB.typeAd==0&&advB.status == 1 && advB.advId && advB.type == 3" ad-type="video"
						ad-theme="white" @load="f_adLoad(3)" @error="f_adError($event,3)" :unit-id="advB.advId"></ad>
					<ad v-if="advB.typeAd==0&&advB.status == 1 && advB.advId && advB.type == 1" :unit-id="advB.advId"
						@load="f_adLoad(1)" @error="f_adError($event,1)"></ad>
					<coral-adv v-if="advB.typeAd==1&&advB.status==1" :appid="adAppid"
						:type="advB.type==1?1:10"></coral-adv>
					<view v-if="suggestList.length>0" class="" style="margin: 0 0 20rpx 0;">
						<view class="" style="">
							<view class="" style="text-align: center;padding:20rpx 0;">
								<text style="color:red;">热门推荐</text>
							</view>
							<view class="" @click="f_refresh(item)" style="margin-top:20rpx;"
								v-for="(item, index) in suggestList" :key="index">
								<view class=""
									style="display: flex;margin:0 10rpx;border-radius: 20rpx;padding:10rpx 0;">
									<view class=""
										style="flex:5;height:200rpx;padding:10rpx 20rpx;box-sizing: border-box;">
										<t-image :src="'https://xcx.wujingchuanmei.com/api' + item.picPath"
											mode="aspectFill" shape="round" aria-label="img"
											style="width:100%;height:100%;" />
									</view>
									<view class="" style="flex:6;padding-right:20rpx;">
										<text style="font-size:28rpx;">{{ item.title }}</text>
									</view>
								</view>
							</view>
						</view>
					</view>
				</scroll-view>
			</view>
		</view>
		<!-- <view class="tabBar" style="position: fixed;bottom: 0;z-index:10;" v-if="showTabBar"><ax-tabBar
				:id="backId"></ax-tabBar></view> -->
<view
			style="position:absolute;width:100vw;z-index:20;height:100%;z-index:9990;background-color: rgba(0,0,0,0.4);display: flex;align-items: center;justify-content: center;"
			v-if="popupVisible">
			<view style="display: flex;justify-content: center;">
				<view class=""
					style="width:80vw;height:300rpx;background-color: white;border-radius: 20rpx;overflow:hidden;">
					<view class=""
						style="display: flex;flex-direction: column;align-items: center;justify-content: space-around;height:100%;">
						<view class="" style="display: flex;align-items: center;margin:30rpx 0 10rpx 0;">
							<text style="font-weight: 700;">温馨提示</text>
						</view>
						<view class="title" style="flex:1;display:flex;align-items: center;">
							<text>{{advReward.title}}</text>
						</view>
						<view class="" style="display: flex;justify-content: space-around;width:100%;flex:1;">
							<view @click="cancelPop(1)" class="btn"
								style="flex:1;display: flex;display: flex;justify-content: center;align-items: center;border-top:1px solid #d8d8d8;border-right:1px solid #d8d8d8;">
								取消</view>
							<view @click="showReward" class="btn"
								style="flex:1;display: flex;display: flex;justify-content: center; align-items: center;border-top:1px solid #d8d8d8;color:royalblue">
								解锁</view>
						</view>
					</view>
				</view>
			</view>
		</view>
		<view class=""
			style="width:100vw;height:100vh;background-color:#000000cd;position:fixed;display: flex;justify-content: center;align-items: center;"
			v-if="mask" @click="showReward">
			<view class="" style="display: flex;flex-direction: column;justify-content: center;align-items: center;">
				<view class=""
					style="width:100rpx;height:100rpx;border:10rpx solid white;border-radius: 100%;display: flex;justify-content: center;padding:20rpx;box-sizing: border-box;">
					<view class=""
						style="border-style: solid;border-color: white;border-width: 20rpx;border-right-width: 0;border-top-color: transparent;border-bottom-color: transparent;border-left-width: 30rpx;transform: translateX(20%);">
					</view>
				</view>
				<view class="" style="color:white;">
					观看激励视频解锁
				</view>
			</view>
		</view>
		<view
			style="position:absolute;width:100vw;z-index:20;height:100%;z-index:9990;background-color: rgba(0,0,0,0.4);display: flex;align-items: center;justify-content: center;"
			v-if="pop2">
			<view style="display: flex;justify-content: center;">
				<view class=""
					style="width:80vw;height:300rpx;background-color: white;border-radius: 20rpx;overflow:hidden;">
					<view class=""
						style="display: flex;flex-direction: column;align-items: center;justify-content: space-around;height:100%;">
						<view class="" style="display: flex;align-items: center;margin:30rpx 0 10rpx 0;">
							<text style="font-weight: 700;">温馨提示</text>
						</view>
						<view class="title" style="flex:1;display:flex;align-items: center;">
							<text>是否狠心离开</text>
						</view>
						<view class="" style="display: flex;justify-content: space-around;width:100%;flex:1;">
							<view @click="leave2" class="btn"
								style="flex:1;display: flex;display: flex;justify-content: center;align-items: center;border-top:1px solid #d8d8d8;border-right:1px solid #d8d8d8;">
								狠心离开</view>
							<view @click="showReward" class="btn"
								style="flex:1;display: flex;display: flex;justify-content: center; align-items: center;border-top:1px solid #d8d8d8;color:royalblue">
								继续观看</view>
						</view>
					</view>
				</view>
			</view>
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
		newInfo,
		like,
		cancelLike,
		Adv,
		getTabBarList,
		newInfoHome,
		sendDebug
	} from '../../utils/api.js';
	import {
		createAdv,
		clearTimer,
		showAdv
	} from '../../utils/adv.js';
	import {
		onLoad,
		onShow,
		onHide,
		onUnload,
		onShareAppMessage
	} from '@dcloudio/uni-app';
	import {
		inject,
		ref,
		onMounted,
		nextTick
	} from 'vue';
	import {
		get
	} from "/utils/request.js"
	import {
		share
	} from '../../utils/share.js';
	import {
		f_showTabBar
	} from '../../utils/showTabBar.js';
	import ad from "../../utils/popAdv.js"
	//系统类型
	const model = inject('model');
	const appId = inject('appId');
	const showTabBar = getApp().globalData.showTabBar;
	const adAppid = getApp().globalData.adAppid;
	//顶部title
	const title = ref('');
	const updataTime = ref('');
	//富文本内容
	const content = ref('');
	//文章底部阅读点赞数
	const num = ref({
		read: 0,
		like: 0,
	});
	//文章id
	const id = ref(null);
	const time = ref(0)
	const timer = ref(null);
	//获取文章信息
	function f_getNewInfo(o) {
		if (from.value == "home") {
			newInfoHome({
				id: o.id
			}).then(data => {
				title.value = data.article.title;
				updataTime.value = data.article.createTime;
				content.value = data.article.content;
				num.value.read = data.article.readCnt;
				num.value.like = data.article.likeCnt;
				isLike.value = data.article.liked;
				
				shareTitle.value = data.article.shareTitle;
				shareImg.value = data.article.sharePic||data.article.picPath;
				
				if (data.recommends?.length > 0)
					suggestList.value = data.recommends;
				//建议列表多张图片取第一张
				if (suggestList.value.length > 0) {
					suggestList.value.forEach(item => {
						if (item.picPath) {
							item.picPath = item.picPath.split(',')[0];
						}
					})
				}
				// timer.value = setInterval(()=>{
				// 	time.value++;
				// 	if(time.value===3){
				// 		console.log(getApp().globalData.readCount,'READcNT');
				// 		if(getApp().globalData.readCount%3==0)
				// 			popupVisible.value = true;
				// 		clearInterval(timer.value)
				// 	}
				// },1000)
			})
		} else {
			newInfo(o).then(data => {
				title.value = data.article.title;
				updataTime.value = data.article.createTime;
				content.value = data.article.content;
				num.value.read = data.article.readCnt;
				num.value.like = data.article.likeCnt;
				isLike.value = data.article.liked;
				
				shareTitle.value = data.article.shareTitle;
				shareImg.value = data.article.sharePic;
				
				if (data.recommends?.length > 0)
					suggestList.value = data.recommends;
				//建议列表多张图片取第一张
				if (suggestList.value.length > 0) {
					suggestList.value.forEach(item => {
						if (item.picPath) {
							item.picPath = item.picPath.split(',')[0];
						}
					})
				}
			})
		}
		console.log(suggestList.value, "suggest");
	}
	//是否点赞，控制颜色改变
	const isLike = ref(false);
	//推荐列表
	const suggestList = ref([]);
	//从分享进入
	const isFromShare = ref(false);
	const backPage = ref(null);
	//页面栈
	const pagesArr = ref(null);
	pagesArr.value = getCurrentPages();
	//from页的tabBarId
	const backId = ref(null);
	const isShow0 = ref(false)

	function f_adLoad(type) {
		getApp().globalData.agreeShow = false;
		let d = {
			type: type,
			appId: appId.value,
			code: 0
		}
		sendDebug(d).then((data) => {})
	}

	function f_adError(e, type) {
		let d = {
			type: type,
			appId: appId.value,
			code: e.detail.errCode
		}
		sendDebug(d).then((data) => {})
	}

	const advT = ref({
		status: null,
		every: null,
		advId: null,
		type: null,
		typeAd: null
	});
	const advB = ref({
		status: null,
		every: null,
		advId: null,
		type: null,
		typeAd: null
	});
	//全局广告
	const advC = ref({
		status: null,
		advId: null,
		intervalNum: null,
		interstitialAd: null,
		timer: null,
		typeAd: null,
	});
	const advReward = ref({
		id: null,
		time: null,
		title: null,
		status: null,
		every: null,
		typeAd: null,
	})
	const rewardAdv = ref(null);
	const mask = ref(false)
	const popupVisible = ref(false)
	const pop2 = ref(false)
	function cancelPop(n){
		if(n==1){
			mask.value =true;
			popupVisible.value = false;
		}else{
			pop2.value = true;
		}
	}
	function leave2(){
		pop2.value = false;
	}
	//广告
	function f_getAdv(o) {
		Adv(o).then(res => {
			let typeT = null;
			let typeB = null;
			let typeC = null;
			res.advertPlaceConfigs.forEach(element => {
				if (element.title == 'top_adv') {
					typeT = element.advertTypeId;
					advT.value.status = element.status;
					advT.value.every = element.acticleCnt;
					advT.value.type = element.advertTypeId;
				}
				if (element.title == 'bottom_adv') {
					typeB = element.advertTypeId;
					advB.value.status = element.status;
					advB.value.every = element.acticleCnt;
					advB.value.type = element.advertTypeId;
				}
			});
			res.advertTypes.forEach(element => {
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
					advC.value.typeAd = element.typeAd;
				}
				//激励广告
				if (element.type == 4) {
					advReward.value.id = element.content?.trim();
					advReward.value.time = element.intervalNum;
					advReward.value.title = element.title;
					advReward.value.status = element.status;
					advReward.value.every = element.num;
					advReward.value.typeAd = element.typeAd;
					if (advReward.value.typeAd == 0) {
						//todo
						rewardAdv.value = null;
						createReward();
					}
				}
			});
			if (advC.value.status && advC.value.typeAd == 0) {
				//todo
				createAdv(advC.value);
			}
		});
	}

	function createReward() {
		if (wx.createRewardedVideoAd) {
			rewardAdv.value = wx.createRewardedVideoAd({
				adUnitId: advReward.value.id
			})
			rewardAdv.value.onLoad(() => {
				console.log('onLoad event emit')
				let d = {
					type: 4,
					code: 0
				}
				sendDebug(d).then((dat) => {})
			})
			rewardAdv.value.onError((err) => {
				console.log('onError event emit', err)
				showAll.value = true;
				let d = {
					type: 4,
					appId: appId.value,
					code: err.errCode
				}
				sendDebug(d).then((dat) => {})
			})
			rewardAdv.value.onClose((res) => {
				let d = {
					type: 4,
					code: 1
				}
				if(res.isEnded){
					sendDebug(d).then((dat) => {})
				}
				if(res.isEnded){
					popupVisible.value =false;
					showAll.value = true;
					pop2.value = false;
				}else{
					cancelPop();
				}
				console.log('onClose event emit', res)
			})
		}
	}

	function showReward() {
		mask.value = false;
		pop2.value = false;
		popupVisible.value = false;
		if (advReward.value.typeAd == 1) {
			isShow0.value = true;
			setTimeout(() => {
				isShow0.value = false;
			}, 1000)
		} else if (advReward.value.typeAd == 0) {
			rewardAdv.value.show()
				.catch(() => {
					console.log('err');
					rewardAdv.value.load()
						.then(() => rewardAdv.value.show())
						.catch(err => {
							console.log('激励视频 广告显示失败',err)
							showAll.value =true;
						})
				})
		}
	}
	// let shareTabBarId;
	//获取页面配置
	//获取tabBar列表

	const from = ref('');
	const topH = ref(null);
	const bottomH = ref(null);
	//上页面传参
	onLoad(res => {
		if (!getApp().globalData.had) {
			f_showTabBar();
		}
		topH.value = getApp().globalData.top;
		bottomH.value = getApp().globalData.bottom;
		from.value = res.from;
		console.log(res, 'res');
		if (!res.can) {
			getTabBarList({
				appId: appId.value
			}).then((data) => {
				try {
					data.xcxPageList.forEach((element) => {
						if (element.pageType == "3") {
							let shareTabBarId = element.id;
							console.log(element, 'ele');
							const info = 'path=/pages_details/article_details/article_details' +
								'&type=noTabBar' +
								'&share=true' +
								'&backPage=/pages/article/article' +
								'&id=' +
								res.id + "&can=true" + "&tabBarId=" + shareTabBarId;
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
		backId.value = res.tabBarId || getApp().globalData.tabBarId;
		if (res.share) {
			isFromShare.value = true;
		} else {
			isFromShare.value = false;
		}
		backPage.value = res.backPage || '/pages/article/article';
		id.value = res.id - 0;
		f_getNewInfo({
			id: id.value,
			appId: appId.value,
		});
	});
	onShow(() => {
		getApp().globalData.readCount++;
		isHidden.value = false;
		setTimeout(() => {
			isHidden.value = true;
			adTimer.value = true;
			ad(advC, isShow, adTimer)
		}, 500)
		isShow.value = false;
		//todo
		getApp().globalData.agreeShow = true;
		wx.hideShareMenu({
			menus: ['shareTimeline']
		})
		f_getAdv({
			appId: appId.value,
		})
		if (advC.value.interstitialAd && advC.value.typeAd == 0) {
			//todo
			showAdv(advC.value);
		}
	});
	onHide(() => {
		if (advC.value.typeAd == 0)
			clearTimer(advC.value);
		// clearInterval(timer.value)
		// interstitialAd = null;
		if (advC.value.typeAd == 1) {
			adTimer.value = false;
		}
	});
	onUnload(() => {
		if (advC.value.typeAd == 0)
			clearTimer(advC.value);
		// clearInterval(timer.value)
		// interstitialAd = null;
		if (advC.value.typeAd == 1) {
			adTimer.value = false;
		}
	});
	onMounted(() => {

	});
	//点赞接口
	function f_like(o) {
		like(o).then(data => {
			if (data.code == 200) {
				isLike.value = true;
			}
		});
	}
	//取消点赞接口
	function f_cancelLike(o) {
		cancelLike(o).then(data => {
			if (data.code == 200) {
				isLike.value = false;
			}
		});
	}
	//点赞
	function f_up() {
		if (isLike.value) {
			f_cancelLike({
				id: id.value,
				appId: appId.value,
			});
			num.value.like -= 1;
		} else {
			f_like({
				id: id.value,
				appId: appId.value,
			});
			num.value.like += 1;
		}
	}
	const showAll = ref(false);

	function f_showAll() {
		if(getApp().globalData.readCount%advReward.value.every===0)
			{popupVisible.value = true;}
		else
			showAll.value = true;
	}
	const scrollTop = ref(null);
	const oldScrollTop = ref(null);

	function f_scroll(e) {
		oldScrollTop.value = e.detail.scrollTop;
	}
	//推荐刷新
	function f_refresh(item) {
		getApp().globalData.readCount++;
		if(timer.value)
		clearInterval(timer.value)
		time.value = 0;
		showAll.value = false;
		f_getNewInfo({
			id: item.id,
			appId: appId.value,
		});
		id.value = item.id;
		scrollTop.value = oldScrollTop.value;
		let timer1 = setTimeout(() => {
			scrollTop.value = 0;
			clearTimeout(timer1);
		}, 100);
	}
	
	const shareTitle = ref(null);
	const shareImg = ref(null);
	
	//右上角分享好友
	onShareAppMessage(() => {
		let c = false;
		getApp().globalData.backPath.forEach((ele) => {
			if (ele.configKey == 'article_details') {
				c = true;
			}
		})
		if (getApp().globalData.backPath.length > 0 && c) {
			let a;
			let b;
			let id1;

			getApp().globalData.backPath.forEach((ele) => {
				if (ele.configKey == 'article_details') {
					a = ele.configValue;
				}
			})
			switch (a) {
				case '/pages/homeIndex/homeIndex': {
					b = 1
				}
				break;
				case '/pages/article/article': {
					b = 3
				}
				break;
				default:
					;
					break;
			}
			getApp().globalData.tabBarList.xcxPageList.forEach((ele) => {
				if (ele.pageType == b) {
					id1 = ele.id;
				}
			})
			console.log('配置分享');
			return {
				title: shareTitle.value || title.value,
				path: '/pages/index/index?' +
					"path=/pages_details/video_details/adPlace"+
					// 'path=/pages_details/article_details/article_details' +
					'&type=noTabBar' +
					'&share=true' +
					'&backPage=' + a +
					'&id=' +
					id.value + '&tabBarId=' + id1 + '&from=' + from.value + "&can=true&ad=true&sourceType=article",
				imageUrl:shareImg.value?'https://xcx.wujingchuanmei.com/api'+shareImg.value:null
			};
		} else
		if (from.value == 'home') {
			return {
				title:shareTitle.value || title.value,
				path: '/pages/index/index?' +
					// 'path=/pages_details/article_details/article_details' +
					"path=/pages_details/video_details/adPlace"+
					'&type=noTabBar' +
					'&share=true' +
					'&backPage=/pages/homeIndex/homeIndex' +
					'&id=' +
					id.value + '&tabBarId=' + backId.value + '&from=' + from.value + "&can=true&ad=true&sourceType=article",
				imageUrl:shareImg.value?'https://xcx.wujingchuanmei.com/api'+shareImg.value:null
			};
		} else {
			return {
				title: shareTitle.value || title.value,
				path: '/pages/index/index?' +
				"path=/pages_details/video_details/adPlace"+
					// 'path=/pages_details/article_details/article_details' +
					'&type=noTabBar' +
					'&share=true' +
					'&backPage=/pages/article/article' +
					'&id=' +
					id.value + '&tabBarId=' + backId.value + '&from=' + from.value + "&can=true&ad=true&sourceType=article",
				imageUrl:shareImg.value?'https://xcx.wujingchuanmei.com/api'+shareImg.value:null
			};
		}
	});
	const isShow = ref(false);
	const adTimer = ref(true);
	const isHidden = ref(true);

	function loadCb(e) {
		console.log(e, getApp().globalData.firstEnter);
		let d = {
			type: 12,
			code: 10
		}
		sendDebug(d).then((data) => {})
	}

	function errorCb(error) {
		console.log(error, 78);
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
	function loadCb1(){
		let d = {//三方激励
			type: 14,
			code: 10
		}
		sendDebug(d).then((data) => {})
	}
	function finishedCb0(){
		isShow0.value = false;
		showAll.value = true;
		pop2.value =false;
		let d = {
			type: 14,
			code: 11
		}
		sendDebug(d).then((data) => {})
	}
	function quitCb0(){
		console.log("退出0");
		isShow0.value = false;
		cancelPop()
	}
	function errorCb0(){
		console.log(error, "显示失败");
		isShow0.value = false;
		let d = {
			type: 14,
			code: error.detail.errCode
		}
		sendDebug(d).then((data) => {})
	}
</script>

<style lang="scss">
	button::after {
		border: 0;
	}
</style>