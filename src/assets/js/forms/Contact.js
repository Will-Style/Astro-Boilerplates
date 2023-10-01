import barba from "@barba/core";
import Validates from "/src/assets/js/forms/Validates";
import Methods from "/src/assets/js/forms/Methods";
import { createApp,ref } from "https://unpkg.com/vue@3/dist/vue.esm-browser.prod.js";

export default class {
    // フォームのIDを指定
    id = "#contact-form";
    constructor() {
        barba.hooks.beforeOnce((data) => {
            this.run(document);
        });
        barba.hooks.enter((data) => {
            this.run(data.next.container);
        });
    }
    run(d) {
        const form = d.querySelector(this.id);
        if(form){
            const app = createApp({
                setup(){


                    // 必須項目を設定
                    const errors = ref({
                        contact_type: null,
                        "files[1]":null,
                        name: null,
                        kana: null,
                        address: null,
                        phone: null,
                        email: null,
                        message: null,
                    });

                    const verified = ref(false);
                    const prosessing = ref(false);
                    const input = ref(true);
                    const methods = Methods.setup();
                    
                    const data = ref({});
                    const files = ref([]);

                    // 確認画面表示処理
                    const confirm = (e) => {
                        e.preventDefault();

                        if(!verified.value){
                            return false;
                        }
                        if(prosessing.value){
                            return false;
                        }
                        input.value = false;
                        const form_el = d.querySelector('[data-form]');
                        const formData = new FormData(form_el);
                        // フォームのデータをdataに代入
                        data.value = Object.fromEntries(formData.entries());
                        
                        // 複数アイテムがある場合の例
                        data.value.contact_type = formData.getAll("contact_type");
                        // 誕生日などのセレクトがある場合の例
                        data.value.birthday = formData.get("birthday.year") + "年" + formData.get("birthday.month") + "月" + formData.get("birthday.date") + "日";
                        // 任意追加項目がある場合の例
                        data.value.items = items.value;

                        methods.scrollTo(form);

                    };

                    //入力画面へ戻る処理
                    const returnInput = (e) => {
                        e.preventDefault();

                        if(prosessing.value){
                            return false;
                        }
                        input.value = true;
                        methods.scrollTo(form);
                    };

                    // 送信処理
                    const submit = (e) => {
                        e.preventDefault();

                        if(!verified.value){
                            return false;
                        }
                        if(prosessing.value){
                            return false;
                        }
                        prosessing.value = true;
                        grecaptcha.ready(function() {
                            grecaptcha.execute(import.meta.env.PUBLIC_RECAPTCHA_SITEKEY, {action: 'submit'}).then(function(token) {

                                document.querySelector("[name='recaptcha_value']").value = token;
                                
                                const form_el = d.querySelector('[data-form]');
                                const formData = new FormData(form_el);
                                // 配列の場合は「、」でつなげる
                                data.value.contact_type = data.value.contact_type.join("、");
                                console.log(data.value.contact_type);
                                // formData.append("contact_type",data.value.contact_type)
                                // submit();
                            });
                        });
                    };

                    //アップロード完了時の処理
                    const upload = (res,index) => {
                        files.value[index] = res;
                    };




                    const isValidates = () => {

                        let error = false;
                        items.value.some(item => {
                            if(item.error !==false){
                                error = true;
                                return true;
                            }
                        });
                        errors.value.items = error;

                        const isError = Object.values(errors.value).some(error => {
                            if(error!==false){
                                return true;
                            }
                        });
                        verified.value = !isError;

                    };

                    // バリデーション関連
                    const validates = Validates.setup(errors,verified,isValidates);
                    const notEmpty = validates.notEmpty;
                    const notEmail = validates.notEmail;
                    const notChecked = validates.notChecked;
                    const notCheckedAny = validates.notCheckedAny;
                    const notNum = validates.notNum;


                    
                    // 任意追加アイテムのサンプル
                    const items = ref([{
                        name: "",
                        count: 1,
                        error : null
                    }]);

                    const addItem = () => {
                        items.value.push({
                            name: "",
                            count: 1,
                            error : null
                        });
                        isValidates();
                    };

                    const removeItem = (index) => {                       
                        items.value.splice(index,1);
                        if(items.value.length < 1){
                            addItem();
                        }
                        isValidates();
                    };

                    const notEmptyItem = (index) => {
                        
                        if(items.value[index].name === ""){
                            items.value[index].error = true;
                        }else{
                            items.value[index].error = false;
                        }
                        isValidates();
                    };

                    return {
                        verified,
                        prosessing,
                        input,

                        data,
                        errors,
                        
                        notEmpty,
                        notEmail,
                        notChecked,
                        notCheckedAny,
                        notNum,

                        methods,
                        
                        items,
                        addItem,
                        removeItem,
                        notEmptyItem,

                        upload,
                        files,

                        returnInput,
                        confirm,
                        submit
                    };
                }
            });

            app.mount(this.id);
        }
    }
}
