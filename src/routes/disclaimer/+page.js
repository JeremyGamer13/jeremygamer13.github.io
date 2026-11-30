/** @returns {{ metadata:PageMetaTypes.Metadata }} */
export async function load({ parent }) {
    const data = await parent();
    return {
        metadata: {
            ...(data.metadata || {}),
            title: "JeremyGamer13 - Disclaimer",
            description: "Legal jargon for those who care",
        }
    };
}
