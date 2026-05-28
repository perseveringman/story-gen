const { contextBridge } = require('electron')

contextBridge.exposeInMainWorld('storyFlow', {
  runtime: 'electron',
})
