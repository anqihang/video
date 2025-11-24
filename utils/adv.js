// let timer = null;

import { sendDebug } from "./api";

//创建广告
export const createAdv = function(adv) {
	if (wx.createInterstitialAd) {
		adv.interstitialAd = null;
		clearTimer(adv);
		adv.interstitialAd = wx.createInterstitialAd({
			adUnitId: adv.advId,
		});
		adv.interstitialAd.onLoad(() => {
			console.log('onLoad event emit');
			let d = {
				type: 2,
				code: 0
			}
			sendDebug(d).then((data) => {})
		});
		adv.interstitialAd.onError(err => {
			console.log('onError event emit', err);
			if (err.errCode == 1004) {
				if (adv.advId) {}
			}
		});
		adv.interstitialAd.onClose(res => {
			console.log('onClose event emit', res);
			clearTimer(adv);
			showAdv(adv);
		});
		showAdv(adv);
	}
}
//显示插屏广告
export const showAdv = function(adv) {
	console.log(getApp().globalData.agreeShow, 'agreeshow');
	if (adv.firstNow) {
		console.log(adv);
		let tim;
		tim = setTimeout(() => {
			console.log("定时", getApp().globalData.agreeShow);
			if (adv.interstitialAd&&getApp().globalData.agreeShow) {
				console.log(123,adv.interstitialAd);
				adv.interstitialAd
					.show()
					.then(() => {
						console.log('插屏广告显示中，不再定时拉取广告,立即');
						let d = {
							type: 2,
							code: 1
						}
						sendDebug(d).then((data) => {})
						clearInterval(adv.timer);
					})
					.catch(err => {
						console.log('插屏显示错误', err);
						if (err.errCode == 1004) {}
						if (err.errCode == 2002) {
							// createAdv(adv);
						} else if (err.errMsg == "no ad data") {
							clearTimer(adv);
							createAdv(adv)
						}
					});
			} else {}
			adv.firstNow = false;
			clearTimeout(tim);
		}, 300);
	}
	adv.timer = setInterval(() => {
		if (adv.interstitialAd && getApp().globalData.agreeShow) {
			adv.interstitialAd
				.show()
				.then(() => {
					console.log('插屏广告显示中，不再定时拉取广告', new Date());
					let d = {
						type: 2,
						code: 1
					}
					sendDebug(d).then((data) => {})
					clearInterval(adv.timer);
				})
				.catch(err => {
					console.log('插屏显示错误1', err, new Date(), adv.timer);
					if (err.errCode == 1004) {
						// adv.interstitialAd.load();
					}
					if (err.errCode == 2002) {
						// clearTimer(adv);
						// createAdv(adv);
					}
					if (err.errMsg == 'no ad data') {
						console.log('插屏');
						clearTimer(adv);
						createAdv(adv);
					} else if (err.errCode == 2005) {
						clearTimer(adv);
					}
				});
		}
		console.log("定时", getApp().globalData.agreeShow);
	}, adv.intervalNum * 1000);
}

export const clearTimer = function(adv) {
	clearInterval(adv.timer);
}