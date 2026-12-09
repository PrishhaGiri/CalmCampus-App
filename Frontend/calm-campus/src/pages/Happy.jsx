import { useLocation, useNavigate } from "react-router-dom";
import { FiArrowLeft, FiArrowRight, FiBookOpen, FiMusic } from "react-icons/fi";
import image0 from "../assets/gratitude-journal.jpg";
import image1 from "../assets/dance.jpg";
const options = [{title:"Gratitude Journal",description:"Capture what made you smile today.",button:"Start Writing",image:image0,route:"/gratitude-journal",icon:FiBookOpen},
{title:"Dance It Out",description:"Celebrate your happiness with music and movement.",button:"Let's Dance",image:image1,route:"/dance",icon:FiMusic}];
export default function Happy() {
 const navigate=useNavigate(); const location=useLocation();
 const mood=location.state?.mood || "Happy";
 const activities=location.state?.activities || [];
 const go=route=>navigate(route,{state:{...location.state,mood,activities,from:"/happy"}});
 return <main className="cc-happy-page">
 <button type="button" className="cc-happy-back" onClick={()=>go("/checkin")}>← Back</button>
 <header className="cc-happy-heading"><h1>Hold Onto This Happiness 🌻</h1><p>Every happy moment deserves to be celebrated, big or small.</p></header>
 <section className="cc-happy-grid">{options.map(a=>{const Icon=a.icon;return <article key={a.title} className="cc-happy-card"><div className="cc-happy-image"><img src={a.image} alt={a.title}/></div><div className="cc-happy-card-body"><h2>{a.title}</h2><p>{a.description}</p><button type="button" className="cc-happy-card-button" onClick={()=>go(a.route)}><Icon size={17}/><span>{a.button}</span><FiArrowRight size={16}/></button></div></article>;})}</section>
 <div className="cc-happy-bottom"><button type="button" className="cc-happy-explore" onClick={()=>go("/hobbies")}>Explore Hobbies <FiArrowRight/></button></div></main>;
}
