declare namespace PageMetaTypes {
    /**
     * Represents page metadata.
     */
    interface Metadata {
        /** title for the page */
        title: string | null;
        /** The description of this page. */
        description: string | null;
        /** theme-color tag, mobile browsers use this as the navbar color, discord uses it as embed color. */
        colorTheme: string | null;
        /** pathname */
        hrefImageFavicon: string | null;
        /** pathname; SEO tag, displays as a card image on twitter & discord */
        hrefImageCard: string | null;
        /** pathname; discord component for embeds */
        hrefDiscordComponent: string | null;
    }
}
