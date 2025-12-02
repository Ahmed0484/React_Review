import { useState, useRef, useEffect} from "react";
import { useParams } from "react-router-dom";
import type { Hero } from "../types/hero";
import { useMessages } from "../context/MessageContext";
import HeroForm from "./HeroForm";

const apiUrl = import.meta.env.VITE_API_URL;
export default function HeroDetail() {
  const [hero, setHero] = useState<Hero | null>(null);
  const params = useParams();
  const fetched = useRef(false);
  const { addMessage } = useMessages();
  useEffect(() => {
    if (!fetched.current) {
      fetch(`${apiUrl}/heroes/${params.id}`).then(res => {
        return res.json();
      }).then(data => {
        setHero(data);
        addMessage(`${data.name} hero loaded`);
      });
      fetched.current = true;
    }
  }, [params.id, addMessage]);

  if (!hero) return null;
 

  return (
    <>
      <h2 className="text-2xl">Detail</h2>
      <div><span className="font-bold">ID:</span>{hero.id}</div>
      <div className="space-x-2">
        <span className="font-bold">Name:</span>
        <span className="uppercase">{hero.name}</span>
      </div>
      <div className="flex flex-col gap-2 mt-3 border-t">
       <HeroForm hero={hero} setHero={setHero}/>
      </div>
    </>
  )
}
