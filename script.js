const images = document.getElementsByTagName("img")

const timer = ms => new Promise(res => setTimeout(res, ms))

// loop waits to execute but the event triggers independently
//good for waiting to enlarge, have a way to find how to delay event
for (let i = 0; i < images.length; i++) {
    images[i].addEventListener('mouseover', async function enlarge() {
        await timer(3000);
        $(images[i]).hide();
    })
}

// function enlargeImage() {
// console.log("hello")
// console.log(images[i].id)
// }