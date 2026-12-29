export const isMobile = (): boolean => {
    if (typeof navigator === 'undefined') {
        return false;
    }

    const nav = navigator as Navigator & {
        userAgentData?: {
            mobile: boolean;
        };
    };

    const isIPad =
        /Macintosh/i.test(nav.userAgent) &&
        nav.maxTouchPoints > 1;

    return (
        nav.userAgentData?.mobile === true ||
        /Android|iPhone|iPad|iPod|Windows Phone/i.test(nav.userAgent) ||
        isIPad
    );
};

export const scrollToContacts = () => {
    document.getElementById('contacts')?.scrollIntoView({ behavior: 'smooth' })
}