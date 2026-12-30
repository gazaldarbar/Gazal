/* ==========================================================
   INTERACTIVE GUITAR
   REAL SAMPLED STRING SOUNDS
   ========================================================== */

(function(){

  const guitar = document.getElementById("academyGuitar");

  if(!guitar) return;


  /* ========================================================
     REAL GUITAR SAMPLES
     ======================================================== */

  const guitarSounds = {

    "low-e": "Sounds/guitar-low-e.mp3",
    "a":     "Sounds/guitar-a.mp3",
    "d":     "Sounds/guitar-d.mp3",
    "g":     "Sounds/guitar-g.mp3",
    "b":     "Sounds/guitar-b.mp3",
    "high-e":"Sounds/guitar-high-e.mp3"

  };


  /* ========================================================
     PLAY A STRING
     ======================================================== */

  function playString(soundName){

    const file = guitarSounds[soundName];

    if(!file){
      console.warn("Guitar sound not found:", soundName);
      return;
    }

    /*
      Create a new audio object for every strike.
      This allows fast repeated notes to overlap naturally.
    */

    const audio = window.gdSound(file);

    audio.preload = "auto";
    audio.volume = 0.9;

    const promise = audio.play();

    if(promise){
      promise.catch(function(error){
        console.warn(
          "Guitar audio could not play:",
          error
        );
      });
    }

  }


  /* ========================================================
     STRING INTERACTION
     ======================================================== */

  const strings = guitar.querySelectorAll(".guitar-string");

  strings.forEach(function(string){

    string.addEventListener("pointerdown", function(event){

      event.preventDefault();
      event.stopPropagation();

      const soundName = string.dataset.sound;

      playString(soundName);

      string.classList.remove("is-playing");

      /*
        Force browser to restart the animation
        when the same string is tapped repeatedly.
      */

      void string.offsetWidth;

      string.classList.add("is-playing");

      setTimeout(function(){

        string.classList.remove("is-playing");

      }, 180);

    });

  });


})();
