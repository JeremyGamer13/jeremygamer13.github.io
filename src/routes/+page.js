/** @returns {{ metadata:PageMetaTypes.Metadata }} */
export async function load({ parent }) {
    const data = await parent();
    return {
        metadata: {
            ...(data.metadata || {}),
            description: "My name is Jeremy. I'm a software, game, and web developer. This is my epic site with almost everything major i have done!",
            hrefImageCard: "/cc-assets/images/background-embed.png",
            hrefDiscordComponent: "/assets/discord-component/root.json"
        }
    };
}
