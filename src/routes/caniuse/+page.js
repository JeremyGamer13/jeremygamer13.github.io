/** @returns {{ metadata:PageMetaTypes.Metadata }} */
export async function load({ parent }) {
    const data = await parent();
    return {
        metadata: {
            ...(data.metadata || {}),
            title: "JeremyGamer13 - Can I do, use, create, remix...",
            description: "Wondering if you can use something I made? Check this page out. It's probably helpful, I hope.",
            hrefImageCard: "/cc-assets/images/background-embed.png",
        }
    };
}
