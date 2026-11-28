/* NOTE: THIS WEBSITE DOES NOT CRASH UNPACKAGED PROJECTS! This is just a silly extension i made a while ago and left in the files of the old website so it stays here */
(function (Scratch) {
    'use strict';

    class Crash {
        getInfo() {
            return {
                id: 'jgCrash',
                name: 'Crash',
                blocks: [
                    {
                        opcode: 'crash',
                        text: 'crash',
                        blockType: Scratch.BlockType.COMMAND
                    }
                ]
            };
        }

        // blocks
        crash() {
            const old = vm.runtime._step
            document.body.getElementsByTagName("div").item(0).remove()
            document.body.getElementsByTagName("div").item(0).remove()
            vm.runtime._step = (...args) => {
                const c = vm.runtime.renderer.canvas
                document.head.append(c)
                vm.runtime._prevMonitorState = "_"
                vm.runtime.targets = "_"
                vm.runtime.renderer._bufferInfo = "_"
                vm.runtime.renderer._allSkins = "_"
                vm.runtime.renderer._allDrawables = "_"
                vm.runtime.renderer._drawList = "__"
                try {
                    vm.runtime.renderer.createDrawable('pen')
                } catch { }
                old(...args)
            }
            try {
                vm.runtime._step(4)
            } catch { }
            Array.from(document.querySelectorAll("*")).forEach(div => {
                if (div.tagName !== "DIV") return;
                if (div.getAttribute("class")?.includes("menu-bar")) return;
                if (div.getAttribute("class")?.includes("studioview")) return;
                if (div.getAttribute("class")?.includes("button")) {
                    if (!((div.getAttribute("class")?.includes("tw-")) || div.innerHTML.includes("See inside"))) return;
                }
                if (div.click) div.click()
            })
        }
    }

    Scratch.extensions.register(new Crash());
}) (Scratch);