import { initializeApp, cert } from 'firebase-admin/app';
import { getDatabase } from 'firebase-admin/database';
import { lookupEmoji } from './index.js';

// Import your service account key file
import serviceAccount from '../serviceAccountKey.json' with { type: 'json' };

// Initialize the SDK with your database's URL
initializeApp({
    credential: cert({
        projectId: serviceAccount.project_id,
        clientEmail: serviceAccount.client_email,
        privateKey: serviceAccount.private_key,
    }),
    databaseURL: 'https://advent10-5b613-default-rtdb.firebaseio.com'
});

const db = getDatabase();

export async function sendMessage(emoji: string, message: string, name: string) {
    const ref = db.ref('messages');
    const emojiUrl = lookupEmoji(emoji);

    if (!emojiUrl) {
        throw new Error(`Cannot save message: unknown Slack emoji "${emoji}"`);
    }

    // Write data to your Realtime Database
    await ref.push({
        emoji: emoji,
        emoji_url: emojiUrl,
        name: name,
        message: message
    });

    // Read data
    const snapshot = await ref.once('value');
    console.log('Retrieved data:', snapshot.val());
}
