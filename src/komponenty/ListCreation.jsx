import { useState } from "react";

function ListCreation() {



const css = `
  @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,800&display=swap');

  :root {
    --zielen: #1e4a38;
    --zielen-jasna: #2f8a63;
    --cytryna: #f3d250;
    --pomidor: #d13b26;
    --atrament: #1b2a22;
    --szary: #5f6f65;
    --linia: #d4dccf;
  }

  /* tło: kilka kolorowych plam, jak światło przez liście */
  body {
    margin: 0; display: block; min-height: 100vh; color: var(--atrament);
    font-family: 'Bricolage Grotesque', system-ui, sans-serif;
    background:
      radial-gradient(circle at 12% 8%, #f8e48f 0, transparent 42%),
      radial-gradient(circle at 88% 18%, #9ddcb8 0, transparent 48%),
      radial-gradient(circle at 70% 95%, #84cdc4 0, transparent 52%),
      radial-gradient(circle at 5% 90%, #cfe8a6 0, transparent 40%),
      #e4eedf;
    background-attachment: fixed;
  }
  #root { max-width: none; margin: 0; padding: 0; text-align: left; }
  .okno * { box-sizing: border-box; }
  .okno button { font: inherit; border: 0; cursor: pointer; transition: transform .15s, filter .15s, opacity .15s; }
  .okno :focus-visible { outline: 3px solid var(--atrament); outline-offset: 2px; }
  .lewy :focus-visible { outline-color: var(--cytryna); }

  .okno {
    max-width: 960px; margin: 32px auto; padding: 28px; border-radius: 32px;
    background: rgba(255, 255, 255, .68);
    -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px);
    border: 1.5px solid rgba(255, 255, 255, .9);
    box-shadow: 0 30px 60px -24px rgba(30, 74, 56, .45);
  }
  .okno h1 {
    font-size: 36px; font-weight: 800; letter-spacing: -0.02em; margin: 0 0 24px; width: fit-content;
    background: linear-gradient(90deg, #1e4a38, #2f8a63 55%, #b8790a);
    -webkit-background-clip: text; background-clip: text; color: transparent;
  }

  .uklad { display: grid; grid-template-columns: 250px 1fr; gap: 20px; align-items: start; }

  /* lewy panel: listy */
  .lewy {
    color: #eaf2ec; border-radius: 24px; padding: 14px; min-height: 320px;
    margin-bottom: 20px;
    box-shadow:
      0 8px 0 -3px #1d5a42,
      0 16px 0 -6px #3b8a68,
      0 34px 50px -16px rgba(13, 42, 32, .6);
    background:
      radial-gradient(circle at 0% 0%, rgba(120, 220, 170, .35), transparent 55%),
      linear-gradient(165deg, #23694d, #153d2d 55%, #0d2a20);
  }
  .lista { display: flex; align-items: center; border-radius: 14px; padding: 2px 4px 2px 14px; margin-bottom: 4px; }
  .lista:hover:not(.aktywna) { background: rgba(255, 255, 255, .1); }
  .lista .nazwa { flex: 1; background: none; color: inherit; text-align: left; padding: 10px 0; font-size: 17px; }
  .lista .usun { background: none; color: inherit; opacity: .65; font-size: 13px; padding: 8px 10px; border-radius: 10px; }
  .lista .usun:hover { opacity: 1; text-decoration: underline; }
  .lista.aktywna {
    color: var(--atrament);
    background: linear-gradient(120deg, #f7dc5c, #f4a93c);
    box-shadow: 0 6px 16px -6px rgba(244, 169, 60, .7);
  }
  .lista.aktywna .nazwa { font-weight: 600; }
  .lewy .pusto { color: #c3dccf; padding: 4px 8px; }

  /* prawy panel: produkty (bez obramowania, miękki wielowarstwowy cień) */
  .prawy {
    min-height: 320px; padding: 22px 24px; border-radius: 24px; margin-bottom: 20px;
    background: linear-gradient(180deg, #ffffff, #f6fbf6);
    box-shadow:
      0 1px 2px rgba(30, 74, 56, .12),
      0 8px 16px -4px rgba(47, 138, 99, .22),
      0 24px 48px -12px rgba(30, 74, 56, .38),
      0 48px 80px -30px rgba(79, 179, 138, .5);
  }
  .naglowek { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 12px; }
  .naglowek h2 { font-size: 26px; font-weight: 800; letter-spacing: -0.01em; margin: 0; }
  .licznik {
    font-size: 14px; font-weight: 600; color: var(--zielen); padding: 5px 12px; border-radius: 999px; white-space: nowrap;
    background: linear-gradient(120deg, #fff1ad, #c6efd8);
  }

  /* pasek postępu: ile już kupione */
  .pasek { height: 10px; border-radius: 999px; background: #e3ebe0; overflow: hidden; margin-bottom: 18px; }
  .pasek div { height: 100%; border-radius: 999px; transition: width .5s ease;
               background: linear-gradient(90deg, #2f8a63, #8fd36b 60%, #f3d250); }

  .dodaj { display: flex; gap: 8px; margin-bottom: 8px; }
  .okno input {
    flex: 1; min-width: 0; font: inherit; font-size: 16px; padding: 12px 14px; background: #fff;
    color: var(--atrament); border: 2px solid var(--linia); border-radius: 14px;
  }
  .okno input:focus { border-color: var(--zielen-jasna); box-shadow: 0 0 0 4px rgba(47, 138, 99, .18); outline: none; }
  .btn-glowny {
    color: #fff; padding: 12px 20px; border-radius: 14px; font-weight: 600;
    background: linear-gradient(135deg, #1e4a38, #2f8a63);
    box-shadow: 0 8px 18px -8px rgba(30, 74, 56, .7);
  }
  .btn-glowny:hover { filter: brightness(1.12); transform: translateY(-1px); }

  .produkt {
    display: flex; justify-content: space-between; align-items: center; gap: 12px;
    padding: 12px 10px; border-bottom: 2px dashed var(--linia); border-radius: 12px;
  }
  .produkt:last-child { border-bottom: 0; }
  .produkt .tekst { font-size: 18px; overflow-wrap: anywhere; }
  .produkt.kupiony { background: linear-gradient(90deg, rgba(209, 59, 38, .09), transparent 70%); }
  .produkt.kupiony .tekst { color: var(--pomidor); text-decoration: line-through; text-decoration-thickness: 2px; }
  .akcje { display: flex; gap: 6px; flex-shrink: 0; }
  .btn-kupione {
    padding: 8px 14px; border-radius: 999px; font-weight: 600; font-size: 14px; color: var(--zielen);
    background: linear-gradient(120deg, #dff3e6, #c4ead5);
  }
  .btn-kupione:hover { filter: brightness(.96); cursor:pointer;}
  .kupiony .btn-kupione { color: var(--pomidor); background: linear-gradient(120deg, #fde6e0, #f9cfc6); }
  .btn-usun { background: none; color: var(--szary); padding: 8px 10px; border-radius: 999px; font-size: 14px; }
  .btn-usun:hover { color: var(--pomidor); }
  .prawy .pusto { color: var(--szary); margin: 16px 0 0; }

  /* tworzenie listy */
  .nowa { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 8px; margin-top: 28px; }
  .nowa input { flex: 0 1 240px; }
  .blad { width: 100%; text-align: right; color: var(--pomidor); font-weight: 600; font-size: 14px; }

  @media (max-width: 720px) {
    .okno { margin: 12px; padding: 16px; border-radius: 24px; }
    .uklad { grid-template-columns: 1fr; }
    .lewy, .prawy { min-height: 0; }
    .nowa input { flex: 1 1 160px; }
  }
  @media (prefers-reduced-motion: reduce) {
    .okno *, .okno *::before { transition: none !important; }
  }
`;


const [listaList,setListaList] = useState([{}])


const handleListCreation = ()=>{
    event.preventDefault();
    
}


  return (
    <form preventDefault onSubmit={handleListCreation} className="dodaj okno">
        <style>{css}</style>
        <input onChange={()=>{}} required type="text" placeholder="nazwa nowej listy" /> 
        <button  className="btn-glowny">Utwórz listę</button>
    </form>
  )
}

export default ListCreation
