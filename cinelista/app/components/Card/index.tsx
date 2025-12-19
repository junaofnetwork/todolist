import { Filme } from "@/app/types/types";

type Props = {
    filme: Filme
};



const Card = ({filme} : Props) => {
    const {id, title, imageUrl, description} = filme;
    return(
        <div>
            <img src={imageUrl} alt={`Capa do filme ${title}`} width={300} height={200}  />
            <div>
                <h3>{title}</h3>
                <p>{description}</p>
            </div>
        </div>
    )
};

export default Card;