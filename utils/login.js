function login(appId) {
		return new Promise((resolve, reject) => {
			wx.login({
				success: function(res) {
					if (res.code) {
						uni.request({
							// url: "http://192.168.2.136:8093/api/xcx/login",
							url: 'https://xcx.wujingchuanmei.com/api/xcx/login',
							method: 'post',
							data: {
								code: res.code,
								appId: appId,
							},
							success: res => {
								const data = res.data;
								//本地存储token
								uni.setStorageSync('articalToken', data.token);
								uni.setStorageSync("openid",data.openid);
								getApp().globalData.share ={shareTitle:data.wechatApp.shareTitle,shareImg:data.wechatApp.sharePic}
								resolve(data);
							},
						});
					}
				},
			});
		});
	}
export default login;