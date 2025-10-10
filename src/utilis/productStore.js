const getStoredProduct = () => {
    const storedProduct = localStorage.getItem('product');
    if(storedProduct){
        const storedProductData = JSON.parse(storedProduct);
        return storedProductData;
    }else{
        return [];
    }
};


const addToStoredPro = (id) => {
    const storedProductData = getStoredProduct();

    if(storedProductData.includes(id)){
        alert('This id already exist')
    }else{
        storedProductData.push(id);
        const products = JSON.stringify(storedProductData);
        localStorage.setItem('product', products);
    };

};

export {getStoredProduct, addToStoredPro};