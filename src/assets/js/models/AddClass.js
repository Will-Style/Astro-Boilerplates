import barba from "@barba/core";

export default class {
    constructor() {
        if (import.meta.env.PUBLIC_USE_BARBA) {
            barba.hooks.afterOnce((data) => {
                this.init();
            });
            barba.hooks.after((data) => {
                this.init();
            });
        } else {
            this.init();
        }
    }
    init() {}
}
