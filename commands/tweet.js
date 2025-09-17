const Discord = require('discord.js');

module.exports = {
    run: async(message, args) => {

        const fetch = (...args) =>
            import ('node-fetch').then(({ default: fetch }) => fetch(...args));
        var text = message.content.split(1).join(' ').replace('.tweet ', '')

        if (text.length == 10) return message.reply('Veuillez saisir du texte.')
        if (text.length >= 61) return message.reply('Votre texte est trop long.')

        try {
            const member = message.author.username
            const membered = message.member
            const avatar = membered.user.displayAvatarURL(({
                format: 'png',
                size: 512
            }))
           const json = await fetch(encodeURI(`https://nekobot.xyz/api/imagegen?type=tweet&username=${member}&image=${avatar}&text=${text}`)).then(res => res.json());

            const embed = new Discord.MessageEmbed()
                .setDescription('tweet')
                .setImage(json.message);
            message.channel.send(embed);
        } catch (err) {
            if (message.deletable) message.delete();
            message.channel.send(err.message)
        }
    },
    name: "tweet"
}