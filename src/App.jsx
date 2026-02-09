import {useState} from 'react'
import './App.css'
import Box from './component/box'
// 박스 2개 만들기 (타이틀, 그림, 결과)
// 가위 바위 보 버튼이 있음
// 버튼 클릭하면 클릭한 값이 왼쪽 박스에 보임
// 오른쪽 박스는 랜덤하게 가위 바위 보가 선택됨

// 3, 4의 결과를 가지고 누가 이겼는지 승패를 따진다
// 승패결과에 따라서 테두리 색이 바뀐다. (이기면 초록, 지면 빨강, 비기면 검은색)

const choice = {
  scissors : {
    name : "scissors",
    img : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxvCEL6Pzw-faJvTxt2Tleqn8uWkfsvkrMJQ&s"
  },
  rock : {
    name : "rock",
    img : "https://store.clickhole.com/cdn/shop/files/Untitleddesign_6.png?v=1693423886"
  },
  paper :{
    name : "paper",
    img : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_tr7cvtxvfEYrzogpgXVFQzGtO87U78XOgA&s"
  }
}

function App() {  
  const [userSelect, setUserSelect] = useState(null);
  const [computerSelect, setComputerSelect] = useState(null);
  const [result, setResult] = useState("");

  const randomChoice =()=>{
    let num = Math.floor(Math.random()*(Object.keys(choice).length))
    let randomNum = choice[Object.keys(choice)[num]]
    return randomNum
  }

  const wins = {
    scissors: 'paper',
    rock: 'scissors',
    paper: 'rock'
  }

  const judgement = (userChoice, computerChoice) => {
    if(wins[userChoice.name] === computerChoice.name){
      return 'win'
    }else if(userChoice.name === computerChoice.name){
      return 'tie'
    }else return 'lose'
  }

  const invert = (result) => {
    if(result === 'win') return 'lose'
    if(result === 'lose') return 'win'
    return 'tie';
  }

  

  const play = (userChoice) => {
    const user = choice[userChoice];
    const computer = randomChoice();
    setUserSelect(user)
    setComputerSelect(computer)
    const r = judgement(user, computer)
    setResult(r)
  }

  return (
    <div>
      <div className='main'>
        <Box title="나" item={userSelect} result={result}/>
        <Box title="컴퓨터" item={computerSelect} result={invert(result)}/>
      </div>
      <div className='main'>
        <button onClick={()=> play("scissors")}>가위</button>
        <button onClick={()=> play("rock")}>바위</button>
        <button onClick={()=> play("paper")}>보</button>
      </div>
    </div>
  )
}

export default App
