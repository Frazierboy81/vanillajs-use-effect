import './App.css'
import Counter from './components/Counter'
import useWindowSize from './hooks/useWindowSize';
// import PostFetcher from './components/PostFetcher'


function App() {
  // useWindowSize();
  return (
    <div>
      {/* <h1>Vanilla JS + React</h1>
      <PostFetcher/> */}
      <Counter/>
    </div>
  )
}

export default App;
