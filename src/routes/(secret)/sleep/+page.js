/** @returns {{ metadata:PageMetaTypes.Metadata }} */
export async function load({ parent }) {
    const data = await parent();
    return {
        metadata: {
            ...(data.metadata || {}),
            title: "sleepy sleepy",
            description: "you're being weird here",
            colorTheme: "#0094FF",
            hrefImageCard: "/assets/images/secret/guardians/skrimby.png",
        }
    };
}
