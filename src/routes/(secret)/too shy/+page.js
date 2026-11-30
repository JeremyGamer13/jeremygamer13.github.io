/** @returns {{ metadata:PageMetaTypes.Metadata }} */
export async function load({ parent }) {
    const data = await parent();
    return {
        metadata: {
            ...(data.metadata || {}),
            title: "wow!",
            description: "shes so shy!",
            colorTheme: "#FF00DC",
            hrefImageCard: "/assets/images/secret/guardians/plinky/plinky.png",
        }
    };
}
