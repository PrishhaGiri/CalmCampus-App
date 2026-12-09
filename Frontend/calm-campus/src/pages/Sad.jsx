import { useLocation, useNavigate } from "react-router-dom";
import { FiArrowLeft, FiArrowRight, FiCoffee, FiEdit3, FiMessageCircle } from "react-icons/fi";
import image0 from "../assets/sad-journal.jpg";
import image1 from "../assets/coffee-break.jpg";
import image2 from "../assets/talk-to-someone.jpg";
const options = [{title:"Venting Journal",description:"A private space to write down your feelings without judgment.",button:"Write Now",image:image0,route:"/venting-journal",icon:FiEdit3},
{title:"Go for a Coffee",description:"Take a little break and enjoy your favourite warm drink.",button:"Coffee Break",image:image1,route:"/coffee-break",icon:FiCoffee},
{title:"Talk to Someone",description:"Reach out to someone you trust and share how you feel.",button:"Talk Now",image:image2,route:"/talk-to-someone",icon:FiMessageCircle}];
export default function Sad() {
 const navigate=useNavigate(); const location=useLocation();
 const mood=location.state?.mood || "Sad";
 const activities=location.state?.activities || [];
 const go=route=>navigate(route,{state:{...location.state,mood,activities,from:"/sad"}});
 return <main className="cc-sad-page">
 <button type="button" className="cc-sad-back" onClick={()=>go("/checkin")}>← Back</button>
 <header className="cc-sad-heading"><h1>Feeling Sad?</h1><p>It's okay to feel this way. Here are some gentle activities that might help you feel a little better.</p></header>
 <section className="cc-sad-grid">{options.map(a=>{const Icon=a.icon;return <article key={a.title} className="cc-sad-card"><div className="cc-sad-image"><img src={a.image} alt={a.title}/></div><div className="cc-sad-card-body"><h2>{a.title}</h2><p>{a.description}</p><button type="button" className="cc-sad-card-button" onClick={()=>go(a.route)}><Icon size={17}/><span>{a.button}</span><FiArrowRight size={16}/></button></div></article>;})}</section>
 <div className="cc-sad-bottom"><button type="button" className="cc-sad-explore" onClick={()=>go("/hobbies")}>Explore Hobbies <FiArrowRight/></button></div></main>;
}

