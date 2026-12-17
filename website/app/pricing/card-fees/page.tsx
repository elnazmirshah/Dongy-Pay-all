import {redirect} from "next/navigation";
// Keep previous public links working without showing superseded price estimates.
export default function CardFeesPage(){redirect("/pricing");}
