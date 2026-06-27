const browserName = "Chrome";
function getBrowserName() {
    if (browserName === "Chrome") {
        var localBrowserName = "Chrome-Local"; 
        //let localBrowserName = "Chrome-Local"; 
    }
    console.log("Using var (outside block):", localBrowserName);
}
getBrowserName(); 