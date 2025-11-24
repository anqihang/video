<template>
	<page-container :show="true" @beforeleave="beforeLeave">
		<view class="level1" style="align-items: center;position:relative;">
			<!-- //激励 -->
			<!-- 弹窗 -->
			<view class="" style="height: 100%; width: 100%; position: fixed; z-index: 9999; background-color: black"
				v-if="firstShow && advScreenEnter.status == 1 && advScreenEnter.time != 0">
				<ad-custom v-if="advScreenEnter.typeAd == 0 && advScreenEnter.advId && advScreenEnter.time != 0"
					:unit-id="advScreenEnter.advId" @load="adLoad1" style="height: 100%" @error="adError12"></ad-custom>
				<coral-adv v-if="advScreenEnter.typeAd == 1" :appid="adAppid" @loadCb="adLoad2" @errorCb="adError2"
					:type="9"></coral-adv>
			</view>

			<coral-adv v-if="advReward.typeAd == 1" :appid="adAppid" :type="2" :isshow="isShow0" @loadCb="loadCb1"
				@finishedCb="finishedCb0" @quitCb="quitCb0" @errorCb="errorCb0"></coral-adv>
			<coral-adv v-if="advC.typeAd == 1" :appid="adAppid" :type="4" :isshow="isShow" @loadCb="loadCb"
				@quitCb="quitCb"></coral-adv>
			<view class="" style="position: fixed;top:0;z-index:999;">
				<ax-topNav ref="topNav" :back="true" :isShare="isFromShare" :backId="backId" :backPage="backPage"
					typePage="videoDetail" :lastPage="lastPage" :options="options" :title="`看更多热门`"
					background="transparent" iconBackground="#00000080" borderColor="white"></ax-topNav>
			</view>
			<view class="" v-if="showYinDao" @touchend="closeYinDao" style="
        background-color: rgba(0, 0, 0, 0.4);
        height: 100vh;
        width: 100vw;
        position: absolute;
        z-index: 100;
        display: flex;
        justify-content: center;
      " :style="{ 'margin-top': topH }">
				<t-image src="/static/yd.gif" mode="aspectFill" shape="round" aria-label="img"
					style="height: 800rpx; position: absolute; z-index: 30; top: 400rpx; background-color: transparent" />
			</view>
			<!-- <view class="" style="position:absolute;color: white;" v-if="videoShow">
		</view> -->
			<view id="main" class="main" style="display: flex; flex-direction: column; background-color: black">
				<!-- :style="{ 'margin-top': topH }" -->
				<!-- :current="current" -->
				<swiper class="swiper" :vertical="true" style="height: 100%" @change="next1($event)" indicator-dots
					:current="current">
					<!-- <swiper-item>  </swiper-item> -->
					<swiper-item style="position: unset">
					</swiper-item>
					<swiper-item style="position: unset">
						<scroll-view scroll-y="true" style="height: 100%" :scroll-top="scrollTop" @scroll="f_scroll">
							<view class="screen" style="position: relative"
								v-show="advScreen.intervalNum == 0 || number % (advScreen.intervalNum + 1) != 0">
								<!-- <view class="videoTitle" style="
								  margin-bottom: 20rpx;
								  flex: 1;
								  overflow: hidden;
								  text-overflow: ellipsis;
								  display: -webkit-box;
								  -webkit-line-clamp: 3;
								  -webkit-box-orient: vertical;
								  word-break: break-all;
								  margin-bottom: 8rpx;
								  margin: 0 10rpx;
								  padding-top: 20rpx;
								  padding-bottom: 20rpx;
								" :style="{ top: mode == 1 ? '90px;' : '0px', position: mode == 1 ? 'absolute' : 'relative' }">
								<text style="font-size: 40rpx; color: white; font-weight: 700">{{ title }}</text>
							</view> -->
								<view class="video"
									style="display: flex; flex-direction: column; justify-content: center; margin: 0;height:100vh">
									<!-- :style="{ height: mode == 1 ? vH + 'px' : vH - 72 + 'px' }" -->
									<view class=""
										style="width: 100%;position: relative;flex:1;display:flex;flex-direction: column;justify-content: center;"
										v-if="advS.finish">
										<video controls :src="tentId || videoSrc" :autoplay="!half&&curId===1"
											:ad-unit-id="advS.advId" :show-center-play-btn="false" @adplay="onAdplay"
											@adload="onAdload" @adclose="onAdclose" @aderror="onAderror" id="video1"
											style="vertical-align: bottom; width: 100%;height:100%!important;"
											:style="{ height: videoH }" @loadedmetadata="loadVideo"
											@timeupdate="onVideoTimeUpdate($event)" @play="playVideo"
											:custom-cache="false" ref="video1"></video>
										<view style="
										  width: 100%;
										  height: 100%;
										  background-color: #000000aa;
										  display: flex;
										  justify-content: center;
										  align-items: center;
										  position: absolute;
										  top: 0;" v-if="half && isShowPlay" @tap="f_clickPlay">
											<view style="
												width: 100rpx;
												height: 100rpx;
												border: 1px solid white;
												border-radius: 100%;
												background-color: #00000050;
												display: flex;
												justify-content: center;
												align-items: center;
											">
												<view style="
												  border: 30rpx solid white;
												  border-top-color: transparent;
												  border-right-color: transparent;
												  border-bottom-color: transparent;
												  transform: translateX(30%);
												  border-top-width: 20rpx;
												  border-bottom-width: 20rpx;
												">
												</view>
											</view>
											<text
												style="position: absolute; color: white; top: calc(50% + 50rpx); margin-top: 30rpx">{{ halfO.title }}</text>
										</view>
									</view>
									<view class="" style="color:white;padding:8px 24px 0;word-break: break-all;">
										{{title}}
									</view>
									<view class="" style="overflow: hidden">
										<view class="" style="padding: 10rpx 0; display: flex; align-items: center">
											<!-- <view class="" style="padding: 10rpx">
											<view class=""
												style="width: 40rpx; height: 40rpx; background-color: red; border-radius: 50%; padding: 4rpx">
												<img src="/static/svg/s-left_gold.svg" alt=""
													style="width: 100%; height: 100%; transform: rotate(90deg)" />
											</view>
										</view> -->
											<!-- <view class="">
											<text style="color: white; font-size: 38rpx">上滑查看更多精彩视频！</text>
										</view> -->
										</view>
									</view>
									<view class=""
										style="display: flex; justify-content: flex-end; margin: 10rpx 8px 40rpx 0">
										<view class=""
											style="display: flex; justify-content: center;overflow: hidden;align-items:center;">
											<!-- <view class="" style="background:#08b505;border-radius: 999px;margin-right:8px;padding:10rpx;">
											<image src="/static/friends.png" style="height:40rpx;width:40rpx;vertical-align: top;" mode=""></image>
										</view> -->
											<view class=""
												style="background-color: #f96400; display: flex;border-radius:999px;margin-right:8px;padding:20rpx 18rpx;">
												<button style="
													  border: 0;
													  background-color: #f96400;
													  margin: 0;
													  display: flex;
													  padding: 0;
													  align-items: center;
													  line-height: 0;
													  outline: none;
													" open-type="share">
													<t-icon name="logo-wechat" size="32rpx" style="color: white;" />
													<text style="color: white;font-size:14px;">分享到群</text>
												</button>
											</view>
											<view class=""
												style="background-color: limegreen;display: flex;border-radius:999px;margin-right:8px;padding:20rpx 18rpx;">
												<button style="
											  border: 0;
											  background-color: limegreen;
											  margin: 0;
											  display: flex;
											  padding: 0;
											  align-items: center;
											  line-height: 0;
											  outline: none;
											" open-type="share">
													<t-icon name="logo-wechat" size="32rpx" style="color: white;" />
													<text style="color: white;font-size:14px;">发给好友</text>
												</button>
											</view>
											<!-- <view class=""
											style="background-color: red; padding: 20rpx 15rpx; display: flex;border-radius: 999px;">
											<button style="
											  border: 0;
											  background-color: transparent;
											  margin: 0;
											  display: flex;
											  padding: 0;
											  align-items: center;
											  line-height: 0;
											  outline: none;
											" @click="nextVideo">
												<t-icon name="refresh" size="32rpx"
													style="color: white; padding: 0 10rpx" />
												<text style="color: white;font-size:14px;">下个视频</text>
											</button>
										</view> -->
										</view>
									</view>
								</view>
								<view class="" style="height: 100%; position: relative" v-if="advRefresh">
									<ad-custom v-if="advB.typeAd == 0 && advB.advId" :unit-id="advB.advId"
										@load="adLoad1" @error="adError1"></ad-custom>
									<coral-adv v-if="advB.typeAd == 1" :appid="adAppid" @loadCb="adLoad2"
										@errorCb="adError2" :type="[7, 8][Math.floor(Math.random() * 2)]"></coral-adv>
								</view>
							</view>
							<view class="" style="height: 100%; display: flex"
								v-if="advScreen.intervalNum != 0 && number % (advScreen.intervalNum + 1) == 0">
								<view class="" style="width: 100%; height: 100%; position: relative; overflow: hidden">
									<ad-custom v-if="advScreen.typeAd == 0 && advScreen.advId"
										:unit-id="advScreen.advId" style="height: 100%" @load="adLoad1"
										@error="adError1"></ad-custom>
									<coral-adv v-if="advScreen.typeAd == 1" :appid="adAppid" @loadCb="adLoad2"
										@errorCb="adError2" :type="8"></coral-adv>
								</view>
							</view>
						</scroll-view>
					</swiper-item>
					<!-- <swiper-item> </swiper-item> -->
					<swiper-item style="position: unset">
					</swiper-item>
				</swiper>
			</view>
			<!-- 别放在video上边 -->
			<!-- 一级弹出框，判断是否播放激励广告 -->
			<!-- <view
      style="
        position: absolute;
        width: 100vw;
        z-index: 20;
        height: 100%;
        z-index: 9990;
        background-color: rgba(0, 0, 0, 0.4);
        display: flex;
        align-items: center;
        justify-content: center;
      "
      v-if="popupVisible">
      <view style="display: flex; justify-content: center">
        <view class="" style="width: 80vw; height: 300rpx; background-color: white; border-radius: 20rpx; overflow: hidden">
          <view class="" style="display: flex; flex-direction: column; align-items: center; justify-content: space-around; height: 100%">
            <view class="" style="display: flex; align-items: center; margin: 30rpx 0 10rpx 0">
              <text style="font-weight: 700">温馨提示</text>
            </view>
            <view class="title" style="flex: 1; display: flex; align-items: center">
              <text>{{ advReward.title }}</text>
            </view>
            <view class="" style="display: flex; justify-content: space-around; width: 100%; flex: 1">
              <view
                @click="cancelPop(1)"
                class="btn"
                style="
                  flex: 1;
                  display: flex;
                  display: flex;
                  justify-content: center;
                  align-items: center;
                  border-top: 1px solid #d8d8d8;
                  border-right: 1px solid #d8d8d8;
                ">
                取消</view
              >
              <view
                @click="enterPop"
                class="btn"
                style="
                  flex: 1;
                  display: flex;
                  display: flex;
                  justify-content: center;
                  align-items: center;
                  border-top: 1px solid #d8d8d8;
                  color: royalblue;
                ">
                解锁</view
              >
            </view>
          </view>
        </view>
      </view>
    </view> -->
			<view style="
			position: absolute;
			width: 100vw;
			z-index: 20;
			height: 100%;
			z-index: 99;
			background-color: rgba(0, 0, 0, 0.4);
			display: flex;
			align-items: center;
			justify-content: center;" @tap="playAdward" v-if="popupVisible">
				<!-- || popupVisible -->
				<!-- popupVisible -->
				<view
					style="display: flex;background:transparent;height:100vh;width:100vw;position:absolute;font-size:14px">
					<view class=""
						style="position:absolute;top:40%;left:0;right:0;margin:0 auto;display:flex;justify-content: center;">
						<view class=""
							style="border-radius: 8px;padding:12px 32px;background:#5bb865;color:white;font-weight:700;font-size:16px;">
							看广告后播放
						</view>
					</view>
					<view class=""
						style="padding:6px 0;background:linear-gradient(to right,transparent 2%,#cc7e53 25% 75%,transparent 98%);position:absolute;bottom:20%;left:0;right:0;display:flex;justify-content: center;">
						<view class="" style="color:#ffedab">
							{{countDown}}秒后自动看广告解锁
						</view>
						<view class="" @tap.stop="cancelPop(1)" style="color:#ffedab;padding:0 12px;">
							x
						</view>
					</view>
					<!-- <view class=""> -->
					<!-- <view style="background:white;border-radius:4px;overflow:hidden;">
						<view style="background:linear-gradient(to bottom,#e8aab3,transparent 50%);padding:26px 36px;">
							<view
								style="background:red;border-radius: 99px;padding:4px 12px;color:white;font-size:14px">
								看广告，免费解锁</view>
							<view style="font-size:12px;text-align:center;margin-top:16px">{{countDown}}秒后自动跳转</view>
						</view>
					</view> -->
					<!-- <view style="display:flex;justify-content: center;margin-top:8px;">
						<image @tap="cancelPop(1)" src="/static/svg/clos.svg" mode="" style="height:24px;width:24px;">
						</image>
					</view> -->
					<!-- </view> -->
				</view>
			</view>
			<!-- 二级弹出框，判断是否跳转到下一个视频 -->
			<view style="
        position: absolute;
        width: 100vw;
        z-index: 20;
        height: 100%;
        z-index: 9990;
        background-color: rgba(0, 0, 0, 0.4);
        display: flex;
        align-items: center;
        justify-content: center;
      " v-if="pop2">
				<view style="display: flex; justify-content: center">
					<view class=""
						style="width: 80vw; height: 300rpx; background-color: white; border-radius: 20rpx; overflow: hidden">
						<view class=""
							style="display: flex; flex-direction: column; align-items: center; justify-content: space-around; height: 100%">
							<view class="" style="display: flex; align-items: center; margin: 30rpx 0 10rpx 0">
								<text style="font-weight: 700">温馨提示</text>
							</view>
							<view class="title" style="flex: 1; display: flex; align-items: center">
								<text>是否狠心离开</text>
							</view>
							<view class="" style="display: flex; justify-content: space-around; width: 100%; flex: 1">
								<view @click="leave2" class="btn" style="flex: 1;display: flex;display: flex;justify-content: center;align-items: center;border-top: 1px solid #d8d8d8;border-right: 1px solid #d8d8d8;
                ">
									狠心离开
								</view>
								<view @click="cancel2" class="btn" style="
                  flex: 1;
                  display: flex;
                  display: flex;
                  justify-content: center;
                  align-items: center;
                  border-top: 1px solid #d8d8d8;
                  color: royalblue;
                ">
									继续观看</view>
							</view>
						</view>
					</view>
				</view>
			</view>
			<view class=""
				style="width: 100vw; height: 100vh; background-color: #000000cd; position: fixed; display: flex; justify-content: center; align-items: center"
				v-if="mask" @click="f_play">
				<view class=""
					style="display: flex; flex-direction: column; justify-content: center; align-items: center">
					<view class="" style="
            
            border: 10rpx solid white;
            border-radius: 100%;
            display: flex;
            justify-content: center;
            padding: 20rpx;
            box-sizing: border-box;
          ">
						<!-- <view class="" style="
              border-style: solid;
              border-color: white;
              border-width: 20rpx;
              border-right-width: 0;
              border-top-color: transparent;
              border-bottom-color: transparent;
              border-left-width: 30rpx;
              transform: translateX(20%);
            ">
					</view> -->
						<image src="/static/svg/play.svg" style="width:40rpx;height:40rpx;overflow:hidden" mode="">
						</image>
					</view>
					<view class="" style="color: white"> 观看激励视频解锁 </view>
				</view>
			</view>
		</view>
	</page-container>
</template>

<script>
	export default {
		data() {
			return {};
		},
		mounted() {},
	};
</script>
<script setup>
	import {
		like,
		cancelLike,
		Adv,
		videoInfo,
		videoList,
		getTabBarList,
		videoInfoHome,
		sendDebug,
		getVideoInfo
	} from "../../utils/api.js";
	import {
		createAdv,
		clearTimer,
		showAdv
	} from "../../utils/adv.js";
	import {
		onLoad,
		onShow,
		onHide,
		onUnload,
		onShareAppMessage,
		onReady,
		onShareTimeline
	} from "@dcloudio/uni-app";
	import {
		inject,
		ref,
		onMounted,
		nextTick,
		watch
	} from "vue";
	import {
		share
	} from "../../utils/share.js";
	import {
		f_showTabBar
	} from "../../utils/showTabBar.js";
	import ad from "../../utils/popAdv.js";
	const model = inject("model");
	// const appId = inject('appId');
	const appId = ref("");
	const topNav = ref(null);
	appId.value = uni.getAccountInfoSync().miniProgram.appId;
	const showTabBar = getApp().globalData.showTabBar;
	//顶部title
	const title = ref("");
	const updataTime = ref("");
	const adAppid = getApp().globalData.adAppid;
	//视频id
	const id = ref(null);

	const isFromShare = ref(false);
	const backPage = ref(null);
	const vid = ref("");
	const videoSrc = ref(null);
	const rewardAdv = ref(null);

	//激励视频
	const advReward = ref({
		time: 0,
		title: "",
		id: "",
		status: 0,
		every: null,
		typeAd: null,
	});

	const popupVisible = ref(false);
	const timerVisible = ref(null);
	const countDown = ref(advReward.value.time);

	function playAdward() {
		clearInterval(timerVisible.value);
		// enterPop();
	}
	watch(popupVisible, (val) => {
		if (val) {
			countDown.value = advReward.value.time;
			timerVisible.value = setInterval(() => {
				countDown.value--;
				if (countDown.value == 0) {
					clearInterval(timerVisible.value);
					console.log("播放")
					enterPop();
				}
			}, 1000)
		}
	});
	const pop2 = ref(false);

	const agreePlay = ref(true);
	const videoContent = ref(null);
	videoContent.value = uni.createVideoContext("video1");
	const oldAdvList = ref([]);

	const advbHasShow = ref(false);

	function adLoad1() {
		advbHasShow.value = true;
		console.log("cloase ");
		// getApp().globalData.lengthjin
		let d = {
			type: 678,
			appId: appId.value,
			code: 0,
		};
		sendDebug(d).then((data) => {});
		getApp().globalData.agreeShow = false;
	}

	function adLoad2() {
		console.log("close");
		advbHasShow.value = true;
		let d = {
			type: 1678,
			code: 10,
		};
		sendDebug(d).then((data) => {});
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
			}, 1000);
		}
		let d = {
			type: 678,
			appId: appId.value,
			code: e.detail.errCode,
		};
		sendDebug(d).then((data) => {});
	}

	function adError12(e) {
		// videoContent.value.play();
		// videoInfoList.value[curId.vlaue].play();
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
			}, 1000);
		}
		let d = {
			type: 678,
			appId: appId.value,
			code: e.detail.errCode,
		};
		sendDebug(d).then((data) => {});
	}

	function adError2(e) {
		console.log(e);
		let d = {
			type: 1678,
			code: e.detail.errCode,
		};
		sendDebug(d).then((data) => {});
	}
	//只播放一次
	let count = 0;
	//是否从头开始播放
	let start = false;
	//半屏todo
	const half = ref(true);
	let numPlay = 0;
	//普通视频定时
	function onVideoTimeUpdate(e) {
		if (advReward.value.status == 0 || !advReward.value.status) {
			count++;
		}
		//
		if (Math.floor(e.detail.currentTime) == 0) {
			start = true;
		}
		//
		if (half.value) {
			if (e.detail.currentTime > halfO.value.time && numPlay == 0 && start) {
				numPlay = 1;
				videoContent.value.pause();
				isShowPlay.value = true;
			}
			return;
		}
		if (count == 0 && getApp().globalData.playNum % advReward.value.every == (advReward.value.every !== 1 && getApp()
				.globalData.topAd == '0' || !advReward.value.every === 0 ? 1 : 0) &&
			getApp().globalData.playNum != 0 &&
			start) {
			// advReward.value.time
			if (e.detail.currentTime > 0) {
				videoContent.value.pause();
				agreePlay.value = false;
				start = false;
			}
			if (!agreePlay.value) {
				//显示弹出框
				popupVisible.value = true;
			}
		}
	}

	//创建激励广告
	function createReward() {
		if (wx.createRewardedVideoAd) {
			if (rewardAdv.value) {
				rewardAdv.value = null;
			}
			rewardAdv.value = wx.createRewardedVideoAd({
				adUnitId: advReward.value.id,
			});
			rewardAdv.value.onLoad(() => {
				console.log("激励广告加载成功");
				console.log("onLoad event emit");
				let d = {
					type: 4,
					code: 0,
				};
				sendDebug(d).then((dat) => {});
			});
			rewardAdv.value.onError((err) => {
				let d = {
					type: 4,
					appId: appId.value,
					code: err.errCode,
				};
				sendDebug(d).then((dat) => {});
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
					// rewardAdv.value =null;
					// createReward()
				}
			});
			rewardAdv.value.onClose((res) => {
				console.log("onClose event emit", res);
				// 用户点击了【关闭广告】按钮
				if ((res && res.isEnded) || !agreeOver) {
					//isEnded为true时表示看完了//agreeOver true false
					let d = {
						type: 4,
						code: 1,
					};
					if (res.isEnded) {
						sendDebug(d).then((dat) => {});
					}
					// 正常播放结束，可以下发游戏奖励
					agreePlay.value = true;
					console.log("下发奖励");
					console.log("播放");
					if (videoContent.value) {
						videoContent.value.play();
					}
					count++;
				} else {
					//todo
					cancelPop();
				}
			});
		}
	}
	//显示激励广告
	function showReward() {
		rewardAdv.value.show().catch(() => {
			rewardAdv.value
				.load()
				.then(() => {
					rewardAdv.value.show();
					console.log("激励触发");
					let d = {
						type: 4,
						appId: appId.value,
						code: 0,
					};
					sendDebug(d).then((dat) => {});
				})
				.catch((err) => {
					console.log(err, "激励视频广告显示失败");

					let d = {
						type: 4,
						appId: appId.value,
						code: err?.errCode,
					};
					sendDebug(d).then((dat) => {});

					agreePlay.value = true;
					if (videoContent.value) {
						videoContent.value.play();
					}
					count++;
				});
		});
	}
	//引导gif图
	const showYinDao = ref(false);
	//取消
	const agreeOver = getApp().globalData.videoPlayLimit;
	const mask = ref(false);

	function cancelPop(n) {
		// console.log(agreeOver, 'agreeOver');
		popupVisible.value = false;
		clearInterval(timerVisible.value);
		countDown.value = advReward.value.time;
		if (agreeOver) {
			//todo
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
		//
		showYinDao.value = false;
	}
	//解锁
	function enterPop() {
		popupVisible.value = false;
		countDown.value = advReward.value.time;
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
			}, 1000);
		}
	}
	//第二个取消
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
			}, 1000);
		}
	}
	//遮罩层播放
	function f_play() {
		console.log("show");
		mask.value = false;
		if (advReward.value.typeAd == 0) {
			if (rewardAdv.value) {
				showReward();
				console.log(23);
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
			}, 1000);
		}
	}
	//第二个离开
	function leave2() {
		pop2.value = false;
		if (nextId.value != 0) {
			nextVideo();
		}
	}
	//点击播放三角
	function playVideo() {
		if (agreePlay.value) {} else {
			videoContent.value.pause();
			popupVisible.value = true;
		}
	}

	//判断前贴广告是否存在判断是否隐藏底部广告
	const advRefresh = ref(false);

	function onAdplay(e) {
		console.log("onAdplay", e);
		console.log(new Date(), "播放");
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
			code: 0,
		};
		sendDebug(d).then((data) => {});
	}

	function onAdclose(e) {
		console.log("onAdclose", e);
		// advRefresh.value = true;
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
		// advRefresh.value = true;
		console.log(advRefresh.value, "error");

		let d = {
			type: 5,
			appId: appId.value,
			code: e.detail.errCode,
		};
		sendDebug(d).then((data) => {});
	}

	const current = ref(0);
	const nextId = ref(null);
	const beforeId = ref(null);
	const tentId = ref(null);
	const loop = ref(0);
	const isSlid = ref(false);
	const videoShow = ref(true);
	//返回数据处理
	function returnData(data) {
		if (data.recommends[0]?.id) {
			options.value['id'] = data.recommends[0].id;
		}
		// console.log(id.value);
		console.log(data, "datainfo");
		shareTitle.value = data.xcxVideo.shareTitle;
		shareImg.value = data.xcxVideo.sharePic || data.xcxVideo.icon;

		if (firstReq.value == 0) {
			cateId.value = data.xcxVideo.videoType + "";
			f_getVideoInfo({
				id: id.value,
				appId: appId.value,
			});
			firstReq.value = 1;
			return;
		}

		if (nextId.value == 0 && up.value) {
			up.value = false;
			nextId.value = data.nextId;
			f_getVideoInfo({
				id: data.nextId,
				appId: appId.value,
			});
			return;
		}
		if (data.xcxVideo.videoType != cateId.value) {
			cateId.value = data.xcxVideo.videoType + "";
			f_getVideoInfo({
				id: id.value,
				appId: appId.value,
			});
			return;
		}
		up.value = false;
		if (nextId.value != data.nextId) {
			getApp().globalData.playNum++;
		}
		nextId.value = data.nextId;
		//首页内容结束
		if (catesId.value?.indexOf(cateId.value) < catesId.value?.length - 1 && data.nextId == 0) {
			// cateId.value = catesId.value[catesId.value.indexOf(cateId.value) + 1];
		} else if (data.nextId == 0) {
			end.value = true;
		}
		// console.log(cateId.value, catesId.value, catesId.value.indexOf(cateId.value) > 0, data, 'start');

		if (data.prevId == 0 && catesId.value?.indexOf(cateId.value) == 0) {
			startList.value = true;
		} else {
			startList.value = false;
		}
		// if(catesId.value.indexOf(cateId.value)>0&&data.prevId==0){
		// 	cateId.value = catesId.value[catesId.value.indexOf(cateId.value)-1];
		// }

		//上条视频的id
		beforeId.value = data.prevId;
		vid.value = data.xcxVideo.videoUrl;
		if (vid.value) {
			vid.value = vid.value?.trim();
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

		//todo,解析
		if (vid.value) {
			uni.request({
				url: `https://vv.video.qq.com/getinfo?vids=${vid.value}&platform=101001&charge=0&otype=json&defn=shd`,
				// url: `http://vv.video.qq.com/getinfo?vids=s00463bm7i3&platform=101001&charge=0&otype=json&defn=shd`,
				method: "get",
				success(res) {
					let data = res.data;
					let reg = new RegExp(/fn"\:"([\w{0,}\.]{0,}mp4)"/);
					let reg1 = new RegExp(/fvkey"\:"(\w+)"/);
					let reg2 = new RegExp(/url"\:"([0-9a-zA-Z\/\:\_\.\-]{0,})"/, "g");
					let a = reg.exec(data);
					let b = reg1.exec(data);
					let c;
					let d;
					while ((c = reg2.exec(data)) != null) {
						d = c;
					}
					let e = d[1] + a[1] + "?vkey=" + b[1];
					tentId.value = e;
					let videoS = setTimeout(() => {
						videoShow.value = false;
						clearTimeout(videoS);
					}, 500);
				},
				fail(error) {},
				complete() {},
			});
		} else {
			tentId.value = null;
			// videoShow.value = true;
			let videoS = setTimeout(() => {
				videoShow.value = false;
				clearTimeout(videoS);
			}, 500);
		}
	}
	//判断首页的内容结束
	const end = ref(false);
	const startList = ref(false);
	const preId = ref(0);
	const nexId = ref(0)
	//获取视频信息
	function f_getVideoInfo(o) {
		advbHasShow.value = false;
		//todo
		getApp().globalData.agreeShow = true;

		start = false;
		getApp().globalData.playNum++;
		if (from.value == "home") {
			if (!end.value) {
				videoInfoHome({
					id: o.id,
					cateId: cateId.value,
					// first: o.first
				}).then((data) => {
					if (data.nextId == 0 && catesId.value.toReversed().indexOf(cateId.value) != 0) {
						videoRememberList.value[catesId.value?.indexOf(cateId.value)] = o.id;
					}
					// shareImg.value = data.icon;
					returnData(data);
				});
			}
		} else {
			videoInfo(o).then((data) => {
				// shareImg.value = data.icon;
				returnData(data);
			});
		}
		// getVideo({id:o.id}).then(res=>{
		// 	const src = returnInfo(res)
		// 	infoList.value[0]={
		// 		id:res.xcxVideo.id,
		// 		src
		// 	}
		// 	console.log('数据')
		// 	if(res.prevId!==0)
		// 	getVideo({id:res.prevId}).then(res=>{
		// 		const src = returnInfo(res)
		// 		preId.value = res.prevId;
		// 		infoList.value[curId.value>0?curId.value-1:2]={
		// 			id:res.xcxVideo.id,
		// 			src:src
		// 		}
		// 	});
		// 	if(res.nextId!==0)
		// 	getVideo({id:res.nextId}).then(res=>{
		// 		const src = returnInfo(res)
		// 		nexId.value = res.nextId;
		// 		infoList.value[curId.value<2?curId.value+1:0]={
		// 			id:res.xcxVideo.id,
		// 			src:src
		// 		}
		// 	});
		// 	console.log(infoList.value,'数据列表')
		// });
		//半屏跳转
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

	const advS = ref({
		status: null,
		advId: null,
		finish: false,
	});
	const advB = ref({
		status: null,
		// every: null,
		advId: null,
		type: null,
	});
	//全局广告
	const advC = ref({
		status: null,
		advId: null,
		intervalNum: null,
		interstitialAd: null,
		firstNow: false,
		timer: null,
	});

	const advList = ref([]);
	const ysTime = ref(8);
	const tt = ref(null);
	const num = ref([]);
	const videoH = ref(null);
	const vH = ref(null);
	const mode = ref(0);

	function loadVideo(e) {
		if (e.detail.height > e.detail.width) {
			mode.value = 0;
		} else {
			mode.value = 1;
		}
		console.log("加载", mode.value);
		let w;
		let windowHeight;
		uni.getSystemInfo({
			success(sys) {
				w = sys.screenWidth;
				windowHeight = sys.screenHeight;
				let menuButtonInfo = uni.getMenuButtonBoundingClientRect();
				let bottom = menuButtonInfo.bottom + 10;
				let h = 0;
				const query = uni.createSelectorQuery();
				query
					.select(".screen")
					.boundingClientRect((data) => {
						console.log(data.height, "高度");
						h = data.height;
						if (h - 44 - 30 - 44 - 72 < (e.detail.height / e.detail.width) * sys.screenWidth) {
							videoH.value = `${h - 44 - 30 - 44 - 72}px`;
						} else {
							videoH.value = (e.detail.height / e.detail.width) * sys.screenWidth + "px";
						}
					})
					.exec();
				// const safeBottom =

				// videoH.value = '100px';
				// vH.value = `${windowHeight - bottom - 44-10-20-34-10-52-10}px`;
			},
		});
		if (!isShowPlay.value) {
			console.log("播放");
			if (!(firstShow.value && advScreenEnter.value.status == 1 && advScreenEnter.value.time != 0)) {
				videoContent.value.play();
			}
		}
	}
	const halfO = ref({
		appId: "",
		time: 0,
		interval: "",
		status: false,
		path: [],
		title: "",
	});

	const advScreenEnter = ref({
		status: null,
		advId: null,
		time: null,
		typeAd: null,
	});

	const advScreenList = ref([]);
	const advScreen = ref({
		advId: null,
		typeAd: null,
		intervalNum: 0,
		status: 0,
	});

	//广告
	function f_getAdv(o) {
		Adv(o).then((res) => {
			let typeT = null;
			let typeB = null;
			half.value = false;
			halfO.value.path = res.advertThrConfigs;
			res.advertPlaceConfigs.forEach((element) => {});
			res.advertTypes.forEach((element) => {
				//底部广告
				if (element.type == 6) {
					advB.value.typeAd = element.typeAd;
				}
				if (element.type == 6 || element.type == 7 || element.type == 8) {
					advList.value.push(element.content?.trim());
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
				//插屏广告
				if (element.type == 2) {
					advC.value.status = element.status;
					advC.value.advId = element.content?.trim();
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
					advReward.value.isFirst = element.first;
					advReward.value.typeAd = element.typeAd;
					if (advReward.value.typeAd == 0) {
						//todo
						rewardAdv.value = null;
						createReward();
					}
				}
				//前贴广告
				if (element.type == 5) {
					advS.value.status = element.status;
					advS.value.advId = element.content?.trim();
				}
				//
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
						}, advScreenEnter.value.time * 1000);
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
						status: element.status,
					};
					advScreenList.value.push(temp);
				}
			});
			if (advScreenList.value.length > 0) advScreen.value = advScreenList.value[0];

			advS.value.finish = true;
			if (advC.value.status && advC.value.typeAd == 0) {
				//todo
				createAdv(advC.value);
			}
			if (tt.value) {
				clearTimeout(tt.value);
			}
			tt.value = setTimeout(() => {
				advRefresh.value = true;
				clearTimeout(tt.value);
			}, ysTime.value * 1000);
		});
	}

	function closeYinDao() {
		showYinDao.value = false;
	}
	const backId = ref(null);
	//分类id
	const cateId = ref("");
	const catesId = ref([]);
	const from = ref("");
	const topH = ref(null);
	const bottomH = ref(null);
	const tabBarList = ref([]);
	const firstShare = ref(null);
	const firstReq = ref(0);
	let pageCount = 3;

	const lastPage = ref(3)
	const options = ref('')
	//上页面传参
	onLoad((res) => {
		options.value = res;
		if (res.lastPage >= 0) {
			lastPage.value = res.lastPage;
		} else
			lastPage.value = 3;
		console.log(res, "传输");
		if (res.pageCount) {
			pageCount = res.pageCount;
		}
		if (res.lest > 0) {
			let str = [];
			Object.keys(res).forEach(i => {
				if (i == 'lest') res.lest--;
				str.push(i + '=' + res[i])
			})
			console.log("跳转", str)
			uni.navigateTo({
				url: "/pages_details/video_details/video_details?" + str.join('&')
			})
			return;
		}
		firstShare.value = res.first;
		if (!getApp().globalData.had) {
			f_showTabBar();
		}
		getApp().globalData.appId = wx.getAccountInfoSync().miniProgram.appId;
		topH.value = getApp().globalData.top;

		getApp().globalData.top = topH.value;

		if (!res.can) {
			getTabBarList({
				appId: appId.value,
			}).then((data) => {
				tabBarList.value = data;
				try {
					data.xcxPageList.forEach((element) => {
						if (element.pageType == "2") {
							let shareTabBarId = element.id;
							const info =
								"path=/pages_details/video_details/video_details" +
								"&type=noTabBar" +
								"&share=true" +
								"&backPage=/pages/video/video" +
								"&id=" +
								res.id +
								"&can=true" +
								"&tabBarId=" +
								shareTabBarId;
							share(info);
							throw new Error();
						}
					});
				} catch (e) {}
			});
			// share(info);
		}
		from.value = res.from;
		cateId.value = res.cateId;
		catesId.value = res.catesId?.split(",");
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
			appId: appId.value,
		});

	});
	const isOpenE = ref(0);
	onShow(() => {
		uni.getSystemInfo({
			success(sys) {
				let menuButtonInfo = uni.getMenuButtonBoundingClientRect();
				let bottom = menuButtonInfo.bottom + 10;

				vH.value = `${sys.screenHeight - bottom}`;
			},
		});
		isHidden.value = false;
		setTimeout(() => {
			isHidden.value = true;
			adTimer.value = true;
			ad(advC, isShow, adTimer);
		}, 500);
		isShow.value = false;
		//
		console.log("show");
		// getApp().globalData.agreeShow = true;
		if (isOpenE.value == 1) {
			setTimeout(() => {
				videoContent.value?.play();
			}, 500);

			isShowPlay.value = false;
			return;
		}
		isOpenE.value = 1;
		f_getAdv({
			appId: appId.value,
		});
		wx.hideShareMenu({
			menus: ["shareTimeline"],
		});
		if (getApp().globalData.isFirst == 0) {
			getApp().globalData.isFirst++;
			showYinDao.value = true;
		}
		if (advC.value.interstitialAd && advC.value.typeAd == 0) {
			//todo
			showAdv(advC.value);
		}
	});
	onHide(() => {
		if (advC.value.typeAd == 0) {
			clearTimer(advC.value);
		}
		// clearInterval(timer.value);
		// interstitialAd = null;
		rewardAdv.value = null;
		if (advC.value.typeAd == 1) {
			adTimer.value = false;
		}
	});
	onUnload(() => {
		if (advC.value.typeAd == 0) {
			clearTimer(advC.value);
		}
		// clearInterval(timer.value);
		// interstitialAd = null;
		rewardAdv.value = null;
		getApp().globalData.playNum = 0;
		if (advC.value.typeAd == 1) {
			adTimer.value = false;
		}
	});
	onMounted(() => {});

	//滚动距离顶部距离
	const scrollTop = ref(null);
	const oldScrollTop = ref(null);
	//监听滚动
	function f_scroll(e) {
		oldScrollTop.value = e.detail.scrollTop;
	}

	//点击下一条视频按钮
	function nextVideo() {
		// if(curId.value<2){
		// 	curId.value++;
		// }else{
		// 	curId.value=0;
		// }
		advRefresh.value = false;
		if (end.value != true) {
			current.value = 2;
			let t = setTimeout(() => {
				// current.value = 1;
				// clearTimeout(t);
			}, 600);
			//回滚到顶部,上滑时广告存在
			scrollTop.value = oldScrollTop.value;
			let tim = setTimeout(() => {
				scrollTop.value = 0;
				popupVisible.value = false;
				agreePlay.value = true;
				count = 0;
				// clearTimeout(tim);
			}, 100);
		} else {
			uni.showToast({
				title: "已是最后一条视频",
				duration: 2000,
				icon: "none",
			});
		}
		advList.value = oldAdvList.value;
		if (tt.value) {
			clearTimeout(tt.value);
		}
		tt.value = setTimeout(() => {
			advRefresh.value = true;
			clearTimeout(tt.value);
		}, ysTime.value * 1000);
		//底部广告
		if (advList.value.length > 0) {
			let n = Math.floor(Math.random() * advList.value.length);
			advB.value.advId = advList.value[n];
		}
	}
	let a = true;
	const down = ref(false);
	const up = ref(false);
	const videoRememberList = ref([]); //记录之前的栏目的最后一个
	const number = ref(1);
	//滑动播放上一个或下一个视频
	function next1(e) {
		console.log(e, 'shujv 1')

		// isHidden.value = false;
		videoContent.value.pause();

		isShow0.value = false;
		// console.log(getApp().globalData.playNum, 'log');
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
		}, ysTime.value * 1000);
		advRefresh.value = false;
		advS.value.finish = false;
		advS.value.finish = true;
		//下滑
		if (e.detail.current == 0) {
			console.log(startList.value, "上");
			// console.log(catesId.value,cateId.value,"cate");
			if (beforeId.value == 0 && catesId.value.indexOf(cateId.value) > 0) {
				beforeId.value = videoRememberList.value[catesId.value.indexOf(cateId.value) - 1];
			}
			if (number.value > 1) number.value--;
			if ((!startList.value && beforeId.value != 0 && number.value % (advScreen.value.intervalNum + 1) != 0) ||
				advScreen.value.intervalNum == 0) {
				f_getVideoInfo({
					id: beforeId.value,
					appId: appId.value,
				});
			}
			id.value = beforeId.value;
			current.value = 0;
			let t = setTimeout(() => {
				current.value = 1;
				clearTimeout(t);
			}, 100);
		}

		//上滑
		if (e.detail.current == 2) {
			isSlid.value = true;
			console.log("下", firstShare.value);
			up.value = true;
			// console.log(nextId.value,cateId.value,catesId.value);
			if (catesId.value.indexOf(cateId.value) < catesId.value?.length - 1 && nextId.value == 0) {
				cateId.value = catesId.value[catesId.value.indexOf(cateId.value) + 1];
			}
			// console.log(cateId.value,"");
			number.value++;
			if (number.value % (advScreen.value.intervalNum + 1) != 0 || advScreen.value.intervalNum == 0) {
				f_getVideoInfo({
					id: nextId.value,
					appId: appId.value,
					first: firstShare.value == 1 ? true : void 0,
				});
			}
			firstShare.value = 0;
			id.value = nextId.value;
			current.value = 2;
			let t = setTimeout(() => {
				current.value = 1;
				clearTimeout(t);
			}, 100);
			// 回滚到顶部
			scrollTop.value = oldScrollTop.value;
			let tim = setTimeout(() => {
				scrollTop.value = 0;
				clearTimeout(tim);
			}, 100);
		}
		if (advScreen.value.status == 1 && advScreen.value.intervalNum != 0 && number.value % (advScreen.value
				.intervalNum + 1) == 0) {
			getApp().globalData.agreeShow = false;
		} else {
			// getApp().globalData.agreeShow = true;
		}
		let t1 = setTimeout(() => {
			//重置激励广告和弹出框状态
			popupVisible.value = false;
			agreePlay.value = true;
			count = 0;
			clearTimeout(t1);
		}, 200);

		/**/
		// if ((e.detail.current > curId.value) && !(e.detail.current == 2 && curId.value == 0) || e.detail.current == 0 &&
		// 	curId.value == 2) {
		// 	// 下
		// 	console.log('下')
		// 	// videoContent.value = videoList.value[curId.value];
		// 	preId.value = infoList.value[curId.value].id
		// 	curId.value = e.detail.current;
		// 	if (nexId.value !== 0) {
		// 		getVideo({
		// 			id: nexId.value
		// 		}).then(res => {
		// 			const src = returnInfo(res)

		// 			nexId.value = res.nextId;
		// 			infoList.value[curId.value<2?curId.value+1:0]={
		// 				id:res.xcxVideo.id,
		// 				src
		// 			}
		// 		});
		// 	}

		// } else {
		// 	console.log('上')
		// 	nexId.value = infoList.value[curId.value].id
		// 	// 上
		// 	curId.value = e.detail.current;
		// 	if (preId.value!== 0) {
		// 		getVideo({
		// 			id: preId.value
		// 		}).then(res => {
		// 			const src = returnInfo(res)
		// 			preId.value = res.prevId;
		// 			infoList.value[curId.value>0?curId.value-1:2]={
		// 				id:res.xcxVideo.id,
		// 				src
		// 			}
		// 		})
		// 	}
		// }
		// console.log(curId.value,'')
		// getApp().globalData.playNum++;
		/**/
	}
	// const recycle = ref(false);
	// const video0 = ref(null)
	// video0.value = uni.createVideoContext("video0");
	// const video1 = ref(null)
	// video1.value = uni.createVideoContext("video1");
	// const video2 = ref(null)
	// video2.value = uni.createVideoContext("video2");
	// const videoInfoList = ref([video0.value,video1.value,video2.value]);
	// videoContent.value = videoList.value[curId.value];
	function changeEnd(e) {
		console.log('结束', e, preId.value, nexId.value)
		// videoContent.value.play();
		// if (preId.value == 0 || nexId.value == 0) {
		// 	recycle.value = false;
		// } else {
		// 	recycle.value = true;
		// }
	}

	function getVideo(o) {
		return new Promise((resolve, reject) => {

			if (from.value == "home") {
				videoInfoHome({
					id: o.id,
					cateId: cateId.value,
				}).then((data) => {
					// if (data.nextId == 0 && catesId.value.toReversed().indexOf(cateId.value) != 0) {
					// 	videoRememberList.value[catesId.value?.indexOf(cateId.value)] = o.id;
					// }
					resolve(data);
				});
			} else {
				videoInfo(o).then((data) => {
					resolve(data);
				});
			}
		})
	}

	function returnInfo(data) {
		console.log(data, "数据")
		let vid = ref(data.xcxVideo.videoUrl)
		let a = data.xcxVideo.video;
		let http = new RegExp(/http/);
		let url = ""
		if (http.test(a)) {
			return data.xcxVideo.video;
			videoSrc.value = data.xcxVideo.video;
		} else {
			url = "https://xcx.wujingchuanmei.com/api" + a;
		}
		title.value = data.xcxVideo.title;
		updataTime.value = data.xcxVideo.createTime;
		current.value = 1;

		//todo,解析
		if (vid.value && vid.value.trim()) {
			uni.request({
				url: `https://vv.video.qq.com/getinfo?vids=${vid.value}&platform=101001&charge=0&otype=json&defn=shd`,
				// url: `http://vv.video.qq.com/getinfo?vids=s00463bm7i3&platform=101001&charge=0&otype=json&defn=shd`,
				method: "get",
				success(res) {
					let data = res.data;
					let reg = new RegExp(/fn"\:"([\w{0,}\.]{0,}mp4)"/);
					let reg1 = new RegExp(/fvkey"\:"(\w+)"/);
					let reg2 = new RegExp(/url"\:"([0-9a-zA-Z\/\:\_\.\-]{0,})"/, "g");
					let a = reg.exec(data);
					let b = reg1.exec(data);
					let c;
					let d;
					while ((c = reg2.exec(data)) != null) {
						d = c;
					}
					let e = d[1] + a[1] + "?vkey=" + b[1];
					url = e;
					let videoS = setTimeout(() => {
						videoShow.value = false;
						clearTimeout(videoS);
					}, 500);
				},
				fail(error) {},
				complete() {},
			});
		} else {
			url = null;
			// videoShow.value = true;
			let videoS = setTimeout(() => {
				videoShow.value = false;
				clearTimeout(videoS);
			}, 500);
		}
		return url;
	}
	//////////////
	// function next(e) {
	// 	if (advList.value.length > 0) {
	// 		let n = Math.floor(Math.random() * advList.value.length);
	// 		advB.value.advId = advList.value[n];
	// 	}

	// 	advRefresh.value = false;
	// 	advS.value.finish = false;
	// 	advS.value.finish = true;
	// 	//下滑
	// 	if (e.detail.current == 0 && beforeId.value != 0) {
	// 		f_getVideoInfo({
	// 			id: beforeId.value,
	// 			appId: appId.value,
	// 		});
	// 		current.value = 0;
	// 		let t = setTimeout(() => {
	// 			if (beforeId.value != 0) {
	// 				current.value = 1;
	// 			}
	// 			clearTimeout(t);
	// 		}, 100)
	// 	}
	// 	//上滑
	// 	if ((e.detail.current == 2 && nextId.value != 0 && a) || (beforeId.value == 0 && e.detail.current == 1) || (nextId.value == 0 && e.detail.current == 2)) {
	// 		isSlid.value = true;
	// 		a = false;
	// 		f_getVideoInfo({
	// 			id: nextId.value,
	// 			appId: appId.value,
	// 		});
	// 		current.value = 2;
	// 		let t = setTimeout(() => {
	// 			current.value = 1;
	// 			clearTimeout(t);
	// 		}, 100)
	// 		// 回滚到顶部
	// 		scrollTop.value = oldScrollTop.value;
	// 		let tim = setTimeout(() => {
	// 			scrollTop.value = 0;
	// 			clearTimeout(tim);
	// 			let t = setTimeout(()=>{
	// 				a = true;
	// 				clearTimeout(t)
	// 			},200)
	// 		}, 100);
	// 	}
	// 	let t1 = setTimeout(() => {
	// 		//重置激励广告和弹出框状态
	// 		popupVisible.value = false;
	// 		agreePlay.value = true;
	// 		count = 0;
	// 		clearTimeout(t1);
	// 	}, 200);
	// }
	const isShowPlay = ref(true);
	let index = 0;

	function f_clickPlay() {
		if (!halfO.value.appId) {
			return;
		}
		if (index < halfO.value.path.length) {
			index++;
		} else {
			index = 0;
		}
		// console.log(halfO.value.path[index]);
		uni.openEmbeddedMiniProgram({
			appId: halfO.value.appId,
			path: halfO.value.path[index]?.path ? halfO.value.path[index].path : "",
		});
	}

	const shareTitle = ref(null);
	const shareImg = ref(null);
	//右上角分享好友
	onShareAppMessage(() => {
		let c = false;
		getApp().globalData.backPath.forEach((ele) => {
			if (ele.configKey == "video_detail") {
				c = true;
			}
		});
		console.log(from.value, cateId.value, '配置分享');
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
				case "/pages/homeIndex/homeIndex": {
					b = 1;
				}
				break;
				case "/pages/video/video": {
					b = 2;
				}
				break;
				default:
					break;
			}
			getApp().globalData.tabBarList.xcxPageList.forEach((ele) => {
				if (ele.pageType == b) {
					id1 = ele.id;
				}
			});
			console.log('返回')
			return {
				title: shareTitle.value || title.value,
				path: "/pages/index/index?" +
					"path=/pages_details/video_details/adPlace" +
					// "path=/pages_details/video_details/video_details" +
					"&type=noTabBar" +
					"&share=true" +
					"&backPage=" +
					a +
					"&id=" +
					id.value +
					"&can=true" +
					"&tabBarId=" +
					id1 +
					"&from=" +
					from.value +
					"&cateId=" +
					cateId.value +
					"&first=1" +
					"&catesId=" +
					catesId.value + '&ad=true&sourceType=video',
				imageUrl: shareImg.value ? "https://xcx.wujingchuanmei.com/api" + shareImg.value : null,
			};
		} else if (from.value == "home") {
			console.log('首页')
			return {
				title: shareTitle.value || title.value,
				path: "/pages_details/video_details/adPlace" +
					// "/pages_details/video_details/video_details" +
					"?type=noTabBar" +
					"&backPage=/pages/homeIndex/homeIndex" +
					"&id=" +
					id.value +
					"&can=true" +
					"&tabBarId=" +
					backId.value +
					"&from=" +
					from.value +
					"&cateId=" +
					cateId.value +
					"&first=1" +
					"&catesId=" +
					catesId.value + '&ad=true&sourceType=video',
				// path:'/pages_details/video_details/video_details' + "?" +
				// 'backPage=/pages/homeIndex/homeIndex' + '&id=' + id.value + "&can=true" +
				//  '&from=' + from.value + '&cateId=' + cateId.value + "&catesId="+catesId.value,
				imageUrl: shareImg.value ? "https://xcx.wujingchuanmei.com/api" + shareImg.value : null,
			};
		} else {
			console.log('分享')
			return {
				title: shareTitle.value || title.value,
				path: "/pages_details/video_details/adPlace?" +
					// "/pages_details/video_details/video_details?" +
					"type=noTabBar" +
					"&share=true" +
					"&backPage=/pages/video/video" +
					"&id=" +
					id.value +
					"&can=true" +
					"&tabBarId=" +
					backId.value +
					"&from=" +
					from.value +
					"&cateId=" +
					cateId.value +
					"&first=1" +
					"&catesId=" +
					catesId.value + '&ad=true&sourceType=video',
				imageUrl: shareImg.value ? "https://xcx.wujingchuanmei.com/api" + shareImg.value : null,
			};
		}
	});

	onShareTimeline(() => {
		let c = false;
		getApp().globalData.backPath.forEach((ele) => {
			if (ele.configKey == "video_detail") {
				c = true;
			}
		});
		console.log(from.value, cateId.value, '配置分享');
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
				case "/pages/homeIndex/homeIndex": {
					b = 1;
				}
				break;
				case "/pages/video/video": {
					b = 2;
				}
				break;
				default:
					break;
			}
			getApp().globalData.tabBarList.xcxPageList.forEach((ele) => {
				if (ele.pageType == b) {
					id1 = ele.id;
				}
			});
			console.log('返回')
			return {
				title: shareTitle.value || title.value,
				query: "/pages/index/index?" +
					"path=/pages_details/video_details/adPlace" +
					// "path=/pages_details/video_details/video_details" +
					"&type=noTabBar" +
					"&share=true" +
					"&backPage=" +
					a +
					"&id=" +
					id.value +
					"&can=true" +
					"&tabBarId=" +
					id1 +
					"&from=" +
					from.value +
					"&cateId=" +
					cateId.value +
					"&first=1" +
					"&catesId=" +
					catesId.value + '&ad=true&sourceType=video',
				imageUrl: shareImg.value ? "https://xcx.wujingchuanmei.com/api" + shareImg.value : null,
			};
		} else if (from.value == "home") {
			console.log('首页')
			return {
				title: shareTitle.value || title.value,
				query: "/pages_details/video_details/adPlace" +
					// "/pages_details/video_details/video_details" +
					"?type=noTabBar" +
					"&backPage=/pages/homeIndex/homeIndex" +
					"&id=" +
					id.value +
					"&can=true" +
					"&tabBarId=" +
					backId.value +
					"&from=" +
					from.value +
					"&cateId=" +
					cateId.value +
					"&first=1" +
					"&catesId=" +
					catesId.value + '&ad=true&sourceType=video',
				// path:'/pages_details/video_details/video_details' + "?" +
				// 'backPage=/pages/homeIndex/homeIndex' + '&id=' + id.value + "&can=true" +
				//  '&from=' + from.value + '&cateId=' + cateId.value + "&catesId="+catesId.value,
				imageUrl: shareImg.value ? "https://xcx.wujingchuanmei.com/api" + shareImg.value : null,
			};
		} else {
			console.log('分享')
			return {
				title: shareTitle.value || title.value,
				query: "/pages_details/video_details/adPlace?" +
					// "/pages_details/video_details/video_details?" +
					"type=noTabBar" +
					"&share=true" +
					"&backPage=/pages/video/video" +
					"&id=" +
					id.value +
					"&can=true" +
					"&tabBarId=" +
					backId.value +
					"&from=" +
					from.value +
					"&cateId=" +
					cateId.value +
					"&first=1" +
					"&catesId=" +
					catesId.value + '&ad=true&sourceType=video',
				imageUrl: shareImg.value ? "https://xcx.wujingchuanmei.com/api" + shareImg.value : null,
			};
		}
	})
	// onShareAppMessage(() => {
	// 		return {
	// 			title: title.value,
	// 			path: '/pages_details/video_details/video_details' + '?id=' + id.value
	// 		};
	// 	});
	// 分享到朋友圈;
	// onShareTimeline(() => {
	// 	return {
	// 		: '朋友圈',
	// 		qury:
	// 			'/pages/index/index?' +
	// 			'path=/pages_details/video_details/video_details' +
	// 			'&sign=false' +
	// 			'&type=noTabBar' +
	// 			'&share=true' +
	// 			'&backPage=/pages/video/video' +
	// 			'&id=' +
	// 			id.value+
	// 			'&vid='+vid.value+
	// 			'&videoSrc='+videoSrc.value,
	// 	};
	// });
	const isShow = ref(false);
	const isShow0 = ref(false);
	const adTimer = ref(true);
	const isHidden = ref(true);

	function loadCb(e) {
		console.log(e, getApp().globalData.firstEnter);
		let d = {
			type: 12,
			code: 10,
		};
		sendDebug(d).then((data) => {});
	}

	function errorCb(error) {
		console.log(error, 78);
		let d = {
			type: 12,
			code: error.detail.errCode,
		};
		sendDebug(d).then((data) => {});
	}

	function quitCb() {
		console.log("quit");
		isShow.value = false;
		let d = {
			type: 12,
			code: 11,
		};
		sendDebug(d).then((data) => {});
	}

	function loadCb1(e) {
		console.log("三方加载", e);
		let d = {
			//三方激励
			type: 14,
			code: 10,
		};
		sendDebug(d).then((data) => {});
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
			code: 11,
		};
		sendDebug(d).then((data) => {});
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
		let d = {
			type: 14,
			code: error.detail.errCode,
		};
		sendDebug(d).then((data) => {});
	}

	let firstShow = ref(true);

	function beforeLeave() {
		console.log("回退")
		topNav.value.f_navBack();
	}

	const infoList = ref([{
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
	const curId = ref(0);
</script>

<style lang="scss">
	button::after {
		border: 0;
	}

	.btn:hover {
		background-color: rgba(0, 0, 0, 0.2);
	}
</style>