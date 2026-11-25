// DISCLOSURE: ayei generate
let forceReload = false;

export function requireFullReload() {
    forceReload = true;
}

export function consumeFullReload() {
    const shouldReload = forceReload;
    forceReload = false;
    return shouldReload;
}
