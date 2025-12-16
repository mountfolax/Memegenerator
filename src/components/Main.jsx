import { useState , useEffect} from "react";

function Main() {
  const [meme, setMeme] = useState({
    topText: "shutUp",
    bottomText: "And take my money",
    image: "./src/assets/memeimg.png"
  });


  function handleClick(event){
    // e.preventDefault()
    const {value, name} = event.currentTarget
    setMeme(prev => ({...prev, [name]: value}))
  }

  const [allMeme, setAllMeme] = useState([])


     useEffect(() => {
        fetch("https://api.imgflip.com/get_memes")
          .then(res => res.json())
          .then(data => setAllMeme(data.data.memes))
      }, []);

      function handleChange(){
        const randomNum = Math.floor(Math.random() * allMeme.length)
         
        const pics = allMeme[randomNum].url
        return setMeme(prev => ({...prev, image: pics}))
      }


    
  
 
  // console.log(handleChange())
  
  const memeStyle = {
    padding: "1rem 0",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexDirection: "column",
    width: "45%",
    height: "294px",
    backgroundImage: `url(${meme.image})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    margin: "0 auto",
    borderRadius:"2px"
  };

  return (
      <main>
        <section className="formSection">
          <div className="container">
            <form action="#">
              <div className="inputs">
                <div className="firstInput">
                  <label htmlFor="topText">Top text</label>
                  <input type="text" name="topText" onChange={handleClick} value={meme.topText} placeholder="Shut up" />
                </div>

                <div className="bottomInput">
                  <label htmlFor="bottomText">Bottom text</label>
                  <input type="text" name="bottomText" onChange={handleClick}  value={meme.bottomText} placeholder="And take my money" />
                </div>
              </div>

              <button className="getImage" onClick={handleChange}>Get a new meme image🖼️</button>
            </form>
          </div>
        </section>

        <section className="memeSection">
          <div className="container">
            <div className="memeContent" style={memeStyle}>
              <h1 className="topText">{meme.topText}</h1>
              <h1 className="bottomText">{meme.bottomText}</h1>
            </div>
          </div>
        </section>
      </main>
  );
}

export default Main;
