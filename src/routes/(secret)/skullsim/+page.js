/** @returns {{ metadata:PageMetaTypes.Metadata }} */
export async function load({ parent }) {
    const data = await parent();
    return {
        metadata: {
            ...(data.metadata || {}),
            title: "skull simulator",
            description: "waste time here",
            colorTheme: "#000000",
        }
    };
}
