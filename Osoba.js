function Osoba(props) {
    let imie = props.imie;
    let nazwisko = props.nazwisko;
    return (
        <div>
            <h2>Witaj</h2>
            <p>{imie} {nazwisko}</p>
        </div>

    );
}

export default Osoba;