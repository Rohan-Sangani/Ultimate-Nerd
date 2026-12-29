const checkIntervalMins = 20
let additionalReminders = 0
const ID = "660917925019910144"

function remind(client) {
    client.users.fetch(ID)
    .then(user => {
        user.send("Zoo Reminder!\n</rescue:1071113056123367450>")
    })
}

async function doReminders(client) {
    const date = new Date()
    const UTCHours = date.getUTCHours()
    const ESTHours = (UTCHours - 5 + 24) % 24
    if (ESTHours >= 23 || ESTHours <= 6) {
        return
    }

    const zooData = await fetch(`https://gdcolon.com/zoo/api/profile/${ID}`)
        .then(res => res.json())
    const rescueCooldownTimestamp = zooData.secretInfo.cooldowns.rescue
    const cooldownSec = Math.floor((rescueCooldownTimestamp - Date.now()) / 1000)

    if (cooldownSec > 60 * checkIntervalMins) return
    const timeUntilReminder = cooldownSec - 60
    if (timeUntilReminder < 0) {
        if (additionalReminders < 2) {
            additionalReminders++
            return
        }
        remind(client)
        additionalReminders = 0
        return
    }
    setTimeout(remind, timeUntilReminder * 1000, client)
}

function startReminders(client) {
    remind(client)
    doReminders(client)
    setInterval(doReminders, 1000 * 60 * checkIntervalMins, client)
}

module.exports = { startReminders }
