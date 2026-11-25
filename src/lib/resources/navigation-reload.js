// DISCLOSURE: ayei generate
let forceReload = false;

export function requireFullReload() {
    console.log("requireFullReload")
    forceReload = true;
}

export function consumeFullReload() {
    const shouldReload = forceReload;
    forceReload = false;
    return shouldReload;
}
