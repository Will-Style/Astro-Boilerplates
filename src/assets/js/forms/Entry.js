import barba from "@barba/core";
import { createApp,ref } from "https://unpkg.com/vue@3/dist/vue.esm-browser.prod.js";

export default class {
    constructor() {
        barba.hooks.beforeOnce((data) => {
            this.run(document);
        });
        barba.hooks.enter((data) => {
            this.run(data.next.container);
        });
    }
    run(d) {
        try{
            const form = d.querySelector('#entry-form');
            if(form){
                const app = createApp({
                    setup(){
                        const verified = ref(false);
                        const prosessing = ref(false);
                        
                        // バリデーションする項目を指定する
                        const errors = ref({
                            "jobtype" : null,
                            "firstname" : null,
                            "kana" : null,
                            "email" : null,
                            "place" : null,
                            "message" : null,
                        });
                        const notEmpty = (event) => {
                            const el = ( event.target ) ?  event.target : event;
                            const name = el.getAttribute('name');
                            if(el.value === ""){
                                errors.value[name] = true;
                            }else{
                                errors.value[name] = false;
                            }
                            isValidates();
                        };
                        const notEmail = (event) => {
                            const el = ( event.target ) ?  event.target : event;
                            const name = el.getAttribute('name');

                            if(el.value === ""){
                                errors.value[name] = 'empty';
                            }else{
                                if (/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/.test(el.value)){
                                    errors.value[name] = false;
                                }else{
                                    errors.value[name] = 'not_email';
                                }
                            }
                            isValidates();
                        };

                        const notChecked = (event) => {
                            const el = ( event.target ) ?  event.target : event;
                            const name = el.getAttribute('name');
                            const item = d.querySelector('[name="'+ name +'"]:checked');
                            if(item){
                                errors.value[name] = false;
                            }else{
                                errors.value[name] = true;
                            }
                            isValidates();
                        };

                        const isValidates = () => {
                            const isError = Object.values(errors.value).some(error => {
                                if(error!==false){
                                    return true;
                                }
                            });
                            verified.value = !isError;
                        };

                        const submit = (e) => {
                            e.preventDefault();

                            if(!verified.value){
                                return false;
                            }
                            grecaptcha.ready(function() {
                                grecaptcha.execute(import.meta.env.PUBLIC_RECAPTCHA_SITEKEY, {action: 'submit'}).then(function(token) {

                                    document.querySelector("[name='recaptcha_value']").value = token;
                                    prosessing.value = true;
                                    const form_el = d.querySelector('[data-form]');
                                    form_el.submit();
                                });
                            });
                        };

                        return {
                            prosessing,
                            errors,
                            notEmpty,
                            notEmail,
                            notChecked,
                            verified,
                            submit
                        };
                    }
                });

                app.mount("#entry-form");
            }
        } catch (e){
            console.log(e);
        }
    }
}
