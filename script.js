const startbtn = document.querySelector('.start-btn');
const popupinfo = document.querySelector('.popup-info');
const exitbtn = document.querySelector('.exit-btn');
const continuebtn = document.querySelector('.continue-btn');
const quizsection = document.querySelector('.quiz-section');
const quizbox = document.querySelector('.quiz-box');
const resultbox = document.querySelector('.result-box');
const tryagainbtn = document.querySelector('.tryAgain-btn');
const gohomebtn = document.querySelector('.goHome-btn');


startbtn.onclick = () =>
{
	popupinfo.classList.add('active');
}

exitbtn.onclick = () =>
{
 	popupinfo.classList.remove('active');
	
}




continuebtn.onclick = () =>
{
	quizsection.classList.add('active');
	popupinfo.classList.remove('active');
	quizbox.classList.add('active');

	showQuestions(0);
	questioncounter(1);
	score(); 
}


tryagainbtn.onclick = () =>
{	
	quizbox.classList.add('active');
	resultbox.classList.remove('active');
	nextbtn.classList.remove('active');

	questioncount = 0;
	questionnumb = 1;
	userscore = 0;
	showQuestions(questioncount);
	questioncounter(questionnumb);
	
	score();
}

gohomebtn.onclick = () =>
{	
	quizsection.classList.remove('active');
	resultbox.classList.remove('active');
	nextbtn.classList.remove('active');

	questioncount = 0;
	questionnumb = 1;
	userscore = 0;
	showQuestions(questioncount);
	questioncounter(questionnumb);
	
	score();
}


let questioncount = 0;
let questionnumb = 1;
let userscore = 0;

const nextbtn = document.querySelector('.next-btn');

nextbtn.onclick = () =>
{
	if(questioncount < questions.length - 1)
	{
		questioncount++;
		showQuestions(questioncount);
		
	
		questionnumb++;
		questioncounter(questionnumb);
	
		nextbtn.classList.remove('active');	
}
	else
	{
		
		showresult();	 
	}
}


const optionList = document.querySelector('.option-list');



function showQuestions(index) {
  const questionText = document.querySelector('.question-text');
  questionText.textContent = `${questions[index].numb}. ${questions[index].question}`;

  let optionTag = `<div class="option"><span>${questions[index].options[0]}</span></div>
		<div class="option"><span>${questions[index].options[1]}</span></div>
		<div class="option"><span>${questions[index].options[2]}</span></div>
		<div class="option"><span>${questions[index].options[3]}</span></div>`;

  optionList.innerHTML = optionTag;
	

  
  const option = document.querySelectorAll('.option');

  for(let i =0; i<option.length ; i++)
  {
	option[i].setAttribute('onclick', 'optionSelected(this)');
  }	
   
} 



function optionSelected(answer) {
  let userAnswer = answer.textContent;
  let correctAnswer = questions[questioncount].answer;
  let alloptions = optionList.children.length;


  if (userAnswer == correctAnswer) {
    answer.classList.add('correct');
    userscore+=1;   
    score(); 

  } else {
    answer.classList.add('incorrect');
  }

 for(let i=0 ; i< alloptions; i++)
  {
	if(optionList.children[i].textContent == correctAnswer)
	{
		optionList.children[i].setAttribute('class', 'option correct');
	}
  }


  for(let i=0 ; i< alloptions; i++)
  {
	optionList.children[i].classList.add('disabled');
  }
	nextbtn.classList.add('active');

}







function questioncounter(index) {
  const questionTotal = document.querySelector('.question-total');
  questionTotal.textContent = `${index} of ${questions.length} Questions`; 
}

function score()
{
	const totalscore = document.querySelector('.header-score');
	totalscore.textContent = `Score: ${userscore} / ${questions.length}`;
}

function showresult()
{	
	quizbox.classList.remove('active');
	resultbox.classList.add('active');
	
	const scoretext = document.querySelector('.score-text');

	scoretext.textContent = `Your Score ${userscore} out of ${questions.length}`
	
	const circularprogress = document.querySelector('.circular-progress');
	const progressvalue = document.querySelector('.progress-value');

	let progressstartvalue = -1;
	let progressendvalue = (userscore/questions.length) * 100;
	let speed = 25;

	let progress = setInterval(() =>
	{
		progressstartvalue++;
	
		progressvalue.textContent = `${progressstartvalue}%`;	
		circularprogress.style.background = `conic-gradient(white ${progressstartvalue * 3.6}deg, rgba(255,255,255,.1)0deg) `;
		if(progressstartvalue== progressendvalue)
		{
			clearInterval(progress);
		}
	
	}, speed);

}
 