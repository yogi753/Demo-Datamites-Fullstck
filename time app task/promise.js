function displayData(data, callbackFunc) {
    return new Promise((resolve) => {
        setTimeout(function() { //f1
            console.log(data)
            if(callbackFunc) {
                callbackFunc()
            }
            resolve()
        }, 2000)
    })
}

displayData('hello').then(()=>{
    displayData('hi') 
})