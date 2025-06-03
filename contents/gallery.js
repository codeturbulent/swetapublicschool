var maindata
fetch('https://script.google.com/macros/s/AKfycbxvgDXA6EOt4kbAJraDVBCB0IgyUrBCVRWAMrQozjFlLGOoSEr1jkXEn5vygaVCpvWWZQ/exec')
	.then(res => res.json())
	.then(data => {
		maindata = data
		mainda()
	});

function mainda(params) {
	console.log(maindata.content)
	var totalheight = 0
	for (let index = 1; index < maindata.content.length; index++) {
		const element = maindata.content[index];
		var imgsrc = String(element[6]).replace("s220", "s1024")
		document.getElementById("imageview").innerHTML += `<img src="${imgsrc}" class="imagegal" alt="Image Not Found" width=350px height=auto >`
		totalheight += element[19]
		console.log(imgsrc, element[6])
	}
	console.log(totalheight)

	document.getElementById("imageview").style = `height:${totalheight / 15}px`
}
