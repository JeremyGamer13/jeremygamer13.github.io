/** @returns {{ metadata:PageMetaTypes.Metadata }} */
export async function load({ parent }) {
    const data = await parent();
    return {
        metadata: {
            ...(data.metadata || {}),
            title: "the nerd",
            description: "who let him in here nahh nah naaah nahh naahh nahhhh nahh nah naaah nahh naahh nahhhh nahh nah naaah nahh naahh nahhhh",
            hrefImageCard: "/assets/images/secret/nerd.png",
        }
    };
}
