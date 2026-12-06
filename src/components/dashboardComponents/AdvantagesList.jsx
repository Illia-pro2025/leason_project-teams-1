import { AdvantagesItem } from "./AdvantagesItem";
export function AdvantagesList({ advantages }) {
  return (
    <ul>
      {advantages.map((item) => {
        <AdvantagesItem key={item.id} {...item} />;
      })}
    </ul>
  );
}