function parseQuery(query) {
    query = query.toLowerCase();

    let filters = {
        category: null,
        max_price: null,
        min_price: null,
        features: [],
        color: null
    };

    // CATEGORY
    if (query.includes("laptop")) filters.category = "Laptop";
    if (query.includes("mobile")) filters.category = "Mobile";
    if (query.includes("shoes")) filters.category = "Shoes";

    // PRICE
    const priceMatch = query.match(/under (\d+)/);
    if (priceMatch) {
        filters.max_price = parseInt(priceMatch[1]);
    }

    // Hindi: ke andar / se kam
    const hindiPriceMatch = query.match(/(\d+)\s*(ke andar|se kam)/);

    if (hindiPriceMatch) {
        filters.max_price = parseInt(hindiPriceMatch[1]);
    }

    // ✅ MIN PRICE (se jyada / above)
    const aboveMatch = query.match(/(\d+)\s*(se\s*jyada|se\s*jyda|above)/);
    if (aboveMatch) {
        filters.min_price = parseInt(aboveMatch[1]);
    }



    // FEATURES
    if (query.includes("battery")) filters.features.push("battery");
    if (query.includes("gaming")) filters.features.push("gaming");
    if (query.includes("camera")) filters.features.push("camera");
    if (query.includes("running")) filters.features.push("running");

    // 🎨 COLOR (NEW 🔥)
    const colors = ["red", "black", "white", "blue"];

    colors.forEach(color => {
        if (query.includes(color)) {
            filters.color = color;
        }
    });



    return filters;
}

module.exports = { parseQuery };