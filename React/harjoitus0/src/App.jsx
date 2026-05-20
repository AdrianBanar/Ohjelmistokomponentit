import * as React from 'react'
import Hello from './Hello.jsx'
import Tervehdys from './Tervehdys.jsx'
import OpiskelijaTiedot from './OpiskelijaTiedot.jsx'

const opiskelija = {
  nimi: 'Matti Meikäläinen',
  ika: 16,
  kurssi: 'Reactin perusteet'
}

function App() {
  return(
    <div>
      <Tervehdys nimi="Ville" />
      <OpiskelijaTiedot opiskelija={opiskelija} />
      <Hello name="Ville" />
      <Hello name="Maija" />
      <Hello name="Antti" />
    </div>
  )
}

export default App
