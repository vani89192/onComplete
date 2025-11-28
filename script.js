function timer(duration, onComplete) {
    setTimeout(function() {
        onComplete(`Timer of ${duration}ms has finished`);
    }, duration);
}

timer(2000, function(message) {
    console.log(message);
});
