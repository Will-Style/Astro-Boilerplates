
import barba from '@barba/core';
import Prevent from "./Prevent";
import Transitions from "./Transition";
import Disabled from "./Disabled";

export default class{
	
	constructor(){

        window.isEnabledLoading = (data) => {
            if(
                data.next.namespace != "disabled" 
                && data.trigger!="forward" 
                && data.trigger!="back"
            ){
                return true;
            }
            return false;
        };
        window.getScrollTop = (d) => {
            if( location.hash ){
                const anchor = d.querySelector( location.hash );
                if(anchor){
                    const rect = anchor.getBoundingClientRect();
                    let top = rect.top ;
                    const header = document.querySelector('[data-header]');
                    if(header){
                        top = top - header.clientHeight;
                    }
                    return (top * -1) + 'px';
                }
            }
        };
        window.initialScroll = (d) => {
            if( location.hash ){
                const anchor = d.querySelector( location.hash );
                if(anchor){
                    const rect = anchor.getBoundingClientRect();
                    const scrollTop = window.pageYOffset;
                    let top = rect.top + scrollTop;
                    const header = document.querySelector('[data-header]');
                    if(header){
                        top = top - header.clientHeight;
                    }
                    window.scrollTo(0,top);

                }
            }else{
                window.scrollTo(0,0);
            }
        };
        barba.init({
            prefetchIgnore: true,
            preventRunning: false,
            prevent: Prevent,
            timeout: 10000,
            cacheIgnore: true,
            
            transitions: (import.meta.env.PUBLIC_ENABLE_LOADING) ?  [Transitions] : [Disabled]
        }); 

        window.barba = barba;

        history.scrollRestoration = "manual";

        barba.hooks.once((data) => {
            window.initialScroll(document);
        });

        this.scrollPosY = [0];

        barba.hooks.enter((data) => {
            if(data.trigger !== "back") {
                this.scrollPosY.push(barba.history.current.scroll.y);
            }
        });
        barba.hooks.after((data) => {
           
            if(data.trigger === "back") {
                window.scrollTo(0, this.scrollPosY.pop());
            }
            
        });
	}

    // {

    //     sync: true,
        
    //     async beforeOnce(data) {
        
    //         // if(data.next.namespace != "loading-disabled"){
    //         //     await pageTransition.beforeOnce(data)    
    //         // }
    //     },
    //     async once(data) {
        
    //         // if(data.next.namespace != "loading-disabled"){
    //         //     await pageTransition.once(data)
    //         // }
    //     },
    //     async afterOnce(data) {
    //         // if(data.next.namespace != "loading-disabled"){
    //         //     await pageTransition.afterOnce(data)
    //         // }
    //     },
    //     async beforeLeave(data) {
    //         // const appendedItems = document.querySelectorAll('script[data-barba-duplication]');
    //         // if(appendedItems.length > 0){
    //         //     appendedItems.forEach( s => { s.remove() })
    //         // }
    //         // if(data.next.namespace != "loading-disabled"){
    //         //     await pageTransition.beforeLeave(data)
    //         // }
    //     },
    //     async leave(data) {
    //         // if(data.next.namespace != "loading-disabled"){
    //         //     await pageTransition.leave(data)
    //         // }
    //     },
    //     async afterLeave(data) {
    //         // if(data.next.namespace != "loading-disabled"){
    //         //     await pageTransition.afterLeave(data)
    //         // }
    //     },
    //     async beforeEnter(data) {
            
            
    //         // if(data.next.namespace != "loading-disabled"){
    //         //     await pageTransition.beforeEnter(data)
    //         // }
    //     },
    //     async enter(data) {
            
    //         // if(data.next.namespace != "loading-disabled"){
    //         //     await pageTransition.enter(data)
    //         // }
    //     },
    //     async afterEnter(data) {
            
    //         // if(data.next.namespace != "loading-disabled"){
    //         //     await pageTransition.afterEnter(data)
    //         // }else{
    //             window.initialScroll();
    //         // }
    //     }
    // }
}