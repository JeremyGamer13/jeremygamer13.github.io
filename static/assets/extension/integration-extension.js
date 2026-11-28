(function (Scratch) {
    'use strict';

    const getTargetOrigin = () => {
        const isLocal = location.hostname === "localhost";
        return isLocal ? "http://localhost:5173" : "https://jeremygamer13.github.io";
    }
    const postMessage = (obj) => {
        const parent = window.opener || window.parent;
        if (!parent || parent === window) throw new Error("No parents");

        parent.postMessage(obj, getTargetOrigin());
    };

    class Extension {
        getInfo() {
            return {
                id: 'jeremygamer13websiteintegration',
                name: 'JeremyGamer13',
                color1: '#ffaa00',
                blocks: [
                    {
                        opcode: 'awardAchievement',
                        blockType: Scratch.BlockType.COMMAND,
                        text: 'award game achievement [ACHIEVEMENT]',
                        arguments: {
                            ACHIEVEMENT: {
                                type: Scratch.ArgumentType.STRING,
                                defaultValue: "good_cook"
                            }
                        }
                    },
                    {
                        opcode: 'postMessage',
                        blockType: Scratch.BlockType.COMMAND,
                        text: 'post message [MESSAGE] with detail [DETAIL]',
                        arguments: {
                            MESSAGE: {
                                type: Scratch.ArgumentType.STRING,
                                defaultValue: "jg-killed-someone"
                            },
                            DETAIL: {
                                type: Scratch.ArgumentType.STRING,
                                defaultValue: "JeremyGamer13"
                            }
                        }
                    },
                ]
            };
        }

        awardAchievement(args) {
            const achievement = Scratch.Cast.toString(args.ACHIEVEMENT);
            console.log("JeremyGamer13: awarding achievement", achievement);
            postMessage({
                type: "jg-award-achievement",
                detail: achievement,
            });
        }
        postMessage(args) {
            const message = Scratch.Cast.toString(args.MESSAGE);
            const detail = Scratch.Cast.toString(args.DETAIL);
            console.log("JeremyGamer13: posting message", message, ":", detail);
            postMessage({
                type: message,
                detail: detail,
            });
        }
    }

    Scratch.extensions.register(new Extension());
})(Scratch);
