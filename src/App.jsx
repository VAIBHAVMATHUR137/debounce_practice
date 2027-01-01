import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [results, setResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [cache, setCache]=useState({})

  const api = `https://dummyjson.com/recipes/search?q=${input}`;
  const handleAPI = async (api) => {
    if(cache[input]){
      setResults(cache[input]);
      return;
    }


    const res = await fetch(api);

    const data = await res.json();
    setResults(data?.recipes);
    setCache((prev)=>({...prev,[input]:data?.recipes}))
  };

  useEffect(() => {
    const timer = setTimeout(handleAPI(api), 300);
    return () => {
      clearTimeout(timer);
    };
  }, [input]);

  return (
    <>
      <div className="parentDiv">
        <h2>Autocomplete search bar</h2>
        <input
          type="text"
          name="searchbar"
          id="searchbar"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onFocus={() => setShowResults(true)}
          onBlur={() => setShowResults(false)}
          className="Searchbar"
        />
        {showResults && (
          <div className="item_list">
            {results.map((item) => {
              return (
                <span key={item.index} className="item">
                  {item.name}{" "}
                </span>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}

export default App;
