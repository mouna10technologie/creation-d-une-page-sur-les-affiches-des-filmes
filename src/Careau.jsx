import Cartes from "./Cartes"
import "./Careau.css"
function Careau({carr}){
    return(

<>
<div className="div_carreau">

{carr.map((valeur)=>(<Cartes
image={valeur.image}
titre={valeur.titre}
description={valeur.description}


/>)) }

    <Cartes/>
</div>

</>

    )

}
export default Careau