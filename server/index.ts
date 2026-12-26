import { App } from "@slack/bolt"
import { config } from "dotenv"
import { sendMessage } from "./firebase.js";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});
const emoji = await app.client.emoji.list();

(async () => {

    app.logger.info(emoji.emoji?.["tree"]);
    // app.logger.info(emoji);
    app.event('member_joined_channel', async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`hi <@${event.user}>! Hacky holidays! (What's that you say? the holidays are over? well too bad because IT'S ALWAY THE HOLIDAYS!!!)`)
        }
    })
    app.command('/tree', async ({ command, ack, respond }) => {

        await ack();

        const userObj = await app.client.users.info({
            user: command.user_id
        });

        let user = userObj.user?.real_name || "";

        // app.logger.info(command)
        let emojiId = command["text"].split(" ")[0];
        if (!emojiId || emojiId[0] !== ":") {
            await respond({
                text: "Message must start with an emoji",
                response_type: "ephemeral"
            });
            return;
        }

        let message = command["text"].replace(emojiId, "").trim()

        if (!message) {
            await respond({
                text: "Must include a message!",
                response_type: "ephemeral"
            })
            return;
        }
        emojiId = emojiId.replaceAll(":", "")
        const emojiUrl = lookupEmoji(emojiId);
        if (!emojiUrl) {
            await respond({
                text: `I couldn't find the emoji :${emojiId}:`,
                response_type: "ephemeral"
            });
            return;
        }

        app.logger.info(message)
        await sendMessage(emojiId, message, user);
        await respond({
            text: `<@${command.user_id}> added :${emojiId}: ${message} to the tree`,
            response_type: "in_channel"
        });
    });
    await app.start(process.env.PORT || 3300)

    app.logger.info("running!")
})()

export function lookupEmoji(id: string) {
    return emoji.emoji?.[id]
}