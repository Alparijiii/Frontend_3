import { Button } from "@/components/ui/button"
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import { Home } from "./pages/Home"
import { About } from "./pages/About"
import { Posts } from "./pages/Posts"
import { PostDetail } from "./pages/Postdetail"

function App() {
  return (
    <BrowserRouter>
    <div className="flex flex-row m-10 space-x-10 items-center justify-center">
      <Button asChild variant ="outline">
        <Link to="/">Home</Link>
      </Button>
      <Button asChild variant ="outline">
        <Link to="/about">About</Link>
      </Button>
      <Button asChild variant ="outline">
        <Link to="/Posts">Posts</Link>
      </Button>
    </div>
    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/about' element={<About/>} />
      <Route path='/posts' element={<Posts/>}>
      <Route path=':postId' element={<PostDetail/>} />
      </Route>
    </Routes>
    </BrowserRouter>
  )
}

export default App