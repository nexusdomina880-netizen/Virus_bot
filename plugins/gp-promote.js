// Plugin per promuovere un utente ad amministratore - Virus Bot Moderazione
export const command = ['promote', 'promuovi', 'admin'];

export async function run(sock, m, args) {
    const remoteJid = m.key.remoteJid;

    // Controlla se il messaggio arriva da un gruppo
    if (!remoteJid.endsWith('@g.us')) {
        await sock.sendMessage(remoteJid, { text: '⚠️ Questo comando può essere usato solo nei gruppi!' }, { quoted: m });
        return;
    }

    // Identifica l'utente da promuovere (tramite menzione o messaggio quotato)
    let userToPromote = m.message?.extendedTextMessage?.contextInfo?.participant;
    
    if (!userToPromote && m.message?.extendedTextMessage?.contextInfo?.mentionedJid) {
        userToPromote = m.message.extendedTextMessage.contextInfo.mentionedJid[0];
    }

    if (!userToPromote) {
        await sock.sendMessage(remoteJid, { text: '⚠️ Rispondi al messaggio dell\'utente o taggalo per promuoverlo ad amministratore.' }, { quoted: m });
        return;
    }

    try {
        // Esegue la promozione nel gruppo
        await sock.groupParticipantsUpdate(remoteJid, [userToPromote], 'promote');
        await sock.sendMessage(remoteJid, { text: `👑 L'utente @${userToPromote.split('@')[0]} è ora un amministratore del gruppo!`, mentions: [userToPromote] }, { quoted: m });
    } catch (error) {
        console.error(error);
        await sock.sendMessage(remoteJid, { text: '❌ Non sono riuscito a promuovere l\'utente. Assicurati che il bot sia amministratore del gruppo.' }, { quoted: m });
    }
}
