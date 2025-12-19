import Image from "next/image";
import Title from "./components/Title";
import Grid from "./components/Grid";
import {moviesData} from "@/lib/movies";
export default function Home() {
  return (
    <>
    <Title title="Bem vindo ao Cinelista!" />
    <Grid filmes={moviesData} />
          
          
        
    </>
  );
}
