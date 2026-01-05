// import { useState } from "react";
// import AddMovie from "./components/AddMovie";
// import MovieList from "./components/ListMovie";
// import SearchBar from "./components/SearchBar";
import {BrowserRouter, Route, Routes} from "react-router-dom";
import Home from "./Pages/Home";
import Movie from "./Pages/Movie";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element= {<Home />} />
        <Route path="/home" element= {<Home/>} />
        <Route path = "/play/:id" element = {<Movie/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
