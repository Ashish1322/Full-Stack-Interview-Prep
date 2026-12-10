
function throttle(func, delay) {
    let lastCall = 0;

    return function (...args) {
        const now = Date.now();

        if (now - lastCall >= delay) {
            lastCall = now;
            func.apply(this, args);
        }
    };
}


function throttle(func,delay)
{
    let lastCall = 0;

    return function(...args)
    {
        const now = Date.now()
        if(now-lastCall > delay)
        {
            lastCall = Date.now();
            func.apply(this,args)
        }
    }
}

function handleScroll() {
    console.log("Scroll event triggered");
}



const throttledScroll = throttle(handleScroll, 1000);

// Call multiple times
throttledScroll();
throttledScroll();
throttledScroll();