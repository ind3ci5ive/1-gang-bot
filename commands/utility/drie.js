const { SlashCommandBuilder } = require('discord.js');

module.exports = {

	data: new SlashCommandBuilder()
		.setName('drie')
		.setDescription('Says something that Finn would say'),
	async execute(interaction) {
		await interaction.reply('We\'re gonna fuck you');
	},

};

