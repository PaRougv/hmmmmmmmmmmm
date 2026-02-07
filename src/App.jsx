import { useState } from "react";
import "./App.css";

function App() {
  const [forgiven, setForgiven] = useState(false);

  return (
    <div className="container">
      <div className="card">
        {!forgiven ? (
          <>
            <h1>Hey Momozzzz 💕</h1>

            <p className="message">
              Sorrrryyyy Dankupie , I didnt know ki valentines week ajj se hai Sorry .
              <br />
              Maaaafffff kardo naaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.
            </p>

            <p className="message">
              Itni pyari si hooooo ghussa accha nhi lagta tumpe ,
              <br />
              Sorrrrrrrrrrrrrrrrrrrrrrryyyyyyy
            </p>

            <h2>Maaff kardo naaaaaaaa 🥺</h2>

            <button className="btn" onClick={() => setForgiven(true)}>
              Pleaseeeeeeeeeeeeeeeeee 💖
            </button>
          </>
        ) : (
          <>
            <h1>YAYYYY 🥰</h1>

            <p className="message">
              Thank you zoinkupie .
            </p>

            <p className="message">
              Abbse yaad rakhta hunnnnnnnnnnn,
              <br />
              movie dekhogi naaaaaaa ??  💗
            </p>

            <div className="hearts">💖 💕 💓 💞 💗</div>

            <p className="small">
              (This app now officially runs on love & apologies.)
            </p>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
