import logo from './logo.svg';
import './App.css';
import Hello from './Hello';
import Header from './Header';
import Osoba from './Osoba';
import "bootstrap/dist/css/bootstrap.css"


function App() {
  return (
    <>
        <Header />
        <Hello/>
        <Osoba imie="Marcin" nazwisko="Panter"/>
        <p className="text-primary">Tresc</p>
    </>
  );
}

export default App;
