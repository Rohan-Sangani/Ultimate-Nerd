const express = require('express')
const port = 4000
const app = express()
const cors = require('cors')

function keepAlive() {
	app.listen(port, () => {
		console.log("Server is ready.")
	})
}

app.use(cors({
	origin: '*'
}))

app.get('/', (req, res) => {
	res.send('API working')
})
module.exports = {
	keepAlive
}