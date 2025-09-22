// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
//
// function App() {
//   const [count, setCount] = useState(0)
//
//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.tsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }
//
// export default App

// import './App.css'
//
// function App() {
//
//     return (
//         <div>Hello World</div>
//     )
// }
//
// export default App

import "./App.css"
import {PiggyBank} from "./components/PiggyBank.tsx"
import {BrowserRouter, Navigate, Route, Routes} from "react-router";
import {PiggyBankDetail} from "./pages/PiggyBankDetail.tsx";
import {PiggyBankList} from "./pages/PiggyBankList.tsx";
//this will come from a REST API in the future
// const account = {
//     balance: 100,
//     owner: {
//         name: "Bobby",
//         image: "https://us-tuna-sounds-images.voicemod.net/75aace48-0ffc-4579-bdfc-5e18ace0f018-1735369391793.png"
//     }
// }

function App() {
    return (
        // <PiggyBank account={account}/>
        <BrowserRouter>
            <Routes>
                <Route path={"/piggybanks/::id"} element={<PiggyBankDetail/>}/>
                <Route path={"/piggybanks"} element={<PiggyBankList/>}/>
                <Route path={"/"} element={<Navigate to="PiggyBankDetail"/>}/>
            </Routes>
        </BrowserRouter>
    )
}

export default App

