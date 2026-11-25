// DISCLOSURE: AI gneerated utils
export const timeMountainTime = () => {
    const now = new Date();
    const options = {
        timeZone: 'America/Denver',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
    };
    
    return new Intl.DateTimeFormat('en-US', options).format(now);
};

export const timeLocal = () => {
    const now = new Date();
    const options = {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
    };
    
    return new Intl.DateTimeFormat('en-US', options).format(now);
};
