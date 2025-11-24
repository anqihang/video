import {
	post,
	get
} from "./request.js";
const accountInfo = uni.getAccountInfoSync();
// 登录
// export const login = (data)=>{
// 	console.log('login',data);
// 	return uni.$post('/xcx/login',data);
// }
//美文
export const homeNewList = (data) => {
	// let = uni.getStorageSync('token');
	let _data = {
		pageNum: data.page,
		appId: data.appId || '',
		cid: data.cid || '',
		title: data.title || '',
		reasonable: false,
		pageSize: data.pageSize || 5,
	};
	return new Promise((resolve, reject) => {
		// uni.showLoading({
		// 	title: '数据加载中',
		// 	icon: 'loading',
		// 	mask: true
		// }); 
		get('/news/index', _data).then((res) => {
			resolve(res.data);
			// uni.hideLoading(); //关闭loading
		})
	})
}
//新闻详情
export const newInfo = (data) => {
	let _data = {
		id: data.id,
		appId: data.appId,
	};
	return new Promise((resolve, reject) => {
		uni.showLoading({
			title: '文章详情数据加载中',
			icon: 'loading',
			mask: true
		});
		get('/news/show', _data).then((res) => {
			resolve(res.data);
			uni.hideLoading(); //关闭loading
		})
	})
}
//首页跳转
export const newInfoHome = (data) => {
	let _data = {
		id: data.id
	}
	return new Promise((resolve, reject) => {
		uni.showLoading({
			title: "文章详情数据加载中",
			icon: 'loading',
			mask: true,
		});
		get("/news/typeShow", _data).then((res) => {
			resolve(res.data);
			uni.hideLoading();
		})
	})
}
//点赞
export const like = (data) => {
	let _data = {
		id: data.id,
		appId: data.appId,
	};
	return new Promise((resolve, reject) => {
		get('/news/likes', _data).then((res) => {
			resolve(res.data);
		})
	})
}
//取消点赞
export const cancelLike = (data) => {
	let _data = {
		id: data.id,
		appId: data.appId,
	};
	return new Promise((resolve, reject) => {
		get('/news/unlikes', _data).then((res) => {
			resolve(res.data);
		})
	})
}
//城市搜索
export const cityItems = (data) => {
	let _data = {
		appId: data.appId,
		type: data.type
	};
	return new Promise((resolve, reject) => {
		uni.showLoading({
			title: '数据加载中',
			icon: 'loading',
			mask: true
		});
		post('/news/category', _data).then((res) => {
			resolve(res.data);
			uni.hideLoading(); //关闭loading
		})
	})
}
//分类搜索
export const categoryItems = (data) => {
	let _data = {
		appId: data.appId,
		type: data.type
	};
	return new Promise((resolve, reject) => {
		uni.showLoading({
			title: '数据加载中',
			icon: 'loading',
			mask: true
		});
		post('/news/category', _data).then((res) => {
			resolve(res.data);
			uni.hideLoading(); //关闭loading
		})
	})
}
//美文搜索项
export const getItems = (data) => {
	// console.log('newInfoGet',data);
	let _data = {
		appId: data.appId,
		// type:data.type
	};
	return new Promise((resolve, reject) => {
		post('/news/category', _data).then((res) => {
			resolve(res.data);
			// uni.hideLoading(); //关闭loading
		})
	})
}
//首页广告
export const Adv = (data) => {
	// console.log('newInfoGet',data);
	let _data = {
		appId: data.appId,
		// type:data.type
	};
	return new Promise((resolve, reject) => {
		post('/getAdvConfig', _data).then((res) => {
			resolve(res.data);
		})
	})
}
//视频列表
export const videoList = (data) => {
	let _data = {
		pageNum: data.page,
		// pageSize: 10,
		appid: data.appId || '',
		title: data.title || '',
		reasonable: false,
		pageSize: data.pageSize || 10,
	};
	if (!data.title && data.type) {
		_data.videoType = data.type
	}
	return new Promise((resolve, reject) => {
		// uni.showLoading({
		// 	title: '数据加载中',
		// 	icon: 'loading',
		// 	mask: true
		// });
		get('/video/index', _data).then((res) => {
			resolve(res.data);
		})
	})
}
//首页视频详情
export const videoInfoHome = (data) => {
	let _data = {
		id: data.id,
		typeId: data.cateId,
	}
	if (data.first) {
		_data.first = data.first
	}
	return new Promise((resolve, reject) => {

		get("/video/typeShow", _data).then((res) => {
			resolve(res.data);
		})
	})
}
//视频详情 
export const videoInfo = (data) => {
	let _data = {
		id: data.id,
		appId: data.appId,
	};
	if (data.first) {
		_data.first = data.first
	}
	return new Promise((resolve, reject) => {
		// uni.showLoading({
		// 	title: '数据加载中',
		// 	icon: 'loading',
		// 	mask: true
		// });
		get('/video/show', _data).then((res) => {
			resolve(res.data);
			// uni.hideLoading(); //关闭loading
		})
	})
}
//视频搜索项
export const getVideoItems = (data) => {
	// console.log('newInfoGet',data);
	let _data = {
		appid: data.appId,
		// type:data.type
	};
	return new Promise((resolve, reject) => {
		// uni.showLoading({
		// 	title: '数据加载中',
		// 	icon: 'loading',
		// 	mask: true
		// });
		post('/video/type', _data).then((res) => {
			resolve(res.data);
			// uni.hideLoading(); //关闭loading
		})
	})
}
//********************//
//获取tabBar列表
export const getTabBarList = (data) => {
	let _data = {
		appId: data.appId,
	}
	return new Promise((resolve, reject) => {
		get("/xcxPageBottom", _data).then((res) => {
			resolve(res.data);
		})
	})
}
//获取页面配置信息，顶部标题，显示模式
export const getPageConfig = (data) => {
	let _data = {
		appId: data.appId
	}
	return new Promise((resolve, reject) => {
		get("/xcxPage", _data).then((res) => {
			console.log(res, 'pageConfig');
			resolve(res.data);
		})
	})
}
//获取首页列表
export const getHomeList = (data) => {
	uni.showLoading({
		title: "数据加载中",
		icon: "loading",
		mask: true
	})
	get("", _data).then((res) => {
		console.log(res, 'pagesHome');
		resolve(res.data);
		uni.hideLoading();
	})
}
export const getBackPath = (data) => {
	return new Promise((resolve, reject) => {
		get("/buttonConfig", {
			appId: data
		}).then((res) => {
			resolve(res.data);
		})
	})
}

//视频详情页列表
export const getVideoList = (data) => {
	return new Promise((resolve, reject) => {
		get("/video/singleList", {
			appid: data.appId,
			pageNum: data.page.pageNum,
			pageSize: data.page.pageSize
		}).then((res) => {
			resolve(res.data);
		})
	})
}
export const getVideoInfo = (data) => {
	return new Promise((resolve, reject) => {
		get("/video/singleShow", {
			id: data
		}).then((res) => {
			resolve(res.data);
		})
	})
}
export const sendDebug = (data) => {
	return new Promise((resolve, reject) => {
		post("/logInfos", {
			type: data.type,
			appid: accountInfo.miniProgram.appId,
			code: data.code,
		}).then((res) => {
			resolve(res.data);
		})
	})
}


//
export function apiGetAccessToken(appId, secret) {
	return new Promise((resolve, reject) => {
		// uni.request({
		// 	url: `https://api.weixin.qq.com/cgi-bin/token?grant_type=client_credential&appid=${appId}&secret=${secret}`,
		// 	method: 'get',
		// 	success(res) {
		// 		resolve(res)
		// 	},
		// 	fail(error) {
		// 		reject(error);
		// 	},
		// 	complete() {}
		// })
		get("/getMessageTemplateList?appId="+appId).then((res)=>{
			resolve(res);
		})
		// uni.request({
		// 	// url: "https://8.133.166.222:8021/collect/getToken?appId=" + appId,
		// 	url:"/getToken?appId="+appId,
		// 	method: "post",
		// 	success(res) {
		// 		resolve(res);
		// 	},
		// 	fail(error) {
		// 		reject(error)
		// 	}
		// })
	})
}
export function apiGetTemplate(appId) {
	return new Promise((resolve, reject) => {
		get("/getMessageTemplateList?appId="+appId).then((res)=>{
			resolve(res);
		})
		// uni.request({
		// 	url: `https://api.weixin.qq.com/wxaapi/newtmpl/gettemplate?access_token=${accessToken}`,
		// 	method: 'get',
		// 	success(res) {
		// 		resolve(res)
		// 	},
		// 	fail(error) {
		// 		reject(error);
		// 	},
		// 	complete() {}
		// })
	})
}

//
export function apiSend(templateId, appId) {
	let _data = {
		templateId: templateId,
		openId: uni.getStorageSync('openid'),
		appid: appId
	}
	console.log(_data);
	// return uni.request({url:"/xcx/Send/User",method:"post",data:_data}).then((res)=>res.data);
	return new Promise((resolve, reject) => {
		post("/Send/User", _data).then((res) => {
			console.log(res);
		})
	})
}