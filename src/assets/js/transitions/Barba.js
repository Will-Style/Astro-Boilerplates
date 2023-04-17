import barba from '@barba/core';
import barbaPrefetch from '@barba/prefetch';
import Prevent from "./Prevent";
// import PageTransition from "./PageTransition"
// const pageTransition = new PageTransition

export default class{
	
	constructor(){

        // window.initialScroll = () => {
        //     if( location.hash == "" ){
        //         window.scrollTo(0,0);
        //     }else{
        //         let digit = location.hash.replace(/^#/,"");
        //         let anchor = document.getElementById( digit );
        //         if ( !anchor ) return;
                
        //         if(anchor){
        //             const rect = anchor.getBoundingClientRect();
        //             const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        //             let top = rect.top + scrollTop;
        //             const header = document.querySelector('[data-header]');
        //             if(header){
        //                 if(header){
        //                     top = top - header.clientHeight;
        //                 }
        //             }
        //             window.scrollTo(0,top);
        //         }
                
        //     }
        // }
        barba.use(barbaPrefetch);
        barba.init({
            preventRunning: true,
            prevent: Prevent,
            timeout: 10000,
            cacheIgnore: true,
            
        //     transitions: [{

        //         // apply only when leaving `[data-barba-namespace="home"]`
        //         // from: 'home',

        //         // apply only when transitioning to `[data-barba-namespace="products | contact"]`
        //         // to: {
        //         //     namespace: [
        //         //         'products',
        //         //         'contact'
        //         //     ]
        //         // },
            
        //         // apply only if clicked link contains `.cta`
        //         // custom: ({ current, next, trigger })
        //         // => trigger.classList && trigger.classList.contains('cta'),

        //         // do leave and enter concurrently
        //         sync: true,
                
        //         async beforeOnce(data) {

        //             if(data.next.namespace != "loading-disabled"){
        //                 await pageTransition.beforeOnce(data)    
        //             }
        //         },
        //         async once(data) {
        //             if(data.next.namespace != "loading-disabled"){
        //                 await pageTransition.once(data)
        //             }
        //         },
        //         async afterOnce(data) {
        //             if(data.next.namespace != "loading-disabled"){
        //                 await pageTransition.afterOnce(data)
        //             }
        //         },
        //         async beforeLeave(data) {
        //             const appendedItems = document.querySelectorAll('script[data-barba-duplication]');
        //             if(appendedItems.length > 0){
        //                 appendedItems.forEach( s => { s.remove() })
        //             }
        //             if(data.next.namespace != "loading-disabled"){
        //                 await pageTransition.beforeLeave(data)
        //             }
        //         },
        //         async leave(data) {
        //             if(data.next.namespace != "loading-disabled"){
        //                 await pageTransition.leave(data)
        //             }
        //         },
        //         async afterLeave(data) {
        //             if(data.next.namespace != "loading-disabled"){
        //                 await pageTransition.afterLeave(data)
        //             }
        //         },
        //         async beforeEnter(data) {
                    
                    
        //             if(data.next.namespace != "loading-disabled"){
        //                 await pageTransition.beforeEnter(data)
        //             }
        //         },
        //         async enter(data) {
                    
        //             if(data.next.namespace != "loading-disabled"){
        //                 await pageTransition.enter(data)
        //             }
        //         },
        //         async afterEnter(data) {
                    
        //             if(data.next.namespace != "loading-disabled"){
        //                 await pageTransition.afterEnter(data)
        //             }else{
        //                 window.initialScroll()
        //             }
        //         },
        //         async after(data) {
        //             const scripts = document.querySelectorAll('script:not([data-barba-duplication]):not([data-baraba-unduplication])');

        //             if(scripts.length > 0){
        //                 scripts.forEach((script) => {
        //                     if(!script.getAttribute("src")){
        //                         const s = document.createElement('script')
        //                         const code = script.innerHTML
        //                         s.setAttribute('data-barba-duplication',"")
        //                         s.innerHTML = code;
        //                         document.body.appendChild(s);
        //                     }
        //                 });
        //             }
        //             if(data.next.namespace != "loading-disabled"){
        //                 await pageTransition.after(data)
        //             }
        //         }
        //     }]
        }); 


        window.barba = barba;
	}

    
}