
import * as Model from "@scripts/models/";
// import * as Transition from "transitions/"
import * as Util from "@scripts/utilities/";


const useModels = Object.keys(Model).filter( k => {
    return k;
});

const useUtils = Object.keys(Util).filter( k => {
    return k;
});

const main = () => {
    useModels.forEach( model => {
        new Model[model];
    });
    
    useUtils.forEach( util => {
        new Util[util];
    });       
};


if (document.readyState === 'loading'){
    document.addEventListener("DOMContentLoaded", main, false);
} else {
    main();
}

// window.addEventListener('load', onLoad , false);
