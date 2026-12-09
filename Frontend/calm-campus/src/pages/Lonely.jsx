import { useLocation, useNavigate } from "react-router-dom";
import { FiArrowLeft, FiArrowRight, FiHeart, FiMessageCircle } from "react-icons/fi";
import image0 from "../assets/talk-to-someone.jpg";
import image1 from "../assets/calm-companion.jpg";
import image2 from "../assets/walking.jpg";
const options = [{title:"Talk to Someone",description:"Reach out to someone you trust and share how you feel.",button:"Talk Now",image:image0,route:"/talk-to-someone",icon:FiMessageCircle},
{title:"Calm Companion",description:"A friendly space to talk, reflect, and feel a little less alone.",button:"Let's Chat",image:image1,route:"/calm-companion",icon:FiHeart},
{title:"Go for a Walk",description:"Take a gentle walk, clear your mind, and enjoy a little fresh air.",button:"Start Walking",image:image2,route:"/walking",icon:FiArrowRight}];
export default function Lonely() {
 const navigate=useNavigate(); const location=useLocation();
 const mood=location.state?.mood || "Lonely";
 const activities=location.state?.activities || [];
 const go=route=>navigate(route,{state:{...location.state,mood,activities,from:"/lonely"}});
 return <main className="cc-lonely-page">
 <button type="button" className="cc-lonely-back" onClick={()=>go("/checkin")}>← Back</button>
 <header className="cc-lonely-heading"><h1>You're Not Alone 🫂</h1><p>It's okay to feel lonely sometimes. Here are a few gentle ways to feel more connected.</p></header>
 <section className="cc-lonely-grid">{options.map(a=>{const Icon=a.icon;return <article key={a.title} className="cc-lonely-card"><div className="cc-lonely-image"><img src={a.image} alt={a.title}/></div><div className="cc-lonely-card-body"><h2>{a.title}</h2><p>{a.description}</p><button type="button" className="cc-lonely-card-button" onClick={()=>go(a.route)}><Icon size={17}/><span>{a.button}</span><FiArrowRight size={16}/></button></div></article>;})}</section>
 <div className="cc-lonely-bottom"><button type="button" className="cc-lonely-explore" onClick={()=>go("/hobbies")}>Explore Hobbies <FiArrowRight/></button></div></main>;
}


