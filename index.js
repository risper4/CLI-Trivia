const readline = require('readline-sync')

const questions = [
    {
        question : 'What is the standard way of repeting arrays and objects',
        options : ['A. Looping', 'B. Jest', 'C. Object', 'D. Iteration'],
        answer : 'A'
    },
    {
        question : 'What is not the best way of looping through arrays',
        options : ['A. for loop', 'B. forEach', 'C. for of', 'D. for in'],
        answer : 'D'
    },
    {
        question : 'What is HTML',
        options : ['A. Hyper Text Mark Language', 'B. Hyper Text Markup Language', 'C. Hyper Text Makeup Language', 'D. Hyper tag Makeup Language'],
        answer : 'B'
    },
    {
        question : 'What is the use of CSS',
        options : ['A. Updating the browser', 'B. Styling the website', 'C. Creating the basic structure of a website', 'D. A language that enables you to interact with the website'],
        answer : ['B']
    },
    {
        question : 'What is a reusable block of code',
        options : ['A. Array', 'B. Object', 'C. Function', 'D. Promise'],
        answer : ['C']
    }

   
]


let score = 0
let timeLimit = 60

function askQuestion(qst){
    return new Promise ((resolve) => {
        console.log('\n' + qst.question)
        qst.options.forEach(opt => console.log(opt))

        let answered = false

        const timer = setTimeout(() => {
            if(!answered){
                console.log('Time is up')
            }else if(answered === true){
                resolve(null)
            }
        }, timeLimit * 1000)

      const yourAnswer = readline.question('Your answer :')

      if(!answered){
        clearTimeout(timer)
      }else if(answered = true){
        resolve(yourAnswer)
      }
    })
}


async function startGame(){
    console.log('Trivia Game Started!\n')

    questions.map(qst => console.log(qst.question))

    for(let i = 0; i < questions.length; i++){
        const answer = await askQuestion(questions[i])

        if(answer === questions[i].answer){
            console.log('Correct')
            score++
        }else if(answer === null){
            console.log('No answer')
        }else{
            console.log('Wrong answer')
        }
    }
    console.log('Game over')
    console.log(`Score: ${score}/${questions.length}`)
}

startGame()