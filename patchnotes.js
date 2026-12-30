import { parse } from 'node-html-parser'
import storage from 'node-persist'

function startAlphaChecking(client) {
    storage.initSync()
    checkAlpha(client)
    setInterval(checkAlpha, 1000 * 60 * 30, client)
}

async function checkAlpha(client) {
    const lastLink = await storage.getItem("alpha")
    const alphaPage = await httpGet("https://hypixel.net/skyblock-alpha/?starter_id=377696&order=post_date&direction=desc")
    const root = parse(alphaPage)
    const newestPost = root.querySelector(".structItem-title > a")
    const newestLink = newestPost.attributes["href"]

    if (newestLink !== lastLink) {
        client.channels.fetch("1062845660581335130")
            .then(channel => {
                channel.send(`Alpha: https://hypixel.net${newestLink}`)
            })

        console.log(`Found a new alpha post! Would post https://hypixel.net${newestLink}`)
        await storage.setItem("alpha", newestLink)
    }
    else {
        console.log(`The newest link is not new (${newestLink})`)
    }
}

async function httpGet(path) {
    const response = await fetch(path)
    return await response.text()
}

export { startAlphaChecking }