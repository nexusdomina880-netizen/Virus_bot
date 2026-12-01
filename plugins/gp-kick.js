// Plugin per rimuovere un utente dal gruppo - Virus Bot Moderazione
export const command = ['kick', 'ban', 'espelli', 'rimuovi'];

export async function run(sock, m, args) {
    const remoteJid = m.key.remoteJid;

    // Controlla se il messaggio arriva da un gruppo
    if (!remoteJid.endsWith('@g.us')) {
        await sock.sendMessage(remoteJid, { text: '⚠️ Questo comando può essere usato solo nei gruppi!' }, { quoted: m });
        return;
    }

    // Identifica l'utente da rimuovere (tramite menzione o messaggio quotato)
    let userToKick = m.message?.extendedTextMessage?.contextInfo?.participant;
    
    if (!userToKick && m.message?.extendedTextMessage?.contextInfo?.mentionedJid) {
        userToKick = m.message.extendedTextMessage.contextInfo.mentionedJid[0];
    }

    if (!userToKick) {
        await sock.sendMessage(remoteJid, { text: '⚠️ Rispondi al messaggio dell\'utente o taggalo per poterlo rimuovere dal gruppo.' }, { quoted: m });
        return;
    }

    try {
        // Esegue la rimozione dal gruppo
        await sock.groupParticipantsUpdate(remoteJid, [userToKick], 'remove');
        await sock.sendMessage(remoteJid, { text: `✅ Utente @${userToKick.split('@')[0]} rimosso con successo dal gruppo.`, mentions: [userToKick] }, { quoted: m });
    } catch (error) {
        console.error(error);
        await sock.sendMessage(remoteJid, { text: '❌ Non sono riuscito a rimuovere l\'utente. Assicurati che il bot sia amministratore del gruppo.' }, { quoted: m });
    }
}
