const startBtn = document.getElementById("startBtn");
const askBtn = document.getElementById("askBtn");
const stopBtn = document.getElementById("stopBtn");

const transcriptBox =
    document.getElementById("transcript");

const responseBox =
    document.getElementById("responseBox");

const latencyBox =
    document.getElementById("latencyBox");

const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

const recognition =
    new SpeechRecognition();

recognition.continuous = true;
recognition.interimResults = true;


startBtn.addEventListener("click", () => {

    document.getElementById("status").innerText =
        "🎤 Listening...";

        document.querySelector(".voice-orb").style.background =
        "radial-gradient(circle,#ef4444,#dc2626)";

    recognition.start();

});


recognition.onresult = (event) => {

    let transcript = "";

    for(let i=0;i<event.results.length;i++){

        transcript +=
        event.results[i][0].transcript;

    }

    transcriptBox.value = transcript;
};


askBtn.addEventListener("click", async()=>{

    const prompt = transcriptBox.value;

    document.getElementById("status").innerText =
        "🤖 Thinking...";

        document.querySelector(".voice-orb").style.background =
        "radial-gradient(circle,#3b82f6,#2563eb)";

    const response = await fetch("/chat",{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({
            prompt:prompt
        })

    });

    const data = await response.json();

    responseBox.innerText = data.response;

    document.getElementById("status").innerText =
        "🔊 Speaking...";

        document.querySelector(".voice-orb").style.background =
        "radial-gradient(circle,#22c55e,#16a34a)";

    latencyBox.innerText =
        "Latency: " +
        data.latency +
        " sec";

    speakResponse(data.response);

});

stopBtn.addEventListener("click", () => {

    speechSynthesis.cancel();

});

function speakResponse(text){

    const utterance =
        new SpeechSynthesisUtterance(text);

    utterance.rate = 1;

    utterance.pitch = 1;

    utterance.volume = 1;

    utterance.onend = () => {

        document.getElementById("status").innerText =
            "✅ Ready";

        document.querySelector(".voice-orb").style.background =
        "radial-gradient(circle,#facc15,#f97316)";

    };
    
    speechSynthesis.speak(utterance);
}