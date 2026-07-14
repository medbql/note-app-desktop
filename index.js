const {app, BrowserWindow} = require('electron');

const makeWindow = () => {
    const win = new BrowserWindow({
        width: 500,
        height: 450,
        frame: false,           // Remove default window frame
    transparent: true,      // Enable transparency for rounded corners
    backgroundColor: '#00000000', // Fully transparent background
        hasShadow: true,
        vibrancy: 'fullscreen-ui',
        visualEffectState: 'active',
    });

    win.loadFile('index.html')
}

app.whenReady().then(()=>{
    makeWindow();
})