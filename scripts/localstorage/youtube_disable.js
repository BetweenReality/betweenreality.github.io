// TODO: Change button icon accordingly
// document.getElementById(YT_EMBED_STORAGE_ID)

const YT_EMBED_STORAGE_ID = "yt_embed_enabled"
const YT_EMBED_ATTRIBUTE_ID = "data-yt-embed-id"
const YT_EMBED_URL = "https://www.youtube-nocookie.com/embed/";
const YT_EMBED_PARAMS = "?autoplay=0?&enablejsapi=0&modestbranding=1&iv_load_policy=3&playsinline=0";

function setButtonState(state) {
    var titleText = "Enable Youtube Embeds";
    var image = "/media/images/youtube/old_icon_gray.png";
    if (state) {
        titleText = "Disable Youtube Embeds";
        image = "/media/images/youtube/old_icon.png";
    }
    
    for (let elm of document.getElementsByClassName("yt-embed-button")) {
        var img = elm.getElementsByClassName("yt-embed-button-img")[0];
        elm.setAttribute("title", titleText);
        img.setAttribute("src", image);
    }
    
    // button = document.getElementById("yt-embed-button");
    // buttonImg = document.getElementById("yt-embed-button-img");
    // if (state) {
    //     button.setAttribute("title", "Disable Youtube Embeds");
    //     buttonImg.setAttribute("src", "/media/images/youtube/old_icon.png");
    // }
    // else {
    //     button.setAttribute("title", "Enable Youtube Embeds");
    //     buttonImg.setAttribute("src", "/media/images/youtube/old_icon_gray.png");
    // }
}

function updateYTEmbeds() {
    var localStorageEnabled = localStorage.getItem(YT_EMBED_STORAGE_ID);
    if (localStorageEnabled == null) {
        localStorage.setItem(YT_EMBED_STORAGE_ID, false); // False by default
    }
    var localStorageEnabled = (localStorageEnabled === "true");
    
    if (localStorageEnabled == true) {
        console.info("Youtube Embeds Enabled");
        setButtonState(true);
        addEventListener("DOMContentLoaded", (event) => {
            document.querySelectorAll(`[${YT_EMBED_ATTRIBUTE_ID}]`).forEach((elm) => {
                const YT_VID_ID = elm.getAttribute(YT_EMBED_ATTRIBUTE_ID);
                if (YT_VID_ID !== null) elm.setAttribute("src", `${YT_EMBED_URL}${YT_VID_ID}${YT_EMBED_PARAMS}`)
                else console.error(`No Youtube video ID specified in ${YT_EMBED_ATTRIBUTE_ID} attribute. Cannot load video!`);
            });
        });
    } else {
        console.info("Youtube Embeds Disabled");
        setButtonState(false);
        
        // HACK: Disable embed and enable notice through javascript
        // TODO: Figure out a pure HTML way to do this
        addEventListener("DOMContentLoaded", (event) => {
            for (let elm of document.getElementsByClassName("youtube-embed"))
                elm.style.display = "none";
            for (let elm of document.getElementsByClassName("youtube-embed-disabled-notice"))
                elm.style.display = "block";
        });
    }
}
updateYTEmbeds();

function yt_embed_button_onclick() {
    var localStorageEnabled = (localStorage.getItem(YT_EMBED_STORAGE_ID) === "true");
    localStorage.setItem(YT_EMBED_STORAGE_ID, !localStorageEnabled);
    localStorageEnabled = !localStorageEnabled;
    
    if (localStorageEnabled == false) console.info("Disabling Youtube Embeds");
    else console.info("Enabling Youtube Embeds");
    
    // We have to reload in either case
    location.reload();
}