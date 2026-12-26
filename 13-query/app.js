
const browser ={
    search: 'Вася',
    take: 10,
};
    const getInSearch = function(obj){ 
        newArray = Object.entries(obj);
        const pairs = newArray.map(String);
        return pairs.join('&').split(',').join('=');
    };
    console.log(getInSearch(browser));

// search=Вася&take=10