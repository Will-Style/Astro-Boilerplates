import barba from "@barba/core";
import UAParser from "ua-parser-js";
import { 
  OverlayScrollbars, 
  ScrollbarsHidingPlugin, 
  SizeObserverPlugin, 
  ClickScrollPlugin 
} from 'overlayscrollbars';

OverlayScrollbars.plugin([ScrollbarsHidingPlugin,SizeObserverPlugin, ClickScrollPlugin]);

import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

export default class {
   
    constructor() {
        // Barbaが有効な場合
        const ua = UAParser();
        const os = ua.os;
        this.isIOS = false;

        if (os.name == "iOS") {
            this.isIOS = true;
        }
        
        this.run(document);
        this.sidebar(document);
        this.codes(document);

    }
    run(d) {
        try{
            
            window.bodyScrollbars = OverlayScrollbars(document.querySelector('body'), 
            {
                showNativeOverlaidScrollbars: this.isIOS,
                scrollbars:{
                    autoHide: 'scroll',
                    clickScroll: true
                },
                cancel: {
                    nativeScrollbarsOverlaid: true,
                    body: null,
                }
            },{
                
                updated(osInstance, onUpdatedArgs) {
                    if(onUpdatedArgs.updateHints.sizeChanged 
                        && !onUpdatedArgs.updateHints.contentMutation
                        && !onUpdatedArgs.updateHints.directionChanged
                        && !onUpdatedArgs.updateHints.heightIntrinsicChanged
                        && !onUpdatedArgs.updateHints.hostMutation
                        && !onUpdatedArgs.updateHints.overflowAmountChanged
                        && !onUpdatedArgs.updateHints.overflowEdgeChanged
                        && !onUpdatedArgs.updateHints.overflowStyleChanged
                    ) {
                        
                        ScrollTrigger.refresh();
                    }
                }
            });


        } catch (e){
            console.log(e);
        }
    }
    sidebar(){

        window.sidebarScrollbars = OverlayScrollbars(document.querySelector('.t-sidebar-fixed'), 
        {
            showNativeOverlaidScrollbars: this.isIOS,
            scrollbars:{
                visibility: "hidden",
            },
            cancel: {
                nativeScrollbarsOverlaid: true,
                body: null,
            }
        });
    }
    codes(){

        const codes = document.querySelectorAll('pre.code ');

        codes.forEach(code => {
            OverlayScrollbars(code, 
            {
                showNativeOverlaidScrollbars: this.isIOS,
                overflow: {
                    y: 'scroll',
                },
                
                scrollbars:{
                    visibility: "hidden",
                },
                cancel: {
                    nativeScrollbarsOverlaid: true,
                    body: null,
                }
            });

        });
    }
}
