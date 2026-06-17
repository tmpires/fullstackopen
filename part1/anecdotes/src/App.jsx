import { useState } from 'react'

const Button = (props) => {
  return (
    <button onClick={props.onClick}>{props.text}</button>
  )
}

const Anecdote = ({title, anecdote, votes}) => {
  return (
    <div>
      <h1>{title}</h1>
      <p>{anecdote}</p>
      <p>has {votes} votes</p>
    </div>
  )
}

const App = () => {
  const anecdotes = [
    'If it hurts, do it more often.',
    'Adding manpower to a late software project makes it later!',
    'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
    'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
    'Premature optimization is the root of all evil.',
    'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
    'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.',
    'The only way to go fast, is to go well.'
  ]
   
  const [selected, setSelected] = useState(0)
  const [votes, setVotes] = useState(Object.fromEntries(anecdotes.map(anecdote => [anecdote, 0])))
  const selectedAnecdote = anecdotes[selected];
  const mostVotedAnecdote = Object.keys(votes).sort((a, b) => votes[b] - votes[a])[0];
  const randomIndex = () => Math.floor(Math.random() * anecdotes.length)
  const handleVote = () => setVotes({ ...votes, [selectedAnecdote]: votes[selectedAnecdote] + 1 })

  return (
    <div>
      <Anecdote title="Anecdote of the day" anecdote={selectedAnecdote} votes={votes[selectedAnecdote]} />
      <Button text="Vote" onClick={handleVote} />
      <Button text="Next" onClick={() => setSelected(randomIndex())} />
      <Anecdote title="Anecdote with most votes" anecdote={mostVotedAnecdote} votes={votes[mostVotedAnecdote]} />
    </div>
  )
}

export default App