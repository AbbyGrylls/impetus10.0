import s from "./ImpetusIntro.module.css";

export default function LogoLoader() {
  return (
    <>
      <div data-black className={s.black} />
      <div data-logo className={s.logo}>
        <span className={s.badge}>
          <img src="/loading.gif" alt="Impetus" />
        </span>
      </div>
    </>
  );
}