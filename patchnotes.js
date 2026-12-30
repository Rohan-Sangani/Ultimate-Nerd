import storage from 'node-persist'

const netheriteminer = "660917925019910144"

function startAlphaChecking(client) {
    storage.initSync()
    checkAlpha(client)
    setInterval(checkAlpha, 1000 * 60 * 30, client)
}

async function checkAlpha(client) {
    const status = await httpGet("https://mcapi.us/server/status?ip=alpha.hypixel.net")
    const maxPlayers = status.players.max
    if (maxPlayers < 100) return

    const storedMax = await storage.getItem("alpha")
    if (maxPlayers !== storedMax && storedMax < 100) {
        client.users.fetch(netheriteminer)
            .then(user => {
                user.send("Alpha is open!\nCheck for alpha notes [here](https://hypixel.net/skyblock-alpha/?starter_id=377696&last_days=7&order=post_date&direction=desc).")
            })
        storage.setItem("alpha", maxPlayers)
    }
}

async function httpGet(path) {
    const response = await fetch(path)
    return await response.json()
}

export { startAlphaChecking }