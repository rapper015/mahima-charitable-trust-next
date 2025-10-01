const CLIENT_ID = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID;

export const loadPaypal = () => {
    return new Promise((resolve, reject) => {
        if (window.paypal) {
            resolve(true);
            return;
        }

        const script = document.createElement("script");
        script.src = `https://www.paypal.com/sdk/js?client-id=${CLIENT_ID}&currency=USD`;
        script.onload = () => resolve(true);
        script.onerror = () => reject(false);
        document.body.appendChild(script);
    });
};
