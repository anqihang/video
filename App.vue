<script>
	export default {
		onLaunch: function() {
			console.log('App Launch');
			wx.hideShareMenu({
				menus: ['shareTimeline']
			})
			//n
			const accountInfo = uni.getAccountInfoSync();
			Adv({appId:accountInfo.miniProgram.appId}).then((res)=>{
				// this.globalData.videoPlayLimit = true;
				console.log(res,'aaa');
				//播放限制切換
				res.advertPlaceConfigs.forEach((ele)=>{
					if(ele.title == "excitation"){
						this.globalData.videoPlayLimit = ele.status;
					}
				})
			})
		},
		onShow: function() {
			console.log('App Show');
			this.globalData.in=0;
			console.log(this.globalData.in);
		},
		onLoad: function() {
			console.log('App Load');
		},
		onHide: function() {
			console.log('App Hide');
		},
		globalData: {
			share:{},
			readCount:0,
			adAppid:121328,
			firstEnter:true,
			agreeShow:	true,
			videoPlayLimit:null,
			in:0,
			advCount:0,
			appId:'',
			top:'',
			bottom:'',
			options:'',
			timeSelect:"",
			firstPage:true,
			festivalData: null,
			tabBarId: null,
			tabBarList:[],
			isFirst: 0,
			//观看视频的数量
			playNum: 0,
			showTabBar: true,
			flashList: [{
				id: 0,
				appId: 'wx486e5812610e7d65',
				src: "https://mp.weixin.qq.com/s/zSZ96_kHHLTV4Q-SljeIuQ",
				isApp: false
			}, {
				id: 1,
				appId: 'wxd02a9f032acb12fb',
				src: "",
				isApp: true
			}, {
				id: 2,
				appId: 'wxf6372777032517e5',
				src: "",
				isApp: true
			}, ],
			backPath:[]
		}
	};
</script>
<script setup>
	import {
		r
	} from "/utils/util.js"
	import {
		provide,
		ref,
		getCurrentInstance
	} from 'vue';
	import {
		onLoad,
		onLaunch
	} from '@dcloudio/uni-app';
	import {
		Adv,getBackPath,getTabBarList
	} from '/utils/api.js';
	
	const model = ref('');
	const appId = ref('');
	const { proxy } = getCurrentInstance();
	
	// console.log(proxy);
	onLaunch(() => {
		proxy.globalData.top = uni.getMenuButtonBoundingClientRect().bottom + 10 + 'px';
		uni.getSystemInfo({
			success(e) {
				// if(e.osName == 'ios'){
				// 	proxy.globalData.bottom = '164rpx';
				// }else{
				// 	proxy.globalData.bottom = '130rpx';
				// }
			}
		});
		appId.value = wx.getAccountInfoSync().miniProgram.appId;
		//顶部返回按钮回退路径
		getBackPath(appId.value).then((res)=>{
			proxy.globalData.backPath = res.buttonConfigList;
		})
		getTabBarList({appId:appId.value}).then((data) => {
			proxy.globalData.tabBarList = data;
			//浮动框
			proxy.globalData.flashList = data.xcxFloatings?.filter((item)=>item.floatType==0);
		})
		
		uni.getSystemInfo({
			success(e) {
				model.value = e.osName;
				provide('model', model);
			},
		});
		provide('appId', appId);

		function f_fail() {
			uni.request({
				url: 'https://www.51wnl.com/WxProgram/GetAllConfig.ashx?appid=ios-wnl-free&appver=2&lastupdate=',
				data: {},
				method: 'GET',
				header: {
					"Content-Type": "application/json"
				}
			}).then((res) => {
				proxy.globalData.festivalData = JSON.parse(r.base64decode(res.data.msg.Festival_ZH_CN));
			})
		}

		function f_success() {
		}
		proxy.globalData.festivalData ? f_success() : f_fail();
		setTimeout(()=>{
			console.log("定时到了");
		},1000*3)
		
	});
</script>

<style>
	@import '/wxcomponents/TDesign/miniprogram_dist/common/index.wxss';

	/*每个页面公共css */
	.level1 {
		width: 100vw;
		height: 100vh;
		position: fixed;
		display: flex;
		flex-direction: column;
		box-sizing: border-box;
		background-color: "#ffffff";
		margin-bottom:constant(safe-area-inset-bottom);
		margin-bottom:env(safe-area-inset-bottom);
	}

	.main {
		width: 100vw;
		overflow: auto;
		flex: 1;
		box-sizing: border-box;
	}

	/* home1页面的样式 */
	.t-tabs__content {
		flex: 1;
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

	.t-tabs__item-inner {
		font-size: 32rpx;
	}
	.t-tabs__item-inner{
		font-size:34rpx;
		font-weight:700;
	}
	.t-tabs__scroll::after{
		content:""!important;
		display:none!important;
	}
</style>