const textBlock = document.querySelector('#textBlock')
const btn = document.querySelector('#btn')
const image = document.querySelector('#image')

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
const recognition = new SpeechRecognition()

recognition.continuous = true
recognition.interimResults = false
recognition.lang = 'ru-RU'
recognition.processLocally = true

let isListening = false
let stopPending = false

function download() {
    SpeechRecognition.install({
        langs: ['ru-RU'],
        processLocally: true,
    })
}

function write(text) {
    textBlock.children[0].textContent = text
    // const div = document.createElement('div')
    // textBlock.prepend(div)
}

function btnClick() {
    if (!isListening) {
        recognition.start()

    } else {
        stopPending = true
        recognition.stop()
    }
}

recognition.onstart = function(event) {
    isListening = true
    btn.textContent = 'Остановить'
    btn.style.background = '#ff4444'
    console.log('✅ Listener started')
}

recognition.onresult = function(event) {
    let result = event.results[event.results.length - 1][0].transcript.toLowerCase().trim()
    write(result)
    voiceActions(result)
}

recognition.onend = function(_) {
    isListening = false

    if (!stopPending) {
        console.log('🔁 Listener reload')
        btnClick()
    } else {
        btn.textContent = 'Начать'
        btn.style.background = ''
        console.log('❌ Listener stopped')
    }
}

recognition.onerror = function(event) {
    if (event.error !== 'no-speech') {
        stopPending = true
        console.error('Listener error:', event.error)
        write(event.error)
    }
}