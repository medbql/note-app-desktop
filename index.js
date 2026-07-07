const {app,  BrowserWindow} = require('electron');

const makeWindow  = () => {
    const win  = new BrowserWindow({
        width: 500,
        height: 450
    });

    win.loadFile('index.html')
}

app.whenReady().then(()=>{
    makeWindow();
})