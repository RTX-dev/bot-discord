const Discord = require('discord.js')

module.exports = {
    run: message => {
        message.channel.send(new Discord.MessageEmbed()
            .setTitle('**ZEM<a:849762901907996713:900120414880165918>UR**')
            .setColor('BLACK')

            .addFields({ name: '\u200B', value: '\u200B' }, { name: '\u200B', value: '\u200B', inline: true }, { name: '<:891346968029315122:918246526231408742> | <:891346968029315122:918246526231408742> | <:891346968029315122:918246526231408742>', value: '\u200B', inline: true }, { name: '\u200B', value: '\u200B', inline: true }, )
            .addFields({ name: '\u200B', value: '\u200B' }, { name: 'Nom, Prénom', value: 'Éric Justin Léon Zemmour', inline: true }, { name: 'Date de naissance', value: '31 août 1958 (63 ans)', inline: true }, { name: 'Lieu de naissance', value: 'Montreuil, Seine (France)', inline: true }, )
            .addField('\u200B', '\u200B')
            .addFields({ name: '\u200B', value: '\u200B' }, { name: 'Nationalité', value: 'Française', inline: true }, { name: 'Conjointe', value: 'Mylène Chichportich', inline: true }, { name: 'Profession', value: 'Écrivain, éditorialiste, journaliste, chroniqueur, polémiste, essayiste', inline: true }, )
            .addField('\u200B', '\u200B')
            .addField('Religion', 'Judaïsme')
            .addField('BIO', 'Diplômé de l\'Institut d\'études politiques de Paris, il commence une carrière dans la presse écrite en travaillant au Quotidien de Paris de 1986 à 1994. Il rejoint en 1996 le service politique du Figaro, où il reste jusqu\'en 2009 et revient en 2013, tout en écrivant des chroniques au Figaro Magazine jusqu’en 2021.')
            .addField('Site web', 'https://www.zemmour.fr/')
            .setImage('https://i.imgur.com/5sjD6bx.gif')
            .setFooter('dev by ère té ix', 'http://mykomet.fr/img/e8nZC.gif')
            .setTimestamp())
    },
    name: 'z'
}