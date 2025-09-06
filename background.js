/*
	by Crowfunder
	Github: https://github.com/Crowfunder  
*/

var trimmedUrl = "https://www.youtube.com/watch?v=";
var trimmedUrl2 = "https://www.youtube.com/shorts/";


browser.menus.create({
	id: "yt-open-embed-video-in-current-tab",
	title: "Open video as embed in current tab",
	targetUrlPatterns: [trimmedUrl+'*']
});

browser.menus.create({
	id: "yt-open-embed-short-video-in-new-tab",
	title: "Open short video as embed in new tab",
	targetUrlPatterns: [trimmedUrl2+'*']
});

browser.menus.onClicked.addListener(async function (info, tab) {
	if (info.menuItemId == "yt-open-embed-short-video-in-new-tab") {
		let idUrl = info.linkUrl.replace(trimmedUrl2, '').split('&')[0];
		let embedUrl = "https://www.youtube.com/embed/" + idUrl;
        // browser.tabs.update({ url: embedUrl });
		let newTab = await browser.tabs.create({ 'active': true, 'url': embedUrl, 'index': tab.index+1 });
	}
	if (info.menuItemId == "yt-open-embed-video-in-current-tab") {
		let idUrl = info.linkUrl.replace(trimmedUrl, '').split('&')[0];
		let embedUrl = "https://www.youtube.com/embed/" + idUrl;
        browser.tabs.update({ url: embedUrl });
		// let newTab = await browser.tabs.create({ 'active': true, 'url': embedUrl, 'index': tab.index+1 });
	}
});
