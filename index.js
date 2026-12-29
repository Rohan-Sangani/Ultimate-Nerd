const { REST } = require('@discordjs/rest');
const { Routes } = require('discord-api-types/v9');

const token = process.env.token
const CLIENT_ID = process.env.client_id
console.log(`Token length: ${token.length}`)

const commands = [
	{
		name: 'latency',
		description: 'Attempts to find delay between discord and the bot'
	},
	{
		name: 'about',
		description: 'Returns information about the bot and its creator'
	},
	{
		name: 'report',
		description: `Bug report? Anonymous message? Report it!`,
		options: [
			{
				name: "message",
				description: "Your message to send",
				required: true,
				type: 3
			}
		]
	},
	{
		name: 'purge',
		description: 'Mass remove a certain amount of messages',
		options: [
			{
				name: "amount",
				description: "The amount of messages you want to remove",
				type: 4,
				required: true
			}
		]
	},
	{
		name: 'kill',
		description: 'Random deaths from Minecraft mobs! (Visible to everyone)',
		options: [
			{
				name: 'name',
				description: 'Another person to subject to dying in Minecraft',
				required: false,
				type: 6
			}
		]
	},
	{
		name: 'Kill User',
		type: 2
	},
	{
		name: 'quote',
		description: 'Request an iconic quote (Visible to everyone)',
	},
	{
		name: 'connect4',
		description: 'Play connect 4 with a friend!',
		options: [
			{
				name: "opponent",
				description: "The player to play against",
				type: 6
			}
		]
	}
];

const rest = new REST({ version: '9' }).setToken(token);

(async () => {
	try {
		console.log('Started refreshing application (/) commands.');

		await rest.put(
			Routes.applicationCommands(CLIENT_ID),
			{ body: commands }
		);

		console.log('Successfully reloaded application (/) commands.');
	} catch (error) {
		console.error(error);
	}
})();