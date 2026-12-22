const express = require('express')
const path = require('path')

module.exports = app => {
    const health = (req, res) => res.json({ status: 'ok' })
    app.get('/healthz', health)

    if (process.env.NODE_ENV === 'production') {
        const build = path.resolve(__dirname, '../frontend/build')
        app.use(express.static(build))
        app.get('/chat', (req, res) => res.sendFile(path.join(build, 'index.html')))
    } else {
        app.get('/', health)
    }
}
