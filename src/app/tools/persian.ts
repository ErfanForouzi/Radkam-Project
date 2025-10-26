export const  enToFa = (str:string) => {
    str = String(str);
    const fa:string[] = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
    const en:string[] = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
    for (let i = 0; i < 10; i++) {
        str = str.replaceAll(en[i], fa[i]);
    }
    return str;
};

export const faToEn = (str:string) => {
    str = String(str);
    const fa:string[] = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
    const  en:string[] = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
    for (let i = 0; i < 10; i++) {
        str = str.replaceAll(fa[i], en[i]);
    }
    return str;
};
