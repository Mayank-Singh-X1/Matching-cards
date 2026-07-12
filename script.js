const cardsArray = [
  {
    name: 'shell',
    img: 'img/blueshell.png',
  },
  {
    name: 'star',
    img: 'img/star.png',
  },
  {
    name: 'bobomb',
    img: 'img/bobomb.png',
  },
  {
    name: 'mario',
    img: 'img/mario.png',
  },
  {
    name: 'luigi',
    img: 'img/luigi.png',
  },
  {
    name: 'peach',
    img: 'img/peach.png',
  },
  {
    name: '1up',
    img: 'img/1up.png',
  },
  {
    name: 'mushroom',
    img: 'img/mushroom.png',
  },
  {
    name: 'thwomp',
    img: 'img/thwomp.png',
  },
  {
    name: 'bulletbill',
    img: 'img/bulletbill.png',
  },
  {
    name: 'coin',
    img: 'img/coin.png',
  },
  {
    name: 'goomba',
    img: 'img/goomba.png',
  },
]

const game = document.querySelector('.container')
const grid = document.querySelector('.grid')
console.log(grid)

// duplicate the cards array to create pairs
const gameGrid = cardsArray.concat(cardsArray)

gameGrid.sort(() => 0.5 - Math.random())
// gameGrid.sort(() => 0.5 - Math.random()) works by tricking JavaScript's built-in sorting engine. As the algorithm goes through your array comparing pairs of cards, the formula randomly generates a positive or negative number for each comparison, acting like a coin flip. Based on this random result, the browser either swaps the two cards or leaves them in place, ultimately scattering the entire deck into unpredictable positions.

gameGrid.forEach((item) => {
  const card = document.createElement('div')
  card.classList.add('card')

  card.dataset.name = item.name

  const front = document.createElement('div')
  front.classList.add('front')
  const back = document.createElement('div')
  back.classList.add('back')
  back.style.backgroundImage = `url(${item.img})`

  grid.appendChild(card)
  card.appendChild(front)
  card.appendChild(back)
})

let count = 0;
let fguess = '';
let sguess = '';
let pretarget = null;
let delay = 1500


const resetGuess = ()=>{
  fguess =''
  sguess=''
  count=0

  var selected = document.querySelectorAll('.selected')
  selected.forEach((card)=>{
    card.classList.remove('selected')
  })
}

const match = ()=>{
  var selected = document.querySelectorAll('.selected')
  selected.forEach((card)=>{
    card.classList.add('match')
  })
}

grid.addEventListener('click', function (event) {
  let clicked = event.target
  // top prevent if clicked somewhere else
  if (clicked == pretarget || clicked.nodeName == 'SECTION') {
    return
  }

  if (count < 2) {
    count++;
    if (count === 1) {
      fguess = clicked.parentNode.dataset.name
      clicked.parentNode.classList.add('selected')
    } else {
      sguess = clicked.parentNode.dataset.name
      clicked.parentNode.classList.add('selected')

    }

    if (fguess !== '' && sguess !== '') {
      if (fguess === sguess) {
        setTimeout(match, delay)
        setTimeout(resetGuess, delay)
      }else{
        setTimeout(resetGuess, delay)
      }
    }
    pretarget = clicked
  }

})