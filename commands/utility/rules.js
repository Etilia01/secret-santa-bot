const { SlashCommandBuilder } = require('discord.js')

module.exports = {
    data: new SlashCommandBuilder().setName('rules-shortcut').setDescription('Replies with a short description of the rules for the secret santa'),

    async execute(interaction) {
	    await interaction.reply('Placeholder!');
    }
}