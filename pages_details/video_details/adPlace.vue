<template>
	<view class="" style="height:100vh;display:flex;flex-direction: column;background:black;">
		<ax-topNav :back="true" :isShare="isFromShare" :backId="backId" :backPage="backPage" color="black"
			typePage="videoDetail"></ax-topNav>
		<view class="" style="flex:1;">
			<swiper @change="change" @animationfinish="changeEnd" style="height:100%" :indicator-dots="false"
				:vertical="true" :circular="circular">
				<swiper-item>
					<view class="swiperItem" style="">
						<view class=""
							style="position:relative;z-index:9999;width:100%;height:56vw;overflow:hidden;display: flex;justify-content: center;align-items: center;"
							@tap="toDetail">
							<img :src="'https://xcx.wujingchuanmei.com/api'+shareImg[0]" alt=""
								style="position:absoluite;width:100%;height:100%" />
							<view class=""  style="display:flex;align-items:center;position:absolute;padding:12px 24px;border:1px solid black;"
							:style="`border-width:${type==='video'?'0px':'1px'};background:${type=='video'?'#0cc160':'#fdc636'};border-radius: ${type=='video'?'12px':'999px'};color:${type!=='video'?'black':'white'}`">
								<image v-if="type==='video'" src="/static/svg/play.svg" style="width:20px;height:20px;margin-right:8px" mode=""></image>
								<view class=""
									style="font-size: 18px;font-weight:700"
									>
									{{type=="video"?"播放视频":"查看详情"}}
								</view>
							</view>
						</view>
						<view class=""
							style="position:absolute;z-index;1;bottom:0;left:0;right:0;display: flex;flex-direction: column;justify-content: flex-end;">
							<view class="" v-if="!animEnd||curId==0"
								style="height: 100%; position: relative;display: flex;flex-direction: column;justify-content: flex-end;">
								<ad-custom v-if="advB.typeAd == 0 && advB.advId" :unit-id="advB.advId" ></ad-custom>
								<coral-adv v-if="advB.typeAd == 1" :appid="adAppid"  :type="[7, 8][Math.floor(Math.random() * 2)]"></coral-adv>
							</view>
						</view>
					</view>
				</swiper-item>
				<swiper-item>
					<view class="swiperItem" style="">
						<view class="swiperItem" style="background:red">
							<view class=""
								style="position:relative;z-index:9999;width:100%;height:56vw;overflow:hidden;display: flex;justify-content: center;align-items: center;"
								@tap="toDetail">
								<img :src="'https://xcx.wujingchuanmei.com/api'+shareImg[1]" alt=""
									style="position:absoluite;width:100%;height:100%" />
								<view class=""  style="display:flex;align-items:center;position:absolute;padding:12px 24px;border:1px solid black;"
								:style="`border-width:${type==='video'?'0px':'1px'};background:${type=='video'?'#0cc160':'#fdc636'};border-radius: ${type=='video'?'12px':'999px'};color:${type!=='video'?'black':'white'}`">
									<image v-if="type==='video'" src="/static/svg/play.svg" style="width:20px;height:20px;margin-right:8px" mode=""></image>
									<view class=""
										style="font-size: 18px;font-weight:700"
										>
										{{type=="video"?"播放视频":"查看详情"}}
									</view>
								</view>
							</view>
							<view class=""
								style="position:absolute;z-index;1;bottom:0;left:0;right:0;display: flex;flex-direction: column;justify-content: flex-end;">
								<view class="" v-if="!animEnd||curId==1"
									style="height: 100%; position: relative;display: flex;flex-direction: column;justify-content: flex-end;">
									<ad-custom v-if="advB.typeAd == 0 && advB.advId" :unit-id="advB.advId"
										></ad-custom>
									<coral-adv v-if="advB.typeAd == 1" :appid="adAppid" 
										 :type="[7, 8][Math.floor(Math.random() * 2)]"></coral-adv>
								</view>
							</view>
						</view>
					</view>
				</swiper-item>
				<swiper-item>
					<view class="swiperItem">
						<view class="swiperItem" style="background:red">
							<view class=""
								style="position:relative;z-index:9999;width:100%;height:56vw;overflow:hidden;display: flex;justify-content: center;align-items: center;"
								@tap="toDetail">
								<img :src="'https://xcx.wujingchuanmei.com/api'+shareImg[2]" alt=""
									style="position:absoluite;width:100%;height:100%" />
								<view class=""  style="display:flex;align-items:center;position:absolute;padding:12px 24px;border:1px solid black;"
								:style="`border-width:${type==='video'?'0px':'1px'};background:${type=='video'?'#0cc160':'#fdc636'};border-radius: ${type=='video'?'12px':'999px'};color:${type!=='video'?'black':'white'}`">
									<image v-if="type==='video'" src="/static/svg/play.svg" style="width:20px;height:20px;margin-right:8px" mode=""></image>
									<view class=""
										style="font-size: 18px;font-weight:700"
										>
										{{type=="video"?"播放视频":"查看详情"}}
									</view>
								</view>
							</view>
							<view class=""
								style="position:absolute;z-index;1;bottom:0;left:0;right:0;display: flex;flex-direction: column;justify-content: flex-end;">
								<view class="" v-if="!animEnd||curId==2"
									style="height: 100%; position: relative;display: flex;flex-direction: column;justify-content: flex-end;">
									<ad-custom v-if="advB.typeAd == 0 && advB.advId" :unit-id="advB.advId"
										></ad-custom>
									<coral-adv v-if="advB.typeAd == 1" :appid="adAppid"
										 :type="[7, 8][Math.floor(Math.random() * 2)]"></coral-adv>
								</view>
							</view>
						</view>
					</view>
				</swiper-item>
			</swiper>
		</view>
	</view>
</template>

<script setup>
	import {
		onLoad,
		onShow,
		onHide,
		onUnload,
		onShareAppMessage,
		onReady
	} from "@dcloudio/uni-app";
	import {
		like,
		cancelLike,
		Adv,
		videoInfo,
		videoList,
		getTabBarList,
		videoInfoHome,
		newInfo,
		newInfoHome,
		sendDebug,
		getVideoInfo
	} from "../../utils/api.js";
	import {
		ref
	} from "vue"
	let str = "";
	let arr = [];
	const appId = ref('')
	appId.value = uni.getAccountInfoSync().miniProgram.appId;
	onShow(() => {
		f_getAdv({
			appId: appId.value,
		});
	})
	const cateId = ref('');
	const from = ref('')
	const isFromShare = ref('')
	const backPage = ref('')
	const backId = ref(0)
	const type = ref('')
	onLoad((options) => {
		type.value = options.sourceType;
		console.log(options, "传值")
		Object.keys(options).forEach(i => {
			if (i !== 'id')
				arr.push(i + '=' + options[i])
		})
		from.value = options.from;
		cateId.value = options.cateId;
		isFromShare.value = options.share;
		backPage.value = options.backPage || "/pages/video/video";
		backId.value = options.tabBarId || getApp().globalData.tabBarId;
		if(options.sourceType==='video'){
		f_getVideoInfo({
			id: options.id,
			appId: appId.value,
		})
		}else{
			f_getArticleInfo({
				id:options.id,
				appId: appId.value,
			})
		}
	})
	const imgSrc = ref('');

	function toDetail() {
		console.log(arr, idsList.value, 'xiangqing')
		console.log(idsList.value[curId.value]);
		arr.push('id=' + idsList.value[curId.value])
		if(type.value==='video'){
			uni.reLaunch({
				url: "/pages_details/video_details/video_details?" + arr.join('&')
			})
		}else{
				uni.reLaunch({
					url: "/pages_details/article_details/article_details?" + arr.join('&')
				})
		}
	}
	const advB = ref({
		status: null,
		// every: null,
		advId: null,
		type: null,
	});
	const advList = ref([])
	//广告
	function f_getAdv(o) {
		Adv(o).then((res) => {
			res.advertTypes.forEach((element) => {
				//底部广告
				if (element.type == 6) {
					advB.value.typeAd = element.typeAd;
				}
				if (element.type == 6 || element.type == 7 || element.type == 8) {
					advList.value.push(element.content?.trim());
				}

				if (advList.value.length > 0) {
					let n = Math.floor(Math.random() * advList.value.length);
					advB.value.advId = advList.value[n];
				}
				console.log(advB.value, '广告')
			});
		});
	}

	function adLoad1() {}

	function adError1() {}

	function adLoad2() {}

	function adError2() {}
	const shareTitle = ref([])
	const shareImg = ref([]);
	
	const idsList = ref([])
	const preId = ref(0)
	const nextId = ref(0)
	const circular = ref(false)
	const curId = ref(0)
	//获取视频信息
	function f_getVideoInfo(o) {
		console.log('当前查询值', o.id)
		getVideoImg(o).then(res => {
			console.log('值查询', res)
			shareTitle.value[curId.value] = res.xcxVideo?.shareTitle;
			shareImg.value[curId.value] = res.xcxVideo?.sharePic || res.xcxVideo?.icon;
			nextId.value = res.nextId;
			preId.value = res.prevId;
			console.log(preId.value, '撒谎给你')
			idsList.value[curId.value] = o.id;
			if (preId.value == 0 || nextId.value == 0) {
			} else {
				if (preId.value !== 0) {
					getVideoImg({
						id: preId.value,
						appId: o.appId,
					}).then(res => {
						shareTitle.value[curId.value > 0 ? curId.value - 1 : 2] = res.xcxVideo?.shareTitle;
						shareImg.value[curId.value > 0 ? curId.value - 1 : 2] = res.xcxVideo.sharePic ||
							res.xcxVideo.icon;
						idsList.value[curId.value > 0 ? curId.value - 1 : 2] = preId.value
					})
				}
				if (nextId.value !== 0) {
					getVideoImg({
						id: nextId.value,
						appId: o.appId,
					}).then(res => {
						shareTitle.value[curId.value < 2 ? curId.value + 1 : 0] = res.xcxVideo?.shareTitle;
						shareImg.value[curId.value < 2 ? curId.value + 1 : 0] = res.xcxVideo.sharePic ||
							res.xcxVideo.icon;
						idsList.value[curId.value < 2 ? curId.value + 1 : 0] = nextId.value;
					})
				}
			}
		})
	}

	function getVideoImg(o) {
		return new Promise((resolve, reject) => {
			if (from.value == 'home') {
				videoInfoHome({
					id: o.id,
					cateId: cateId.value
				}).then(res => {
					resolve(res)
				})
			} else {
				videoInfo(o).then(res => {
					resolve(res)
				})
			}
		})
	}
	
	function f_getArticleInfo(o){
		console.log(o,'传值')
		getArticleImg(o).then(res=>{
			shareTitle.value[curId.value] = res.article?.shareTitle;
			shareImg.value[curId.value] = res.article?.sharePic || res.article?.picPath;
			nextId.value = res.recommends?.[0]?.id;
			preId.value = res.recommends?.[1]?.id;
			console.log(preId.value, '撒谎给你')
			idsList.value[curId.value] = o.id;
			if (!preId.value||preId.value == 0 || !nextId.value||nextId.value == 0) {
			} else {
				if (preId.value&&preId.value !== 0) {
					getArticleImg({
						id: preId.value,
						appId: o.appId,
					}).then(res => {
						shareTitle.value[curId.value > 0 ? curId.value - 1 : 2] = res.article?.shareTitle;
						shareImg.value[curId.value > 0 ? curId.value - 1 : 2] = res.article?.sharePic ||
							res.article?.picPath;
						idsList.value[curId.value > 0 ? curId.value - 1 : 2] = preId.value
					})
				}
				if (nextId.value&&nextId.value !== 0) {
					getArticleImg({
						id: nextId.value,
						appId: o.appId,
					}).then(res => {
						shareTitle.value[curId.value < 2 ? curId.value + 1 : 0] = res.article?.shareTitle;
						shareImg.value[curId.value < 2 ? curId.value + 1 : 0] = res.article?.sharePic ||
							res.article?.picPath;
						idsList.value[curId.value < 2 ? curId.value + 1 : 0] = nextId.value;
					})
				}
			}
		})
	}
	
	function getArticleImg(o){
		return new Promise((resolve,reject)=>{
			if(from.value==='home'){
			newInfoHome({
				id:o.id
			}).then(res=>resolve(res))
			}else{
				newInfo(o).then(res=>resolve(res))
			}
		})
	}
	function change(e) {
		animEnd.value = false;
		console.log(e.detail.current, nextId.value, preId.value)
		if ((e.detail.current > curId.value) && !(e.detail.current == 2 && curId.value == 0) || e.detail.current == 0 &&
			curId.value == 2) {
			// 下
			console.log('下')
			curId.value = e.detail.current;
			if(type.value==='video'){
			f_getVideoInfo({
				id: nextId.value,
				appId: appId.value
			})
			}else{
				f_getArticleInfo({
					id:nextId.value,
					appId:appId.value
				})
			}
		} else {
			console.log('上')
			// 上
			curId.value = e.detail.current;
			if(type.value==='video'){
			f_getVideoInfo({
				id: preId.value,
				appId: appId.value
			})}else{
				f_getArticleInfo({
					id:preId.value,
					appId:appId.value
				})
			}
		}
	}
	const animEnd = ref(false);

	function changeEnd(e) {
		animEnd.value = true;
		console.log('结束', e)
		if (preId.value == 0 || nextId.value == 0) {
			circular.value = false;
		} else {
			circular.value = true;
		}
	}
</script>

<style>
	.swiperitem {
		height: 100%
	}
</style>