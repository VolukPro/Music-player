let seek = document.querySelector('.seek')
const volume_seek = document.querySelector('.volume_seek')

seek.addEventListener('input', (e) => {
    headerAudio.currentTime = (seek.value / 100) * headerAudio.duration
    const val = (e.target.value / e.target.max) * 100
    currentTime.textContent = formatTime(headerAudio.currentTime)
    e.target.style.background = `linear-gradient(to right, #fff ${val}%, #5b586b ${val}%)`
})
volume_seek.addEventListener('input', (e) => {
    const val = (e.target.value / e.target.max) * 100
    e.target.style.background = `linear-gradient(to right, #fff ${val}%, #5b586b ${val}%)`
})

const headerAudio = document.getElementById('headerAudio')
const headerTitle = document.getElementById('headerTitle')
const headerArtist = document.getElementById('headerArtist')

const headerBackBtn = document.getElementById('headerBackBtn')
const headerPlayBtn = document.getElementById('headerPlayBtn')
const headerNextBtn = document.getElementById('headerNextBtn')

const currentTime = document.getElementById('currentTime')
const duration = document.getElementById('duration')

const musicItems = document.querySelectorAll('.music')
const playIcon = document.querySelector('#playIcon')

headerAudio.volume = volume_seek.value / 100
volume_seek.addEventListener('input', () => {
    headerAudio.volume = volume_seek.value / 100
})

headerPlayBtn.addEventListener('click', () => {
    if (headerAudio.paused) {
        headerAudio.play()
        playIcon.src = './media/play2Btn.png'

    } else {
        headerAudio.pause()
        playIcon.src = './media/playBtn.png'
    }
})

headerNextBtn.addEventListener('click', () => {
    let currentIndex = 0
    for (let i = 0; i < musicItems.length; i++) {
        const audio = musicItems[i].querySelector('audio')
        if (audio.src == headerAudio.src) {
            currentIndex = i
            break
        }
    }

    let nextIndex = currentIndex + 1
    if (nextIndex >= musicItems.length) {
        nextIndex = 0
    }

    const nextItem = musicItems[nextIndex]
    const nextAudio = nextItem.querySelector('audio')

    headerAudio.src = nextAudio.src
    headerTitle.textContent = nextItem.querySelector('h3').textContent
    headerArtist.textContent = nextItem.querySelector('p').textContent

    seek.value = 0
    seek.style.background = `linear-gradient(to right, #fff ${seek.value}%, #5b586b ${100}%)`

    headerAudio.play()
    playIcon.src = './media/play2Btn.png'
})
headerBackBtn.addEventListener('click', () => {
    let currentIndex = 0
    for (let i = 0; i < musicItems.length; i++) {
        const audio = musicItems[i].querySelector('audio')
        if (audio.src == headerAudio.src) {
            currentIndex = i
            break
        }
    }

    let backIndex = currentIndex - 1
    if (backIndex < 0) {
        backIndex = musicItems.length - 1
    }

    const backItem = musicItems[backIndex]
    const backAudio = backItem.querySelector('audio')

    headerAudio.src = backAudio.src
    headerTitle.textContent = backItem.querySelector('h3').textContent
    headerArtist.textContent = backItem.querySelector('p').textContent

    seek.value = 0
    seek.style.background = `linear-gradient(to right, #fff ${seek.value}%, #5b586b ${100}%)`

    headerAudio.play()
    playIcon.src = './media/play2Btn.png'
})

musicItems.forEach(item => {
    const btn = item.querySelector('.musicBtn')

    btn.addEventListener('click', () => {
        const selectedAudio = item.querySelector('audio')

        if (headerAudio.src === selectedAudio.src && !headerAudio.paused) {
            headerAudio.pause()
            playIcon.src = './media/playBtn.png'
            return
        }

        if (headerAudio.src != selectedAudio.src) {
            headerAudio.src = selectedAudio.src
            headerTitle.textContent = item.querySelector('h3').textContent
            headerArtist.textContent = item.querySelector('p').textContent
        }

        seek.value = 0
        seek.style.background = `linear-gradient(to right, #fff ${seek.value}%, #5b586b ${100}%)`

        headerAudio.play()
        playIcon.src = './media/play2Btn.png'
    })
})

headerAudio.addEventListener('ended', () => {
    let currentIndex = 0
    for (let i = 0; i < musicItems.length; i++) {
        const audio = musicItems[i].querySelector('audio')
        if (audio.src == headerAudio.src) {
            currentIndex = i
            break
        }
    }

    let nextIndex = currentIndex + 1
    if (nextIndex >= musicItems.length) {
        nextIndex = 0
    }

    const nextItem = musicItems[nextIndex]
    const nextAudio = nextItem.querySelector('audio')

    headerAudio.src = nextAudio.src
    headerTitle.textContent = nextItem.querySelector('h3').textContent
    headerArtist.textContent = nextItem.querySelector('p').textContent

    seek.value = 0
    seek.style.background = `linear-gradient(to right, #fff ${seek.value}%, #5b586b ${100}%)`

    headerAudio.play()
    playIcon.src = './media/play2Btn.png'
})

headerAudio.addEventListener('timeupdate', () => {
    if (headerAudio.duration) {
        seek.value = (headerAudio.currentTime / headerAudio.duration) * 100
        currentTime.textContent = formatTime(headerAudio.currentTime)
        duration.textContent = formatTime(headerAudio.duration)
    }
    const val = (seek.value / seek.max) * 100
    seek.style.background = `linear-gradient(to right, #fff ${val}%, #5b586b ${val}%)`
})

function formatTime(time) {
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
}