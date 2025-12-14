const { SlashCommandBuilder } = require('discord.js');
const FileSystem = require('fs');

module.exports = {

	data: new SlashCommandBuilder()
		.setName('rbadd')
		.setDescription('Adds +1 RB to the RB counter of an entered user')
		.addStringOption(option =>
			option.setName('username')
				.setDescription('Username input string')
				.setRequired(true)),
	async execute(interaction) {


		// High-Level Overview:
		// - Read in the currently stored JSON data (done)
		// - Compare the entered display name to the list of member display names from the JSON data (done)
		// - If a match is found, give them +1 RB, if not, create an entry for them in the JSON data with 
		// 1 RB if they exist in the Guild
		// - Write updates to the JSON data, and push changes to the JSON file (done)


		// Read local JSON file data and convert it into a JSON object
		const jsonString = FileSystem.readFileSync('data/rbdata.json', 'utf8', (err, data) => {

			if (err) {
				console.error(err);
				return;
			}

			return data;
		});
		// Turn string into JSON Object, then make Array of all JSON objects
		const jsonObj = JSON.parse(jsonString);
		const jsonArr = Object.values(jsonObj);
		const userToRB = await interaction.options.getString('username');
		for (let i = 0; i < jsonArr.length; i++) {
			if (jsonArr[i].displayName == userToRB) {

				await interaction.reply('Found user to give an RB');
				jsonArr[i].rbCount++;
				break;
			}
		}
		jsonConvertString = JSON.stringify(jsonArr);
		FileSystem.writeFileSync('data/rbdata.json', jsonConvertString);
		interaction.reply(`Gave +1 RB to ${userToRB}`);
		await interaction.reply('Command run successful.');

	},

};