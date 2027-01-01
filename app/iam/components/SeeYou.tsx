import { CalendarPlus, MapPin } from "lucide-react";
import { gothic } from "../../components/shared/fonts";
import s from "./SeeYou.module.css";

const out = { target: "_blank", rel: "noreferrer" };
const MAP = "https://www.google.com/maps/search/?api=1&query=IIEST+Shibpur+Howrah";
// 9 AM to 6 PM IST, written in UTC
const CALENDAR = `https://calendar.google.com/calendar/render?${new URLSearchParams({
  action: "TEMPLATE",
  text: "Industry-Academia Meet, IMPETUS 10.0",
  dates: "20270214T033000Z/20270214T123000Z",
  location: "Institute Hall (I-Hall), IIEST Shibpur, Howrah, West Bengal",
})}`;

export default function SeeYou() {
  return (
    <section className={s.band} aria-labelledby="see-you">
      <h2 id="see-you" className={gothic.className}>See you on 14&nbsp;February</h2>
      <div className={s.side}>
        <p>Sunday, 9 AM to 6 PM<br />Institute Hall (I-Hall)<br />IIEST Shibpur, Howrah</p>
        <div className={s.links}>
          <a href={CALENDAR} {...out}><CalendarPlus size={18} aria-hidden="true" />Add to calendar</a>
          <a href={MAP} {...out}><MapPin size={18} aria-hidden="true" />Get directions</a>
        </div>
      </div>
    </section>
  );
}
