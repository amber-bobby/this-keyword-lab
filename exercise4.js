const box = document.querySelector('.box');
box.addEventListener('click', (event) => {
    //Arrow functions do not get their own 'this', they inherit from their lexical scope (window object)
    //Throws error because the window object has no 'classList' property
    // BUG: this.classList.add('active') throws an error
    event.currentTarget.classList.add('active');
    //event.currentTarget returns a refernce to the element the eventlistener is attached to.
    //A reliable way to access the element no matter how you make the function.
});