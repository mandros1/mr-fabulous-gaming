var channelid = "UCvjx15N-wq2SxTY9M21b1Pg"; // "UChE6A4A6xFEfGQFFFFwyYAw"; // REPLACE WITH YOUR CHANNEL ID

module.exports = async function handler(req, res) {
function onlive() {
  // DO SOMETHING IF CHANNEL IS LIVE STREAMING
  console.log("LIVEEE");
}

/* REST OF THE CODE */

fetch('https://www.youtube.com/channel/' + channelid).then(function (response) {
	return response.text();
}).then(function (html) {
  if (html.includes("hqdefault_live.jpg")) {
onlive();
  }
}).catch(function (err) {
	console.warn('Something went wrong', err);
});
}