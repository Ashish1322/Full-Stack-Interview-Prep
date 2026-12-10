/* */


function debounce(func,delay)
{
    let timer;
    return function (...args)
    {
        if(timer)
        {
            clearTimeout(timer);
        }
        timer = setTimeout(() => {
            func.apply(this,args);
        },delay)

    }
}

function search(value) {
    console.log("Searching:", value);
}

const debounceSearch = debounce(search, 1000)

debounceSearch("A")
debounceSearch("As")
debounceSearch("Ash")
debounceSearch("Asi")





