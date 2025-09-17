const Discord = require('discord.js')

module.exports = {
    run: message => {
        message.channel.send(new Discord.MessageEmbed()
            .setTitle('Mélench<a:blueexplosion:906189314705195028>n')
            .setColor('WHITE')

            .addFields({ name: '\u200B', value: '\u200B' }, { name: 'Nom, Prénom', value: 'Jean-Luc Antoine Pierre Mélenchon', inline: true }, { name: 'Date de naissance', value: '	19 août 1951', inline: true }, { name: 'Lieu de naissance', value: 'Tanger (Maroc)', inline: true }, )
            .addField('\u200B', '\u200B')
            .addFields({ name: '\u200B', value: '\u200B' }, { name: 'Nationalité', value: 'Française', inline: true }, { name: 'Conjointe', value: 'Sophia Chikirou', inline: true }, { name: 'Profession', value: '	Professeur de l\'enseignement technique Journaliste', inline: true }, )
            .addField('\u200B', '\u200B')
            .addField('BIO', 'Jean-Luc Mélenchon, né le 19 août 1951 à Tanger (Maroc), est un homme politique français. Membre du Parti socialiste (PS) à partir de 1976, il est successivement élu conseiller municipal de Massy en 1983, conseiller général de l\'Essonne en 1985 et sénateur en 1986. Il est également ministre délégué à l\'Enseignement professionnel de 2000 à 2002, dans le gouvernement Lionel Jospin. Il fait partie de l\'aile gauche du PS jusqu\'au congrès de Reims de 2008, à l\'issue duquel il quitte le parti pour fonder le Parti de gauche (PG), dont il devient d\'abord président du bureau national, puis coprésident, fonction qu\'il conserve jusqu\'en 2014.')
            .addField('Site web', 'https://melenchon.fr/')
            .setImage('https://www.francetvinfo.fr/pictures/2A8SUeQlwshWvhoo6yAj0MgLQH0/fit-in/720x/2017/03/12/phpfjdI9E_1.gif')
            .setFooter('dev by ère té ix', 'http://mykomet.fr/img/e8nZC.gif')
            .setTimestamp())
    },
    name: 'm'
}