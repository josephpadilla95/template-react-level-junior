import { Card } from "./Card";
import ImageCalendarPng from "../assets/images/icon-calendar.png";

export const CardsContainer = () => {
  const services = [
    {
      id: 1,
      title: "Supervisor",
      description:
        "Installing Tailwind CSS as a Vite plugin is the most seamless",
      img: ImageCalendarPng,
      color: "bg-Cyan",
    },
    {
      id: 2,
      title: "Team Builder",
      description:
        "Installing Tailwind CSS as a Vite plugin is the most seamless",
      img: ImageCalendarPng,
      color: "bg-Red",
    },
    {
      id: 3,
      title: "Karma",
      description:
        "Installing Tailwind CSS as a Vite plugin is the most seamless",
      img: ImageCalendarPng,
      color: "bg-Orange",
    },
    {
      id: 4,
      title: "Calculator",
      description:
        "Installing Tailwind CSS as a Vite plugin is the most seamless",
      img: ImageCalendarPng,
      color: "bg-Blue",
    },
  ];

  return (
    <section className="flex flex-col gap-6 xl:flex-row xl:items-center xl:gap-[30px]">

      <Card {... services[0]} ></Card>

      <div className="flex flex-col gap-6 xl:gap-[30px]">
        <Card {... services[1]} ></Card>
        <Card {... services[2]} ></Card>
      </div>

      <Card {... services[3]} ></Card>

      {/*services.map((value) => {
        return (
          <Card
            key={value.id}
            title={value.title}
            description={value.description}
            img={value.img}
            color={value.color}
          />
        );
      })*/}

    </section>
  );
};
