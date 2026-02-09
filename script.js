    console.log('hello world');
    console.log("Script loaded!");
    
    document.body.setAttribute('tabindex', '-1');
    document.body.style.outline = 'none';
    
    window.addEventListener('load', function() {
        document.body.focus();
    });
    
    function playSound(keyCode) {
        console.log("Playing sound for key:", keyCode);
        
        const audio = document.querySelector(`audio[data-key="${keyCode}"]`);
        console.log("Audio found:", audio);
        
        if (!audio) return;
        
        audio.currentTime = 0;
        audio.play();
        
        const key = document.querySelector(`.key[data-key="${keyCode}"]`);
        if (key) {
            key.classList.add('playing');
            setTimeout(() => key.classList.remove('playing'), 100);
        }
    }
    
    window.addEventListener('keydown', function(e){
        playSound(e.keyCode);
    });
    
    document.body.addEventListener('keyup', function(e) {
        const key = document.querySelector(`.key[data-key="${e.keyCode}"]`);
        if (key) {
            key.classList.remove('playing');
        }
    });
    
    const keys = document.querySelectorAll('.key');
    keys.forEach(key => {
        key.addEventListener('click', function(e) {
            const keyCode = this.getAttribute('data-key');
            playSound(keyCode);
        });
    }); 